import { Buffer } from 'node:buffer';

const signatures = {
	'image/jpeg': Buffer.from([0xff, 0xd8, 0xff]),
	'image/png': Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
};

export async function readEventImage(value: FormDataEntryValue | null) {
	if (!value || typeof value === 'string' || !value.size) return undefined;
	const mime = value.type;
	if (value.size > 400 * 1024 || !(mime === 'image/jpeg' || mime === 'image/png')) return null;
	const bytes = Buffer.from(await value.arrayBuffer());
	const header = signatures[mime];
	if (!bytes.subarray(0, header.length).equals(header)) return null;
	return mime + ';base64,' + bytes.toString('base64');
}

export function eventImageResponse(image: string) {
	const match = /^(image\/(?:png|jpeg));base64,(.+)$/.exec(image);
	if (!match) return new Response(null, { status: 404 });
	return new Response(Uint8Array.from(Buffer.from(match[2], 'base64')), {
		headers: {
			'Content-Type': match[1],
			'Cache-Control': 'no-store',
			'X-Content-Type-Options': 'nosniff'
		}
	});
}
