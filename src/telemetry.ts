import * as Sentry from "@sentry/effect/server";
import { Effect, Layer } from "effect";

// Sentry.layer only calls init; without a flush, a short-lived process exits with spans still buffered.
const flushOnClose = Layer.effectDiscard(
  Effect.addFinalizer(() => Effect.promise(() => Sentry.flush(2000))),
);

// Options come from the environment (SENTRY_DSN, SENTRY_SPOTLIGHT, SENTRY_TRACES_SAMPLE_RATE),
// so `sentry local run` can point it at the local server. With none set, nothing is sent.
export const TelemetryLive = Layer.mergeAll(
  Sentry.layer({}),
  Sentry.layerTracer,
  Sentry.layerLogger,
  flushOnClose,
);
