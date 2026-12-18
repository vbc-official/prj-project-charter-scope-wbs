#!/usr/bin/env python3
"""Python runner and input validator for prj-project-charter-scope-wbs."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "426",
  "slug": "prj-project-charter-scope-wbs",
  "title": "Creating Clear Project Charters, Scope Boundaries, and WBS Milestones",
  "description": "Drafts executive-ready project charters with explicit in-scope and out-of-scope boundaries, measurable success criteria, and a hierarchical Work Breakdown Structure (WBS) with milestone gates.",
  "category": "Operations, Projects & Leadership",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Business Objective",
      "detail": "The problem statement, strategic driver, and target business outcome in 2-4 sentences."
    },
    {
      "field": "Sponsor & Core Stakeholders",
      "detail": "Executive sponsor, project lead, and impacted functional teams."
    },
    {
      "field": "Constraints & Assumptions",
      "detail": "Fixed deadlines, budget caps, regulatory requirements, or resource limits."
    },
    {
      "field": "High-Level Deliverables",
      "detail": "Initial list of expected outputs, systems, or process changes."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Define Business Case and Success Metrics",
      "actions": [
        "Write a concise problem statement quantifying the current baseline and cost of inaction.",
        "Establish 2-4 SMART success metrics (baseline, target, measurement source, and evaluation date)."
      ]
    },
    {
      "stepTitle": "Establish Hard Scope Boundaries",
      "actions": [
        "List all committed deliverables with clear acceptance criteria in the In-Scope table.",
        "Document explicit Out-of-Scope items, deferred Phase 2 candidates, and boundary assumptions to prevent silent expansion."
      ]
    },
    {
      "stepTitle": "Decompose Scope into a Work Breakdown Structure",
      "actions": [
        "Break the project into Level 1 phases or workstreams, then decompose into Level 2 deliverables and Level 3 work packages.",
        "Verify each leaf work package has a single owner, an effort estimate range, and clear upstream dependencies."
      ]
    },
    {
      "stepTitle": "Sequence Milestones and Phase Gates",
      "actions": [
        "Map critical path dependencies and define 4-6 major milestone gates with target dates.",
        "Specify the exact artifact or sign-off required to pass each milestone gate."
      ]
    },
    {
      "stepTitle": "Secure Sponsor Sign-Off and Change Control Rules",
      "actions": [
        "Define the change request threshold (schedule, budget, or scope delta) that requires sponsor re-approval.",
        "Circulate the one-page charter summary for formal sign-off before execution begins."
      ]
    }
  ],
  "rules": [
    "Work Package Sizing Rule: keep leaf WBS work packages between 8 and 80 hours of effort so progress is trackable weekly.",
    "Milestone Gate Formula: Milestone = Deliverable Artifact + Objective Acceptance Criterion + Approver Role.",
    "Scope Change Rule: no new work package enters the active WBS without either a timeline extension, budget increase, or an explicit trade-off removal."
  ],
  "pitfalls": [
    "Writing vague deliverables such as 'Improve onboarding' instead of 'Deploy self-serve onboarding checklist v1 with <10 min completion'.",
    "Omitting an Out-of-Scope section, leaving stakeholders free to assume their pet features are included.",
    "Building a WBS organized by team org chart rather than by deliverable, which hides cross-team integration work."
  ],
  "checklist": [
    "One-page Project Charter with business case, SMART metrics, constraints, and sponsor sign-off block.",
    "In-Scope vs. Out-of-Scope boundary matrix reviewed by all functional leads.",
    "Hierarchical WBS (Levels 1-3) adhering to the 100% Rule.",
    "Milestone schedule with critical path dependencies and exit criteria."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def export_markdown_report(payload: Dict[str, Any], out_path: Path) -> None:
    """Write a complete Markdown audit and checklist report to disk."""
    validation = validate_payload(payload)
    sections = [
        render_runbook(payload),
        "",
        "## Readiness Assessment",
        f"- Ready: {validation['ready']}",
        f"- Readiness Score: {validation['readinessPercent']}%",
        f"- Missing Fields: {', '.join(validation['missingFields']) or 'None'}",
        "",
        "## Key Rules & Guardrails",
    ]
    for rule in SKILL_SPEC["rules"]:
        sections.append(f"- {rule}")
    sections.append("")
    sections.append("## Common Pitfalls")
    for pitfall in SKILL_SPEC["pitfalls"]:
        sections.append(f"- {pitfall}")
    out_path.write_text("\n".join(sections) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
