---
name: publish-pr
description: Publishes the current changes of this repository as a pull request, after a search for secrets and a check in a clean clone. Use only when the owner explicitly asks to publish, push or open a pull request, never on your own initiative.
---

# Publish a pull request

Do only what the owner asked for. If a step fails, stop, push nothing and tell the owner.

## 1. Branch and commit

- The branch name and the title are the same and follow `.claude/rules/pull-requests.md`. If the current branch is `main` or its pull request is already merged, create a new branch from a fresh `origin/main`.
- Look at `git status --short` and stage only the files of this task, by name.

## 2. Search for secrets

The repository is public. Search the staged changes before the commit:

```sh
SECRETS='sk-ant-[A-Za-z0-9]|AGRO_INFO_(ANTHROPIC_KEY|IP_SALT)=[A-Za-z0-9]|gh[pousr]_[A-Za-z0-9]{20}|AKIA[0-9A-Z]{16}|BEGIN [A-Z ]*PRIVATE KEY|/(Users|home)/[A-Za-z]'
git diff --cached -G"$SECRETS" --name-only
git diff --cached --name-only | grep -E '(^|/)\.env|\.(sqlite3?|db|pem|key)'
```

Both must print nothing. The first prints only file names, so that a key never appears in the terminal: tell the owner the file and do not print the line. Then read the staged diff yourself for personal data that a pattern cannot find.

Commit in English, with the attribution lines that the session gives. Then search all commits that will be pushed, with their messages:

```sh
git fetch --quiet origin main
git log -G"$SECRETS" --name-only --format='commit %h' origin/main..HEAD
git log --format=%B origin/main..HEAD | grep -cE "$SECRETS"
```

The first must print nothing, the second 0.

Shell variables do not survive between commands: set `SECRETS` again.

## 3. Check in a clean clone

It has only what is committed, and no key.

```sh
CLONE=$(mktemp -d)/agro-info-ai
git clone --quiet . "$CLONE"
cd "$CLONE"
uv run --directory api ruff check && uv run --directory api ruff format --check
npm ci && npm run build && npm run typecheck
npm --prefix scripts/api-types ci && npm run generate:types && git diff --exit-code
npm test
```

The build goes before the typecheck: it creates the types that the typecheck needs.

Then start both servers without a key, on free ports (choose others if these are taken):

```sh
cd "$CLONE"
unset AGRO_INFO_ANTHROPIC_KEY AGRO_INFO_IP_SALT
uv run --directory api uvicorn --factory app.main:create_app --port 8021 & API_PID=$!
uv run --directory api uvicorn --factory app.mcp_server.main:create_app --port 8022 & MCP_PID=$!
sleep 5
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8021/openapi.json
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8022/mcp
kill $API_PID $MCP_PID
```

The first must print 200. The second prints an error status such as 405 or 406, because this is not an MCP request; 000 means that the server did not start.

If the chat changed, use the `check-chat` skill too.

## 4. Pull request

- Push the branch, never `main`: `git push -u origin HEAD`.
- Fill in every section of `.github/pull_request_template.md` in a temporary file outside the repository. Write only what really happened. What was not checked goes under "Not tested". End with the attribution lines that the session gives.
- `gh pr create --base main --title <branch name> --body-file <file>`.
- Give the owner the link.

## 5. Merge

Only when the owner says so: `gh pr merge <number> --merge`.
