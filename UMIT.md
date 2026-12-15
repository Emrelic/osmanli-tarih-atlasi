# UMIT raporu — 15 Aralık 2026 — UMIT 15 ARALIK (devir)

## Yapılan (dal + içerik; hepsi origin'de, main'e girmedi; KASA kapısı koordinatörde)
- umit-tartisma-1215 (Osmanlı 50 aday TSV + ilk kartlar), -b (11 kart), -c (Galata m-009727 t→1453-06-01, Mevlânâ–Şems m-007059 t→1244-11-29, Bizans pilotu 5 kart), -d (İran 8 kart), -e (komşu devletler 9 kart), -f (Osmanlı 20 kart), -g (Osmanlı 3 + Akdeniz 12 = 15 kart; Venedik/Ceneviz/Mısır/Papalık), -h (Batı Avrupa 10 kart), -i (Roma hattı 7 kart).
- Diğer UMIT dalları: umit-altigun-1215, umit-hakem-1215, umit-kunye-1215 (tuz onayı), umit-kabile.
- Kart toplamı yaklaşık 105, hepsi yayin_adayi:false (LAB okuyana kadar kapalı). tur "tartisma-meselesi": KASA js/app.js EKOKUMA_TUR + _EKOKUMA_DOSYA_ADLARI + index.html script satırı kaydı gerek (UMIT dokunmadı).
- Aday TSV'ler denetim/: TARTISMA-OSMANLI-ADAY-1215 (yalnız origin/umit-tartisma-1215'te), -OSMANLI-2-PARTI, -BIZANS, -IRAN, -KOMSU, -AKDENIZ, -BATI-AVRUPA, -ROMA.
- Defterler: CELISKI Ç-TARTISMA-1..27 (dallara dağılmış, çakışma yok: 1-2 b, 3-5 c, 6-7 d, 8-10 e, 11-13 f, 14-20 g, 21-24 h, 25-27 i), BORÇ D-TARTISMA-1215b..i.
- Hiçbir atlas günü hakem şartıyla değiştirilmedi (Galata ve Şems dışında); günler yalnız ic_not/CELISKI/BORÇ'a yazıldı.

## Yarım
- Kalan ülke/hat listesi (koordinatör): Almanya, Hollanda, Danimarka, İsveç, ABD, Hindistan, Çin, Japonya, Fas, Trabzon (Roma hattında 8 aday okunmadı), Atina Dükalığı (Halmiros 1311, Atina 1456: ikinci kaynak okunamadı).
- Atlanan konular: Mısır seferi gerekçesi, Mehmed Ali isyanı (Kütahya Barışı 14 Mayıs 1833 çelişkisi), Vak'a-i Hayriyye, Bellini/Fatih portresi, Kandiye 21 yıl, Cambrai, Zonchio, Sakız 1566, Giustiniani, Mercidabık-Ridaniye ihanet tezi, Papa V. Pius–Kutsal Birlik, Esaret mektubu, Toulon, Navarin, Cezayir 1541, Üç Kral 1578, Açe, Cidde 1517, Seydi Ali.
- Açık hakem/çelişki: Prut 21↔22 Temmuz ve Kırım 8/19 Nisan (çevrim ölçüldü, gün değişmedi); Sokollu 30 Eylül↔12 Ekim 1579; Patrona 25↔28 Eylül 1730; Kefe 06-06↔06-09 (1475); Amasra 1459↔1461; Cem 13↔4 Mart 1489; 1798 savaş ilanı Ağustos↔9 Eylül; Pîrî Reis ölümü (atlasta m-011245/m-011248 mükerrer); 1261 geri alış 25 Haziran↔25 Temmuz; Epir 1204 atlas günleri; Süveyş ayrılışı 1538 vb.
- Eksik künyeler ve atlas soruları: BORÇ D-TARTISMA-1215f/g/h/i satırlarında (Önalp, Eyice, Carretto, Tansel, Naki adı vb.; Kefe/Amasra/Kıbrıs 1878 gün dayanakları).

## Yapılacak
- KASA: tartisma-meselesi türü kaydı; dalların kapıdan geçişi (1215b..i) koordinatör iletir.
- Yeni UMIT oturumu devraldığında: kalan ülke listesinden devam, aynı yöntemle.

## Emre'den beklenen
- Yeni UMIT oturumunun açılışı (koordinatör onay alır). Yeni künye (devletler.js/BOYALAR) onayı yalnız Seyşeller, Vietnam, Yukarı Volta için verildi (umit-kunye-1215).

## Çalışan yöntem (kural özeti)
1. TSV: ülke başına 15-40 aday (7 duygu merceği: tartışmalı, şaşkınlık, öfke, üzüntü, tiksinti, komik/ilginç, skandal), HASSAS satırlar işaretli ve açılmaz (soykırım/tehcir sözcüğü, katliam/idam ayrıntısı, ölü/göç sayıları, çocuk istismarı ayrıntısı, grafik şiddet).
2. En çok 2 paralel Sonnet ajanı; her biri 2 devlet; yalnız scratchpad'e yazar (not dosyası bati_A.md biçimi: Görüşler, Okunan kaynaklar (tam künye+URL), Tarihler, Bağımsızlık, KARAR). Brife: UA taklidi yok, 403 siteler (TDV, ISAM, Britannica, academia, core, JSTOR) yeniden denenmez, DergiPark 429'da 30-40 sn bekle, paywall=okunamadı=ATLA, Vikipedi/blog yok, günü hafızadan yazma.
3. Kart: iki okunabilir bağımsız tam metin yoksa atla; zincirleme (A→B atıf) kart ZAYIF işaretlenir ya da atlanır; tek kaynaklı gün ic_not'ta "tek kaynak" beyanı; atlas günü kaynakla çelişirse yalnız CELISKI/BORÇ, hakem şartı (iki bağımsız aynı farklı gün) olmadıkça atlas değişmez.
4. Dosya: data/ekokuma_tartisma_1215<harf>.js (window.EKOKUMA_TARTISMA_1215<HARF>), metin ≤900, node vm ile id benzersizliği + uzunluk sınaması; CELISKI/BORÇ satırı CRLF-güvenli Python ile (newline=''); commit adıyla (git add -- dosya; git commit -F), push HEAD:refs/heads/<dal>. denetle/paketle/surum_damgala/push_kapisi çalıştırılmaz.
5. Maliyet ölçümü: ajan token toplamı / kart. Gerçekleşen: ≈22k-62k/kart (ortalama ≈35k); hedef ≤35k.
6. Eczane mesaisi (Pzt-Cmt 09-19) kuralı: Claude+Python ≤%25 CPU/RAM; bugün mesai dışıydı.

## Ölçülemeyen
- Bu oturumun bağlam doluluğu ve haftalık token kullanımı ölçülemedi (koordinatör %65'te uyaracaktı).
- Belleten sayfalarının bir kısmı WebFetch özetleyicisiyle okundu (kartların kaynak alanında işaretli).
