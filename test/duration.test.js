import assert from "node:assert/strict";
import { test } from "node:test";

import { format, parse, total } from "../src/duration.js";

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

test("total adds the legs up", () => {
  assert.equal(format(total(["1h20m", "45m"])), "2h5m");
});
