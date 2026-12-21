-- Editable, clearly labeled starter records for Fumbisi Community Radio.
-- Sample schedules and presenter profiles are shown publicly with sample badges;
-- replace them with confirmed station information before broadcasting.
-- Sample news is explicitly labeled and can be edited or unpublished in Admin.
-- Audio and video stay as hidden coming-soon placeholders until real media is available.
-- Apply after schema.sql. This seed is safe to re-run.

begin;

alter table public.programs add column if not exists is_placeholder boolean not null default false;
alter table public.presenters add column if not exists is_placeholder boolean not null default false;
alter table public.audios add column if not exists is_placeholder boolean not null default false;
alter table public.videos add column if not exists is_placeholder boolean not null default false;
alter table public.videos add column if not exists video_url text not null default '';
alter table public.videos add column if not exists thumbnail_url text not null default '';

update public.site_settings
set hero_image_url = 'https://ozoougyjoqzzmjcxrsei.supabase.co/storage/v1/object/public/media/seed/fumbisi-radio-hero.png', updated_at = now()
where id = 1;

update public.programs
set day_of_week = 'Monday', start_time = '06:00 AM', end_time = '08:00 AM', title = 'Morning Community Magazine', presenter = 'Amina Sample Profile', description = 'Editable sample schedule—not confirmed station programming. Confirm with station management before broadcasting.', sort_order = 10, is_placeholder = true
where title = '[SAMPLE] Morning Community Magazine' and is_placeholder = true;

update public.programs
set day_of_week = 'Tuesday', start_time = '08:00 AM', end_time = '10:00 AM', title = 'Builsa Agriculture Desk', presenter = 'Azumah Sample Profile', description = 'Editable sample schedule—not confirmed station programming. Confirm with station management before broadcasting.', sort_order = 20, is_placeholder = true
where title = '[SAMPLE] Builsa Agriculture Desk' and is_placeholder = true;

insert into public.programs (day_of_week, start_time, end_time, title, presenter, description, sort_order, is_placeholder)
select v.day_of_week, v.start_time, v.end_time, v.title, v.presenter, 'Editable sample schedule—not confirmed station programming. Confirm with station management before broadcasting.', v.sort_order, true
from (values
  ('Monday', '06:00 AM', '08:00 AM', 'Morning Community Magazine', 'Amina Sample Profile', 10),
  ('Tuesday', '08:00 AM', '10:00 AM', 'Builsa Agriculture Desk', 'Azumah Sample Profile', 20),
  ('Wednesday', '06:00 AM', '08:00 AM', 'Builsa News & Discussion', 'Amina Sample Profile', 30),
  ('Thursday', '06:00 AM', '08:00 AM', 'Culture & Community Voices', 'Azumah Sample Profile', 40),
  ('Friday', '08:00 AM', '10:00 AM', 'Market & Enterprise Forum', 'Amina Sample Profile', 50),
  ('Saturday', '07:00 AM', '09:00 AM', 'Youth & Community Roundtable', 'Azumah Sample Profile', 60),
  ('Sunday', '07:00 AM', '09:00 AM', 'Community Review & Week Ahead', 'Amina Sample Profile', 70)
) as v(day_of_week, start_time, end_time, title, presenter, sort_order)
where not exists (select 1 from public.programs p where p.title = v.title);

update public.presenters
set name = 'Amina Sample Profile', show_name = 'Morning Community Magazine (sample)', bio = 'Fictional sample profile with generated portrait art. Replace with the confirmed presenter name, biography, and approved photo before going live.', image_url = 'https://ozoougyjoqzzmjcxrsei.supabase.co/storage/v1/object/public/media/seed/presenter-sample-amina.png', sort_order = 10, is_placeholder = true
where name = 'Sample Presenter (replace)' and is_placeholder = true;

insert into public.presenters (name, show_name, bio, image_url, sort_order, is_placeholder)
select 'Amina Sample Profile', 'Morning Community Magazine (sample)', 'Fictional sample profile with generated portrait art. Replace with the confirmed presenter name, biography, and approved photo before going live.', 'https://ozoougyjoqzzmjcxrsei.supabase.co/storage/v1/object/public/media/seed/presenter-sample-amina.png', 10, true
where not exists (select 1 from public.presenters where name = 'Amina Sample Profile');

insert into public.presenters (name, show_name, bio, image_url, sort_order, is_placeholder)
select 'Azumah Sample Profile', 'Builsa Agriculture Desk (sample)', 'Fictional sample profile with generated portrait art. Replace with the confirmed presenter name, biography, and approved photo before going live.', 'https://ozoougyjoqzzmjcxrsei.supabase.co/storage/v1/object/public/media/seed/presenter-sample-azumah.png', 20, true
where not exists (select 1 from public.presenters where name = 'Azumah Sample Profile');

insert into public.news (title, slug, category, excerpt, content, image_url, author, featured_on_home, published, published_at)
values
  ('[SAMPLE] Community bulletin', 'sample-community-news-starter', 'Community', 'An editable starter story—not a report of a real event. Replace it with verified local reporting before publication.', 'This is sample editorial content for the Fumbisi Community Radio website. It does not describe a real event. Replace it with reporting verified by the station before presenting it as news.', 'https://ozoougyjoqzzmjcxrsei.supabase.co/storage/v1/object/public/media/seed/sample-community-bulletin.png', 'Station Admin (sample)', true, true, now()),
  ('[SAMPLE] Agriculture & livelihoods bulletin', 'sample-agriculture-livelihoods-bulletin', 'Agriculture', 'An editable bulletin template. Add verified seasonal, market, or advisory details before publication.', 'This sample article is a content template only and makes no claims about current crops, prices, weather, or services. Replace with information confirmed by the station and its sources.', 'https://ozoougyjoqzzmjcxrsei.supabase.co/storage/v1/object/public/media/seed/sample-agriculture-bulletin.png', 'Station Admin (sample)', true, true, now()),
  ('[SAMPLE] Community voices feature', 'sample-community-voices-feature', 'Community', 'A starter feature template. Replace it with an interview or community story confirmed by the station.', 'This is editable sample copy, not a report of a real interview or event. Replace it with verified reporting before publication.', 'https://ozoougyjoqzzmjcxrsei.supabase.co/storage/v1/object/public/media/seed/fumbisi-radio-hero.png', 'Station Admin (sample)', true, true, now())
on conflict (slug) do update set
  title = excluded.title, category = excluded.category, excerpt = excluded.excerpt, content = excluded.content,
  image_url = excluded.image_url, author = excluded.author, featured_on_home = excluded.featured_on_home,
  published = excluded.published, published_at = excluded.published_at;

insert into public.audios (title, category, audio_url, duration, description, is_placeholder)
select '[COMING SOON] Audio archive starter', 'Show Highlight', '', '', 'Placeholder only. Upload a real programme recording from the Audio admin page when available.', true
where not exists (select 1 from public.audios where title = '[COMING SOON] Audio archive starter');

insert into public.videos (title, youtube_url, youtube_id, video_url, thumbnail_url, description, featured_on_home, is_placeholder)
select '[COMING SOON] Video highlight starter', '', '', '', '', 'Placeholder only. Add a hosted YouTube or other supported video link and upload its thumbnail in Admin.', false, true
where not exists (select 1 from public.videos where title = '[COMING SOON] Video highlight starter');

commit;
