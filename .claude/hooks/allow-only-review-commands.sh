#!/bin/bash
# Guards the reviewer and security agents: allows git commands that read, the free checks, npm audit, and the run of the fake chat.

command=$(jq -er '.tool_input.command // ""') || { echo "Blocked: cannot read the hook input." >&2; exit 2; }

# Plain words only: without quotes, pipes, variables and new lines a second command cannot hide here.
reading='^git (diff|log|show|status|blame|ls-files|merge-base|rev-parse)( [A-Za-z0-9_./:=@^~,+%-]+)*$'
unsafe_option='--output|--ext-diff|--no-index|--textconv'

[[ "$command" =~ $reading && ! "$command" =~ $unsafe_option ]] && exit 0

case "$command" in
  "uv run --directory api ruff check" | "uv run --directory api ruff format --check") exit 0 ;;
  "npm run typecheck" | "npm run build") exit 0 ;;
  "npm test" | "npm run test:api" | "npm run test:web") exit 0 ;;
  "npm audit" | "npm audit --omit=dev") exit 0 ;;
esac

# The first sh block of the check-chat skill, letter for letter. Any change, such as another port, is blocked.
chat_check=$(awk '/^```sh$/ { inside = 1; next } /^```$/ { exit } inside' "$CLAUDE_PROJECT_DIR/.claude/skills/check-chat/SKILL.md")

[[ -n "$chat_check" && "$command" == "$chat_check" ]] && exit 0

echo "Blocked: this agent may run only one command at a time: git diff, log, show, status, blame, ls-files, merge-base or rev-parse with plain arguments; the ruff, typecheck, build and test commands of CLAUDE.md, exactly as written; npm audit, alone or with --omit=dev; or the whole sh block of the check-chat skill, unchanged. Read files with Read and Grep." >&2
exit 2
