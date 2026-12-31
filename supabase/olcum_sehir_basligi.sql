-- GEÇİCİ ÖLÇÜM (31 Aralık 2026): Supabase bize ziyaretçinin şehrini veriyor mu?
-- Supabase → SQL Editor → bu dosyanın tamamı → Run. Hiçbir tabloya dokunmaz, hiçbir şey kaydetmez.
-- İşlev yalnız çağıranın kendi isteğindeki konum başlıklarının ADINI ve çağıranın kendi şehrini geri verir; IP'yi vermez.
-- Ölçüm bitince silmek için:  drop function if exists public.ziyaret_baslik_olc();
create or replace function public.ziyaret_baslik_olc() returns jsonb
language plpgsql stable set search_path = public as $$
declare b jsonb;
begin
  b := coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb;
  return jsonb_build_object(
    'basliklar', (select coalesce(jsonb_agg(k order by k), '[]'::jsonb) from jsonb_object_keys(b) k
                   where k ~ '(^cf-|city|region|country|geo|forwarded|real-ip)'),
    'ulke', b ->> 'cf-ipcountry',
    'sehir', b ->> 'cf-ipcity');
end $$;
revoke all on function public.ziyaret_baslik_olc() from public;
grant execute on function public.ziyaret_baslik_olc() to anon, authenticated;
notify pgrst, 'reload schema';
