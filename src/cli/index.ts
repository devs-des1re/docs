#!/usr/bin/env node
import { logger } from "../lib/logger.js";
import { eject } from "./eject.js";
import { init } from "./init.js";
import { PACKAGE } from "./parts.js";

const [command, value] = process.argv.slice(2);

if (command === "init") {
  init(value);
} else if (command === "eject") {
  if (!eject(process.cwd(), value) && value) process.exitCode = 1;
} else {
  logger.info(`npx ${PACKAGE} init [folder]   Start a docs site`);
  logger.info(`npx ${PACKAGE} eject <part>    Copy a part into src/theme`);
  if (command && !["help", "--help", "-h"].includes(command)) {
    logger.error(`Unknown command "${command}".`);
    process.exitCode = 1;
  }
}
