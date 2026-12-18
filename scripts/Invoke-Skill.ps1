<#
.SYNOPSIS
PowerShell runner for standalone skill repository prj-project-charter-scope-wbs.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/prj-project-charter-scope-wbs'
)

$ErrorActionPreference = 'Stop'
$SkillId = '426'
$SkillSlug = 'prj-project-charter-scope-wbs'
$RepoUrl = 'https://github.com/vbc-official/prj-project-charter-scope-wbs.git'

$RequiredInputs = @(
    @{ Field = 'Business Objective'; Detail = 'The problem statement, strategic driver, and target business outcome in 2-4 sentences.' },
    @{ Field = 'Sponsor & Core Stakeholders'; Detail = 'Executive sponsor, project lead, and impacted functional teams.' },
    @{ Field = 'Constraints & Assumptions'; Detail = 'Fixed deadlines, budget caps, regulatory requirements, or resource limits.' },
    @{ Field = 'High-Level Deliverables'; Detail = 'Initial list of expected outputs, systems, or process changes.' }
)
$Checklist = @(
    'One-page Project Charter with business case, SMART metrics, constraints, and sponsor sign-off block.',
    'In-Scope vs. Out-of-Scope boundary matrix reviewed by all functional leads.',
    'Hierarchical WBS (Levels 1-3) adhering to the 100% Rule.',
    'Milestone schedule with critical path dependencies and exit criteria.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Creating Clear Project Charters, Scope Boundaries, and WBS Milestones'
            Category = 'Operations, Projects & Leadership'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
