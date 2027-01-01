begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select no_plan();

insert into auth.users (id, email) values
  ('aaaaaaaa-0000-4000-8000-000000000000', 'a@contoh.test'),
  ('bbbbbbbb-0000-4000-8000-000000000000', 'b@contoh.test');

create function pg_temp.masuk(huruf text) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims', json_build_object('role', 'authenticated',
    'sub', repeat(huruf, 8) || '-0000-4000-8000-000000000000')::text, true);
  -- Versi lama auth.uid() (database lokal tanpa layanan Auth) membaca klaim ini.
  perform set_config('request.jwt.claim.sub', repeat(huruf, 8) || '-0000-4000-8000-000000000000', true);
  perform set_config('role', 'authenticated', true);
end
$$;

-- RLS aktif di semua tabel
select is((select count(*)::int from pg_class c join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity), 0, 'RLS aktif di semua tabel');
select is((select count(*)::int from pg_class c join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public' and c.relkind = 'r'), 8, 'delapan tabel V1');

-- Mulai memakai
select pg_temp.masuk('a');
select lives_ok($$select complete_onboarding('  Ani ', 'Asia/Jakarta')$$, 'A membuat profil');
select lives_ok($$select complete_onboarding('Lain', 'Asia/Jayapura', '09:00')$$, 'panggilan kedua tidak gagal');
select results_eq('select nickname, timezone, reminder_time, reminder_enabled from profiles',
  $$values ('Ani', 'Asia/Jakarta', '06:00'::time(0), false)$$, 'profil lama tidak berubah');
select is((select count(*)::int from groups), 1, 'tepat satu grup');
select is((select start_date from groups), (now() at time zone 'Asia/Jakarta')::date, 'hari ke-1 menurut zona waktu');
select is((select role from memberships), 'admin', 'pembuat menjadi admin');
select is((select count(*)::int from plan_entries), 7, 'rencana contoh terbaca');

select pg_temp.masuk('b');
select throws_ok($$select complete_onboarding('Budi', 'Asia/Bohong')$$, '22023', null, 'zona waktu palsu ditolak');
select throws_ok($$select complete_onboarding('   ', 'Asia/Jayapura')$$, '23514', null, 'nama kosong ditolak');
select is((select count(*)::int from profiles), 0, 'gagal berarti tidak ada profil setengah jadi');
select lives_ok($$select complete_onboarding('Budi', 'Asia/Jayapura', '05:30')$$, 'B membuat profil');

-- Catatan baca
select pg_temp.masuk('a');
select lives_ok($$insert into reading_logs (user_id, group_id, reading_date, reference)
  select auth.uid(), id, (now() at time zone 'Asia/Jakarta')::date, 'Markus 1:1-8' from groups$$, 'A menandai hari ini');
select throws_ok($$insert into reading_logs (user_id, group_id, reading_date, reference)
  select auth.uid(), id, (now() at time zone 'Asia/Jakarta')::date, 'Markus 1:1-8' from groups$$, '23505', null, 'catatan dobel ditolak');
select throws_ok($$insert into reading_logs (user_id, group_id, reading_date, reference)
  select auth.uid(), id, (now() at time zone 'Asia/Jakarta')::date - 1, 'x' from groups$$, '42501', null, 'tanggal kemarin ditolak');
select throws_ok($$update reading_logs set reference = 'x'$$, '42501', null, 'catatan tidak bisa diubah');
select lives_ok($$select save_push_subscription('https://web.push.apple.com/a', repeat('B', 87), repeat('a', 22))$$, 'A menyimpan langganan');
select throws_ok($$select save_push_subscription('https://localhost/a', repeat('B', 87), repeat('a', 22))$$, '23514', null, 'alamat push asing ditolak');

-- B tidak bisa menyentuh data A
reset role;
create temp table grup_a as select id from groups where created_by = 'aaaaaaaa-0000-4000-8000-000000000000';
grant select on grup_a to authenticated;
select pg_temp.masuk('b');
select is((select count(*)::int from profiles), 1, 'B hanya melihat profilnya');
select is((select count(*)::int from groups), 1, 'B hanya melihat grupnya');
select is((select count(*)::int from memberships), 1, 'B hanya melihat keanggotaannya');
select is((select count(*)::int from reading_logs), 0, 'B tidak melihat catatan A');
select is((select count(*)::int from push_subscriptions), 0, 'B tidak melihat langganan A');
select is_empty($$update profiles set nickname = 'Diretas' where nickname = 'Ani' returning 1$$, 'B tidak bisa mengubah profil A');
select is_empty($$delete from push_subscriptions returning 1$$, 'B tidak bisa menghapus langganan A');
select throws_ok($$insert into reading_logs (user_id, group_id, reading_date, reference)
  select auth.uid(), id, (now() at time zone 'Asia/Jayapura')::date, 'x' from grup_a$$, '42501', null, 'B tidak bisa mencatat di grup A');
select throws_ok($$insert into reading_logs (user_id, group_id, reading_date, reference)
  select 'aaaaaaaa-0000-4000-8000-000000000000', id, (now() at time zone 'Asia/Jayapura')::date, 'x' from groups$$, '42501', null, 'B tidak bisa mencatat atas nama A');
select throws_ok($$insert into memberships (group_id, user_id, role) select id, auth.uid(), 'member' from grup_a$$, '42501', null, 'B tidak bisa masuk grup A');
select throws_ok($$update profiles set id = gen_random_uuid()$$, '42501', null, 'id profil terkunci');
select throws_ok($$select * from reminder_deliveries$$, '42501', null, 'catatan pengiriman tertutup');
select throws_ok($$select private.today_for('aaaaaaaa-0000-4000-8000-000000000000')$$, '42501', null, 'B tidak bisa menanyakan tanggal A');
select lives_ok($$update profiles set reminder_time = '07:15', reminder_enabled = true$$, 'B mengatur pengingatnya');
select throws_ok($$update profiles set timezone = 'Ngawur'$$, '22023', null, 'zona waktu ubahan diperiksa');
select lives_ok($$select save_push_subscription('https://web.push.apple.com/a', repeat('C', 87), repeat('c', 22))$$, 'perangkat berganti akun');
select is((select count(*)::int from push_subscriptions), 1, 'langganan pindah ke B');

-- Tanpa masuk
select set_config('role', 'anon', true), set_config('request.jwt.claims', '{"role":"anon"}', true),
  set_config('request.jwt.claim.sub', '', true);
select throws_ok('select * from profiles', '42501', null, 'anon tidak bisa membaca profil');
select throws_ok('select * from plan_entries', '42501', null, 'anon tidak bisa membaca rencana');
select throws_ok($$select complete_onboarding('X', 'Asia/Jakarta')$$, '42501', null, 'anon tidak bisa membuat profil');

-- Aturan unik
reset role;
select is((select count(*)::int from push_subscriptions), 1, 'endpoint tidak dobel');
select throws_ok($$insert into plan_entries (plan_id, day_number, book, chapter_start, verse_start, chapter_end, verse_end)
  select plan_id, 1, 'MRK', 3, 1, 3, 2 from plan_entries limit 1$$, '23505', null, 'hari rencana dobel ditolak');
select throws_ok($$insert into plan_entries (plan_id, day_number, book, chapter_start, verse_start, chapter_end, verse_end)
  select plan_id, 99, 'MRK', 3, 9, 3, 2 from plan_entries limit 1$$, '23514', null, 'rentang ayat terbalik ditolak');
select throws_ok($$insert into memberships (group_id, user_id, role)
  select id, 'bbbbbbbb-0000-4000-8000-000000000000', 'member' from grup_a$$, '23505', null, 'grup aktif kedua ditolak');
insert into reminder_deliveries (user_id, reminder_date) values ('aaaaaaaa-0000-4000-8000-000000000000', '2027-01-02');
select throws_ok($$insert into reminder_deliveries (user_id, reminder_date)
  values ('aaaaaaaa-0000-4000-8000-000000000000', '2027-01-02')$$, '23505', null, 'pengingat dobel ditolak');

-- Hapus akun
select lives_ok($$delete from auth.users where id = 'aaaaaaaa-0000-4000-8000-000000000000'$$, 'akun A dihapus');
select is((select count(*)::int from groups where id in (select id from grup_a)), 0, 'grup pribadi A hilang');
select is((select count(*)::int from profiles) + (select count(*)::int from memberships) + (select count(*)::int from groups)
  + (select count(*)::int from reading_logs) + (select count(*)::int from reminder_deliveries), 3, 'hanya data B yang tersisa');

select * from finish();
rollback;
