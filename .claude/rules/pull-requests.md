# Branches and pull requests

The branch name and the pull request title are identical: `<type>/<kebab-case-name>`.

| Type | Use for |
|---|---|
| `feat` | New functionality |
| `minor` | Small change or removal in existing behaviour, docs, rules or config |
| `fix` | Bug fix |

Example: `feat/staff-search-by-name`. The name says what was done, in a few words.

The pull request description follows `.github/pull_request_template.md`, with every section filled in:
- State only what really happened. A check that was not run goes under "Not tested".
- Keep it short.

Open a pull request only when the owner asks. The owner merges.
