-- Booking, meet-and-greet, membership and waitlist requests from the website.
--
-- Security model: the website inserts with the publishable (anon) key.
-- Row Level Security allows INSERT only. Nobody can read, update or delete
-- rows with the publishable key; Melody reads them in the Supabase dashboard
-- (or later with a server-side secret key).
--
-- Privacy: children's ages only (never names or medical details).
-- Admin-only columns (outcome, lost_reason) can't be set by the public.

create extension if not exists pgcrypto;

create table if not exists public.booking_requests (
  id                uuid primary key default gen_random_uuid(),
  created_at        timestamptz not null default now(),

  request_type      text not null
                    check (request_type in ('booking', 'meet_and_greet', 'membership', 'waitlist')),
  service           text
                    check (service in ('date_night', 'after_school', 'school_holidays',
                                       'hotel_babysitting', 'holiday_cover', 'not_sure')),
  plan              text
                    check (plan in ('casual', 'dnc_monthly', 'dnc_fortnightly', 'after_school',
                                    'pack_10', 'pack_20', 'pack_40', 'holiday_day', 'holiday_week',
                                    'week_away', 'fortnight_away', 'hotel', 'trip_ready')),

  -- Contact
  parent_name       text not null check (char_length(parent_name) between 1 and 100),
  email             text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone             text check (phone is null or (char_length(phone) <= 30 and phone ~ '^[0-9+()\s-]*$')),
  preferred_contact text check (preferred_contact in ('email', 'phone', 'text')),
  suburb            text not null check (char_length(suburb) between 2 and 100),

  -- When
  preferred_date    date,
  start_time        time,
  hours             numeric(4, 1) check (hours is null or (hours > 0 and hours <= 24)),

  -- Children: ages only, e.g. [{"years": 4, "months": 0}]
  children_count    smallint not null check (children_count between 1 and 6),
  children_ages     jsonb not null default '[]'::jsonb
                    check (jsonb_typeof(children_ages) = 'array' and jsonb_array_length(children_ages) <= 6),

  notes             text check (notes is null or char_length(notes) <= 2000),
  how_heard         text
                    check (how_heard in ('google_search', 'google_maps', 'ai_assistant', 'friend_family',
                                         'hotel_concierge', 'social', 'other')),
  consent           boolean not null check (consent = true),
  marketing_opt_in  boolean not null default false,

  -- Waitlist and trip details (service_interest, dates, nights, minder, trip_region, budget_band, …)
  details           jsonb not null default '{}'::jsonb check (jsonb_typeof(details) = 'object'),

  -- Attribution (no personal data)
  utm_source        text check (char_length(utm_source) <= 200),
  utm_medium        text check (char_length(utm_medium) <= 200),
  utm_campaign      text check (char_length(utm_campaign) <= 200),
  utm_term          text check (char_length(utm_term) <= 200),
  utm_content       text check (char_length(utm_content) <= 200),
  landing_page      text check (char_length(landing_page) <= 500),
  referrer          text check (char_length(referrer) <= 500),

  -- Admin only (set by Melody in the dashboard; no UI)
  outcome           text check (outcome in ('new', 'contacted', 'booked', 'declined')),
  lost_reason       text check (lost_reason in ('dates_clash', 'prime_full', 'out_of_area',
                                                'not_offered', 'price', 'no_reply'))
);

comment on table public.booking_requests is
  'Website enquiries (booking, meet_and_greet, membership, waitlist). Insert-only for the public; children''s ages only, never names.';

create index if not exists booking_requests_created_at_idx
  on public.booking_requests (created_at desc);
create index if not exists booking_requests_request_type_idx
  on public.booking_requests (request_type, created_at desc);

-- Row Level Security: insert only.
alter table public.booking_requests enable row level security;

revoke all on table public.booking_requests from anon, authenticated;
grant insert on table public.booking_requests to anon, authenticated;

drop policy if exists "Public can submit requests" on public.booking_requests;
create policy "Public can submit requests"
  on public.booking_requests
  for insert
  to anon, authenticated
  with check (
    consent = true
    and outcome is null
    and lost_reason is null
  );

-- No select, update or delete policies: with RLS on, those are denied.
