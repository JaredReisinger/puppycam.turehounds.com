import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  PUBLIC_GOOGLE_TRACKING_ID: { public: true, static: true },
  PUBLIC_TWITCH_PARENT: { public: true, static: true },
});
