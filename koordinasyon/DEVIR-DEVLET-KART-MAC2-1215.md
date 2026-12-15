# DEVİR — MAC 2 devlet kartı (bant 181-240), 15.12.2026

Dal: `claude/devlet-kart-mac2-1215-6d3d70` (son commit f070018c4). Hepsi `data/ekokuma_mac2_devlet_{A..I}_1215.js`; yükleyici satırı (index.html) KASA borcu. MAC-1'den alınan `data/ekokuma_mac1_devlet_1215.js` 4 kartı açık (Bahmenî, Ravenna, Zübeyrî, Türgeş), 2'si gizli (Ziyâdî, Zürey'î).

## Sayılar (ölçüm: node ile her dosya yüklendi)
Yeni kart 38 (A5 B2 C4 D3 E4 F5 G5 H4 I6); açık 11 (A: Sâmânî; B: Lahor 1186; D: Atina x2; E: İsveç x2; F: Gâhadavâla x2; I: Hamdânî-Musul, Mirdâsî-Sâlih), gizli 27.

## Kartsız kalanlar (ESIK=3/2'de de madde yok ya da kaynak yok)
Amalfi, Aversa, Rimini, Urbino, Çandela, Hasanveyhî, Dobruca, Galatya, İsrail, Lizimakhos, Atropatene (madde yok); Bologna, Kalaçuri, Monako, Eretna, Urfa-1144 dışı (okunabilir kaynak yok). Bantta kalan: Shang, Cizre-Botan, Gutium, Samsi-Adad, Elam-Şimaşki, Wei/Han (Zhou), Lür-i Büzürg, İnançoğulları, Cebele, Hissar, Han-Zhao, Çobanoğulları, Ebla, Menteşe, Ramazanoğulları (Anadolu beylikleri TDV ister; antik Yakındoğu/Çin kamu malı OCR zayıf).

## Defterler
BORC D-MAC2-1215-1…6, ÇELİŞKİ Ç-MAC2-1…6 (kartlar dalda).

## İpuçları
- `arac/devlet_onem_adaylar.py` + `ESIK` ortam değişkeni (yerel, commit edilmedi; satır 51'de `>= int(os.environ.get("ESIK","4"))`). Gerekenler: `origin/devlet-onem-1214` (araç, yükleyici), `origin/claude/madde-devlet-1214-b0f97f` (data/madde_devlet.js). macOS'ta `timeout` yok.
- İkinci kaynak çoğunlukla kartların `ic_not` sonunda "İKİNCİ KAYNAK ADAYI". Ajanlar gizli kartlara `yayin_adayi:false` yazmayı unuttu → her teslimde `node` ile A/G dizilişini ölç.
- İndirilemeyenler: CMH VII, Cambridge History of Poland, Livy/Diodoros (Loeb), Gibbon Haçlı bölümü, Polybios II.43 (inen ciltte yok).
