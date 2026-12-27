import { expect, type APIRequestContext } from '@playwright/test';

export async function getAppConfigValues(request: APIRequestContext) {
	const configResponse = await request.get('/api/admin/application-configuration');
	expect(configResponse.ok()).toBe(true);

	return Object.fromEntries(
		((await configResponse.json()) as Array<{ key: string; value: string }>).map(
			({ key, value }) => [key, value]
		)
	);
}

// Overrides application configuration values through the API, keeping every other value unchanged
// The request context must be authenticated as an admin
export async function setAppConfigValues(
	request: APIRequestContext,
	values: Record<string, string>
) {
	const config = await getAppConfigValues(request);
	const updateResponse = await request.put('/api/admin/application-configuration', {
		data: { ...config, ...values }
	});
	expect(updateResponse.ok()).toBe(true);
}
