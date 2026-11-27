# 09. User needs and product constraints

Deliberately **not** a visual design. How screens look, their layout and navigation are decided by the implementer. This file lists who uses the product and the constraints any design must satisfy.

## Users
| User | Typical context | Needs |
|---|---|---|
| Engineer (Field) | on the road at customer sites, mid-range Android phone, patchy network, non-technical, Hindi-first | see assigned jobs, contact customer, log updates with photos/voice, record parts, complete, work offline |
| Engineer (Workshop) | in the workshop, phone or shared device | same as field plus create jobs, parts bag |
| Manager | office and mobile | all jobs, create/assign/edit, statuses, parts and bills for a job, reminders, reports |
| Admin | office, desktop/web mostly | manager set plus prices, orders, customers, attendance, statistics, archives, mail |
| Owner | mobile and desktop | oversight, approvals, payouts, reports, settings |
| TGB admin / support | desktop | create companies/brands, toggle modules, support |

Devices: Android phones, desktops/laptops (web). iOS later.

## Language
- Hindi and English everywhere, switchable per user. Brand may set default.
- Server returns bilingual labels for configurable entities (statuses, roles, fields).
- Support Devanagari input and display, mixed-language text, Indian number/date formats.
- User-entered content stays in whatever language it was typed.

## Input constraints
- Users are non-technical: minimise typing; prefer choices, last-used values, scanning, voice and photos.
- Voice input in Hindi and English for free-text fields.
- Camera capture for job photos; audio notes allowed.
- Anything an engineer does in the field must work **offline** and sync later.
- Destructive or irreversible actions need confirmation and, where possible, undo.

## Role-appropriate density
- Field/workshop roles: few steps per task, clear status of each job, readable at arm's length.
- Office roles on web: efficient handling of large lists (filter, sort, search, export, bulk where safe).

## Accessibility and robustness
- Support system font scaling and common accessibility services.
- Do not rely on colour alone for status.
- Tolerate slow/interrupted network, low storage, low battery, interrupted uploads, backgrounding.
- Clear human error messages in the user's language; never raw exceptions.

## Feedback and trust
- Always show whether data is saved locally, synced, or failed.
- Show who changed what and when for job history.

## Functional scope reference
The approved feature set and per-role access are in `v1-reference/` (`roles-and-lifecycles.md`, `use-cases.md`, `requirements.md`). Stubs there (approvals, customer list, reports, payouts, attendance, start/end day, statistics, archives, warranty, mail) are in scope for v2 and must be fully specified with the owner before building.
