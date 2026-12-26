import type { NodeOptions } from '@sentry/nextjs';

/**
 * Error reports are about our code, never about visitors. The privacy statement promises this, so keep it all off:
 * by default Sentry also receives cookies, headers with the IP address, bodies and local variables.
 */
export const sentryDataCollection = {
  cookies: false,
  databaseQueryData: false,
  httpBodies: [],
  httpHeaders: false,
  stackFrameVariables: false,
  urlQueryParams: false,
  userInfo: false,
} satisfies NodeOptions['dataCollection'];
