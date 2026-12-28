import { copyFileSync, mkdirSync } from "node:fs";

import { SOURCE_FOLDER, TARGET_FOLDER, WORKER_FILES } from "./constants.mjs";

function copyWorkerFiles() {
  mkdirSync(TARGET_FOLDER, { recursive: true });

  WORKER_FILES.forEach((file) => copyFileSync(`${SOURCE_FOLDER}/${file}`, `${TARGET_FOLDER}/${file}`));
}

copyWorkerFiles();
