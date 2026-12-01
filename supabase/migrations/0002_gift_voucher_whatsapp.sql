-- 0002: Gift a Date Night vouchers and WhatsApp as a contact preference.
--
-- Extends two check constraints from 0001. Postgres named the inline column
-- checks "<table>_<column>_check", so they're dropped and re-added here.
-- New request details (estimate, Founding Families offer, referral, trial run
-- before a trip, weekdays, out-of-area flag) live in the `details` jsonb
-- column, which needs no change.

alter table public.booking_requests
  drop constraint if exists booking_requests_plan_check;
alter table public.booking_requests
  add constraint booking_requests_plan_check
  check (plan in ('casual', 'dnc_monthly', 'dnc_fortnightly', 'after_school',
                  'pack_10', 'pack_20', 'pack_40', 'holiday_day', 'holiday_week',
                  'week_away', 'fortnight_away', 'hotel', 'trip_ready', 'gift_date_night'));

alter table public.booking_requests
  drop constraint if exists booking_requests_preferred_contact_check;
alter table public.booking_requests
  add constraint booking_requests_preferred_contact_check
  check (preferred_contact in ('email', 'phone', 'text', 'whatsapp'));

-- A quick view for the Supabase dashboard: newest first, the fields Melody
-- triages on. Not exposed to the public key (no grants to anon).
create or replace view public.booking_requests_inbox
with (security_invoker = true) as
select
  created_at,
  request_type,
  service,
  plan,
  preferred_date,
  start_time,
  hours,
  children_count,
  suburb,
  parent_name,
  email,
  phone,
  details ->> 'quoted_total' as quoted_total,
  details ->> 'offer'        as offer,
  details ->> 'referred_by'  as referred_by,
  outcome,
  id
from public.booking_requests
order by created_at desc;

revoke all on public.booking_requests_inbox from anon, authenticated;
