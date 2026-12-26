// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from '@sentry/nextjs';

import { env } from '@/env';
import { sentryDataCollection } from '@/lib/sentry-data-collection';

Sentry.init({
  enabled: env.NEXT_PUBLIC_SENTRY_ENABLED,

  environment: env.NEXT_PUBLIC_ENV,

  dsn: env.NEXT_PUBLIC_SENTRY_DSN,

  dataCollection: sentryDataCollection,

  // The rate limit of the contact form keeps the visitor's IP address in its Redis key, and Sentry reports commands.
  integrations: defaults => defaults.filter(({ name }) => name !== 'Redis'),

  // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
  tracesSampleRate: env.NEXT_PUBLIC_ENV === 'production' ? 0.25 : 1,

  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,

  // Uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: env.NODE_ENV === 'development',
});
