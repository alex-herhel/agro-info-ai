#!/bin/bash
# Guards the owner's running servers: blocks pkill and killall, which stop processes by name.

command=$(jq -er '.tool_input.command // ""') || { echo "Blocked: cannot read the hook input." >&2; exit 2; }

start='(^|[;&|(`{!]|-c[[:space:]]+["'\''])[[:space:]]*'
prefix='(([A-Za-z_]+=[^[:space:]]*|sudo|xargs|exec|env|command|nohup|time|then|do|else|if|-[^[:space:]]+)[[:space:]]+)*'

if grep -qE "${start}${prefix}([^[:space:]]*/)?(pkill|killall)([[:space:]]|$)" <<<"$command"; then
  echo "Blocked: pkill and killall can stop the owner's servers. Stop only a process you started, by its PID: kill <pid>." >&2
  exit 2
fi
