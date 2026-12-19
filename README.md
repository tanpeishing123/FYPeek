# FYPeek — Manuscript Review & Gatekeeper Sign-Off Prototype

A role-based prototype for AP1/AP2 thesis supervision, revision locking, Turnitin gatekeeping, digital sign-off, and cohort risk monitoring.

## Roles & Key Flows
- **Student:** Switch AP1/AP2 views, track consultation checklists, resolve review notes to unlock new draft uploads, toggle Turnitin check, and submit final thesis once 3/3 gates pass.
- **Supervisor:** Review incoming supervision requests, inspect submitted drafts, post revision notes (locking student uploads), sign off via an interactive mouse/touch signature pad, and manage supervisee logs.
- **Coordinator:** Monitor cohort standing, at-risk alerts, quota capacity, and final gate clearance counts.

## Quick Start
1. Clone the repository and open the project folder in VS Code.
2. Open `index.html` directly in a browser, or serve the folder with any local static server (e.g., VS Code Live Server).

## Demo Accounts
- **Student:** `24220647@siswa.um.edu.my`
- **Supervisor:** `azlan.zain@um.edu.my`
- **Coordinator:** `fyp.coord.fsktm@um.edu.my`

## Prototype Scope
- State runs in memory during the session (refreshing resets mock data).
- PDF inspection actions and Turnitin toggles are simulated for demo walkthroughs rather than backed by storage/API services.
