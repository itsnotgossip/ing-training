#!/bin/bash
# Runs when a Claude Code session starts in this project.
# 1. Makes Node.js (npm) findable if it is installed in ~/.local/node.
# 2. Pulls the latest changes from GitHub (fast-forward only, never forces).
# 3. Tells Claude what happened, and which preview servers are already running.
# Plain text printed here is given to Claude as context.

cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0

if ! command -v npm >/dev/null 2>&1 && [ -x "$HOME/.local/node/bin/npm" ]; then
  export PATH="$HOME/.local/node/bin:$PATH"
  [ -n "$CLAUDE_ENV_FILE" ] && echo "export PATH=\"$HOME/.local/node/bin:\$PATH\"" >> "$CLAUDE_ENV_FILE"
fi

echo "== Session start (automatic) =="
pull_output=$(GIT_TERMINAL_PROMPT=0 git pull --ff-only 2>&1)
if [ $? -eq 0 ]; then
  echo "git pull succeeded: $pull_output"
else
  echo "git pull FAILED. Do not try to force anything. Explain plainly to the user. Output:"
  echo "$pull_output"
fi
changes=$(git status --porcelain)
[ -n "$changes" ] && echo "Note: there are uncommitted local changes:" && echo "$changes"

running=""
lsof -iTCP:3002 -sTCP:LISTEN >/dev/null 2>&1 && running="$running main website (http://localhost:3002);"
lsof -iTCP:3000 -sTCP:LISTEN >/dev/null 2>&1 && running="$running training hub (http://localhost:3000);"
echo "Preview servers already running: ${running:-none}"
command -v npm >/dev/null 2>&1 || echo "Warning: npm was not found, so preview servers cannot start. Tell the user plainly and suggest checking with Graham."
echo "Follow 'At the start of every session' in CLAUDE.md."
exit 0
