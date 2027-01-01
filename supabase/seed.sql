-- DATA CONTOH, bukan pembagian perikop final. Diganti oleh pemilik aplikasi sebelum uji 2 minggu.
insert into public.reading_plans (id, name)
values ('00000000-0000-4000-8000-000000000001', 'CONTOH: Markus')
on conflict (id) do nothing;

insert into public.plan_entries (plan_id, day_number, book, chapter_start, verse_start, chapter_end, verse_end)
values
  ('00000000-0000-4000-8000-000000000001', 1, 'MRK', 1, 1, 1, 8),
  ('00000000-0000-4000-8000-000000000001', 2, 'MRK', 1, 9, 1, 13),
  ('00000000-0000-4000-8000-000000000001', 3, 'MRK', 1, 14, 1, 20),
  ('00000000-0000-4000-8000-000000000001', 4, 'MRK', 1, 21, 1, 28),
  ('00000000-0000-4000-8000-000000000001', 5, 'MRK', 1, 29, 1, 39),
  ('00000000-0000-4000-8000-000000000001', 6, 'MRK', 1, 40, 1, 45),
  ('00000000-0000-4000-8000-000000000001', 7, 'MRK', 2, 1, 2, 12)
on conflict (plan_id, day_number) do nothing;
