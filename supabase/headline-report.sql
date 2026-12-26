-- Which headlines bring people in? Paste into the Supabase SQL editor. It only reads.
-- Needs the waitlist and the app to share one Supabase project. People are matched by email, so someone who
-- opens the app with a different address counts as a sign-up only. Hosting your own event is not a join, and
-- leaving an event removes the join.
select
  s.headline,
  count(*) as waitlist_signups,
  count(s.user_id) as app_accounts,
  count(*) filter (where s.joined) as joined_an_event
from (
  select
    substr(w.source, 11) as headline,
    u.id as user_id,
    exists (
      select 1
      from event_svc.rsvps r
      join event_svc.events e on e.id = r.event_id
      where r.user_id = u.id and r.status = 'going' and e.host_id <> u.id
    ) as joined
  from public.waitlist_signups w
  left join auth.users u on lower(u.email) = w.email
  where w.source like 'headline: %'
) s
group by s.headline
order by joined_an_event desc, app_accounts desc, waitlist_signups desc;
