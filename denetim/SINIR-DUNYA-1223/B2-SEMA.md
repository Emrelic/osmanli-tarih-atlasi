# B2 GÜVENİLİR TUR — ortak şema (KASA, 23.12.2026)

Emre emri (MACAIR 13:40 aktarımı): sonuçlar güvenilir, hatalar giderilir, bütün dünya yeniden, bütün
makinelerde. Bu dosya dört makinenin AYNI kolonla yazması içindir. Tek kural kaynağı F8'dir.

## Kural: F8 (Emre 5.10.2026; 23.12.2026 KASA ekranında teyit: "F8 korunsun, imza günü doğru")
- Harita sahiplik kırılması (`s:` içindeki `d:`) = **de jure devir = antlaşma imza günü.**
- **Tek taraflı bağımsızlık ilanı** (antlaşmasız; SSCB ardılları, Tayvan, Moğolistan vb.): harita günü
  **ilan günü**; tanınma, BM üyeliği, SSCB'nin dağılması (26.12.1991) ayrı maddeler (Emre kararı 13:50,
  MACAIR aktarımı; KASA ekranında teyit bekleniyor). Satır `not`una "kural: ilan günü" yazılır.
- Antlaşma ya da yürürlük yasası devir günlerini **kendisi** belirliyorsa o gün de jure sayılır
  (Münih 29.09.1938 → aşamalı 1-10.10.1938; Rodezya-Nyasaland Federasyonu yürürlük 1953-08-01).
- Fiilî askerî işgal/denetim **`isg:`** katmanıdır; sahiplik değildir.
- İlan, tanınma, referandum, BM üyeliği, onay ayrı kronoloji maddeleridir; harita kırılması değildir.
- **İç organın başka devlete katılma/birleşme ilanı** (Bukovina 28.11.1918, Slovakya 30.10.1918,
  Hırvatistan 29.10.1918, Besarabya 27.03.1918 J. = 09.04.1918 G.) `d:` değildir: ayrı madde; `d:`
  antlaşma imzası (Saint-Germain 10.09.1919, Trianon 04.06.1920, Paris Protokolü 28.10.1920); ara `isg:`
  (MACAIR 23.12; "ilan günü" yalnız yeni devletin bağımsızlık ilanı içindir).
- **Antlaşma metni devir günü vermiyorsa** `d:` imza günüdür (Versay md.100 Danzig, md.119 Kamerun: "renounces"
  → 28.06.1919; yürürlük 10.01.1920 ayrı madde). **İstisna:** imzada egemenlik devri yazmayan, devri
  aşamalı bir mekanizmaya bağlayan antlaşma (New York 15.08.1962, UNTS 6311: UNTEA → Endonezya): `d:`
  aşamaların uygulandığı günler (01.10.1962, 01.05.1963; akademik kaynak Saltford), imza ayrı madde
  (MACAIR 23.12).
- **Yürürlüğe girmeyen antlaşma** (Bükreş 1918, Sèvres 1920): `d:` değişmez; fiilî işgal `isg:`;
  antlaşma maddesi `toprak:false`.
- **Osmanlı toprakları 1918-1923** (Levant, Irak, Yemen, Arap yarımadası): Lozan'a kadar de jure
  Osmanlı, Müttefik/öteki idare `isg:`; `d:` Lozan imzası 24.07.1923, yürürlük 06.08.1924 `ic_not`ta
  (Emre kararı, MACAIR aktarımı 23.12; KASA ekranında teyit bekleniyor). Yama EMRELIC'te; Osmanlı
  çekirdeği olduğu için kapıdan önce harita ölçümü yapılır.
