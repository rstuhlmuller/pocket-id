import type { AppConfig } from '#lib/types/application-configuration.type.ts';

// Only carry the opaque interaction ID so the normal authorization flow decides where to send the user
export function signupInteraction(url: URL, config: AppConfig | null) {
	const id = url.searchParams.get('interaction');
	if (
		!id ||
		url.searchParams.has('token') ||
		!config?.showOidcSignup ||
		config.allowUserSignups !== 'open'
	)
		return '';
	return '?interaction=' + encodeURIComponent(id);
}
