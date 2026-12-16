// Runs a command and returns its output. The only use of cross-spawn in this sandbox.
const spawn = require("cross-spawn");
module.exports = (cmd, args) => spawn.sync(cmd, args, { encoding: "utf8" }).stdout.trim();
