# Bölge kronolojisi: üç katmanlı bölge etiketi (11 Aralık 2026)

Emre'nin isteği: tüm dünya → büyük şemsiyeler (kıtalar + hibrit bölgeler) → alt bölgeler; seçilen
bölgedeki bütün devletlerin kronolojileri tek, tarih sıralı havuzda.

## Dosyalar

| Dosya | Ne |
|---|---|
| `data/bolge_etiket_tanim.js` | ELLE: atom → ülke kodları, bölge → atom kümesi, kamera kutusu |
| `arac/uret_bolge_etiket.js` | üretici + kapsam ölçümü (`node arac/uret_bolge_etiket.js [--kuru] [--belirsiz <dosya>]`) |
| `data/bolge_etiket.js` | ÜRETİLMİŞ (~137 KB): yerleşim → atom, devlet → atom. Seçici ilk açılınca iner |
| `js/bolge_kronoloji.js` | madde → atom (site ve üretici aynı kodu koşar) |

**Yeniden üretim:** yerleşim/devlet eklenince, sahiplik değişince ya da atom tanımı değişince. Yeni
*bölge* (var olan atomlardan) ve yeni *madde* yeniden üretim istemez. Ülke sınırı verisi:
`veri-kaynak/ne_10m_admin_0_countries.geojson`. Motor dosyalarına dokunulmadı; `data/bolgeler.js`
(idarî sancak çizgileri) başka şeydir.

## Bölümleme kararları ve dayanağı

- **Kıtalar:** altı yerleşik kıta (Avrupa, Asya, Afrika, Kuzey Amerika, Güney Amerika, Okyanusya).
  Orta Amerika ve Karayipler Kuzey Amerika'dadır (coğrafî kıta). Ülke kümeleri BM M49 geoscheme'e
  dayanır (Doğu/Orta/Batı/Güney Afrika, Güneydoğu/Güney/Doğu Asya, Karayipler, Güney Koni…).
- **M49'dan bilerek ayrılınan yerler** (tarih yazımı adları): Orta Avrupa ayrı bölge (M49'da yok);
  Mısır hem Afrika hem Ortadoğu/Yakın Doğu; Balkanlar Yunanistan ve Romanya'yı kapsar; Afganistan hem
  Orta hem Güney Asya; Doğu Türkistan (96° D batısı, 36° K kuzeyi) hem Çin/Doğu Asya hem Orta Asya.
- **Coğrafî bölmeler:** Rusya 60° D'da Avrupa/Sibirya; Kuzey Kafkasya (45,2° K güneyi) Avrupa + Kafkasya;
  Türkiye'de Doğu Trakya + İstanbul'un Avrupa yakası Avrupa + Balkanlar; denizaşırı topraklar
  anakaranın atomunu almaz.
- **Kafkas ötesi** (Gürcistan, Ermenistan, Azerbaycan) M49'daki gibi Asya'dadır; Kıbrıs hem Avrupa hem Asya.
- **Hibrit şemsiyeler** Emre'nin tarifidir: Afro-Avrasya · Avrasya · Avrupa ve Yakın Doğu (Anadolu,
  Levant, Irak, Arabistan, İran, Kafkas ötesi, Mısır) · aynı küme + Mağrip ("klasik Akdeniz dünyası";
  Sudan Sahra altı sayılıp alınmadı) · Güney, Doğu ve Güneydoğu Asya · Güney/Güneydoğu Asya + Avustralya
  (Pasifik adaları alınmadı) · Karayip ve Meksika Körfezi havzası (Meksika, Orta Amerika, Karayipler,
  Kolombiya, Venezuela, Guyanalar; ABD Körfez kıyısı ülke bazlı etiketle ayrılamadığı için yok).
- **Akdeniz** ülke bazlıdır (kıyısı olan ülkelerin bütün toprağı): iç Balkan ülkeleri dışarıda.

## Etiket nasıl verilir

- **Yerleşim:** koordinat → ülke → atom.
- **Devlet:** tuttuğu yerleşimlerin atomları (süre ağırlıklı) + başkent. *Çekirdek* = başkent ∪
  yerleşim-yılının ≥%25'i; *bütün* = hiç tuttuğu her yer. Devlet listesi süzgeci *bütün*ü kullanır.
- **Madde:** ① kendi yeri (`yer_kon`, `yer_id`, `odak_yer`, `yer`) ② taraf devletlerin çekirdeği
  ③ listesinde durduğu devletin çekirdeği. Osmanlı dosyasındaki dış maddede ③ uygulanmaz (belirsiz kalır).
  Böylece İngiltere'nin Hindistan'daki olayı Güney Asya'da görünür, İngiltere'deki iç olayı görünmez.

## Havuz

Aynı olay birkaç devletin listesinde ise bir kez görünür (`_dunyaAyniOlay`). Önem süzgeci: dünya
havuzunda `dunya`, bölgede `bolge_onem`; yoksa `onem`; puansız madde 3 sayılır. "Otomatik" eşik listeyi
1500 satırın altında tutan en düşük değerdir; "Hepsi" seçilebilir.

## Ölçüm (11 Aralık 2026, dal `claude/bolge-kronoloji-1211-282284`, kosu-inis-1210 üstü)

- Yerleşim 5556 (22'si ülke poligonu dışında, en yakın kıyıya bağlandı).
- Devlet 2316 (künyeler + Osmanlı): yerleşimden 1859 · yalnız başkentten 222 · yalnız künyenin `bolge`
  alanından 235 · etiketsiz 0.
- Madde (aynı madde birden çok dizide sayılır) 33806: yerinden 32626 · taraftan 366 · devletten 502 ·
  **belirsiz 312** (hiçbir bölge havuzunda görünmez).
- Her atom en az bir kıtada ve bir 3. katman bölgesinde.
- Bölge başına devlet/madde sayısı: üreticiyi `--kuru` ile koştur.

## Bilinen sınırlar

- 235 devletin etiketi yalnız künye `bolge` alanından gelen kaba atomdur (ör. `bati-avrupa` → Fransa,
  `okyanusya` → Pasifik): haritada yerleşimi ve eşleşen başkenti olmayan kayıtlar.
- Ülke sınırı bugünküdür; etiket coğrafyadır, o günkü siyasî sınır değildir.
- Puansız maddeler (çoğu künye içi kronoloji) "otomatik" eşikte büyük bölgelerde elenir.
