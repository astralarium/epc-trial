import assert from "node:assert/strict";
import { test } from "node:test";

import { mean } from "../src/mean.js";

test("mean gives the mean length of the legs", () => {
  assert.equal(mean(["1h", "2h"]), 90);
});
