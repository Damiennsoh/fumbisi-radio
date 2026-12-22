-- Fumbisi Community Radio (99.7 FM) - Supabase Schema & Seed
-- Run this in your Supabase SQL Editor

create extension if not exists "pgcrypto";

-- 1. Site Settings (single row id = 1)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  station_name text not null default 'Radio Fumbisi',
  station_frequency text not null default '99.7 FM',
  tagline text not null default 'The Voice of Builsa South',
  hero_badge text not null default 'LIVE ON AIR • 99.7 FM',
  hero_title text not null default 'The Voice of Builsa South',
  hero_subtitle text not null default 'Broadcasting news, culture, agriculture, and community updates from the heart of Fumbisi to the entire Upper East Region.',
  hero_image_url text not null default '/images/hero-fumbisi.jpg',
  footer_description text not null default 'The Voice of Builsa South. Broadcasting news, culture, and community updates to the Upper East Region.',
  contact_email text not null default 'radiofumbisinews@gmail.com',
  contact_phone text not null default '+233 50 097 3366',
  address text not null default 'Fumbisi, Same Building Naa Gamni Oil.Co. Ltd.',
  facebook_url text not null default '',
  twitter_url text not null default '',
  youtube_url text not null default '',
  live_stream_url text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.site_settings add column if not exists live_stream_url text not null default '';

insert into public.site_settings (
  id, station_name, station_frequency, tagline, hero_badge, hero_title, hero_subtitle,
  footer_description, contact_email, contact_phone, address
) values (
  1,
  'Radio Fumbisi',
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

-- 2. News Categories
create table if not exists public.news_categories (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  slug text unique not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

insert into public.news_categories (name, slug, sort_order) values
  ('Local News', 'local-news', 1),
  ('Business', 'business', 2),
  ('Sports', 'sports', 3),
  ('Entertainment', 'entertainment', 4)
on conflict (slug) do nothing;

alter table public.news_categories enable row level security;
create policy "Public read news_categories" on public.news_categories for select using (true);
create policy "Admin manage news_categories" on public.news_categories for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- 3. News Articles
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text not null default 'Community',
  excerpt text not null default '',
  content text not null default '',
  image_url text not null default '',
  gallery_images jsonb not null default '[]'::jsonb,
  author text not null default 'Station Admin',
  featured_on_home boolean not null default false,
  published boolean not null default true,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

alter table public.news add column if not exists gallery_images jsonb not null default '[]'::jsonb;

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
  is_archived boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.videos add column if not exists is_archived boolean not null default false;

-- 5. Audio & Podcasts
create table if not exists public.audios (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Show Highlight',
  audio_url text not null,
  duration text not null default '',
  description text not null default '',
  is_placeholder boolean not null default false,
  is_archived boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.audios add column if not exists is_archived boolean not null default false;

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

-- 8. Initial Categorized News Seed (Local News, Business, Sports, Entertainment)
insert into public.news (title, slug, category, excerpt, content, image_url, author, featured_on_home, published, published_at) values
  ('Builsa South District Assembly Commissions New Classroom Block in Fumbisi', 'builsa-south-commissions-new-classroom-block-fumbisi', 'Local News', 'Students and teachers in Fumbisi welcome a newly completed six-unit classroom block aimed at reducing overcrowding and improving basic education.', 'The Builsa South District Assembly has officially handed over a six-unit classroom block with ancillary facilities in Fumbisi.', 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1000&q=80', 'Radio Fumbisi Newsdesk', true, true, '2026-12-20T09:00:00Z'),
  ('Health Directorate Launches Dry-Season Malaria & Maternal Outreach in Fumbisi', 'health-directorate-launches-malaria-maternal-outreach-fumbisi', 'Local News', 'Community health nurses are conducting mobile clinics and free screenings across Fumbisi, Gbedema, and Kanjarga.', 'The Builsa South Health Directorate has deployed mobile outreach teams to provide antenatal care and malaria testing.', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000&q=80', 'Amina Akankye', true, true, '2026-12-19T14:30:00Z'),
  ('Youth Agribusiness Cooperatives Expand Shea & Groundnut Processing in Builsa South', 'youth-agribusiness-cooperatives-expand-shea-groundnut-processing', 'Business', 'Local women and youth cooperatives adopt solar-assisted drying and value-added packaging to reach regional buyers.', 'Agribusiness groups in Fumbisi are transitioning from raw commodity sales to processed shea butter and groundnut paste.', 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1000&q=80', 'Business Desk', true, true, '2026-12-20T07:30:00Z'),
  ('Fumbisi United Advances to Upper East District Gala Semifinals', 'fumbisi-united-advances-upper-east-gala-semifinals', 'Sports', 'A dramatic second-half brace secures a 2-1 victory for Fumbisi United in front of a packed home crowd.', 'Fumbisi United thrilled home supporters with a disciplined second-half comeback.', 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1000&q=80', 'Sports Desk', true, true, '2026-12-20T16:00:00Z'),
  ('Builsa Cultural Drumming & Dance Night Lights Up Fumbisi', 'builsa-cultural-drumming-dance-night-fumbisi', 'Entertainment', 'Traditional ensembles and young spoken-word artists celebrate Builsa heritage at the end-of-year showcase.', 'Families and visitors gathered for an evening of talking drums, traditional dance, and storytelling.', 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1000&q=80', 'Entertainment Desk', true, true, '2026-12-19T20:00:00Z')
on conflict (slug) do nothing;
