import { execSync } from "node:child_process";
import { rmSync } from "node:fs";

export default function setup() {
  rmSync("playground/dist", { recursive: true, force: true });
  execSync("npm run build", { stdio: "inherit" });
}