- **§151 (antlaşmasız fetih/ilhak) — KARAR** (Emre 23.12, kapsam MACAIR 23.12; VERI-YAPISI §151 "İKİ
  KATMAN"): **07.01.1932 (Stimson) sonrası** sahiplik yalnız antlaşma, rıza ya da uluslararası genel kabulle
  değişir; tanınmayan işgal/ilhak her yerde `isg:` (sahip değişmez). **1932 öncesi** tahrir/idare ölçütü
  sürer. Bu nedenle "kural-bekliyor §151" satırları bu ölçütle kapanır: 1932 sonrası tanınmayan ilhakta
  UYUMLU = d: değişmemiş + `isg:` var. Baltık 1940 "d: SSCB" kararı GERİ ÇEKİLDİ (1991'e dek SSCB `isg:`).

## Evren: ortak toplayıcı
`py -I denetim/SINIR-DUNYA-1223/B2-toplayici.py` (güncel `origin/main`den açılmış worktree'de).
- `data/*.js`teki `kimlik:"m-..."` taşıyan her nesne (paket_* hariç). KASA 23.12: 34.480 madde.
- Çıktı `B2-maddeler.tsv` commit'lenmez; her makine kendi üretir. Basılan sayılar (madde, çift, kimliksiz)
  raporun ilk satırına yazılır. Çift kimlik 0 değilse önce kapıya bildirilir.
- CShapes 2.0: `Documents\atlas-kaynaklar\cshapes-2.0\` (KASA'da). Başka makine resmî kaynaktan
  (icr.ethz.ch/data/cshapes) indirir; repoya girmez.

## Eşleme (hata ② giderimi)
Bir CShapes değişimi bir maddeye yalnız ülke adıyla bağlanmaz. Eşleme üç anahtarla **elle** yapılır:
olay adı/başlığı + gün (±30) + devlet kimliği (`taraflar`/`devlet`). Otomatik öneri ayrı kolondadır,
kanıt değildir.

## Çıktı: dört makine, tek biçim
Dosya: `denetim/SINIR-DUNYA-1223/B2-<MAKINE>.tsv` (+ kısa `B2-<MAKINE>.md` özet). Sekme ayrımlı, UTF-8,
başlık satırı aynen:

```
olay_id	bolge	cshapes_gunu	atlas_d_gunu	f8_gunu	f8_kaynak	sinif	alt_sinif	otomatik_oneri	guven	yama_durumu	olcen	capraz_olcen	not
```

| kolon | değer |
|---|---|
| `olay_id` | kronoloji kimliği `m-…`; madde yoksa `YOK` |
| `bolge` | ülke/bölge (ISO-2 ya da atlas künye id'si) |
| `cshapes_gunu` | CShapes 2.0 değişim günü (YYYY-AA-GG) ya da `-` |
| `atlas_d_gunu` | atlastaki `d:` kırılma günü (ölçülen ağaç: `origin/main@<kısa sha>`) |
| `f8_gunu` | F8'e göre de jure gün; kaynak yoksa `TEYITSIZ` |
| `f8_kaynak` | yazar, eser, yıl, sayfa/URL (akademik; Vikipedi/forum/blog yazılmaz) |
| `sinif` | `UYUMLU` · `KISMI` · `UYUMSUZ` · `NA-STATU` (statü değişimi: haritada kırılma beklenmez, sayıma girmez) |
| (eşik) | **UYUMLU:** atlas `d:` günü = `f8_gunu` ve haritada kırılma ±1 günde · **KISMI:** gün doğru ama kapsam eksik (yerleşim/alan < %100) ya da fark ≤ 30 gün · **UYUMSUZ:** fark > 30 gün, kırılma yok ya da yanlış sahip (MACAIR 23.12; EMRELIC çapraz denetiminde eşik tanımsızdı) |
| `alt_sinif` | `VERI` · `VERI(kunye)` (künye eksiği) · `ARAC` · `TASARIM` · `BAYAT` (yalnız KISMI/UYUMSUZ'da) |
| `otomatik_oneri` | betiğin önerdiği sınıf (karar değil, karşılaştırma için) |
| `guven` | `cift` (iki bağımsız akademik) · `tek` · `teyitsiz` |
| `yama_durumu` | `yok` · `dal:<ad>@<sha>` · `main@<sha>` · `kural-bekliyor` |
| `olcen` | ölçen makine (KASA/HAVVA/UMIT/EMRELIC/MAC) |
| `capraz_olcen` | çapraz denetimi yapan makine; yoksa boş |
| `not` | kısa; okunamayan kaynak "okunmadı: <site> 403" |

## Güven kuralları (hata ④ ⑤)
- Sınıf her satırda kaynak okunarak ya da elle verilir; `otomatik_oneri` ile aynı olsa bile.
- De jure gün kaynaksızsa `f8_gunu=TEYITSIZ`, `guven=teyitsiz`; **veri yazılmaz.**
- Engelli kaynak (403, bot engeli, paywall) dolanılmaz; satır `B2-EMRE-METIN.md` listesine
  ("Emre'den metin bekliyor": kaynak + aranan olgu) yazılır.
- "Bulunamadı" ile "okunmadı" ayrı yazılır.

## Çapraz denetim (hata ⑦)
Her makinenin satırlarının %10'u (en az 5) başka makinece bağımsız ölçülür: seçim
`random.Random(1223).sample`, olay_id sırasıyla. Çapraz ölçen yalnız `f8_gunu`, `f8_kaynak`, `sinif`
kolonlarını kendisi doldurur, sonra karşılaştırır. Fark çıkan satır her iki makinenin raporuna
"ÇAPRAZ FARK" diye yazılır, hakem kuralı ("Hakemli karar") işler.

**Eşleme** (KASA, MACAIR isteği): KASA satırlarını EMRELIC · EMRELIC satırlarını KASA · HAVVA satırlarını
UMIT (hafif; mesai kuralı) · UMIT satırlarını MAC (7 satır, MAC yürütüyor). Çapraz ölçen kendi dalında
`B2-CAPRAZ-<olcen>-<kaynak makine>.tsv` yazar (aynı kolonlar, `capraz_olcen` dolu).

## Bayat harita (hata ⑥)
Yamalar `main`e girince koşu yapılır, sonra B2 yeniden ölçülür. O zamana dek, yaması dalda olan satır
`yama_durumu=dal:…` ile işaretlenir ve `sinif` ölçüldüğü ağaca göre verilir.

## Paylaşım
- KASA: Avrupa + SSCB + Balkanlar. Diğer bölgeler MACAIR planındadır.
- Her makine kendi dalında: `b2-<makine>-1223`; KASA kapıdan geçirir.
