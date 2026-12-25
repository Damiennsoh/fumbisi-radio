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

-- =====================================================================
-- 9. Website Audience Analytics (free, first-party)
-- Logs anonymous page views and exposes admin-only aggregation helpers.
-- No IP addresses are stored. Country/region/city are read from Vercel's
-- free request headers (x-vercel-ip-*). This whole section is safe to
-- re-run and can be pasted on its own into the Supabase SQL editor.
-- =====================================================================

create table if not exists public.page_views (
  id bigint generated always as identity primary key,
  path text not null default '/',
  referrer text,
  source text,
  country text,
  region text,
  city text,
  device text,
  browser text,
  os text,
  visitor_id text,
  session_id text,
  created_at timestamptz not null default now()
);

create index if not exists page_views_created_at_idx on public.page_views (created_at desc);
create index if not exists page_views_path_idx on public.page_views (path);
create index if not exists page_views_visitor_idx on public.page_views (visitor_id);

alter table public.page_views enable row level security;

do $$
begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'page_views' and policyname = 'Public insert page_views') then
    create policy "Public insert page_views" on public.page_views for insert with check (true);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'page_views' and policyname = 'Admin read page_views') then
    create policy "Admin read page_views" on public.page_views for select using (auth.role() = 'authenticated');
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'page_views' and policyname = 'Admin manage page_views') then
    create policy "Admin manage page_views" on public.page_views for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
  end if;
end $$;

-- Aggregation helpers (read-only, run as the caller and respect RLS).
create or replace function public.analytics_overview(days int default 30)
returns table (total_views bigint, unique_visitors bigint, returning_visitors bigint, countries bigint)
language sql stable
as $$
  with period as (
    select * from public.page_views
    where created_at >= now() - (days * interval '1 day')
  )
  select
    (select count(*) from period)::bigint as total_views,
    (select count(distinct visitor_id) from period)::bigint as unique_visitors,
    (select count(*) from (
        select visitor_id from period
        where visitor_id is not null
        group by visitor_id
        having count(distinct date_trunc('day', created_at)) > 1
    ) r)::bigint as returning_visitors,
    (select count(distinct country) from period where country is not null and country <> '')::bigint as countries;
$$;

create or replace function public.analytics_daily(days int default 30)
returns table (day date, views bigint, visitors bigint)
language sql stable
as $$
  select date_trunc('day', pv.created_at)::date as day,
         count(*)::bigint as views,
         count(distinct pv.visitor_id)::bigint as visitors
  from public.page_views pv
  where pv.created_at >= now() - (days * interval '1 day')
  group by 1
  order by 1;
$$;

create or replace function public.analytics_by_country(days int default 30, max_rows int default 12)
returns table (country text, views bigint, visitors bigint)
language sql stable
as $$
  select coalesce(nullif(pv.country, ''), 'Unknown') as country,
         count(*)::bigint as views,
         count(distinct pv.visitor_id)::bigint as visitors
  from public.page_views pv
  where pv.created_at >= now() - (days * interval '1 day')
  group by 1
  order by views desc
  limit max_rows;
$$;

create or replace function public.analytics_top_pages(days int default 30, max_rows int default 10)
returns table (path text, views bigint, visitors bigint)
language sql stable
as $$
  select pv.path,
         count(*)::bigint as views,
         count(distinct pv.visitor_id)::bigint as visitors
  from public.page_views pv
  where pv.created_at >= now() - (days * interval '1 day')
  group by pv.path
  order by views desc
  limit max_rows;
$$;

create or replace function public.analytics_by_device(days int default 30)
returns table (device text, views bigint)
language sql stable
as $$
  select coalesce(nullif(pv.device, ''), 'Unknown') as device,
         count(*)::bigint as views
  from public.page_views pv
  where pv.created_at >= now() - (days * interval '1 day')
  group by 1
  order by views desc;
$$;

create or replace function public.analytics_by_source(days int default 30, max_rows int default 8)
returns table (source text, views bigint)
language sql stable
as $$
  select coalesce(nullif(pv.source, ''), 'Direct') as source,
         count(*)::bigint as views
  from public.page_views pv
  where pv.created_at >= now() - (days * interval '1 day')
  group by 1
  order by views desc
  limit max_rows;
$$;

create or replace function public.analytics_realtime(minutes int default 5)
returns table (active_visitors bigint)
language sql stable
as $$
  select count(distinct pv.visitor_id)::bigint as active_visitors
  from public.page_views pv
  where pv.created_at >= now() - (minutes * interval '1 minute');
$$;

-- Optional manual retention prune (keeps storage well within the free tier).
create or replace function public.prune_page_views(keep_days int default 180)
returns void
language sql
as $$
  delete from public.page_views where created_at < now() - (keep_days * interval '1 day');
$$;

-- Only signed-in administrators may call the aggregation helpers.
revoke all on function public.analytics_overview(int) from public, anon;
revoke all on function public.analytics_daily(int) from public, anon;
revoke all on function public.analytics_by_country(int, int) from public, anon;
revoke all on function public.analytics_top_pages(int, int) from public, anon;
revoke all on function public.analytics_by_device(int) from public, anon;
revoke all on function public.analytics_by_source(int, int) from public, anon;
revoke all on function public.analytics_realtime(int) from public, anon;

grant execute on function public.analytics_overview(int) to authenticated;
grant execute on function public.analytics_daily(int) to authenticated;
grant execute on function public.analytics_by_country(int, int) to authenticated;
grant execute on function public.analytics_top_pages(int, int) to authenticated;
grant execute on function public.analytics_by_device(int) to authenticated;
grant execute on function public.analytics_by_source(int, int) to authenticated;
grant execute on function public.analytics_realtime(int) to authenticated;
grant execute on function public.prune_page_views(int) to authenticated;

-- =====================================================================
-- 10. Reader Comments (auto-published, admin-moderated)
-- Readers may post a comment on any published story; comments appear
-- immediately and administrators can delete them. Length limits on the
-- table act as the first line of defence against spam. Safe to re-run.
-- =====================================================================

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  news_id uuid not null references public.news(id) on delete cascade,
  name text not null default 'Anonymous' check (char_length(name) <= 80),
  body text not null check (char_length(body) between 2 and 2000),
  created_at timestamptz not null default now()
);

create index if not exists comments_news_idx on public.comments (news_id, created_at asc);
create index if not exists comments_created_idx on public.comments (created_at desc);

alter table public.comments enable row level security;

do $$
begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'comments' and policyname = 'Public read comments') then
    create policy "Public read comments" on public.comments for select using (true);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'comments' and policyname = 'Public insert comments') then
    create policy "Public insert comments" on public.comments for insert with check (true);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'comments' and policyname = 'Admin manage comments') then
    create policy "Admin manage comments" on public.comments for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
  end if;
end $$;
