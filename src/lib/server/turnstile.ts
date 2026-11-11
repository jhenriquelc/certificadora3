import { dev } from '$app/environment';
import { env } from '$env/dynamic/private';

export const registrationChallenge = 'event_registration';

export function registrationChallengeSettings() {
	const sitekey = env.TURNSTILE_SITE_KEY?.trim() || '';
	const secret = env.TURNSTILE_SECRET?.trim() || '';
	const bypass = dev && !sitekey && !secret;
	return { sitekey, available: bypass || Boolean(sitekey && secret) };
}

export async function verifyRegistrationChallenge(
	token: FormDataEntryValue | null,
	hostname: string
) {
	const { sitekey, available } = registrationChallengeSettings();
	if (!available) return false;
	if (!sitekey) return true;
	const secret = env.TURNSTILE_SECRET?.trim() ?? '';
	if (typeof token !== 'string' || !token || token.length > 2048) return false;

	try {
		const result = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
			method: 'POST',
			body: new URLSearchParams({ secret, response: token }),
			signal: AbortSignal.timeout(10000)
		});
		if (!result.ok) return false;
		const verdict = await result.json();
		return (
			verdict.success === true &&
			verdict.action === registrationChallenge &&
			verdict.hostname === hostname
		);
	} catch {
		return false;
	}
}
