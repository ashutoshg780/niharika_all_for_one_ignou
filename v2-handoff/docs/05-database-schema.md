# 05. PostgreSQL 16 schema (design, v0)

Naming: snake_case, plural tables, `id uuid` PKs (`gen_random_uuid()`), `timestamptz` in UTC, soft delete via `deleted_at`. Migrations: Flyway, two sets: `platform/` (once) and `tenant/` (per company schema).

## `platform` schema
```sql
create table platform.companies (
  id uuid primary key default gen_random_uuid(),
  short_id text unique not null,            -- used in schema name c_<short_id>
  legal_name text not null,
  status text not null default 'active',    -- active|suspended|archived
  time_zone text not null default 'Asia/Kolkata',
  created_at timestamptz not null default now()
);
create table platform.brands (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references platform.companies(id),
  display_name text not null, short_name text,
  theme jsonb not null default '{}',        -- colour/font tokens
  terminology jsonb not null default '{}',
  default_lang text not null default 'en', langs text[] not null default '{en,hi}',
  domain text unique, logo_path text,       -- web/<company_id>/...
  is_default boolean not null default false
);
create table platform.modules (
  key text primary key, name jsonb not null, depends_on text[] not null default '{}'
);
create table platform.company_modules (
  company_id uuid references platform.companies(id),
  brand_id uuid references platform.brands(id),   -- null = whole company
  module_key text references platform.modules(key),
  enabled boolean not null default true, settings jsonb not null default '{}'
);
create unique index company_modules_uq on platform.company_modules
  (company_id, coalesce(brand_id, '00000000-0000-0000-0000-000000000000'::uuid), module_key);
create table platform.identities (          -- login identity across companies
  id uuid primary key default gen_random_uuid(),
  phone text unique not null,               -- E.164
  email text, password_hash text not null,  -- Argon2id
  status text not null default 'active',
  failed_attempts int not null default 0, locked_until timestamptz,
  created_at timestamptz not null default now()
);
alter table platform.identities add column must_change_password boolean not null default false,
  add column mfa_secret_enc bytea, add column mfa_enabled boolean not null default false;
create table platform.recovery_codes (      -- email-code recovery and admin-issued temporary passwords
  id uuid primary key default gen_random_uuid(), identity_id uuid not null references platform.identities(id),
  kind text not null,                       -- email_code | temp_password
  code_hash text not null, expires_at timestamptz not null, used_at timestamptz,
  issued_by uuid, created_at timestamptz not null default now()
);
create table platform.memberships (
  identity_id uuid references platform.identities(id),
  company_id uuid references platform.companies(id),
  tenant_user_id uuid not null,             -- row in c_<id>.users
  primary key (identity_id, company_id)
);
create table platform.platform_admins (
  identity_id uuid primary key references platform.identities(id),
  role text not null                        -- tgb_superadmin | tgb_support
);
create table platform.refresh_tokens (
  id uuid primary key, identity_id uuid not null, company_id uuid,
  device_id text, token_hash text not null, expires_at timestamptz not null,
  revoked_at timestamptz, replaced_by uuid
);
create table platform.audit_log (id bigserial primary key, at timestamptz default now(),
  actor uuid, company_id uuid, action text, target text, detail jsonb);
```

