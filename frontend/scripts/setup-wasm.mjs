
import { mkdir, copyFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const frontendRoot = fileURLToPath(
  new URL("../", import.meta.url)
);

const sourceDirectory = path.join(
  frontendRoot,
  "node_modules",
  "@mediapipe",
  "tasks-vision",
  "wasm"
);

const destinationDirectory = path.join(
  frontendRoot,
  "public",
  "wasm"
);

const requiredFiles = [
  "vision_wasm_internal.js",
  "vision_wasm_internal.wasm",
  "vision_wasm_module_internal.js",
  "vision_wasm_module_internal.wasm",
];

async function setupWasm() {
  console.log("[HANDSPEAK] Preparing MediaPipe WASM runtime...");

  await mkdir(destinationDirectory, {
    recursive: true,
  });

  let totalBytes = 0;

  for (const filename of requiredFiles) {
    const source = path.join(sourceDirectory, filename);
    const destination = path.join(
      destinationDirectory,
      filename
    );

    await copyFile(source, destination);

    const fileInfo = await stat(destination);
    totalBytes += fileInfo.size;

    console.log(`  Copied: ${filename}`);
  }

  const totalMB = (totalBytes / (1024 * 1024)).toFixed(2);

  console.log(
    `[HANDSPEAK] WASM runtime ready (${totalMB} MiB).`
  );
}

setupWasm().catch((error) => {
  console.error(
    "[HANDSPEAK] WASM setup failed:",
    error.message
  );

  console.error(
    "Make sure frontend dependencies are installed using npm ci."
  );

  process.exitCode = 1;
});
