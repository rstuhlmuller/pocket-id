import { signupInteraction } from './interaction.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ url, parent }) => {
	return {
		interaction: signupInteraction(url, (await parent()).appConfig),
		token: url.searchParams.get('token') || undefined
	};
};
