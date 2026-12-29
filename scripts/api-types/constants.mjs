import { fileURLToPath } from "node:url";

export const OUTPUT_FILE = new URL("../../src/common/types/api.d.ts", import.meta.url);

const API_FOLDER_URL = new URL("../../api", import.meta.url);
const API_FOLDER = fileURLToPath(API_FOLDER_URL);

const PRINT_OPENAPI_SCRIPT = [
  "import json",
  "from app.main import create_app",
  "print(json.dumps(create_app().openapi()))",
].join("\n");

export const PRINT_OPENAPI_COMMAND = "uv";
export const PRINT_OPENAPI_ARGS = [
  "run",
  "--directory",
  API_FOLDER,
  "python",
  "-c",
  PRINT_OPENAPI_SCRIPT,
];
export const PRINT_OPENAPI_OPTIONS = { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] };
