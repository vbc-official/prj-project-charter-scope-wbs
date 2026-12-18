#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
