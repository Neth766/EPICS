-- EPICS production-intelligence extension.
-- Apply after schema.sql in a PostgreSQL/Supabase database.

create table if not exists plant_sources (
  source_id bigserial primary key,
  citation text not null,
  source_url text,
  source_type varchar(50) not null default 'literature',
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists plant_evidence (
  evidence_id bigserial primary key,
  plant_id int not null references plants(plant_id) on delete cascade,
  claim_text text not null,
  evidence_level varchar(50) not null check (evidence_level in ('Traditional knowledge', 'Preclinical', 'Clinical evidence', 'Insufficient evidence')),
  source_id bigint references plant_sources(source_id) on delete set null,
  safety_note text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists plant_compounds (
  compound_id bigserial primary key,
  plant_id int not null references plants(plant_id) on delete cascade,
  compound_name varchar(255) not null,
  compound_class varchar(100),
  source_id bigint references plant_sources(source_id) on delete set null,
  unique(plant_id, compound_name)
);

create table if not exists model_registry (
  model_id bigserial primary key,
  model_name varchar(120) not null,
  model_version varchar(120) not null,
  purpose varchar(120) not null,
  validation_summary text not null,
  status varchar(30) not null default 'disabled' check (status in ('disabled', 'validation', 'active', 'retired')),
  deployed_at timestamptz,
  created_at timestamptz not null default now(),
  unique(model_name, model_version)
);

create table if not exists analysis_jobs (
  analysis_id uuid primary key default gen_random_uuid(),
  user_id uuid references users(user_id) on delete set null,
  image_sha256 char(64) not null,
  original_filename varchar(255),
  mime_type varchar(100) not null,
  model_id bigint references model_registry(model_id) on delete set null,
  status varchar(30) not null default 'received' check (status in ('received', 'processing', 'completed', 'rejected', 'failed')),
  result jsonb,
  error_code varchar(100),
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create table if not exists audit_events (
  audit_event_id bigserial primary key,
  user_id uuid references users(user_id) on delete set null,
  event_type varchar(120) not null,
  entity_type varchar(120),
  entity_id varchar(120),
  metadata jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_plant_evidence_plant on plant_evidence(plant_id);
create index if not exists idx_plant_compounds_plant on plant_compounds(plant_id);
create index if not exists idx_analysis_jobs_status_created on analysis_jobs(status, created_at desc);
create index if not exists idx_analysis_jobs_hash on analysis_jobs(image_sha256);
