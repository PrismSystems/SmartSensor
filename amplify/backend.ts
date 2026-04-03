import { defineBackend } from '@aws-amplify/backend';
import { HttpApi, HttpMethod } from 'aws-cdk-lib/aws-apigatewayv2';
import { HttpLambdaIntegration } from 'aws-cdk-lib/aws-apigatewayv2-integrations';

import { auth } from './auth/resource';
import { data } from './data/resource';
import { mqttIngest } from './functions/mqtt-ingest/resource';

const backend = defineBackend({
  auth,
  data,
  mqttIngest,
});

const bridgeStack = backend.createStack('mqttBridge');

const mqttBridgeApi = new HttpApi(bridgeStack, 'MosquittoBridgeApi', {
  apiName: 'steinel-smart-space-mqtt-bridge',
});

const ingestIntegration = new HttpLambdaIntegration(
  'MosquittoIngestIntegration',
  backend.mqttIngest.resources.lambda,
);

mqttBridgeApi.addRoutes({
  path: '/ingest',
  methods: [HttpMethod.POST],
  integration: ingestIntegration,
});

backend.addOutput({
  custom: {
    mqttBridgeApiUrl: mqttBridgeApi.apiEndpoint,
    mqttBridgeRoute: '/ingest',
    mqttBrokerStrategy:
      'Deploy Mosquitto separately on AWS and bridge device messages into this HTTP endpoint.',
    suggestedIngestHeaders: ['x-ingest-api-key'],
  },
});
