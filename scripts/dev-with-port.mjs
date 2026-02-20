import { spawn } from "node:child_process";
import process from "node:process";

const nextBin = "node_modules/next/dist/bin/next";
const args = [nextBin, "dev", "--hostname", "127.0.0.1", "--port", "0"];

const child = spawn(process.execPath, args, {
  stdio: ["inherit", "pipe", "pipe"],
  env: process.env
});

let announced = false;

function forwardAndDetect(chunk, writer) {
  const text = chunk.toString();
  writer.write(text);

  if (announced) return;

  const urlMatch = text.match(/https?:\/\/127\.0\.0\.1:(\d+)/) ?? text.match(/https?:\/\/localhost:(\d+)/);
  if (urlMatch) {
    announced = true;
    process.stdout.write(`\n[dev-port] 当前启动端口: ${urlMatch[1]}\n`);
  }
}

child.stdout.on("data", (chunk) => forwardAndDetect(chunk, process.stdout));
child.stderr.on("data", (chunk) => forwardAndDetect(chunk, process.stderr));

child.on("close", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});

