# 00. Vision and scope

Product name: **TGB Multi-Platform Management (TGB MPM)**. First tenant and first brand: **Niharika All For One 2.0**.

## What this is
A multi-company, white-label business management platform owned and operated by **TGB** (the vendor). Companies (tenants) use it for their staff. v1 was a single-company Android app for Niharika Enterprises (service jobs, spare parts, role dashboards). v2 keeps every approved v1 feature and rebuilds UI/UX, auth, backend and data model from scratch.

## Parties
| Party | Role |
|---|---|
| TGB | Builds, hosts and sells the platform; has platform-level admins |
| Company (tenant) | Customer of TGB, e.g. Niharika Enterprises; owns its data |
| Brand | White-label identity of a company (name, logo, colours, domain, terminology, screens) |
| Staff users | Owner, Admin, Manager, Engineers, etc. of a company; use the staff apps |
| End customers | Customers of a company; **do not** use the staff apps, only the separate customer portal |

## Goals
1. Keep all v1 features (see `v1-reference/`, features **approved**, UI/UX **rejected**).
2. Multi-company with strict isolation, white-label brands, per-company modules, workflows and screens.
3. Offline-first on mobile for field/workshop engineers (poor network).
4. Hindi and English throughout.
5. Usable by non-technical staff: big targets, voice, photo-first, few steps, plus dense data views for office roles.
6. Run on TGB's own Docker/PostgreSQL 16 infrastructure.

## Non-goals (for now)
- Public consumer app. A separate public/customer website (React Native) is a different project.
- Windows/Mac desktop client (optional extra, later).
- Importing v1 Firestore data. v2 starts clean.
- Payment gateway integration (payouts are internal bookkeeping).

## Surfaces
| Surface | Tech | Users | Offline |
|---|---|---|---|
| Android app | Kotlin, Jetpack Compose, shared KMP data layer | all staff, mainly engineers | yes |
| Web admin | React UI over shared Kotlin logic (Kotlin/JS) | office roles, TGB admins | no |
| iOS app (later) | SwiftUI + shared KMP data layer | all staff | yes |
| Customer portal (separate repo) | React Native / web | end customers | no |
| Platform console (inside web admin) | React + TypeScript | TGB admins | no |

## Success criteria
- An engineer completes a job update with photo and parts in under a minute, offline, in Hindi.
- A second company is onboarded with its own brand and a different workflow without code changes.
- No cross-company data leakage (tested).
- Restore from backup tested.
