# Agent instructions

## Aegis Development System 2.0 — Agent reporting contract (owner-approved 2026-12-12)

All participating agents (Claude, Antigravity, Codex, ChatGPT/Aegis and others) must report meaningful execution checkpoints both in their session and in the existing canonical GitHub issue or pull request. GitHub is the durable source of execution state and evidence; explicit owner decisions retain authority over scope and approvals.

- Before editing, reconcile current GitHub receipts, exact branch heads, canonical queue and exclusive writer ownership. Prefer newer verified evidence over stale session context; resolve conflicts explicitly.
- Report task claims, meaningful implementation checkpoints, actionable defects, genuine blockers, approval requests, qualification results and ownership release. Include agent/session and lane, task ID, status, exact branch/commit/PR, delivered changes, tests and acceptance boundaries, unverified items, blocker owner, required decisions, next eligible action and lease status.
- Link existing evidence rather than duplicating logs. Keep reports concise; no heartbeat comments, per-command reports, unchanged-status repetition, competing queues or idle polling. Batch related updates.
- Keep secrets, credentials, private user data and sensitive local configuration out of reports. Use appropriately restricted evidence links; distinguish local-only artifacts from accessible GitHub evidence.
- Update the existing canonical queue at completion or blockage. Release writer ownership only when actually released. A report, merge or test pass does not waive independent acceptance, production authorization or release gates.
- If GitHub reporting fails, preserve the receipt locally and explicitly report the failure in-session; do not claim publication. This contract establishes durable communication, not automatic notifications, new scheduler permissions or deployment authority.
