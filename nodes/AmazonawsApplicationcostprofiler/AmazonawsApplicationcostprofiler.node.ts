import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsApplicationcostprofiler implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Applicationcostprofiler',
		name: 'N8nDevAmazonawsApplicationcostprofiler',
		icon: { light: 'file:./amazonaws-applicationcostprofiler.png', dark: 'file:./amazonaws-applicationcostprofiler.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'AWS Application Cost Profiler API reference for programmatic access.',
		defaults: { name: 'Amazonaws Applicationcostprofiler' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsApplicationcostprofilerApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
