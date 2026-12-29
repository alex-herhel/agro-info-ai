import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import openapiTS, { astToString, COMMENT_HEADER } from "openapi-typescript";

import {
  OUTPUT_FILE,
  PRINT_OPENAPI_ARGS,
  PRINT_OPENAPI_COMMAND,
  PRINT_OPENAPI_OPTIONS,
} from "./constants.mjs";

const openapiJson = execFileSync(PRINT_OPENAPI_COMMAND, PRINT_OPENAPI_ARGS, PRINT_OPENAPI_OPTIONS);

const openapiSchema = JSON.parse(openapiJson);
const types = await openapiTS(openapiSchema);

const typesText = astToString(types);
const fileContent = COMMENT_HEADER + typesText;

writeFileSync(OUTPUT_FILE, fileContent);
