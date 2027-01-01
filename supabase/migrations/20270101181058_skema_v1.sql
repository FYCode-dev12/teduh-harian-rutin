-- Skema V1 THR. Mengikuti ERD di docs/, tanpa bagian V2 (nudges, note, invite_code).
-- Hanya referensi ayat yang disimpan, tidak pernah teks Alkitab.

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated, service_role;

-- ---------------------------------------------------------------- tabel

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nickname text not null check (nickname = btrim(nickname) and char_length(nickname) between 1 and 40),
  timezone text not null,
  reminder_time time(0) not null default '06:00',
  -- Baru aktif setelah pengguna mengizinkan notifikasi.
  reminder_enabled boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.reading_plans (
  id uuid primary key default gen_random_uuid(),
  name text not null
);

create table public.plan_entries (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.reading_plans (id) on delete cascade,
  day_number integer not null check (day_number > 0),
  -- Kode kitab USFM, misalnya MRK.
  book text not null check (book ~ '^[1-4A-Z][A-Z]{2}$'),
  chapter_start integer not null check (chapter_start > 0),
  verse_start integer not null check (verse_start > 0),
  chapter_end integer not null,
  verse_end integer not null check (verse_end > 0),
  unique (plan_id, day_number),
  check ((chapter_end, verse_end) >= (chapter_start, verse_start))
);

create table public.groups (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  plan_id uuid not null references public.reading_plans (id),
  start_date date not null,
  is_personal boolean not null default false,
  created_by uuid references public.profiles (id) on delete set null
);
create index groups_plan_id_idx on public.groups (plan_id);
create index groups_created_by_idx on public.groups (created_by);

create table public.memberships (
  group_id uuid not null references public.groups (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  role text not null check (role in ('admin', 'member')),
  is_active boolean not null default true,
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);
create index memberships_user_id_idx on public.memberships (user_id);
create unique index memberships_satu_grup_aktif on public.memberships (user_id) where is_active;

create table public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  -- Hanya layanan push resmi, supaya pengirim tidak bisa diarahkan ke alamat lain.
  endpoint text not null unique check (
    char_length(endpoint) <= 2048
    and endpoint ~ '^https://(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|([a-z0-9-]+\.)+push\.apple\.com|([a-z0-9-]+\.)+notify\.windows\.com)/'
  ),
  p256dh text not null check (p256dh ~ '^[A-Za-z0-9_-]{80,100}=*$'),
  auth text not null check (auth ~ '^[A-Za-z0-9_-]{20,30}=*$')
);
create index push_subscriptions_user_id_idx on public.push_subscriptions (user_id);

create table public.reading_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  group_id uuid not null references public.groups (id) on delete cascade,
  reading_date date not null,
  -- Salinan referensi, supaya riwayat tidak berubah saat rencana diganti.
  reference text not null check (char_length(reference) between 1 and 60),
  read_at timestamptz not null default now(),
  unique (user_id, group_id, reading_date)
);
create index reading_logs_group_id_idx on public.reading_logs (group_id);

create table public.reminder_deliveries (
  user_id uuid not null references public.profiles (id) on delete cascade,
  reminder_date date not null,
  -- Kosong berarti sudah diambil untuk dikirim, tetapi belum berhasil.
  sent_at timestamptz,
  primary key (user_id, reminder_date)
);

-- -------------------------------------------------------------- pembantu

create function private.today_for(target_user uuid) returns date
language sql stable security definer set search_path = ''
as $$
  select (now() at time zone p.timezone)::date from public.profiles p where p.id = target_user
$$;

create function private.check_timezone() returns trigger
language plpgsql set search_path = ''
as $$
begin
  if not exists (select 1 from pg_catalog.pg_timezone_names where name = new.timezone) then
    raise exception 'Zona waktu tidak dikenal: %', new.timezone using errcode = '22023';
  end if;
  return new;
end
$$;
create trigger profiles_check_timezone before insert or update of timezone on public.profiles
  for each row execute function private.check_timezone();

-- Hapus akun: grup pribadi beserta isinya ikut hilang.
create function private.delete_personal_groups() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  delete from public.groups where created_by = old.id and is_personal;
  return old;
end
$$;
create trigger profiles_delete_personal_groups before delete on public.profiles
  for each row execute function private.delete_personal_groups();

revoke all on all functions in schema private from public;
grant execute on function private.today_for(uuid) to service_role;

