#!/bin/bash
# Guards the types of the web app: runs the typecheck after an edit of a .ts or .tsx file.

file=$(jq -r '.tool_input.file_path // ""')

[[ "$file" == "$CLAUDE_PROJECT_DIR"/*.ts || "$file" == "$CLAUDE_PROJECT_DIR"/*.tsx ]] || exit 0
# In a fresh clone the types of Next.js appear after the first `npm run dev` or `npm run build`.
[[ -f "$CLAUDE_PROJECT_DIR/next-env.d.ts" ]] || exit 0

problems=$(npm --prefix "$CLAUDE_PROJECT_DIR" run --silent typecheck 2>&1)

if [[ $? -ne 0 ]]; then
  printf 'The typecheck found problems:\n%s\n' "$problems" >&2
  exit 2
fi
