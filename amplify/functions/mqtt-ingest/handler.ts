import type { APIGatewayProxyHandlerV2 } from 'aws-lambda';

type IngestPayload = {
  siteId?: string;
  clientId?: string;
  topic?: string;
  recordedAt?: string;
  metrics?: Record<string, unknown>;
  rawPayload?: unknown;
};

export const handler: APIGatewayProxyHandlerV2 = async (event) => {
  const providedKey =
    event.headers['x-ingest-api-key'] ??
    event.headers['X-Ingest-Api-Key'] ??
    event.headers.authorization ??
    event.headers.Authorization;

  const expectedKey = process.env.MOSQUITTO_INGEST_API_KEY;
  if (!expectedKey || providedKey !== expectedKey) {
    return {
      statusCode: 401,
      body: JSON.stringify({
        message: 'Unauthorized',
      }),
    };
  }

  const payload = event.body ? (JSON.parse(event.body) as IngestPayload) : {};

  return {
    statusCode: 202,
    body: JSON.stringify({
      accepted: true,
      mode: 'bridge-ready',
      siteId: payload.siteId ?? null,
      clientId: payload.clientId ?? null,
      topic: payload.topic ?? null,
      recordedAt: payload.recordedAt ?? null,
    }),
  };
};
