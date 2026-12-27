import type { LayoutLoad } from './$types';

export const load: LayoutLoad = async ({ url, parent }) => {
	const id = url.searchParams.get('interaction');
	const { appConfig } = await parent();
	if (
		!id ||
		!['/signup', '/signup/add-passkey'].includes(url.pathname) ||
		url.searchParams.has('token') ||
		!appConfig?.showOidcSignup ||
		appConfig.allowUserSignups !== 'open'
	) {
		return { interaction: null };
	}

	// Carry only the interaction ID so the authorization flow still controls the final redirect
	const query = '?interaction=' + encodeURIComponent(id);
	return {
		interaction: { signIn: '/interaction' + query, addPasskey: '/signup/add-passkey' + query }
	};
};
