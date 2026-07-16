import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class MercadoPagoApi implements ICredentialType {
	name = 'mercadoPagoApi';

	displayName = 'Mercado Pago API';

	icon: Icon = { light: 'file:../icons/mercadopago.svg', dark: 'file:../icons/mercadopago.dark.svg' };

	documentationUrl = 'https://www.mercadopago.com.br/developers/pt/docs/checkout-api/api-reference';

	properties: INodeProperties[] = [
		{
			displayName: 'Access Token',
			name: 'accessToken',
			type: 'string',
			typeOptions: { password: true },
			default: '',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials?.accessToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.mercadopago.com',
			url: '/v1/payments/search',
			method: 'GET',
		},
	};
}
