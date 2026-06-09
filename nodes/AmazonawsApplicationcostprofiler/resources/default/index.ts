import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Delete Report Definition",
					"value": "Delete Report Definition",
					"action": "Delete Report Definition",
					"description": "Deletes the specified report definition in AWS Application Cost Profiler. This stops the report from being generated.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/reportDefinition/{{$parameter[\"reportId\"]}}"
						}
					}
				},
				{
					"name": "Get Report Definition",
					"value": "Get Report Definition",
					"action": "Get Report Definition",
					"description": "Retrieves the definition of a report already configured in AWS Application Cost Profiler.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/reportDefinition/{{$parameter[\"reportId\"]}}"
						}
					}
				},
				{
					"name": "Update Report Definition",
					"value": "Update Report Definition",
					"action": "Update Report Definition",
					"description": "Updates existing report in AWS Application Cost Profiler.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/reportDefinition/{{$parameter[\"reportId\"]}}"
						}
					}
				},
				{
					"name": "Import Application Usage",
					"value": "Import Application Usage",
					"action": "Import Application Usage",
					"description": "<p>Ingests application usage data from Amazon Simple Storage Service (Amazon S3).</p> <p>The data must already exist in the S3 location. As part of the action, AWS Application Cost Profiler copies the object from your S3 bucket to an S3 bucket owned by Amazon for processing asynchronously.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/importApplicationUsage"
						}
					}
				},
				{
					"name": "List Report Definitions",
					"value": "List Report Definitions",
					"action": "List Report Definitions",
					"description": "<p>Retrieves a list of all reports and their configurations for your AWS account.</p> <p>The maximum number of reports is one.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/reportDefinition"
						}
					}
				},
				{
					"name": "Put Report Definition",
					"value": "Put Report Definition",
					"action": "Put Report Definition",
					"description": "Creates the report definition for a report in Application Cost Profiler.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/reportDefinition"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /reportDefinition/{reportId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Report Definition"
					]
				}
			}
		},
		{
			"displayName": "Report Id",
			"name": "reportId",
			"required": true,
			"description": "Required. ID of the report to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Report Definition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Report Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /reportDefinition/{reportId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Report Definition"
					]
				}
			}
		},
		{
			"displayName": "Report Id",
			"name": "reportId",
			"required": true,
			"description": "ID of the report to retrieve.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Report Definition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Report Definition"
					]
				}
			}
		},
		{
			"displayName": "PUT /reportDefinition/{reportId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Report Definition"
					]
				}
			}
		},
		{
			"displayName": "Report Id",
			"name": "reportId",
			"required": true,
			"description": "Required. ID of the report to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Report Definition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Report Description",
			"name": "reportDescription",
			"type": "string",
			"default": "",
			"description": "Required. Description of the report.",
			"routing": {
				"send": {
					"property": "reportDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Report Definition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Report Frequency",
			"name": "reportFrequency",
			"type": "options",
			"default": "MONTHLY",
			"description": "Required. The cadence to generate the report.",
			"options": [
				{
					"name": "MONTHLY",
					"value": "MONTHLY"
				},
				{
					"name": "DAILY",
					"value": "DAILY"
				},
				{
					"name": "ALL",
					"value": "ALL"
				}
			],
			"routing": {
				"send": {
					"property": "reportFrequency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Report Definition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Format",
			"name": "format",
			"type": "options",
			"default": "CSV",
			"description": "Required. The format to use for the generated report.",
			"options": [
				{
					"name": "CSV",
					"value": "CSV"
				},
				{
					"name": "PARQUET",
					"value": "PARQUET"
				}
			],
			"routing": {
				"send": {
					"property": "format",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Report Definition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination S 3 Location",
			"name": "destinationS3Location",
			"type": "json",
			"default": "{\n  \"prefix\": {}\n}",
			"description": "Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.",
			"routing": {
				"send": {
					"property": "destinationS3Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Report Definition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Report Definition"
					]
				}
			}
		},
		{
			"displayName": "POST /importApplicationUsage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Application Usage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source S 3 Location",
			"name": "sourceS3Location",
			"type": "json",
			"default": "{\n  \"key\": {},\n  \"region\": {}\n}",
			"description": "Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.",
			"routing": {
				"send": {
					"property": "sourceS3Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Application Usage"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Application Usage"
					]
				}
			}
		},
		{
			"displayName": "GET /reportDefinition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Report Definitions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token value from a previous call to access the next page of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Report Definitions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Report Definitions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Report Definitions"
					]
				}
			}
		},
		{
			"displayName": "POST /reportDefinition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Report Definition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Report Id",
			"name": "reportId",
			"type": "string",
			"default": "",
			"description": "Required. ID of the report. You can choose any valid string matching the pattern for the ID.",
			"routing": {
				"send": {
					"property": "reportId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Report Definition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Report Description",
			"name": "reportDescription",
			"type": "string",
			"default": "",
			"description": "Required. Description of the report.",
			"routing": {
				"send": {
					"property": "reportDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Report Definition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Report Frequency",
			"name": "reportFrequency",
			"type": "options",
			"default": "MONTHLY",
			"description": "Required. The cadence to generate the report.",
			"options": [
				{
					"name": "MONTHLY",
					"value": "MONTHLY"
				},
				{
					"name": "DAILY",
					"value": "DAILY"
				},
				{
					"name": "ALL",
					"value": "ALL"
				}
			],
			"routing": {
				"send": {
					"property": "reportFrequency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Report Definition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Format",
			"name": "format",
			"type": "options",
			"default": "CSV",
			"description": "Required. The format to use for the generated report.",
			"options": [
				{
					"name": "CSV",
					"value": "CSV"
				},
				{
					"name": "PARQUET",
					"value": "PARQUET"
				}
			],
			"routing": {
				"send": {
					"property": "format",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Report Definition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination S 3 Location",
			"name": "destinationS3Location",
			"type": "json",
			"default": "{\n  \"prefix\": {}\n}",
			"description": "Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.",
			"routing": {
				"send": {
					"property": "destinationS3Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Report Definition"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Report Definition"
					]
				}
			}
		},
];
