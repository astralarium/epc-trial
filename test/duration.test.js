import assert from "node:assert/strict";
import { test } from "node:test";

import { format, parse, totalMinutes } from "../src/duration.js";

test("parse reads hours and minutes", () => {
  assert.equal(parse("1h20m"), 80);
  assert.equal(parse("45m"), 45);
  assert.equal(parse("2h"), 120);
});

test("parse refuses other text", () => {
  for (const text of ["", "h", "20", "1h 20m"]) {
    assert.throws(() => parse(text), /cannot read the duration/);
  }
});

test("totalMinutes adds the legs up", () => {
  assert.equal(format(totalMinutes(["1h20m", "45m"])), "2h5m");
});
