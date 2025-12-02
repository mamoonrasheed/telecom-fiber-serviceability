#!/usr/bin/env node
import { execSync } from "child_process";
import readline from "readline";

function run(cmd) {
  return execSync(cmd, { encoding: "utf8" });
}

async function handleRequest(req) {
  const { tool, params, id } = req;

  try {
    if (tool === "gitCommand") {
      const output = run(params.command);
      return { id, ok: true, result: output };
    }

    return { id, ok: false, error: "Unknown tool" };
  } catch (e) {
    return { id, ok: false, error: e.toString() };
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

rl.on("line", async (line) => {
  try {
    const req = JSON.parse(line);
    const res = await handleRequest(req);
    process.stdout.write(JSON.stringify(res) + "\n");
  } catch (e) {
    process.stdout.write(JSON.stringify({ ok: false, error: e.toString() }) + "\n");
  }
});
