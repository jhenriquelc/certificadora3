import { env } from '$env/dynamic/private';

export const registrationChallenge = 'event_registration';

export function turnstileSiteKey() {
	return env.TURNSTILE_SITE_KEY?.trim() || '';
}

export async function verifyRegistrationChallenge(
	token: FormDataEntryValue | null,
	hostname: string
) {
	const sitekey = turnstileSiteKey();
	const secret = env.TURNSTILE_SECRET?.trim();
	if (!sitekey && !secret) return true;
	if (!sitekey || !secret || typeof token !== 'string' || !token || token.length > 2048)
		return false;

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
