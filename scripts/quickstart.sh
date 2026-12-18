#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="426"
SKILL_SLUG="prj-project-charter-scope-wbs"
REPO_URL="https://github.com/vbc-official/prj-project-charter-scope-wbs.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Business Objective" "The problem statement, strategic driver, and target business outcome in 2-4 sentences."
  printf '  - %s: %s\n' "Sponsor & Core Stakeholders" "Executive sponsor, project lead, and impacted functional teams."
  printf '  - %s: %s\n' "Constraints & Assumptions" "Fixed deadlines, budget caps, regulatory requirements, or resource limits."
  printf '  - %s: %s\n' "High-Level Deliverables" "Initial list of expected outputs, systems, or process changes."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] One-page Project Charter with business case, SMART metrics, constraints, and sponsor sign-off block."
  printf '%s\n' "2. [ ] In-Scope vs. Out-of-Scope boundary matrix reviewed by all functional leads."
  printf '%s\n' "3. [ ] Hierarchical WBS (Levels 1-3) adhering to the 100% Rule."
  printf '%s\n' "4. [ ] Milestone schedule with critical path dependencies and exit criteria."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
