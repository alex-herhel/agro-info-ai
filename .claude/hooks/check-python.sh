#!/bin/bash
# Guards the style of the server: runs ruff on the Python file that was just edited.

file=$(jq -r '.tool_input.file_path // ""')
api_folder="$CLAUDE_PROJECT_DIR/api"

[[ "$file" == "$api_folder"/*.py && -f "$file" ]] || exit 0

lint=$(uv run --frozen --directory "$api_folder" ruff check --quiet "$file" 2>&1)
lint_status=$?
format=$(uv run --frozen --directory "$api_folder" ruff format --check --diff --quiet "$file" 2>&1)
format_status=$?

if [[ $lint_status -ne 0 || $format_status -ne 0 ]]; then
  printf 'ruff found problems in %s:\n%s\n%s\n' "$file" "$lint" "$format" >&2
  exit 2
fi
