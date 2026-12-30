#!/bin/bash
# Guards the owner's key and the counters: blocks access to .env files and usage.sqlite3.

input=$(cat)
tool=$(jq -er '.tool_name' <<<"$input") || { echo "Blocked: cannot read the hook input." >&2; exit 2; }

# The file system of macOS ignores the case.
shopt -s nocasematch

block() {
  echo "Blocked: $1" >&2
  exit 2
}

secret_message="api/.env holds the owner's key and usage.sqlite3 the counters. Do not open, print, copy or change them. Allowed: test -f, ls, git check-ignore, npm run dev:api."

if [[ "$tool" != Bash ]]; then
  file=$(jq -r '.tool_input | .file_path // .notebook_path // .path // ""' <<<"$input")
  glob=$(jq -r '.tool_input.glob // ""' <<<"$input")

  [[ "${file##*/}" =~ ^(\.env(\..*)?|usage\.sqlite3.*)$ ]] && block "$secret_message"
  [[ "$glob" =~ (\.env|usage\.sqlite3) ]] && block "$secret_message"
  exit 0
fi

secret_file='(^|[[:space:]"'\''=/@<>:*])(\.env([.*?][^[:space:]]*)?|usage\.sqlite3[^[:space:]"'\'']*)(["'\'']|[[:space:]]|$)'
harmless='^[[:space:]]*(if[[:space:]]+)?(test[[:space:]]+-[a-z]|\[+[[:space:]]+-[a-z]|ls|git[[:space:]]+check-ignore|git[[:space:]]+ls-files)[[:space:]]'
recursive='^[[:space:]]*(e?grep[[:space:]](.*[[:space:]])?(-[a-z]*r[a-z]*|--recursive)|cp[[:space:]](.*[[:space:]])?-[a-z]*[ra][a-z]*)([[:space:]]|$)'
whole_folder='[[:space:]]["'\'']?(\.|\./|(\./)?api/?|[^[:space:]]*/agro-info-ai(/api)?/?)["'\'']?([[:space:]]|$)'

# Every part of a compound command is checked on its own.
while IFS= read -r part; do
  if [[ "$part" =~ $secret_file ]] && ! [[ "$part" =~ $harmless && ! "$part" =~ \> ]]; then
    block "$secret_message"
  fi

  if [[ "$part" =~ $recursive ]] && [[ "$part" =~ $whole_folder || ! "$part" =~ / ]]; then
    block "this would read api/.env too. Use the Grep tool or git grep, or name a folder with a slash, such as api/app/ or src/."
  fi
done < <(jq -r '.tool_input.command // ""' <<<"$input" | tr ';&|()`' '\n')

exit 0
