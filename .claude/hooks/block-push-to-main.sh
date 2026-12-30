#!/bin/bash
# Guards the main branch: blocks a git push that targets it. Changes get there only by a pull request.

input=$(cat)
command=$(jq -er '.tool_input.command // ""' <<<"$input") || { echo "Blocked: cannot read the hook input." >&2; exit 2; }
cd "$(jq -r '.cwd // "."' <<<"$input")" 2>/dev/null

block() {
  echo "Blocked: this pushes to main. Push a branch and open a pull request instead." >&2
  exit 2
}

git_options='([[:space:]]+(-[Cc][[:space:]]+[^[:space:]]+|--[^[:space:]]+))*'
push="^[[:space:]]*([A-Za-z_]+=[^[:space:]]*[[:space:]]+)*(sudo[[:space:]]+)?git${git_options}[[:space:]]+push([[:space:]]+(.*))?$"
new_branch='^[[:space:]]*git[[:space:]]+(checkout|switch)[[:space:]]+-[bBcC][[:space:]]+([^[:space:]]+)'
old_branch='^[[:space:]]*git[[:space:]]+(checkout|switch)[[:space:]]+([^[:space:]]+)[[:space:]]*$'
folder='^[[:space:]]*cd[[:space:]]+([^[:space:]]+)'
git_folder='git[[:space:]]+-C[[:space:]]+([^[:space:]]+)'

# The branch that an earlier part of the command switches to.
switched_branch=""

check_push() {
  local part=$1 arguments=$2 branch=$switched_branch git_path=.
  local words=() word target

  [[ "$part" =~ $git_folder ]] && git_path=${BASH_REMATCH[1]}
  [[ -z "$branch" ]] && branch=$(git -C "$git_path" branch --show-current 2>/dev/null)

  read -ra words <<<"$arguments"
  local names=()

  for word in "${words[@]}"; do
    case "$word" in
      --all | --mirror | --branches) block ;;
      -* | [0-9]*\>* | \>*) ;;
      *) names+=("$word") ;;
    esac
  done

  # Without a branch name git pushes the current one. The first name is the remote.
  [[ ${#names[@]} -lt 2 && "$branch" == main ]] && block

  for word in "${names[@]:1}"; do
    target=${word##*:}
    target=${target#+}
    target=${target#refs/heads/}

    [[ "$target" == main ]] && block
    [[ "$target" =~ ^(HEAD|@)$ && "$branch" == main ]] && block
  done
}

while IFS= read -r part; do
  if [[ "$part" =~ $folder ]]; then
    cd "${BASH_REMATCH[1]}" 2>/dev/null
  elif [[ "$part" =~ $new_branch ]]; then
    switched_branch=${BASH_REMATCH[2]}
  elif [[ "$part" =~ $old_branch ]] && git show-ref --quiet --verify "refs/heads/${BASH_REMATCH[2]}"; then
    switched_branch=${BASH_REMATCH[2]}
  elif [[ "$part" =~ $push ]]; then
    check_push "$part" "${BASH_REMATCH[6]}"
  fi
done < <(tr -d "\"'" <<<"$command" | tr ';&|()`' '\n')

exit 0
