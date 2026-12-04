import { Console, Effect } from "effect";

import { hello } from "./hello.ts";

const main = Effect.gen(function* () {
  yield* Console.log(yield* hello("world"));
});

await Effect.runPromise(main);
