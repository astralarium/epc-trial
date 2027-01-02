#!/usr/bin/env node
import { format, totalMinutes } from "./duration.js";

const legs = process.argv.slice(2);
if (legs.length === 0) {
  console.error("usage: trip-time <duration>...");
  process.exit(2);
}
try {
  console.log(format(totalMinutes(legs)));
} catch (error) {
  console.error(`trip-time: ${error.message}`);
  process.exit(1);
}
