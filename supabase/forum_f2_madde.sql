-- ═══ KRONOATLAS FORUM — MADDE BAĞI (PLAN-FORUM F1, 27 Aralık 2026) ═══════════════
-- Önce supabase/forum_f1.sql koşmuş olmalı (17 Kasım 2026'da koştu).
-- Supabase → SQL Editor → bu dosyanın TAMAMI → Run. Tekrar koşturmak güvenlidir.
-- Var olan satırları DEĞİŞTİRMEZ, hiçbir şey SİLMEZ: yalnız sütun, dizin, işlev, görünüm ve bir bölüm ekler.
-- Deneme: aşağıdaki "commit;" satırını "rollback;" yapıp koşturun; hata çıkmazsa iz bırakmaz.

begin;

-- 1. Konu bir kronoloji maddesine (ana kimlik, forum/demet.js) ve istenirse bir ek okuma kartına bağlanır.
alter table public.konular add column if not exists madde_kimlik text;
alter table public.konular add column if not exists kart_id text;
alter table public.konular add column if not exists dil text not null default 'tr';

alter table public.konular drop constraint if exists konular_madde_kimlik_bicim;
alter table public.konular add  constraint konular_madde_kimlik_bicim
  check (madde_kimlik ~ '^m-[0-9]{6}$');
alter table public.konular drop constraint if exists konular_kart_bicim;
alter table public.konular add  constraint konular_kart_bicim
  check (kart_id is null or (madde_kimlik is not null and char_length(kart_id) between 2 and 120));
alter table public.konular drop constraint if exists konular_dil_bicim;
alter table public.konular add  constraint konular_dil_bicim
  check (dil ~ '^[a-z]{2}$');

create index if not exists konular_madde_idx on public.konular (madde_kimlik, son_etkinlik desc)
  where madde_kimlik is not null;

-- 2. Bağ konu açılırken kurulur; sonradan yalnız moderatör değiştirir (konu başka maddeye kaçırılamaz).
create or replace function public.forum_madde_bagi_koru() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if public.forum_mod_mu() then return new; end if;
  if new.madde_kimlik is distinct from old.madde_kimlik or new.kart_id is distinct from old.kart_id then
    raise exception 'bu alanı yalnız moderatör değiştirir';
  end if;
  return new;
end $$;
drop trigger if exists forum_madde_bagi_koru on public.konular;
create trigger forum_madde_bagi_koru before update of madde_kimlik, kart_id on public.konular
  for each row execute function public.forum_madde_bagi_koru();

-- 3. Atlastaki 💬 düğmelerinin sayısı. security_invoker: okuyanın RLS hakkı geçerlidir.
create or replace view public.forum_madde_sayim with (security_invoker = true) as
  select madde_kimlik, kart_id,
         count(*)::int                       as konu,
         coalesce(sum(mesaj_sayisi), 0)::int as mesaj,
         max(son_etkinlik)                   as son
    from public.konular
   where madde_kimlik is not null and not silindi
   group by madde_kimlik, kart_id;
grant select on public.forum_madde_sayim to anon, authenticated;

-- 4. Maddeden açılan konuların bölümü.
insert into public.bolumler (ad, aciklama, simge, sira) values
  ('Kronoloji Tartışmaları', 'Atlastaki kronoloji maddeleri ve ek okumalar üzerine', '📜', 0)
on conflict (ad) do nothing;

commit;

-- Doğrulama (isteğe bağlı): select * from public.forum_madde_sayim;   → hata yoksa tamam
