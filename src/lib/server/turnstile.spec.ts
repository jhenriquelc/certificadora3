import { afterEach, describe, expect, it, vi } from 'vitest';
import {
	registrationChallenge,
	registrationChallengeSettings,
	verifyRegistrationChallenge
} from './turnstile';

const configuration = vi.hoisted(() => ({
	dev: false,
	env: { TURNSTILE_SITE_KEY: '', TURNSTILE_SECRET: '' }
}));

vi.mock('$app/environment', () => ({
	get dev() {
		return configuration.dev;
	}
}));
vi.mock('$env/dynamic/private', () => ({ env: configuration.env }));

afterEach(() => {
	configuration.dev = false;
	configuration.env.TURNSTILE_SITE_KEY = '';
	configuration.env.TURNSTILE_SECRET = '';
	vi.unstubAllGlobals();
});

describe('registration challenge', () => {
	it('allows development without keys and requires both keys for production', async () => {
		expect(registrationChallengeSettings().available).toBe(false);
		expect(await verifyRegistrationChallenge(null, 'localhost')).toBe(false);
		configuration.dev = true;
		expect(await verifyRegistrationChallenge(null, 'localhost')).toBe(true);
		configuration.env.TURNSTILE_SITE_KEY = 'test-sitekey';
		expect(await verifyRegistrationChallenge(null, 'localhost')).toBe(false);
	});

	it('requires the configured action, hostname and a successful Siteverify result', async () => {
		configuration.env.TURNSTILE_SITE_KEY = 'test-sitekey';
		configuration.env.TURNSTILE_SECRET = 'test-secret';
		const verify = vi.fn();
		vi.stubGlobal('fetch', verify);
		const verdict = { success: true, action: registrationChallenge, hostname: 'example.test' };
		verify.mockImplementationOnce(async () => Response.json(verdict));
		expect(await verifyRegistrationChallenge('test-token', 'example.test')).toBe(true);
		verify.mockImplementationOnce(async () =>
			Response.json({ ...verdict, hostname: 'other.test' })
		);
		expect(await verifyRegistrationChallenge('test-token', 'example.test')).toBe(false);
		verify.mockImplementationOnce(async () => Response.json({ ...verdict, action: 'login' }));
		expect(await verifyRegistrationChallenge('test-token', 'example.test')).toBe(false);
		verify.mockRejectedValueOnce(new TypeError('offline'));
		expect(await verifyRegistrationChallenge('test-token', 'example.test')).toBe(false);
	});
});
