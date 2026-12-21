-- Starter records for Fumbisi Community Radio.
-- These are explicitly marked as placeholders/drafts so they are editable in Admin
-- but never presented to listeners as real schedules, people, news, or recordings.
-- Apply after schema.sql. This seed is safe to re-run.

begin;

alter table public.programs add column if not exists is_placeholder boolean not null default false;
alter table public.presenters add column if not exists is_placeholder boolean not null default false;
alter table public.audios add column if not exists is_placeholder boolean not null default false;
alter table public.videos add column if not exists is_placeholder boolean not null default false;
alter table public.videos add column if not exists video_url text not null default '';
alter table public.videos add column if not exists thumbnail_url text not null default '';

insert into public.programs (day_of_week, start_time, end_time, title, presenter, description, sort_order, is_placeholder)
select 'Monday', '06:00 AM', '08:00 AM', '[SAMPLE] Morning Community Magazine', 'Sample Presenter (replace)', 'Editable sample schedule. Replace with the confirmed Fumbisi broadcast schedule before publishing.', 10, true
where not exists (select 1 from public.programs where title = '[SAMPLE] Morning Community Magazine');

insert into public.programs (day_of_week, start_time, end_time, title, presenter, description, sort_order, is_placeholder)
select 'Monday', '08:00 AM', '09:00 AM', '[SAMPLE] Builsa Agriculture Desk', 'Sample Presenter (replace)', 'Editable sample schedule. Replace with confirmed local programming before publishing.', 20, true
where not exists (select 1 from public.programs where title = '[SAMPLE] Builsa Agriculture Desk');

insert into public.presenters (name, show_name, bio, image_url, sort_order, is_placeholder)
select 'Sample Presenter (replace)', '[SAMPLE] Morning Community Magazine', 'Placeholder profile only. Add a real presenter bio and an approved Ghanaian/local portrait in Admin before publishing.', '', 10, true
where not exists (select 1 from public.presenters where name = 'Sample Presenter (replace)');

insert into public.news (title, slug, category, excerpt, content, image_url, author, featured_on_home, published, published_at)
select '[SAMPLE DRAFT] Community news starter', 'sample-community-news-starter', 'Community', 'Replace this draft with verified reporting from the Fumbisi and Builsa South community.', 'This is an unpublished editorial placeholder. Replace with confirmed facts and reporting before publishing.', '', 'Station Admin', false, false, now()
where not exists (select 1 from public.news where slug = 'sample-community-news-starter');

insert into public.audios (title, category, audio_url, duration, description, is_placeholder)
select '[COMING SOON] Audio archive starter', 'Show Highlight', '', '', 'Placeholder only. Upload a real programme recording from the Audio admin page when available.', true
where not exists (select 1 from public.audios where title = '[COMING SOON] Audio archive starter');

insert into public.videos (title, youtube_url, youtube_id, description, featured_on_home, is_placeholder)
select '[COMING SOON] Video highlight starter', '', '', 'Placeholder only. Add a hosted YouTube or other supported video link and upload its thumbnail in Admin.', false, true
where not exists (select 1 from public.videos where title = '[COMING SOON] Video highlight starter');

commit;
