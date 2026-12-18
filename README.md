# Creating Clear Project Charters, Scope Boundaries, and WBS Milestones (Lập Project Charter, ranh giới phạm vi và cấu trúc phân rã WBS)

> **Category / Danh mục:** Operations, Projects & Leadership | **Repository:** `vbc-official/prj-project-charter-scope-wbs` | **License:** MIT

- **EN:** Drafts executive-ready project charters with explicit in-scope and out-of-scope boundaries, measurable success criteria, and a hierarchical Work Breakdown Structure (WBS) with milestone gates.
- **VI:** **Lập Project Charter, ranh giới phạm vi và cấu trúc phân rã WBS** - Soạn thảo Project Charter chuẩn điều hành với ranh giới trong-ngoài phạm vi rõ ràng, tiêu chí thành công đo lường được và cấu trúc WBS kèm các cổng cột mốc.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Creating Clear Project Charters, Scope Boundaries, and WBS Milestones** (**Lập Project Charter, ranh giới phạm vi và cấu trúc phân rã WBS**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Kicking off a cross-functional initiative that requires formal sponsor sign-off before committing engineering or operational budget.
- Resolving scope creep or stakeholder misalignment on an active project by re-baselining deliverables and exclusions.
- Translating a high-level business goal into a structured WBS with assignable work packages and milestone acceptance criteria.

**Sample Prompts (EN / VI):**
- *"Use `prj-project-charter-scope-wbs` to execute Creating Clear Project Charters, Scope Boundaries, and WBS Milestones for my current project."*
- *"Áp dụng skill `prj-project-charter-scope-wbs` (Lập Project Charter, ranh giới phạm vi và cấu trúc phân rã WBS) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Creating Clear Project Charters, Scope Boundaries, and WBS Milestones."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Explicit exclusions prevent scope creep: every charter must list what the project will NOT do alongside what it will deliver.
- Apply the 100% Rule to the WBS: the sum of child work packages must account for 100% of the defined scope without overlap or omission.
- Tie every milestone to an objective, verifiable exit criterion rather than a subjective status percentage.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Business Objective** | The problem statement, strategic driver, and target business outcome in 2-4 sentences. |
| **Sponsor & Core Stakeholders** | Executive sponsor, project lead, and impacted functional teams. |
| **Constraints & Assumptions** | Fixed deadlines, budget caps, regulatory requirements, or resource limits. |
| **High-Level Deliverables** | Initial list of expected outputs, systems, or process changes. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Business Objective": "<The problem statement, strategic driver, and tar>",
  "Sponsor & Core Stakeholders": "<Executive sponsor, project lead, and impacted fu>",
  "Constraints & Assumptions": "<Fixed deadlines, budget caps, regulatory require>",
  "High-Level Deliverables": "<Initial list of expected outputs, systems, or pr>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Define Business Case and Success Metrics
  - Write a concise problem statement quantifying the current baseline and cost of inaction.
  - Establish 2-4 SMART success metrics (baseline, target, measurement source, and evaluation date).

### Step 2: Establish Hard Scope Boundaries
  - List all committed deliverables with clear acceptance criteria in the In-Scope table.
  - Document explicit Out-of-Scope items, deferred Phase 2 candidates, and boundary assumptions to prevent silent expansion.

### Step 3: Decompose Scope into a Work Breakdown Structure
  - Break the project into Level 1 phases or workstreams, then decompose into Level 2 deliverables and Level 3 work packages.
  - Verify each leaf work package has a single owner, an effort estimate range, and clear upstream dependencies.

### Step 4: Sequence Milestones and Phase Gates
  - Map critical path dependencies and define 4-6 major milestone gates with target dates.
  - Specify the exact artifact or sign-off required to pass each milestone gate.

### Step 5: Secure Sponsor Sign-Off and Change Control Rules
  - Define the change request threshold (schedule, budget, or scope delta) that requires sponsor re-approval.
  - Circulate the one-page charter summary for formal sign-off before execution begins.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Work Package Sizing Rule: keep leaf WBS work packages between 8 and 80 hours of effort so progress is trackable weekly.
- Milestone Gate Formula: Milestone = Deliverable Artifact + Objective Acceptance Criterion + Approver Role.
- Scope Change Rule: no new work package enters the active WBS without either a timeline extension, budget increase, or an explicit trade-off removal.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Writing vague deliverables such as 'Improve onboarding' instead of 'Deploy self-serve onboarding checklist v1 with <10 min completion'.
- [!] Omitting an Out-of-Scope section, leaving stakeholders free to assume their pet features are included.
- [!] Building a WBS organized by team org chart rather than by deliverable, which hides cross-team integration work.

### Verification Checklist
- [ ] One-page Project Charter with business case, SMART metrics, constraints, and sponsor sign-off block.
- [ ] In-Scope vs. Out-of-Scope boundary matrix reviewed by all functional leads.
- [ ] Hierarchical WBS (Levels 1-3) adhering to the 100% Rule.
- [ ] Milestone schedule with critical path dependencies and exit criteria.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/prj-project-charter-scope-wbs.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\prj-project-charter-scope-wbs` (Windows) or `~/.gemini/config/plugins/prj-project-charter-scope-wbs` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/prj-project-charter-scope-wbs/` into `.agents/skills/prj-project-charter-scope-wbs` or `.claude/skills/prj-project-charter-scope-wbs`.

### Repository Layout / Cấu trúc tệp
```text
prj-project-charter-scope-wbs/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/prj-project-charter-scope-wbs/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
