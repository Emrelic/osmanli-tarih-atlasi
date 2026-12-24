# Alt ajan brifi — nehir geçiş noktaları (pilot)

Çalışma klasörü: /Users/emregokmen/Documents/GitHub/osmanli-tarih-atlasi/.claude/worktrees/nehir-gecit-1223-dcb629
(yalnız KENDİ çıktı dosyana yaz; başka dosyaya, git'e dokunma; commit'i ana oturum yapar).

GÖREV: Sana verilen nehir(ler) için EN ÇOK 6'şar KAYNAKLI geçiş noktası bul (tarihî köprü, sığlık/gedik,
feribot/kayık geçişi, ünlü ordu/sefer geçişi, ticaret/kervan geçidi). Önem: dünya/bölge tarihi.
`KUYRUK.md` deki adaylar yalnız HAFIZADAN ADAYDIR, kanıt değildir; hepsini kaynakla sına, kaynaksızı ATLA.

KAYNAK KURALI (sert):
- Her nokta için TEK CİDDİ AKADEMİK KAYNAK, metni gerçekten OKUNMUŞ (arama özeti değil): hakemli dergi makalesi
  (DergiPark, JSTOR açık, Persée, OpenEdition…), TDV/İSAM, Iranica, Treccani, HLS, akademik monografi,
  tez, birincil belge neşri. Vikipedi, forum, blog, YZ özeti, popüler tarih sitesi, Britannica 1911 YASAK.
- Kartın olgusu (yer, tarih, nehir) kaynakta AYNEN olmalı; kaynakta olmayan gün/sayı karta yazılmaz (yıl düzeyine in).
- 403/paywall veren siteyi AŞMA; okunamayanı "kaynak_okunamadi" listesine yaz.
- Tarih uydurma yok; gün yoksa hassas:"yil" yaz. 1582-10-15 öncesi kaynak günü olduğu gibi.
- Koordinat: kaynak verdiyse o; vermediyse Natural Earth nehir hattına indir:
  `python3 -I` ile veri-kaynak/ne_10m_rivers.geojson içinde name_en eşleşen çizgiler üzerinde, yerleşimin
  bilinen konumuna en yakın köşe. Konum için ciddi coğrafya kaynağı (GeoNames/NE yerleşim) kullan; tahmin etme;
  `ic_not`a koordinat yöntemini yaz.

2. TUR İPUÇLARI: ① TDV/Iranica 403 verir, atla; AÇIK ERİŞİM ara: DergiPark makaleleri (hakemli), archive.org tam metin
monografiler, Brill/Cambridge/OpenEdition/Persée açık bölümleri, arkeoloji raporları, açık erişim tezler. ② PDF'i kendi
çıktı klasörüne indir (`curl -L -o`), metni `/private/tmp/claude-501/s/456452577253/scratchpad/tools/pdf2txt <pdf> > <txt>`
ile çıkar ya da Read aracıyla `pages` parametresiyle (20 sayfa/istek) oku. ③ Birinci turda bulunan ve `aday-<nehir>.json`
dosyasında olan noktaları TEKRARLAMA; yalnız YENİ noktalar yaz ve çıktıyı `aday2-<nehir>.json` / `aday2-<nehir>-borc.json` adıyla
ver (hedef: nehir başına toplam ≤6'ya tamamla). ④ Zayıf kaynak (dönem içi kitap, çeviri, kurumsal ansiklopedi) KABUL DEĞİL.

ÇIKTI: `denetim/NEHIR-GECIT-1223/aday-<nehir>.json` — JSON dizisi; kayıt şeması:
{"id":"tuna-niksar-1","ad":"..","nehir":"Tuna","nehir_ne":"Danube","ll":[boylam,enlem],
 "tur":"kopru|sigliktir|feribot|ordu|ticaret","f":"YYYY-MM-DD ya da YYYY-01-01","t":null,"hassas":"gun|yil|yuzyil",
 "kunye":"1-2 cümle Türkçe, kaynakta aynen olan olgu","kaynak":"Yazar, Başlık, yer/cilt/sayfa ya da URL",
 "ic_not":"TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): ..; koordinat: ..","onem":1|2|3}
Ek olarak dosyaya {"kaynak_okunamadi":[{"aday":"..","neden":".."}]} ayrı anahtar için ikinci bir dosya
`aday-<nehir>-borc.json` yaz. Kısa rapor (≤6 satır): kaç nokta, kaç okunamadı.
Bütçe: nehir başına en çok ~25 arama/okuma; takılırsan elindekini yaz ve bitir.
