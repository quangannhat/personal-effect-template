import { it } from "@effect/vitest";
import { Effect } from "effect";
import { expect } from "vitest";

import { hello } from "../src/hello.ts";

it.effect("greets the given name", () =>
  Effect.gen(function* () {
    const message = yield* hello("agent");
    expect(message).toBe("Hello, agent!");
  }),
);