## Tenant schema `c_<short_id>` (per company)
```sql
-- global monotonically increasing change sequence for sync
create sequence change_seq;

create table users (
  id uuid primary key default gen_random_uuid(),
  identity_id uuid not null,                -- platform.identities
  full_name text not null, email text, photo_path text,
  status text not null default 'draft',     -- draft|submitted|rejected|active|disabled
  approved_by uuid, approved_at timestamptz,
  fcm_token text, lang text default 'hi',
  version bigint not null default nextval('change_seq'), updated_at timestamptz default now(), deleted_at timestamptz
);
-- onboarding (create account -> upload documents -> verification)
create table user_document_types (key text primary key, label jsonb not null, required_for_roles text[] not null default '{}', -- empty = all roles
  required boolean not null default true, accept_mime text[] default '{image/jpeg,image/png,application/pdf}', sort int);
create table user_onboarding (user_id uuid primary key references users(id), requested_role_key text not null,
  attempts int not null default 0, submitted_at timestamptz, decided_by uuid, decided_at timestamptz,
  decision text,                             -- approved|rejected|changes_requested
  reason text);
create table user_documents (id uuid primary key default gen_random_uuid(), user_id uuid not null references users(id),
  type_key text not null references user_document_types(key), path text not null, mime text, size_bytes bigint,
  status text not null default 'uploaded',   -- uploaded|accepted|rejected
  reviewed_by uuid, reviewed_at timestamptz, review_note text, uploaded_at timestamptz default now(), deleted_at timestamptz);
create index on user_documents(user_id);
create table roles (id uuid primary key default gen_random_uuid(), key text unique not null,
  name jsonb not null, job_types text[] not null default '{}', is_admin boolean default false);
create table role_permissions (role_id uuid references roles(id), permission text, primary key(role_id, permission));
create table user_roles (user_id uuid references users(id), role_id uuid references roles(id), primary key(user_id, role_id));

create table customers (
  id uuid primary key default gen_random_uuid(), code text unique,
  name text not null, phone text, address text, customer_type text,
  custom jsonb not null default '{}', created_by uuid,
  version bigint not null default nextval('change_seq'), updated_at timestamptz default now(), deleted_at timestamptz
);

create table job_status_defs (key text primary key, label jsonb not null, counts_as text not null, is_terminal boolean default false, color text, sort int);
create table job_transitions (key text primary key, from_status text[] not null, to_status text not null references job_status_defs(key),
  allowed_roles text[] not null, requires jsonb default '{}', side_effects jsonb default '[]');
create table custom_field_defs (id uuid primary key default gen_random_uuid(), entity text, key text, type text, label jsonb,
  required boolean default false, options jsonb, role_visibility text[], sort int, unique(entity, key));
create table ui_layouts (id uuid primary key default gen_random_uuid(), role_key text, surface text, kind text, body jsonb, version int default 1);
create table counters (key text primary key, value bigint not null default 0);

create table jobs (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,                -- e.g. JID-000123
  customer_id uuid references customers(id),
  job_type text not null,                   -- field|workshop
  status text not null references job_status_defs(key),
  complaint_method text, complaint_text text, description text,
  make text, serial_number text, contract_no text, purchase_date date,
  warranty_status text, customer_type text, issues text[] default '{}',
  due_date date, completed_at timestamptz, completed_by uuid, payment numeric(12,2) default 0,
  custom jsonb not null default '{}',
  created_by uuid not null, created_at timestamptz default now(),
  version bigint not null default nextval('change_seq'), updated_at timestamptz default now(), deleted_at timestamptz
);
create index on jobs(status, updated_at desc);
create table job_assignments (id uuid primary key default gen_random_uuid(), job_id uuid references jobs(id),
  user_id uuid references users(id), assigned_by uuid, assigned_at timestamptz default now(), unassigned_at timestamptz,
  version bigint default nextval('change_seq'));
create index on job_assignments(user_id) where unassigned_at is null;
create table job_updates (                  -- append-only (v1 'updates')
  id uuid primary key,                      -- client-generated uuid (idempotent)
  job_id uuid references jobs(id), author_id uuid, author_role text,
  description text, issues text[], spare_parts_note text,
  next_day_repair boolean, need_another_engineer boolean, workshop_repair boolean,
  expense numeric(12,2), custom jsonb default '{}', created_at timestamptz not null,
  version bigint default nextval('change_seq')
);
create table job_media (id uuid primary key, job_id uuid references jobs(id), update_id uuid, kind text, -- photo|audio
  path text not null, mime text, size_bytes bigint, uploaded_by uuid, created_at timestamptz default now(), version bigint default nextval('change_seq'));
create table job_status_history (id bigserial primary key, job_id uuid, from_status text, to_status text, by_user uuid, at timestamptz default now(), reason text);

-- spare parts
create table parts (id uuid primary key default gen_random_uuid(), code text unique not null, name text not null, unit text,
  version bigint default nextval('change_seq'), updated_at timestamptz default now(), deleted_at timestamptz);
create table part_prices (id uuid primary key default gen_random_uuid(), part_id uuid references parts(id), price numeric(12,2) not null,
  valid_from timestamptz default now(), set_by uuid);               -- history = rows; current = latest
create table stock_movements (id uuid primary key, part_id uuid references parts(id), qty numeric(12,3) not null, -- +in / -out
  reason text not null,                     -- order_received|job_used|adjustment
  job_id uuid, order_id uuid, by_user uuid, at timestamptz default now(), version bigint default nextval('change_seq'));
create view stock_levels as select part_id, sum(qty) as on_hand from stock_movements group by part_id;
create table part_orders (id uuid primary key default gen_random_uuid(), code text unique, ordered_by uuid, status text, ordered_at timestamptz default now());
create table part_order_items (order_id uuid references part_orders(id), part_id uuid references parts(id), qty_ordered numeric, qty_received numeric default 0);
create table part_order_history (id bigserial primary key, order_id uuid, status text, by_user uuid, at timestamptz default now());
create table job_parts_used (id uuid primary key, job_id uuid references jobs(id), part_id uuid references parts(id),
  qty numeric(12,3) not null, used_by uuid, is_final boolean default false, version bigint default nextval('change_seq'));

-- billing
create table tax_profile (id int primary key default 1 check (id=1), gst_enabled boolean default false, gstin text, legal_name text,
  address text, state_code text, bill_prefix text, letterhead_header_path text, letterhead_footer_path text, signature_path text, terms text);
create table bills (id uuid primary key default gen_random_uuid(), job_id uuid references jobs(id), kind text default 'invoice', -- invoice|credit_note
  series text, fy text, number bigint, bill_no text unique,           -- gapless per series+fy, e.g. NE/25-26/0001
  status text, issued_at timestamptz, place_of_supply text, customer_gstin text,
  taxable_total numeric(12,2), cgst numeric(12,2), sgst numeric(12,2), igst numeric(12,2), round_off numeric(6,2), total numeric(12,2),
  ref_bill_id uuid, created_by uuid, version bigint default nextval('change_seq'));      -- issued rows immutable
create table bill_items (id uuid primary key default gen_random_uuid(), bill_id uuid references bills(id), description text, part_id uuid,
  hsn_sac text, qty numeric, unit_price numeric, discount numeric default 0, tax_rate numeric(5,2), amount numeric);

-- others
create table attendance (id uuid primary key, user_id uuid, day date, started_at timestamptz, ended_at timestamptz, start_loc jsonb, end_loc jsonb, unique(user_id, day));
create table payouts (id uuid primary key default gen_random_uuid(), user_id uuid, period daterange, amount numeric(12,2), status text, note text);
create table notifications (id uuid primary key default gen_random_uuid(), user_id uuid, kind text, payload jsonb, read_at timestamptz, created_at timestamptz default now());
create table op_log (op_id uuid primary key, user_id uuid, device_id text, applied_at timestamptz default now(), result jsonb);  -- idempotency for sync push
create table audit_log (id bigserial primary key, at timestamptz default now(), actor uuid, action text, target text, detail jsonb);
```
Add `updated_at` triggers and `version = nextval('change_seq')` triggers on every syncable table so any change advances the feed.

## Portal views (per tenant, schema `portal`)
```sql
create schema portal;
create view portal.job_status as
  select j.id, j.code, j.contract_no, c.name as customer_name, j.status, s.label as status_label,
         j.created_at, j.due_date, j.completed_at
  from jobs j join customers c on c.id=j.customer_id join job_status_defs s on s.key=j.status
  where j.deleted_at is null;                -- no costs, no staff names, no internal notes
grant usage on schema portal to portal_ro; grant select on all tables in schema portal to portal_ro;
```

## Notes
- v1 `Spare_Parts_Stock/master.stockList` is replaced by the movement ledger; on-hand is derived, so concurrent decrements cannot overwrite each other.
- v1 `assignedEngineer` string and `complaintType` clearing on completion are replaced by `job_assignments` and `job_type` plus status.
- Money in `numeric`, never float. Phone numbers stored E.164.
- Extensions: `pgcrypto` or built-in `gen_random_uuid`, `pg_trgm` for search.
- Treat this as a design draft; the first Phase 1 task is to validate and finalise it in Flyway migrations.
