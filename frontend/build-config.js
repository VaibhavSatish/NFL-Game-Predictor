const fs = require("node:fs");
const path = require("node:path");

const backendUrl = process.env.BACKEND_API_URL?.trim();

if (process.env.VERCEL === "1" && !backendUrl) {
  throw new Error("Set BACKEND_API_URL to the deployed Python API URL in Vercel.");
}

let apiBaseUrl = "";
if (backendUrl) {
  const parsedUrl = new URL(backendUrl);
  if (!["http:", "https:"].includes(parsedUrl.protocol) || parsedUrl.pathname !== "/") {
    throw new Error("BACKEND_API_URL must be an HTTP(S) origin with no path.");
  }
  apiBaseUrl = parsedUrl.origin;
}

const outputDirectory = path.join(__dirname, "dist");
fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.cpSync(path.join(__dirname, "public"), outputDirectory, { recursive: true });

const outputPath = path.join(outputDirectory, "runtime-config.js");
fs.writeFileSync(outputPath, `window.API_BASE_URL = ${JSON.stringify(apiBaseUrl)};\n`);
