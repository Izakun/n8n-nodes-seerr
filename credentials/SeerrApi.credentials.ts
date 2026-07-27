import {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class SeerrApi implements ICredentialType {
	name = 'seerrApi';

	displayName = 'Seerr API';

	icon = 'file:seerrApi.svg' as const;

	documentationUrl = 'https://github.com/seerr-team/seerr';

	properties: INodeProperties[] = [
		{
			displayName: 'Base URL',
			name: 'baseUrl',
			type: 'string',
			default: 'http://seerr:5055',
			required: true,
			description:
				'Base URL of the Seerr instance (e.g. http://seerr:5055). No trailing slash.',
		},
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description: 'Seerr API key (Settings → General → API Key)',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-Api-Key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.baseUrl}}',
			url: '/api/v1/status',
		},
	};
}
