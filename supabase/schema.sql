-- ============================================================
-- JT PROPERTY RENTALS — SUPABASE SCHEMA
-- Run this whole file in Supabase Dashboard -> SQL Editor -> New query
-- ============================================================

-- Extensions
create extension if not exists "uuid-ossp";

-- ------------------------------------------------------------
-- ENUM TYPES
-- ------------------------------------------------------------
do $$ begin
  create type property_status as enum ('draft', 'published', 'hidden', 'pending_review');
exception when duplicate_object then null; end $$;

do $$ begin
  create type media_type as enum ('image', 'video');
exception when duplicate_object then null; end $$;

do $$ begin
  create type application_status as enum ('new', 'reviewing', 'approved', 'rejected', 'contacted');
exception when duplicate_object then null; end $$;

-- ------------------------------------------------------------
-- PROPERTIES
-- ------------------------------------------------------------
create table if not exists properties (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  suburb text not null,
  city text not null default 'Pietermaritzburg',
  address text,
  property_type text not null default 'Room'
    check (property_type in ('Student Room','Shared Accommodation','Flat','Apartment','Student House','Cottage','Other')),
  monthly_rent numeric(10,2) not null,
  deposit numeric(10,2),
  bedrooms int default 1,
  bathrooms int default 1,
  available_date date,
  lease_period text,
  student_friendly boolean default true,
  furnished boolean default false,
  wifi_available boolean default false,
  parking_available boolean default false,
  water_included boolean default false,
  electricity_included boolean default false,
  security_features text,
  status property_status not null default 'draft',
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_properties_status_created on properties (status, created_at desc);
create index if not exists idx_properties_suburb on properties (suburb);

-- ------------------------------------------------------------
-- PROPERTY MEDIA
-- ------------------------------------------------------------
create table if not exists property_media (
  id uuid primary key default uuid_generate_v4(),
  property_id uuid not null references properties(id) on delete cascade,
  media_type media_type not null,
  media_url text not null,
  thumbnail_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_media_property on property_media (property_id, sort_order);

-- ------------------------------------------------------------
-- APPLICATIONS (student tenant applications)
-- ------------------------------------------------------------
create table if not exists applications (
  id uuid primary key default uuid_generate_v4(),
  property_id uuid references properties(id) on delete set null,
  full_name text not null,
  phone text not null,
  email text not null,
  id_or_passport text,
  institution text,
  course text,
  year_of_study text,
  student_number text,
  preferred_suburb text,
  monthly_budget numeric(10,2),
  move_in_date date,
  accommodation_preference text check (accommodation_preference in ('Single','Shared','Either')),
  furnished_preference text check (furnished_preference in ('Furnished','Unfurnished','Either')),
  supporting_document_url text,
  status application_status not null default 'new',
  created_at timestamptz not null default now()
);

create index if not exists idx_applications_status on applications (status, created_at desc);

-- ------------------------------------------------------------
-- ENQUIRIES
-- ------------------------------------------------------------
create table if not exists enquiries (
  id uuid primary key default uuid_generate_v4(),
  property_id uuid references properties(id) on delete set null,
  full_name text not null,
  phone text,
  email text,
  message text,
  created_at timestamptz not null default now()
);

create index if not exists idx_enquiries_created on enquiries (created_at desc);

-- ------------------------------------------------------------
-- LANDLORD SUBMISSIONS (properties submitted by landlords, always
-- created with status = pending_review, admin promotes to published)
-- Reuses the properties table + this extra contact info table.
-- ------------------------------------------------------------
create table if not exists landlord_submissions (
  id uuid primary key default uuid_generate_v4(),
  property_id uuid references properties(id) on delete cascade,
  owner_full_name text not null,
  owner_phone text not null,
  owner_email text not null,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- updated_at trigger for properties
-- ------------------------------------------------------------
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_properties_updated_at on properties;
create trigger trg_properties_updated_at
before update on properties
for each row execute function set_updated_at();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table properties enable row level security;
alter table property_media enable row level security;
alter table applications enable row level security;
alter table enquiries enable row level security;
alter table landlord_submissions enable row level security;

-- ---- PROPERTIES ----
-- Public (anon + authenticated) can read only published properties
drop policy if exists "public read published properties" on properties;
create policy "public read published properties"
  on properties for select
  using (status = 'published');

-- Authenticated admin (any logged-in user — this app has a single admin
-- account) can do everything
drop policy if exists "admin full access properties" on properties;
create policy "admin full access properties"
  on properties for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ---- PROPERTY MEDIA ----
drop policy if exists "public read media of published properties" on property_media;
create policy "public read media of published properties"
  on property_media for select
  using (
    exists (
      select 1 from properties p
      where p.id = property_media.property_id
      and p.status = 'published'
    )
  );

drop policy if exists "admin full access media" on property_media;
create policy "admin full access media"
  on property_media for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ---- APPLICATIONS ----
-- Anyone (including anonymous visitors) can INSERT an application
drop policy if exists "anyone can submit application" on applications;
create policy "anyone can submit application"
  on applications for insert
  with check (true);

-- Only admin can read/update/delete applications
drop policy if exists "admin read applications" on applications;
create policy "admin read applications"
  on applications for select
  using (auth.role() = 'authenticated');

drop policy if exists "admin update applications" on applications;
create policy "admin update applications"
  on applications for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "admin delete applications" on applications;
create policy "admin delete applications"
  on applications for delete
  using (auth.role() = 'authenticated');

-- ---- ENQUIRIES ----
drop policy if exists "anyone can submit enquiry" on enquiries;
create policy "anyone can submit enquiry"
  on enquiries for insert
  with check (true);

drop policy if exists "admin read enquiries" on enquiries;
create policy "admin read enquiries"
  on enquiries for select
  using (auth.role() = 'authenticated');

drop policy if exists "admin delete enquiries" on enquiries;
create policy "admin delete enquiries"
  on enquiries for delete
  using (auth.role() = 'authenticated');

-- ---- LANDLORD SUBMISSIONS ----
drop policy if exists "anyone can submit landlord listing" on landlord_submissions;
create policy "anyone can submit landlord listing"
  on landlord_submissions for insert
  with check (true);

drop policy if exists "admin read landlord submissions" on landlord_submissions;
create policy "admin read landlord submissions"
  on landlord_submissions for select
  using (auth.role() = 'authenticated');

-- Landlord submissions also need to insert a matching "properties" row
-- with status pending_review. That insert goes through the standard
-- "public" role, so we add a narrow, separate insert policy for it:
drop policy if exists "public can submit pending property" on properties;
create policy "public can submit pending property"
  on properties for insert
  with check (status = 'pending_review');

-- Same idea for media attached to a landlord's own new submission —
-- allow insert only when the parent property is still pending_review
-- (keeps public write access narrowly scoped).
drop policy if exists "public can attach media to pending property" on property_media;
create policy "public can attach media to pending property"
  on property_media for insert
  with check (
    exists (
      select 1 from properties p
      where p.id = property_media.property_id
      and p.status = 'pending_review'
    )
  );

-- ============================================================
-- STORAGE BUCKET
-- Run this section too — creates the public bucket for property media.
-- ============================================================
insert into storage.buckets (id, name, public)
values ('property-media', 'property-media', true)
on conflict (id) do nothing;

-- Public can view files (bucket is public, but policy still required
-- for the storage.objects table)
drop policy if exists "public read property media files" on storage.objects;
create policy "public read property media files"
  on storage.objects for select
  using (bucket_id = 'property-media');

-- Anyone can upload (needed so landlords can attach photos/videos to
-- their pending submission from the public form). Admin uploads use
-- the same authenticated session.
drop policy if exists "anyone can upload property media files" on storage.objects;
create policy "anyone can upload property media files"
  on storage.objects for insert
  with check (bucket_id = 'property-media');

drop policy if exists "admin manage property media files" on storage.objects;
create policy "admin manage property media files"
  on storage.objects for update using (bucket_id = 'property-media' and auth.role() = 'authenticated');

drop policy if exists "admin delete property media files" on storage.objects;
create policy "admin delete property media files"
  on storage.objects for delete using (bucket_id = 'property-media' and auth.role() = 'authenticated');

-- ============================================================
-- DEMO DATA (clearly marked is_demo = true — safe to delete any time)
-- ============================================================
insert into properties
  (title, description, suburb, property_type, monthly_rent, deposit, bedrooms, bathrooms,
   available_date, lease_period, student_friendly, furnished, wifi_available, parking_available,
   water_included, electricity_included, status, is_demo)
values
  ('2-Bedroom Student Apartment', 'Comfortable student accommodation in a convenient Pietermaritzburg location, close to transport and everyday amenities.',
   'Scottsville', 'Apartment', 6500, 6500, 2, 1, '2027-01-01', '12 months', true, false, true, true, false, false, 'published', true),
  ('Student Room', 'A simple, affordable student room with a shared kitchen, close to campus.',
   'Scottsville', 'Student Room', 3500, 3500, 1, 1, null, '12 months', true, false, true, false, false, false, 'published', true),
  ('Student House', 'Private room in a secure, quiet student house with shared facilities and parking.',
   'Hayfields', 'Student House', 4800, 4800, 1, 1, null, '12 months', true, false, false, true, false, false, 'published', true)
on conflict do nothing;
