import { a, defineData, type ClientSchema } from '@aws-amplify/backend';

const schema = a.schema({
  Space: a
    .model({
      clientId: a.string().required(),
      title: a.string().required(),
      zoneNames: a.json(),
      active: a.boolean(),
      lastSeenAt: a.datetime(),
    })
    .authorization((allow) => [allow.authenticated()]),

  DashboardPreference: a
    .model({
      owner: a.string().required(),
      selectedClientId: a.string(),
      preferredTheme: a.string(),
    })
    .authorization((allow) => [allow.ownerDefinedIn('owner')]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});
