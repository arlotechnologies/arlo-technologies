-- Arlo website forms. Apply with the Neon branch owner on a dedicated database.
-- Provision arlo_web_forms without admin privileges, then apply the grants below.
begin;

create schema if not exists website_forms;
revoke all on schema website_forms from public;

create or replace function website_forms.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------- contact
create table if not exists website_forms.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  user_id text,
  full_name text not null check (char_length(full_name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254),
  phone text check (char_length(phone) <= 40),
  company text check (char_length(company) <= 160),
  enquiry_type text check (char_length(enquiry_type) <= 120),
  timeline text check (char_length(timeline) <= 120),
  message text check (char_length(message) <= 5000),
  source text not null default 'contact-page',
  extra jsonb not null default '{}'::jsonb,
  status text not null default 'new' check (status in ('new', 'in_progress', 'resolved', 'spam')),
  ip_hash text,
  user_agent text
);
create index if not exists contact_submissions_created_idx on website_forms.contact_submissions (created_at desc);
create index if not exists contact_submissions_email_idx on website_forms.contact_submissions (lower(email));
drop trigger if exists contact_submissions_updated_at on website_forms.contact_submissions;
create trigger contact_submissions_updated_at before update on website_forms.contact_submissions
  for each row execute function website_forms.set_updated_at();

-- ---------------------------------------------------------------- newsletter
create table if not exists website_forms.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null check (char_length(email) between 3 and 254),
  status text not null default 'subscribed' check (status in ('subscribed', 'unsubscribed')),
  source text not null default 'website',
  unsubscribe_token uuid not null default gen_random_uuid(),
  subscribed_at timestamptz not null default now(),
  unsubscribed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  ip_hash text
);
-- Emails are lower-cased by the API, so a plain unique index supports upsert(onConflict: 'email').
create unique index if not exists newsletter_email_unique on website_forms.newsletter_subscribers (email);
create unique index if not exists newsletter_token_unique on website_forms.newsletter_subscribers (unsubscribe_token);
drop trigger if exists newsletter_updated_at on website_forms.newsletter_subscribers;
create trigger newsletter_updated_at before update on website_forms.newsletter_subscribers
  for each row execute function website_forms.set_updated_at();

-- ---------------------------------------------------------------- support
create table if not exists website_forms.support_tickets (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  user_id text,
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254),
  subject text check (char_length(subject) <= 200),
  message text not null check (char_length(message) between 1 and 5000),
  priority text not null default 'normal' check (priority in ('low', 'normal', 'high', 'urgent')),
  status text not null default 'open' check (status in ('open', 'in_progress', 'resolved', 'closed', 'spam')),
  source text not null default 'support-page',
  ip_hash text,
  user_agent text
);
create index if not exists support_tickets_created_idx on website_forms.support_tickets (created_at desc);
drop trigger if exists support_tickets_updated_at on website_forms.support_tickets;
create trigger support_tickets_updated_at before update on website_forms.support_tickets
  for each row execute function website_forms.set_updated_at();

-- ---------------------------------------------------------------- careers
create table if not exists website_forms.career_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  user_id text,
  full_name text not null check (char_length(full_name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254),
  phone text check (char_length(phone) <= 40),
  position text not null check (char_length(position) <= 160),
  education text check (char_length(education) <= 200),
  experience_level text check (char_length(experience_level) <= 80),
  weekly_availability text check (char_length(weekly_availability) <= 120),
  cover_note text check (char_length(cover_note) <= 5000),
  portfolio_url text check (char_length(portfolio_url) <= 500),
  extra jsonb not null default '{}'::jsonb,
  status text not null default 'received' check (status in ('received', 'reviewing', 'shortlisted', 'rejected', 'hired', 'spam')),
  ip_hash text,
  user_agent text
);
create index if not exists career_applications_created_idx on website_forms.career_applications (created_at desc);
drop trigger if exists career_applications_updated_at on website_forms.career_applications;
create trigger career_applications_updated_at before update on website_forms.career_applications
  for each row execute function website_forms.set_updated_at();

-- ---------------------------------------------------------------- blog comments
create table if not exists website_forms.blog_comments (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  post_slug text not null check (char_length(post_slug) <= 200),
  user_id text,
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254),
  message text not null check (char_length(message) between 1 and 3000),
  approved boolean not null default false,
  ip_hash text
);
create index if not exists blog_comments_post_idx on website_forms.blog_comments (post_slug, created_at desc) where approved;
drop trigger if exists blog_comments_updated_at on website_forms.blog_comments;
create trigger blog_comments_updated_at before update on website_forms.blog_comments
  for each row execute function website_forms.set_updated_at();

-- ---------------------------------------------------------------- rate limiting
create table if not exists website_forms.rate_limits (
  key text not null,
  window_start timestamptz not null,
  count integer not null default 0,
  primary key (key, window_start)
);

-- Atomic fixed-window limiter. Returns true while the caller is within the limit.
create or replace function website_forms.check_rate_limit(p_key text, p_limit integer, p_window_seconds integer)
returns boolean
language plpgsql security definer set search_path = pg_catalog, website_forms as $$
declare
  v_window timestamptz;
  v_count integer;
begin
  v_window := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);

  insert into website_forms.rate_limits as r (key, window_start, count)
  values (p_key, v_window, 1)
  on conflict (key, window_start) do update set count = r.count + 1
  returning r.count into v_count;

  return v_count <= p_limit;
end;
$$;

create or replace function website_forms.cleanup_rate_limits()
returns void language sql security definer set search_path = pg_catalog, website_forms as $$
  delete from website_forms.rate_limits where window_start < now() - interval '1 day';
$$;

revoke all on function website_forms.check_rate_limit(text, integer, integer) from public;
revoke all on function website_forms.cleanup_rate_limits() from public;

grant usage on schema website_forms to arlo_web_forms;
grant insert on website_forms.contact_submissions, website_forms.support_tickets,
  website_forms.career_applications, website_forms.blog_comments to arlo_web_forms;
grant insert, update (source, ip_hash, status, subscribed_at, unsubscribed_at),
  select (email, unsubscribe_token, source, ip_hash, status)
  on website_forms.newsletter_subscribers to arlo_web_forms;
grant execute on function website_forms.check_rate_limit(text, integer, integer) to arlo_web_forms;

commit;
