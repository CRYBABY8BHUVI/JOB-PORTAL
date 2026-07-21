import * as Sentry from "@sentry/node";
import { nodeProfilingIntegration } from "@sentry/profiling-node";

// Ensure to call this before importing any other modules!
Sentry.init({
  dsn: "https://6382de28e7ebdcd74b98b8c83047022e@o4511771953528832.ingest.us.sentry.io/4511771957788677",
  dataCollection: {
    // To disable sending user data and HTTP bodies, uncomment the lines below.
    // userInfo: false,
    // httpBodies: [],
  },
  integrations: [
    // Add our Profiling integration
    nodeProfilingIntegration(),
    // mongooseIntegration is auto-enabled when tracing is active (tracesSampleRate > 0)
    // You don't need to manually add it in v8+, but keeping it is fine
    Sentry.mongooseIntegration(),
  ],
  // REQUIRED: Enable tracing for mongooseIntegration to work
//   tracesSampleRate: 1.0,
  // Enable profiling for a percentage of sessions
  profileSessionSampleRate: 1.0,
  // Enable logs to be sent to Sentry
  enableLogs: true,
});