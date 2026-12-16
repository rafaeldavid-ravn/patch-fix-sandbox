const assert = require("node:assert/strict");
const { test } = require("node:test");
const run = require("..");
test("runs a command through cross-spawn", () => assert.match(run("node", ["-v"]), /^v\d+/));
