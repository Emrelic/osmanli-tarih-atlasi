# EK OKUMA TEYİDİ — EMRELİC — 22.12.2026 (ilk tur)

Dal: `ekokuma-teyit-emrelic-2212`. Kapsam: `data/ekokuma_roma_antik_1212.js` (26 kart, ilk 20 incelendi) ve
`data/ekokuma_onem_iran_1214.js` (12 kart, ic_not'ları okundu). `main`e push yok; yükleyici satırı KASA'ya borçtur.

## Kural değişikliği (sırayla)
1. İlk emir: iki bağımsız akademik kaynak. 5 Sonnet ajanı 20 Roma kartını okudu.
2. MACAIR düzeltmesi: ic_not'ta zaten "çift teyit" yazan kartları yeniden araştırmadan ayır.
3. **Emre kararı (22.12.2026): tek ciddi akademik kaynak yeter** (okunmuş metin, olgu aynen, çelişki yok). Kartlar yeni araştırma yapılmadan buna göre yeniden değerlendirildi.

## Açılanlar (yayin_adayi:true) — 16 kart
| Dosya | Kart | Dayanak |
|---|---|---|
| Roma | roma-romulus-remus-kurulus-rivayeti | Livius 1.3-1.7 (çeviri okundu); modern destek kısmi |
| Roma | roma-lucretia-krallik-sonu-rivayeti | Livius 1.57, 1.60 + Schnaible, Greece & Rome 71/1 (2024) |
| Roma | roma-cannae-polybios-sayilari | Polybios 3.107, 3.113-117 (sayılar birebir) |
| Roma | nesne-roma-legion-ve-ordugah-polybios | Polybios 6.21-6.37; **metin düzeltildi** (komutan alanı kenarı ~200 ayak) |
| Roma | roma-marius-fakir-asker-ordu | Treccani 'Màrio, Gaio' + OCD 'Marius (1)', 'proletarii' |
| Roma | roma-sulla-roma-yuruyusu-88 | Appianos 1.55-60 + Cambridge UP bölüm 5 + Treccani 'Silla' |
| Roma | roma-spartacus-sayilar-ve-carmih | Treccani 'Spartaco' + OCD 'Spartacus'; Appianos; **metin netleştirildi** (500 kişi, 50 ölü) |
| Roma | roma-caesar-suikast-yirmi-uc-yara | Suetonius Div. Iul. 81-82 + Ziogas, Antichthon 50 (2016) |
| Roma | roma-aktion-kleopatra-antonius-kacisi | Plutarkhos Ant. 66-68 + Lange (2008) |
| Roma | roma-kleopatra-olumu-asp-rivayeti | Plutarkhos Ant. 84-86 (modern okunmadı) |
| İran | onem-iran-a-erdesir-soy-efsanesi-224-226 | Daryaee 2010, Anabasis 1 (tam metin) |
| İran | onem-iran-a-gokturk-sasani-ittifaki-eftalit | Toğay 2023 + Karadeniz 2011 (LAB ikinci okuyucu) |
| İran | onem-iran-a-yezdicerd-degirmenci-651 | Usluer 2023 + Pashazanous-Afkande 2014 |
| İran | onem-iran-b-gazne-gulam-komutanlar | Duman 2020 + Merçil 2006 |
| İran | onem-iran-b-mahmud-sultan-unvani | Durdu 2022 + Aydın 2025 |
| İran | onem-iran-b-bagrat-1064-iki-anlati | Güven 2025 + Sönmez 2026 |

Doğrulama: iki dosya Node ile yüklendi (Roma 26 kart / 10 true, İran 12 kart / 6 true).

## Açılmayanlar (false kaldı) ve nedeni
| Kart | Neden |
|---|---|
| roma-sulla-yasaklilar-sayi-farki | Plutarkhos 80+220+220 ve Appianos 40+1600 çerçevesi için kart metni düzeltilmeli (çelişki değil, sayım ölçütü farkı); düzeltme yapılmadı |
| roma-catilina-idam-kararinin-tartismasi | Caesar'ın önerisi: kart "sürgün ve mal müsaderesi", Morstein-Marx özeti "kalıcı hapis"; Plutarkhos Cicero 21 aslı okunamadı |
| roma-cicero-basi-ve-eli-rostrada | Treccani yalnız ölümü (7.12.43, Formia) doğruluyor; Rostra ayrıntısı okunmadı |
| roma-pompeius-misir-oldurulus-caesar-tepkisi | Treccani yalnız Mısır'da öldürülmesini doğruluyor; kartın ayrıntıları okunmadı |
| roma-rubicon-ve-calan-borazan-rivayeti | Figürün çaldığı (borazan/kamış) Suetonius aslıyla karşılaştırılamadı |
| roma-augustus-res-gestae-34 | RG 34 metni yalnız Wikisource çevirisinden, Turpin makalesi yalnız özet |
| roma-varus-felaketi-augustus-tepkisi | Koltermann yalnız özet düzeyinde; gece nöbeti, oyun adağı okunmadı |
| roma-augustus-olumu-zehir-sayinti | Galinsky önizlemesinde ölüm günü ve zehir söylentisi yok |
| roma-carrhae-surena-crassus-basi | Iranica 403; sayılar doğrulanmadı |
| roma-milvius-konstantinos-lactantius | Flower yalnız rüya/haç farkını doğrular; 28 Ekim günü ve ordu şahitliği okunmadı |
| Roma 21-26 (6 kart) | Bu turda **incelenmedi** (Adrianopolis, 395, Gaiseric, Nika, Justinianos vebası, Totila) |
| İran: hosrev-perviz-mektup-yirtma | Makaleler sıhhat tartışmasına girmiyor; "tarih gerilimi" cümlesi kartı yazanın yan yana koyuşu |
| İran: kudus-614, besasiri-bagdat, buveyhi-halife, adududdevle, buhara-ibn-sina | ic_not "kısmî teyit"; olgu aynen teyitli değil ya da özet-sürüm |

## Engeller (aşılmadı)
LacusCurtius/Thayer: sertifika süresi dolmuş. Perseids 502, Perseus ara sıra ECONNRESET. Iranica 403. Cambridge/JSTOR tam metin ücretli (yalnız özet). De Gruyter 405. Okunamayan her yer kartta "okunmadı" diye bırakıldı.

## Notlar
- Roma dosyasında ilk üç 'rivayet' kartında (Romulus, Lucretia, Kleopatra) kaynak antik metnin çevirisidir; modern destek kısmî. Emre'nin tek-kaynak kararı bunlara uygulandı; MACAIR isterse geri çevrilebilir.
- İran dosyası başlığı 12 kart diyor; MACAIR'in 21 sayısı bu dosyayla uyuşmuyor (olası: başka dosya).
- Ölçüm maliyeti: 5 Sonnet ajanı ≈ 470 bin token (ajan raporlarındaki toplam), 20 Roma kartı için 10 açılış.
