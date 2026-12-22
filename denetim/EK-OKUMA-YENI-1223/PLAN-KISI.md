# KİŞİ KARTLARI (HÜKÜMDARLAR) + "NASIL HATIRLANDI" EK OKUMALARI — PLAN (MACAIR 22, 23.12.2026, Emre emri)

Emre emri: önemli devletlerin devlet başkanları, kralları, emirleri, sultanları, padişahları için kişi kartı: hayatı,
ne zaman tahta çıktı, ne yaptı, ardına kim geldi, nasıl tahttan indi/öldü, icraatı. Ayrıca her biri için "bu kişi hakkında
nasıl bilinirdi" ek okumaları: övgü, yergi, tartışma; tarihî ve itibarlı kaynaklardan.

## Ölçüm (23.12, modelsiz)
- `data/kisiler*.js` + `kisi_*.js` + `hukumdar_*.js`: **956 kayıt** (604 yabancı hükümdar, 130 siyasi, 95 yabancı komutan, 41 padişah
  ayrı `padisahlar.js`). Kayıt SIĞ: her kayıtta tek `not` satırı; alan doluluğu: `t` (çıkış) 762, `f` (iniş) 498, `olum` 176,
  `olum_sebep` 22, `dogum` 26, `gorev` 31, `eser` 20, `ilginc` 53, `tartisma` 44. Selef/halef yok; tam biyografi yok.
- Kişiyle ilgili ek okuma kartı: ≈153 (`kimdir`/`kisi`/`kahramanlik`); hepsi gizli olanlar dahil. Övgü-yergi "nasıl hatırlandı" kartı
  sistematik yok (karsi-anlati 60, tartışma 718 genel).
- Devlet sayısı 2.319; "önemli" ölçüt: ≥100 yıl süren ya da kronolojide ≥40 madde ya da büyük/komşu devlet. Her makine kendi
  bölgesinde listeyi belirler ve `denetim/KISI-1223/onemli-devletler-<MAKİNE>.tsv`'ye yazar (devlet id, hükümdar sayısı, kaynak).

## Üç katman (şema DEĞİŞMEZ; app.js'e yeni alan yok)
1. **Kişi kaydını derinleştir** (`data/kisiler_*.js`/`kisi_*.js`, mevcut alanlar): `t`/`f` (gün hassasiyeti, kaynak), `dogum`, `olum`,
   `olum_sebep`, `gorev`, `eser` (icraat özeti), `not` (hayat ≤3 cümle), `kaynak`. **Selef/halef alanda yoksa betikle sıradan
   türetilir** (modelsiz), elle yazma. Tarih: CLAUDE.md tarih kuralları (gün yoksa `YYYY-01-01`, hicrî kesişim, Jülyen).
2. **"Kimdir" kartı** (`tur:"kimdir"`, ek okuma): hayat+icraat+tahta çıkış/iniş/ölüm özeti ≤900 karakter, kaynaklı; ilgili
   kronoloji maddesine `olay:` ile bağlı (çıkış ya da ölüm günü maddesi).
3. **"Nasıl hatırlandı" kartı** (`tur:"karsi-anlati"`/`tartisma`, gerekirse `kesinlik:"tartismali"`): çağdaşlar ve sonraki
   tarihçiler övgü/yergi; tarihyazımı farkı (ör. çağdaş vakanüvis ↔ modern tarihçi). Kullanıcı yorumu girmez.

## Kural (değişmez)
Tek ciddi akademik kaynak yeter, AÇILIP OKUNMUŞ (CLAUDE.md "EK OKUMA KARTI"). Tarih çelişirse Hakemli karar (ic_not: iki
kaynak). TDV ilk basamak (Osmanlı/İslam dünyası), diğerleri "Kaynak sırası". Vikipedi/forum/popüler site kaynak olmaz;
gün/rakam kaynakta aynen. Uydurma yok: bulunamayan alan boş. Hükümdar listesi (sıra, tarihler) için tek tek akademik
kaynak (hanedan/devlet maddesi, Treccani, HLS, Iranica, Britannica yerine akademik ansiklopedi). Tahta çıkış/iniş günleri
kronoloji maddeleriyle (Değişmez 2) çelişmemeli; çelişiyorsa ÇELİŞKİ-DEFTERİ, iki yeri birden düzeltme.

## Pilot (ilk iş, her makine)
Kendi bölgesinden 3 önemli devlet seç; her birinden 3 hükümdar için 3 katmanı yaz (toplam 9 hükümdar, ≈27 çıktı); `denetle` 0;
kendi dalına commit+push; bana ≤5 satır: seçilen devletler, kaynak tipi, bulunamayan alan sayısı, token tahmini.
Pilot sonrası DUR; tam üretimi ben açarım. Bütçe: tam iş çok büyük (önemli devletlerin ≈1000+ hükümdarı × 3 çıktı);
pilot sonrası ölçüp Emre'ye tavan/süre raporu verilir.

## Dağıtım (bölge; gece işleri bitince)
EMRELIC: Antik/Roma/Bizans/İran/Mezopotamya/Mısır · HAVVA: Avrupa (Fransa, İngiltere, İspanya, Habsburg, Almanya, İtalya, Lehistan)
· KASA: Osmanlı (padişah kartları: 41, `padisahlar.js`), Memlük, Selçuklu, beylikler · UMIT: Doğu Asya (Çin, Japonya, Kore), Hint, Orta
Asya · LAB: Rusya, Amerika, Afrika, kalan.
