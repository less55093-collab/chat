#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEFAULT_AGENTS_DIR="$HOME/.agents/skills"
TARGET_DIR="${AGENTS_SKILLS_DIR:-$DEFAULT_AGENTS_DIR}"
LAYOUT="flat"
DEDUPE="true"

usage() {
  cat <<'EOF'
Usage: bash scripts/install.sh [options]

Install or update the Chat universal skill suite into an Agent Skills directory,
and automatically archive duplicate copies that would cause double entries in UIs.

Options:
  --dir PATH             Target skills root (default: ~/.agents/skills)
  --layout flat|nested   'flat' installs top-level chat, work, chat-deep, chat-init, chat-explore (universal default);
                         'nested' installs everything under <dir>/chat/
  --no-dedupe            Skip archiving duplicate copies in ~/.codex/skills or alternate layouts
  -h, --help             Show this help message
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --dir)
      TARGET_DIR="$2"
      shift 2
      ;;
    --layout)
      LAYOUT="$2"
      shift 2
      ;;
    --no-dedupe)
      DEDUPE="false"
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      usage >&2
      exit 1
      ;;
  esac
done

if [[ "$LAYOUT" != "flat" && "$LAYOUT" != "nested" ]]; then
  echo "Error: --layout must be 'flat' or 'nested' (got '$LAYOUT')" >&2
  exit 1
fi

SUBSKILLS=(work chat-deep chat-init chat-explore)
ALL_SKILLS=(chat "${SUBSKILLS[@]}")
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"

# 1. Install core chat skill
mkdir -p "$TARGET_DIR/chat/references" "$TARGET_DIR/chat/agents"
cp "$REPO_DIR/SKILL.md" "$REPO_DIR/TASK_CAPSULE_SCHEMA.md" "$REPO_DIR/README.md" "$TARGET_DIR/chat/"
cp "$REPO_DIR"/references/*.md "$TARGET_DIR/chat/references/"
cp "$REPO_DIR/agents/openai.yaml" "$TARGET_DIR/chat/agents/openai.yaml"

# 2. Install companion skills in chosen layout & clean opposite layout inside TARGET_DIR
if [[ "$LAYOUT" == "flat" ]]; then
  for skill in "${SUBSKILLS[@]}"; do
    if [[ "$DEDUPE" == "true" && -d "$TARGET_DIR/chat/$skill" ]]; then
      rm -rf "$TARGET_DIR/chat/$skill"
    fi
    mkdir -p "$TARGET_DIR/$skill/agents"
    cp "$REPO_DIR/$skill/SKILL.md" "$TARGET_DIR/$skill/SKILL.md"
    cp "$REPO_DIR/$skill/agents/openai.yaml" "$TARGET_DIR/$skill/agents/openai.yaml"
  done
else
  for skill in "${SUBSKILLS[@]}"; do
    if [[ "$DEDUPE" == "true" && -d "$TARGET_DIR/$skill" ]]; then
      rm -rf "$TARGET_DIR/$skill"
    fi
    mkdir -p "$TARGET_DIR/chat/$skill/agents"
    cp "$REPO_DIR/$skill/SKILL.md" "$TARGET_DIR/chat/$skill/SKILL.md"
    cp "$REPO_DIR/$skill/agents/openai.yaml" "$TARGET_DIR/chat/$skill/agents/openai.yaml"
  done
fi

# 3. Cross-root deduplication: clients like Codex scan BOTH ~/.agents/skills and ~/.codex/skills.
#    When installing to ~/.agents/skills, archive any duplicate copies in ~/.codex/skills so UIs show each skill once.
CODEX_SKILLS_DIR="${CODEX_HOME:-$HOME/.codex}/skills"
REAL_TARGET="$(cd "$TARGET_DIR" && pwd)"
REAL_DEFAULT="$(mkdir -p "$DEFAULT_AGENTS_DIR" && cd "$DEFAULT_AGENTS_DIR" && pwd)"

if [[ "$DEDUPE" == "true" && "$REAL_TARGET" == "$REAL_DEFAULT" && -d "$CODEX_SKILLS_DIR" ]]; then
  REAL_CODEX="$(cd "$CODEX_SKILLS_DIR" && pwd)"
  if [[ "$REAL_CODEX" != "$REAL_TARGET" ]]; then
    BACKUP_DIR="${CODEX_HOME:-$HOME/.codex}/skill-backups/dedup-$TIMESTAMP"
    MOVED_ANY="false"
    for skill in "${ALL_SKILLS[@]}"; do
      if [[ -e "$CODEX_SKILLS_DIR/$skill" || -L "$CODEX_SKILLS_DIR/$skill" ]]; then
        mkdir -p "$BACKUP_DIR"
        mv "$CODEX_SKILLS_DIR/$skill" "$BACKUP_DIR/$skill"
        MOVED_ANY="true"
      fi
    done
    if [[ "$MOVED_ANY" == "true" ]]; then
      echo "Archived duplicate copies from $CODEX_SKILLS_DIR -> $BACKUP_DIR"
    fi
  fi
fi

echo "Installed Chat skill suite ($LAYOUT layout) -> $TARGET_DIR"
