/**
 * The two `@sentry/browser` functions `@viktorbarzin/telemetry` calls. Importing
 * them by name, rather than the whole module, lets the bundler leave out the
 * rest of the SDK (replay, tracing). `analytics.ts` loads this as its own
 * chunk, only when `GET /api/me` hands out a DSN.
 */
export { init, setUser } from '@sentry/browser';
