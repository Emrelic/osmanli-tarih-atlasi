# LAB — "kavram ve düşünce" ek okuma, parti 2 (15.12.2026)

Dosya: `data/ekokuma_kavram_lab_1215b.js` (`window.EKOKUMA_KAVRAM_LAB_1215B`), 37 kart; hepsi `tur:"kavram"`,
`yayin_adayi:false`. Pilot (`lab-kavram-1215`, 8 kart) ile aynı aile; kimlikler çakışmıyor.
Her kartın `olay`ı, madde kimliğinden kronoloji dosyasındaki `t|b` okunarak betikle kuruldu (elle yazılmadı).
Yükleyici borcu (KASA): `ekokuma_kavram_lab_1215b` → js/app.js `_EKOKUMA_DOSYA_ADLARI` + index.html `<script>`.

## Yerleştirme: 40 kavram → 37 yerleşti, 3 yerleşemedi
| alan | yerleşen |
|---|---|
| felsefe (8) | Machiavelli m-010536 · bilimsel devrim/Kopernik m-011092 · Galileo davası m-012320 · Newton m-012891 · Spinoza m-012777 · Aydınlanma/Ansiklopedi m-013647 · Grotius m-012079 · insan hakları m-014110 |
| teoloji (8) | teslis/İznik m-001297 · ikonoklazm m-032383 · 1054 ayrılığı m-004587 · Trent m-011124 · Kalvinci kader m-011382 · papalık yanılmazlığı m-015953 · vahdet-i vücûd m-006885 · Mevlânâ–Şems m-007059 |
| sosyoloji (6) | Tanzimat/modernleşme m-015294 · Weber/meşruiyet m-017718 · matbaa m-009567 · Vestfalya/egemenlik m-012512 · hukukun üstünlüğü m-006594 · sınıf mücadelesi m-015980 |
| antropoloji (4) | Valladolid m-011186 · ırk/kölelik m-015446 · neolitik/çanak-çömlek m-000005 · oryantalizm m-014343 |
| psikoloji (2) | koşullanma m-016655 · bîmâristan/akıl hastalığı m-006467 |
| ekonomi (9) | merkantilizm m-012827 · kolonyalizm/Tordesillas m-010257 · şirket-devlet m-011972 · Smith m-013921 · Sanayi Devrimi m-013811 · Balta Limanı m-015264 · kapitülasyon m-010982 · sosyalizm m-017241 · Keynes m-017844 |
Yerleşemedi (kaynak okunamadı; zorlama yerleştirme yapılmadı): anonim şirket/Amsterdam borsası m-011982 · Tahıl Yasaları
m-015409 · merkez bankası/kamu borcu m-012996.

## Ölçüm
| grup | kavram | kart | alt ajan token | süre | token/kart |
|---|---:|---:|---:|---:|---:|
| C1 | 10 | 10 | 266.088 | 4 dk 24 sn | 26.600 |
| C2 | 10 | 10 | 331.948 | 6 dk 32 sn | 33.200 |
| C3 | 10 | 10 | 170.805 | 10 dk 25 sn | 17.100 |
| C4 | 10 | 7 | 214.050 | 7 dk 36 sn | 30.600 |
| toplam | 40 | 37 | **982.891** | ~18 dk duvar (2 paralel) | **26.600 / yerleşen kart** (24.600 / kavram) |
Pilot 33.600 idi; hazır URL brifi ile ~%21 düştü. LAB ana oturumunun koordinasyon tokeni ölçülmedi (tahmin kart başı 2-3 bin).

## Kaynak kalitesi (her kartın ic_not'unda ayrıntı)
- SEP/IEP/TDV Chrome tam metninden okundu; WebFetch kullanılmadı. Ama `get_page_text` 50.000 karakterde kesiliyor:
  C1'de SEP copernicus/spinoza/newton ana maddeleri okunmadı (yan maddeler kullanıldı), Galileo §5 ve insan hakları §4
  okunmadı. C2'den sonra brife JS ile bölüm okuma eklendi.
- Yalnız makale ÖZETİNE dayanan kartlar (ikinci okuyucu şart): merkantilizm m-012827, Sanayi Devrimi m-013811, Keynes m-017844.
- Sığ/eksik: Kalvinci kader (TDV'de Kalvinizm/Calvin maddesi yok), matbaa (Eisenstein okunmadı), Trent (aklanma okunmadı),
  kapitülasyon (1536 metninin geçerliliği tartışması okunmadı, kartta yok).
- SEP yazar adları sayfada görünmedi; künyedeki yazar adları (Smith, Socialism) teyit edilmeli.
- Gün notu: Mevlânâ–Şems m-007059 atlas 1244-01-01; TDV ŞEMS-i TEBRÎZÎ 29 Kasım 1244 (Eflâkî, tek kaynak) — yazıcı işi.

## BORÇ (okunmadı)
Boxer / Gelderblom–Jonker (VOC borsası) · SEP Ricardo ya da Schonhardt-Bailey (Corn Laws) · Dickson, Financial Revolution
(Bank of England) · Crafts/Harley/Mokyr (Sanayi Devrimi) · Wapshott (Keynes–Hayek) · Pamuk 1988 (Balta Limanı) ·
İnalcık EI2 "Imtiyāzāt" (kapitülasyon) · Eisenstein (matbaa) · akademik Calvin kaynağı · TDV ASABİYET (403, pilot).
