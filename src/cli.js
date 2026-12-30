#!/usr/bin/env node
import { format, total } from "./duration.js";

const legs = process.argv.slice(2);
if (legs.length === 0) {
  console.error("usage: trip-time <duration>...");
  process.exit(2);
}
try {
  console.log(format(total(legs)));
} catch (error) {
  console.error(`trip-time: ${error.message}`);
  process.exit(1);
}
