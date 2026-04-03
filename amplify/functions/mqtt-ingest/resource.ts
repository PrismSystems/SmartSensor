import { defineFunction, secret } from '@aws-amplify/backend';

export const mqttIngest = defineFunction({
  name: 'mqtt-ingest',
  entry: './handler.ts',
  timeoutSeconds: 60,
  environment: {
    MOSQUITTO_INGEST_API_KEY: secret('MOSQUITTO_INGEST_API_KEY'),
  },
});
