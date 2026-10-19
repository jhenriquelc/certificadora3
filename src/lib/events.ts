export const eventTimeZone = 'America/Sao_Paulo';

export type EventSummary = {
	id: string;
	slug: string;
	title: string;
	description: string;
	location: string;
	startsAt: Date;
	endsAt: Date;
	status: 'draft' | 'published' | 'cancelled';
	capacity: number | null;
	registrationClosed: boolean;
	registrationCount: number;
};

type RegistrationStateInputs = Pick<
	EventSummary,
	'status' | 'startsAt' | 'capacity' | 'registrationClosed' | 'registrationCount'
>;

export function getRegistrationState(event: RegistrationStateInputs, now: Date) {
	if (event.status === 'cancelled') return 'cancelled';
	if (event.status !== 'published' || event.startsAt <= now || event.registrationClosed)
		return 'closed';
	if (event.capacity !== null && event.registrationCount >= event.capacity) return 'full';
	return 'open';
}

export const registrationLabels = {
	open: 'Inscrições abertas',
	closed: 'Inscrições encerradas',
	full: 'Vagas esgotadas',
	cancelled: 'Evento cancelado'
} as const;

export const eventDate = new Intl.DateTimeFormat('pt-BR', {
	timeZone: eventTimeZone,
	dateStyle: 'short'
});

export const eventTime = new Intl.DateTimeFormat('pt-BR', {
	timeZone: eventTimeZone,
	timeStyle: 'short'
});
