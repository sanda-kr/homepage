import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

// Accept the generic preview runner's flags while preserving Next's CLI options.
const args = process.argv.slice(2).flatMap(argument => {
  if (argument === "--strictPort") return [];
  if (argument === "--host") return ["--hostname"];
  if (argument.startsWith("--host=")) return [argument.replace("--host=", "--hostname=")];
  return [argument];
});

const executable = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url));
const child = spawn(process.execPath, [executable, "dev", ...args], { stdio: "inherit" });

child.on("error", error => {
  console.error(error.message);
  process.exitCode = 1;
});
child.on("exit", code => process.exit(code ?? 1));
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill(signal));
