-- ═══ KRONOATLAS YÖNETİM — G2: YÖNETİCİNİN KENDİ CİHAZLARI (31 Aralık 2026) ═══════
-- Supabase → SQL Editor → bu dosyanın TAMAMI → Run. Tekrar koşturmak güvenlidir; kayıt silmez.
-- ÖN KOŞUL: supabase/forum_f1.sql (forum_rol()). gunluk_g1.sql'e dokunmaz, onu yeniden koşturmak gerekmez.
--
-- NE İÇİN: yönetici, ziyaretçi listesinde KENDİ cihazlarını tanısın (EMRELIC, LAB, KASA…).
-- Tablo yalnız "takma numara → yöneticinin verdiği ad" tutar. Ziyaretçiden yeni veri TOPLANMAZ,
-- ziyaret kayıtlarına bir şey eklenmez. Başka ziyaretçiye ad/kimlik iliştirmek için KULLANILMAZ
-- (gizlilik/index.html §8: takma numaranın kimlikle ilgisi yoktur).
-- Bir cihazda birden çok tarayıcı olabilir: aynı ad birden çok numaraya verilebilir.

do $$
begin
  if to_regprocedure('public.forum_rol()') is null then
    raise exception 'forum_rol() yok: önce supabase/forum_f1.sql koşturulmalı';
  end if;
end $$;

create table if not exists public.yonetici_cihazlari (
  kisi  text primary key check (kisi ~ '^[A-Za-z0-9]{16,64}$'),               -- ziyaret_olaylari.kisi ile aynı biçim
  ad    text not null check (ad = btrim(ad) and char_length(ad) between 1 and 40),
  zaman timestamptz not null default now()
);

-- Okuma ve yazma YALNIZ yönetici. Anonim ziyaretçinin hiçbir yetkisi yok; üye tabloyu boş görür, yazamaz.
alter table public.yonetici_cihazlari enable row level security;
revoke all on public.yonetici_cihazlari from public, anon, authenticated;
grant select, insert, update, delete on public.yonetici_cihazlari to authenticated;
drop policy if exists yonetici_cihazlari_yonetici on public.yonetici_cihazlari;
create policy yonetici_cihazlari_yonetici on public.yonetici_cihazlari
  for all to authenticated
  using (public.forum_rol() = 'yonetici')
  with check (public.forum_rol() = 'yonetici');

-- Yeni tablo sayfadan hemen görünsün (PostgREST şema önbelleği)
notify pgrst, 'reload schema';
