-- Evervya Jewels: enquiries from the evervya.in front page.
-- Visitors (anon role) may INSERT only. No one can read rows with the anon key;
-- read them in the Supabase dashboard (Table Editor) or with the service_role key on a server.

create table if not exists public.enquiries (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 120),
  phone       text not null check (phone ~ '^\+?[0-9 -]{7,20}$'),
  email       text check (email is null or (char_length(email) <= 160 and email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$')),
  interest    text check (interest is null or char_length(interest) <= 120),
  message     text check (message is null or char_length(message) <= 2000),
  consent     boolean not null,
  source      text not null default 'evervya.in' check (char_length(source) <= 60),
  page_lang   text check (page_lang is null or char_length(page_lang) <= 10),
  status      text not null default 'new' check (status in ('new', 'contacted', 'closed'))
);

comment on table public.enquiries is 'Price/details enquiries submitted from evervya.in';

alter table public.enquiries enable row level security;

-- Anyone may submit an enquiry, but only with consent and only as a new enquiry.
drop policy if exists "Public can submit enquiries" on public.enquiries;
create policy "Public can submit enquiries"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (consent = true and status = 'new');

-- Lock down: anon may insert, nothing else.
revoke all on public.enquiries from anon, authenticated;
grant insert (name, phone, email, interest, message, consent, source, page_lang) on public.enquiries to anon, authenticated;

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
