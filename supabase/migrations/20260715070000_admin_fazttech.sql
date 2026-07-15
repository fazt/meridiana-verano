-- Promote fazttech@gmail.com: it is the account the owner actually registered
-- with, and the seeded admin address (fazt@faztweb.com) never got one.
--
-- Two statements on purpose. admin_emails is what the signup trigger reads, so
-- it decides the role of accounts created FROM NOW ON; the profiles update is
-- what fixes the account that already exists. Without the first, a future
-- re-registration would silently come back as 'cliente'.

insert into public.admin_emails (email)
values ('fazttech@gmail.com')
on conflict (email) do nothing;

update public.profiles
set role = 'admin'
where email = 'fazttech@gmail.com';