create function private.my_today() returns date
language sql stable security definer set search_path = ''
as $$ select private.today_for((select auth.uid())) $$;
revoke all on function private.my_today() from public;
grant execute on function private.my_today() to authenticated;

-- ------------------------------------------------------------------- RPC

-- Membuat profil, grup pribadi, dan keanggotaan sekaligus.
-- Aman dipanggil berulang: profil yang sudah ada tidak diubah dan tidak dibuatkan grup lagi.
create function public.complete_onboarding(nickname text, timezone text, reminder_time time default '06:00')
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  me uuid := auth.uid();
  the_plan uuid;
  new_group uuid;
begin
  if me is null then
    raise exception 'Harus masuk dulu.' using errcode = '42501';
  end if;

  insert into public.profiles (id, nickname, timezone, reminder_time)
  values (me, btrim(complete_onboarding.nickname), complete_onboarding.timezone, complete_onboarding.reminder_time)
  on conflict (id) do nothing;
  if not found then
    return;
  end if;

  -- V1 punya tepat satu rencana; STRICT menggagalkan semuanya kalau tidak.
  select id into strict the_plan from public.reading_plans;

  insert into public.groups (name, plan_id, start_date, is_personal, created_by)
  values ('Pribadi', the_plan, private.today_for(me), true, me)
  returning id into new_group;

  insert into public.memberships (group_id, user_id, role) values (new_group, me, 'admin');
end
$$;

-- Perangkat yang sama bisa berganti akun, jadi endpoint dipindahkan ke akun yang sedang masuk.
create function public.save_push_subscription(endpoint text, p256dh text, auth text)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Harus masuk dulu.' using errcode = '42501';
  end if;
  insert into public.push_subscriptions as s (user_id, endpoint, p256dh, auth)
  values (auth.uid(), $1, $2, $3)
  on conflict on constraint push_subscriptions_endpoint_key
  do update set user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth;
end
$$;

revoke all on function public.complete_onboarding(text, text, time) from public, anon;
revoke all on function public.save_push_subscription(text, text, text) from public, anon;
grant execute on function public.complete_onboarding(text, text, time) to authenticated;
grant execute on function public.save_push_subscription(text, text, text) to authenticated;

-- ------------------------------------------------------------- hak akses

revoke all on all tables in schema public from anon, authenticated;
grant select, insert, update, delete on all tables in schema public to service_role;

grant select on public.profiles, public.groups, public.memberships, public.reading_plans,
  public.plan_entries, public.push_subscriptions, public.reading_logs to authenticated;
grant update (nickname, timezone, reminder_time, reminder_enabled) on public.profiles to authenticated;
grant insert (user_id, group_id, reading_date, reference) on public.reading_logs to authenticated;
grant delete on public.push_subscriptions to authenticated;

alter table public.profiles enable row level security;
alter table public.reading_plans enable row level security;
alter table public.plan_entries enable row level security;
alter table public.groups enable row level security;
alter table public.memberships enable row level security;
alter table public.push_subscriptions enable row level security;
alter table public.reading_logs enable row level security;
-- Tanpa policy: hanya server (service_role) yang memakai tabel ini.
alter table public.reminder_deliveries enable row level security;

create policy "baca profil sendiri" on public.profiles for select to authenticated
  using (id = (select auth.uid()));
create policy "ubah profil sendiri" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "baca rencana" on public.reading_plans for select to authenticated using (true);
create policy "baca isi rencana" on public.plan_entries for select to authenticated using (true);

create policy "baca keanggotaan sendiri" on public.memberships for select to authenticated
  using (user_id = (select auth.uid()));

create policy "baca grup yang diikuti" on public.groups for select to authenticated
  using (exists (
    select 1 from public.memberships m
    where m.group_id = groups.id and m.user_id = (select auth.uid()) and m.is_active
  ));

create policy "baca langganan sendiri" on public.push_subscriptions for select to authenticated
  using (user_id = (select auth.uid()));
create policy "hapus langganan sendiri" on public.push_subscriptions for delete to authenticated
  using (user_id = (select auth.uid()));

create policy "baca catatan sendiri" on public.reading_logs for select to authenticated
  using (user_id = (select auth.uid()));
-- Hanya untuk hari ini menurut zona waktu pengguna, di grup yang aktif diikuti.
create policy "tandai bacaan hari ini" on public.reading_logs for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and reading_date = (select private.my_today())
    and exists (
      select 1 from public.memberships m
      where m.group_id = reading_logs.group_id and m.user_id = (select auth.uid()) and m.is_active
    )
  );
