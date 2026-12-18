import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
