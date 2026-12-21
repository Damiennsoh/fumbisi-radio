-- Fumbisi Community Radio (99.7 FM) - Supabase Schema & Seed
-- Run this in your Supabase SQL Editor

create extension if not exists "pgcrypto";

-- 1. Site Settings (single row id = 1)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  station_name text not null default 'Fumbisi Community Radio',
  station_frequency text not null default '99.7 FM',
  tagline text not null default 'The Voice of Builsa South',
  hero_badge text not null default 'LIVE ON AIR • 99.7 FM',
  hero_title text not null default 'The Voice of Builsa South',
  hero_subtitle text not null default 'Broadcasting news, culture, agriculture, and community updates from the heart of Fumbisi to the entire Upper East Region.',
  hero_image_url text not null default '',
  footer_description text not null default 'The Voice of Builsa South. Broadcasting news, culture, and community updates to the Upper East Region.',
  contact_email text not null default 'radiofumbisinews@gmail.com',
  contact_phone text not null default '+233 50 097 3366',
  address text not null default 'Fumbisi, Same Building Naa Gamni Oil.Co. Ltd.',
  facebook_url text not null default '',
  twitter_url text not null default '',
  youtube_url text not null default '',
  updated_at timestamptz not null default now()
);

insert into public.site_settings (
  id, station_name, station_frequency, tagline, hero_badge, hero_title, hero_subtitle,
  footer_description, contact_email, contact_phone, address
) values (
  1,
  'Fumbisi Community Radio',
  '99.7 FM',
  'The Voice of Builsa South',
  'LIVE ON AIR • 99.7 FM',
  'The Voice of Builsa South',
  'Broadcasting news, culture, agriculture, and community updates from the heart of Fumbisi to the entire Upper East Region.',
  'The Voice of Builsa South. Broadcasting news, culture, and community updates to the Upper East Region.',
  'radiofumbisinews@gmail.com',
  '+233 50 097 3366',
  'Fumbisi, Same Building Naa Gamni Oil.Co. Ltd.'
) on conflict (id) do nothing;

-- 2. News Articles
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text not null default 'Community',
  excerpt text not null default '',
  content text not null default '',
  image_url text not null default '',
  author text not null default 'Station Admin',
  featured_on_home boolean not null default false,
  published boolean not null default true,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- 3. Program Schedule
create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  day_of_week text not null,
  start_time text not null,
  end_time text not null,
  title text not null,
  presenter text not null,
  description text not null default '',
  sort_order integer not null default 0,
  is_placeholder boolean not null default false,
  created_at timestamptz not null default now()
);

-- 4. Hosted Video Links
create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  youtube_url text not null default '',
  youtube_id text not null default '',
  video_url text not null default '',
  thumbnail_url text not null default '',
  description text not null default '',
  featured_on_home boolean not null default false,
  is_placeholder boolean not null default false,
  created_at timestamptz not null default now()
);

-- 5. Audio Archive
create table if not exists public.audios (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Show Highlight',
  audio_url text not null,
  duration text not null default '',
  description text not null default '',
  is_placeholder boolean not null default false,
  created_at timestamptz not null default now()
);

-- 6. Presenters
create table if not exists public.presenters (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  show_name text not null,
  bio text not null default '',
  image_url text not null default '',
  sort_order integer not null default 0,
  is_placeholder boolean not null default false,
  created_at timestamptz not null default now()
);

-- 7. Contact & Advertise Messages
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null default '',
  message text not null,
  type text not null default 'contact',
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.site_settings enable row level security;
alter table public.news enable row level security;
alter table public.programs enable row level security;
alter table public.videos enable row level security;
alter table public.audios enable row level security;
alter table public.presenters enable row level security;
alter table public.messages enable row level security;

-- Public Read Policies
create policy "Public read site_settings" on public.site_settings for select using (true);
create policy "Public read published news" on public.news for select using (published = true or auth.role() = 'authenticated');
create policy "Public read programs" on public.programs for select using (true);
create policy "Public read videos" on public.videos for select using (true);
create policy "Public read audios" on public.audios for select using (true);
create policy "Public read presenters" on public.presenters for select using (true);

-- Public Insert Policy for Contact/Advertise Messages
create policy "Public insert messages" on public.messages for insert with check (true);

-- Authenticated Admin Full Access Policies
create policy "Admin manage site_settings" on public.site_settings for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin manage news" on public.news for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin manage programs" on public.programs for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin manage videos" on public.videos for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin manage audios" on public.audios for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin manage presenters" on public.presenters for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin manage messages" on public.messages for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- Storage bucket for images and audio uploads
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "Public read media" on storage.objects for select using (bucket_id = 'media');
create policy "Admin upload media" on storage.objects for insert with check (bucket_id = 'media' and auth.role() = 'authenticated');
create policy "Admin update media" on storage.objects for update using (bucket_id = 'media' and auth.role() = 'authenticated');
create policy "Admin delete media" on storage.objects for delete using (bucket_id = 'media' and auth.role() = 'authenticated');
