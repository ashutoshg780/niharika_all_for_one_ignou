# Docs index

**Overview**
- [architecture.md](architecture.md) - structure, auth/session flow, roles
- [screens.md](screens.md) - every Activity: purpose, exact behaviour, data read and written, status, and the navigation map
- [data-model.md](data-model.md) - every Firestore collection, field, document id format, the Storage paths, the phone session and a relations diagram

**Roles, flows, requirements**
- [three-lifecycles.md](three-lifecycles.md) - **start here**: (A) the three service cycles of a pump job and how much of each the app covers, (B) how one job moves through the app screen by screen with every form field, (C) the stock cycle, (D) the user cycle, (E) the faults found in the code, (F) what is not built
- [role-wise-screens.md](role-wise-screens.md) - for each role: every screen it can reach, every button, field, dialog and long-press, and what each does
- [roles-and-lifecycles.md](roles-and-lifecycles.md) - per-role lifecycle, access matrix, fetches/writes, job and spare-parts lifecycles
- [use-cases.md](use-cases.md) - actors, use case catalogue, role map
- [requirements.md](requirements.md) - requirements, fetch summary, open issues

**Diagrams**
- [dfd.md](dfd.md) - data flow diagrams (context, level 1, per-role level 2)
- [diagrams.md](diagrams.md) - ER, component, navigation, workflows, sequences, class, deployment, activity

**Engineering**
- [security.md](security.md) - findings, target design, sample Firestore rules
- [testing.md](testing.md) - test plan and role test matrix
- [deployment.md](deployment.md) - Firebase setup, build, release
- [development.md](development.md) - known issues / tech debt
- [glossary-and-contributing.md](glossary-and-contributing.md) - terms, conventions, roadmap
