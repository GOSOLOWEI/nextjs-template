---
schema_version: "9.6"
project: next-shadcn-admin-dashboard
created: 2026-06-26
updated: 2026-06-26
stage: init
path: Hotfix
tech_stack:
  runtime: node
  framework: next.js 16 (app router)
  language: typescript 5.9
  styling: tailwindcss v4
  ui: shadcn/ui + radix-ui
  state: zustand
  forms: react-hook-form + zod
  tables: "@tanstack/react-table"
  linting: biome 2.5
  package_manager: npm
test_cmd: "N/A (no test framework configured)"
build_cmd: "npm run build"
lint_cmd: "npm run check"
format_cmd: "npm run check:fix"
dev_cmd: "npm run dev"
platform_features:
  cc_version: "2.1.159"
  goal_supported: true
  batch_supported: true
  background_supported: true
  cross_session_memory: "claude-mem@thedotmack v13.8.0"
  codex: "v1.0.4"
  codegraph: false
plugins:
  claude-mem: "13.8.0"
  codex: "1.0.4"
  superpowers: "6.0.3"
  feature-dev: enabled
  code-review: enabled
  commit-commands: enabled
  frontend-design: enabled
  security-guidance: enabled
  context7: enabled
hooks:
  - session-start
  - pre-bash-guard
  - index-updater
  - subagent-retry
  - delivery-gate
  - pace-continuator
  - permission-retry
  - compact-snapshot
  - compact-restore
  - state-audit
counts:
  tasks_total: 0
  tasks_done: 0
  bugs_found: 0
  bugs_fixed: 0
pointers:
  latest_progress: ""
  latest_lesson: ""
  latest_review: ""
lessons_topics: []
---
