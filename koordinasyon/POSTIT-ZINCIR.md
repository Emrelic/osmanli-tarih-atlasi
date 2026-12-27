# Post-it zinciri — gez, yaz, sahiplen, denetle, değerlendir, çöz (Emre, 27 Aralık 2026)

Emre'nin isteği: altı bilgisayar her devleti gezsin, şüpheliyi post-it yapsın; her notun sahibi bir oturum olsun;
Claude ilk denetimini yazsın; Antigravity Emre'nin yerine değerlendirsin; çözülene kadar yazışsınlar ve düzeltsinler.

## 27 Aralık gecesi neden koptu (ölçüldü)
| Kopan yer | Sebep | Çare |
|---|---|---|
| Claude yazdıktan sonra not sahipsiz kaldı (25 not) | dağıtıcı `son:claude` ve `karar-bekliyor` notları listeden atıyordu | artık atmaz (`sahip_ister`) |
| Antigravity yazdı, Claude dönmedi (55 not) | sahip oturum uyumuş; not 7 gün kimseye açılmıyordu | sıra Claude'dayken 6 saat hareketsiz not yeniden alınabilir |
| Bekleme betiği ölüyordu | ~1 MB'lık liste ağda yarım iniyor, hata yakalanmıyordu | küçük sayfa + yeniden deneme |
| Yeni not için oturum açılamıyordu | Emre yazmadan başlayan turda uygulama yeni oturumu reddediyor | açık yürütücü işi kendi alır (`is-bekle`) |
| Antigravity neye bakacağını bilmiyordu | sıra listesi yoktu | `agy-sira --bekle`, `agy-yanit` |

## Her bilgisayar kendi döngüsünü yürütür (Emre, 27 Aralık 2026 gece) — teker teker kurulur
Sıra: HAVVA (deneme) → KASA → UMIT → EMRELIC → LAB. Yeni makine, öncekinin döngüsü kapanınca eklenir: ad `arac/not.py`
`AYRIK_MAKINELER`e yazılır. O andan sonra `gezi:<ad>` notlarını yalnız o makinenin Claude yürütücüsü ve Antigravity'si alır.
- **Gezgin + yürütücü:** kendi payını gezer (`gezi_devlet.js sirada <AD>`), notu `not_ac.py --kim <AD>` ile açar,
  `is-bekle --makine <AD> --yalniz-makine` ile kendi notlarını alır. Boş bellek 4 GB'ın altındaysa gezi, Claude ve Antigravity aynı anda çalışmaz.
- **Antigravity:** `ANTIGRAVITY-POSTIT.md`, `--makine <AD>`, dal `postit-agy-<ad>`. İşini o makinenin Claude'u denetler.
- **Kaynak siteleri:** o makinenin Chrome'unda; girişi Emre yapar. Açılmayan kaynak için `not.py kaynak N --istek` yine Mac'e gider.
- **Ortak kalan:** `main` kapısı tektir, koşu tektir, toplam not sınırı ve hız freni bütün makineler içindir.
- **Deneme ölçütü (HAVVA):** 10 devlet, en çok 5 not. Kapandı sayılır: her notta Claude raporu + Antigravity cevabı var,
  düzeltmeler tek dalda ön kapıdan 0 ile geçip `main`e girdi, sahipsiz ve uyuyan not yok.

## Donanım freni (Emre, 27 Aralık 2026)
Koşu Mac'te sürerken Mac'te `on_kapi.py`/`denetle` koşturulmaz; koşular gece, kapı turları gündüz (Emre, 27.12).
Bilgisayar sıkışıksa (boş bellek < %20, ya da < %45 iken takas > %80) `is-bekle` bir yürütücüye en çok 2 not verir; rahatlayınca
8'e döner. Sıkışıkken yeni oturum açılmaz. Ölçüm yalnız macOS'ta; öteki makinede koordinatör gözle yapar.

## Antigravity de çözer (Emre, 27.12)
Sahipsiz notu Antigravity `agy-al` ile alıp `postit-agy-2712` dalında çözebilir; `agy-coz` ile teslim eder. Claude yürütücüsü
"ÇÖZÜM (Claude denetlesin)" yazan notta işi baştan yapmaz: commit'i ve kaynağı denetler, doğrulayamadığını geri yazar.

## Kalite kuralları (Emre, 27 Aralık 2026 akşam)
1. **Anlaşma kanıt değildir.** `cozuldu`/`dogru-bulundu`, `--mutabik` ve `agy-coz` metninde `Kanıt:` satırı zorunlu (araç reddeder):
   `Kanıt: <yazar, eser, sayfa ya da URL> — "<kısa alıntı>"` ya da `Kanıt: ölçüm — <komut> → <sonuç>`. Alıntı bir cümleyi geçmez.
   Denetleyen taraf aynı alıntıyı tekrar etmez; kaynağı KENDİ açar ya da ölçümü kendi koşar.
2. **Kaynak açılmıyorsa** ("403", paywall): engeli dolanma, veri yazma. `not.py kaynak N --istek "TDV isa-celebi: 1402'de nerede"`.
   Mac'teki kaynak okuyucu Emre'nin Chrome'unda okur, sayfa ve kısa alıntıyla cevaplar; not sana geri döner.
3. **Toplu değişiklik:** 50'den çok kaydı/maddeyi değiştiren iş AYRI dalda durur; bütünü betikle ölçülür (önce/sonra, kaybolan
   anlam, boş alan), Opus denetler. Aynı dala başka iş eklenmez.
4. **Koşu bekleyen:** sınır/sahiplik/nokta düzeltmesi haritada ancak sonraki tam koşudan sonra görünür → `yanit … --durum cozuldu
   --kosu-bekliyor`. Etiket sitede "Koşu bekliyor" görünür; not AÇIK kalır, kuyruğa sayılmaz. Koşu inince `GEZI-BAK.js` ile
   haritada bakılır, sonra `arsivle N --haritada-gordum`.
5. **Tek sahip:** her iş (borç satırı dahil) önce `not.py al` ile sahiplenilir; koordinatör aynı notu iki tarafa vermez.
   `--model` HER ZAMAN yazılır (`bakan:` etiketi). Motor, çelişki, tasarım işi Opus'undur.
6. **Ön kapı:** dalı KASA'ya vermeden `python3 arac/on_kapi.py` (Mac ~2 dk; ilk koşu ~4). Çıkış 0 olmadan "hazır" yazma.
7. **Metin düzeltmeleri birikir:** madde başlığı/detayı değişince 29 dil yeniden çevrilir (27.12'de tur başına ~1,2 M token). Metin
   değiştiren commit'ler ayrı dalda toplanır, günde BİR kez kapıya girer; harita/veri düzeltmeleri beklemez.

## Kapalı döngü (Emre, 27 Aralık 2026: "bisiklet zinciri gibi döngüsel")
gezgin not açar → yürütücü analiz eder, rapor yazar, düzeltir → Antigravity ölçer, itiraz eder ya da mutabık yazar →
(Emre'ye soru varsa not onu bekler; döngü öteki notlarla sürer) → düzeltme ana dala girer → yürütücü arşivler →
gezgin sıradaki maddeye geçer. Hiçbir halka bir öncekini beklerken durmaz: bekleyen not kenarda kalır, sıradaki alınır.
Uzayan yürütücü devir notu yazar ve koordinatöre "taze yürütücü gerekiyor" der.
Döngünün kapanması için düzeltme dalının `origin`e itilip KASA kapısından geçmesi gerekir; itme onayı o oturumda
Emre'den istenir, verilmişse sonraki commit'ler sorulmadan itilir ve KASA'ya tek satır bildirilir.

## Yürütücü oturumu (her bilgisayarda 1, işi çoksa 2)
Bir oturum, sırası Claude'da olan en çok 8 notu birlikte taşır; not başına ayrı oturum açılmaz (kaynak ve token).
Aynı bölge ve kök nedendeki notları birlikte çöz. Emre'yi bekleyen ve biten not sayılmaz.
1. `py arac/not.py is-bekle --model <sonnet|opus> --makine <AD>` — Bash `run_in_background: true`. Model beklerken çalışmaz.
   `--makine`: önce bu bilgisayarın açtığı gezi notları gelir; bitince ötekilere yardım edilir.
   Bağlam %50'yi geçtiyse `--yalniz-cevap` ekle (yeni not alma).
2. Uyanınca:
   - `YENI #N` → `py arac/not.py al N --havuz --model <…>` · çıkış 3 ise geç. Önceki bütün yorumları oku, kaldığı yerden sürdür.
   - `CEVAP #N` → `py arac/not.py oku N`; Antigravity'nin dediğini uygula ya da kaynağıyla itiraz et.
   - `CEVAP #N [mutabik]` → kalan düzeltmeyi bitir, commit'le, kapat.
3. Araştır, kaynağı **kendin oku**, düzelt, kendi dalında commit'le.
4. `py arac/not.py yanit N --dosya F --durum <arastiriliyor|cozuldu|dogru-bulundu|karar-bekliyor>`.
   Her yanıt şunu taşır: ne ölçtüm · kaynak · ne değişti (dal + commit) ya da neden değişmedi · Antigravity'ye açık soru.
   Yalnız Emre'nin verebileceği kararda ayrıca `--emre-karari`.
5. 1'e dön. "Bekliyorum" yazmak yetmez: betik gerçekten arka planda koşuyor olmalı.

## Antigravity (Emre'nin yerine değerlendirir)
Yönerge: `koordinasyon/ANTIGRAVITY-POSTIT.md`. `agy-sira --bekle` ile sırasını bekler, `agy-yanit` ile yazar.

## Arşiv (Emre, 27 Aralık 2026: "işi bitince arşivlenecek"; 16.10'daki "yalnız Emre arşivler" kuralının yerine)
Yürütücü `py arac/not.py arsivle N` yapar, **ancak** üçü birden sağlanınca: ① Antigravity `--mutabik` yazdı ② Emre'ye soru
yok (`karar:emre` yok) ③ değişiklik gerekmedi (`dogru-bulundu`) **ya da** düzeltme `origin/main`de (`git merge-base
--is-ancestor <commit> origin/main`). Dalda bekleyen düzeltme "bitti" değildir: not açık kalır. Harita koşu bekliyorsa bunu
arşivden önceki son yoruma yaz. Antigravity arşivlemez.

## Not ne zaman biter
- **Mutabık + çözüldü:** Antigravity `--mutabik` yazdı, Claude düzeltmeyi commit'leyip `cozuldu` ya da `dogru-bulundu` yaptı.
  Arşiv koşulu yukarıda. "Çözüldü" haritada görünüyor demek değildir: sınır değişikliği bir sonraki koşuyu bekler.
- **Emre'de:** `karar:emre`. İki yolla konur: karar gerçekten Emre'nindir ya da 4 turda anlaşılamadı. Emre sitede yazınca
  zincir kaldığı yerden sürer.
- Claude mutabakattan sonra çözümü değiştirirse `mutabik` düşer, Antigravity yeniden bakar.

## Yetki sınırı
Antigravity ve Claude içerikte anlaşıp **dalda** düzeltir. `main`, yayın, koşu, silme, arşiv, kural değişikliği ve dal itme
bu zincirin dışındadır: onayı Emre'den o oturumun kendi ekranında istenir. Kaynaksız anlaşma çözüm değildir:
akademik kaynak yoksa veri değişmez, `BORC-DEFTERI.md`ye "teyitsiz aday" yazılır.

## Bölge bölge gezi
Emre kararı, 28 Aralık 2026: her bilgisayar bir coğrafyayı alır ve onu zaman sırasıyla gezer. Pay tek yerdedir: `arac/gezi_pay.js`.
- **Sıra:** bölge → zaman dilimi (1281-1501 · 1501-1736 · 1736-1925 · 1925-bugün · 1281 öncesi) → `GEZI-SIRA.md` önem sırası.
- **Zincir izle:** devleti tek başına değil, toprağın el değiştirmesiyle gez: kim aldı, kimden, hangi gün, maddesi var mı, haritada görünüyor mu.
- **İki bölgenin sınırı:** sorunu ilk gören yazar; not açmadan önce o yer ve günde açık not var mı bakılır.
- Osmanlı madde madde gezilir (`gezi_madde.js`), tek gezgini MAC'tir.

`node arac/gezi_devlet.js ozet` (2.324 devlet): HAVVA önce İran, sonra Balkanlar ve Avrupa 471 · EMRELIC Anadolu, Kafkasya, Irak, Suriye, Arabistan 336 ·
UMIT Mısır ve Afrika 419 · KASA Doğu ve Güneydoğu Asya, Okyanusya 421 · LAB Amerika, İtalya, İberya 392 · MAC Güney ve Orta Asya, Sibirya 285.
1. `node arac/gezi_devlet.js sirada <AD> 10` → sıradaki on devlet: bakılacak gün ve yer, veriden hesaplanan şüpheler.
2. Sitede o gün o yere git. Bak: rengi ve sınırı doğru mu, komşuya taşıyor mu, delik var mı, adı ve ömrü doğru mu, kronolojide
   değişim anlatılıyor mu. Emin olmak için `origin/main` verisini oku: veri doğru, harita eskiyse not açma, "koşu bekliyor" yaz.
3. Şüpheliyse `py arac/not_ac.py --kim <AD> --gun … --enlem … --boylam … --dosya F`. Mükerrerse (çıkış 3) açma.
4. `node arac/gezi_devlet.js bitti <AD> <kimlik…>`.
Makine başına çözülmeyi bekleyen not 20'yi geçemez: araç yeni not açmaz, çözüldükçe yer açılır. HAVVA ve UMIT'te eczane işi önce
gelir; mesaide (Pzt-Cmt 09-19) tarayıcı gezisi yapılmaz, yalnız hafif veri okuması. LAB'da site donarsa yalnız veri şüphelerine bakılır.

## Ücretli ve girişli kaynaklar
Emre Mac'teki Claude tarayıcısında oturum açar; parolayı yalnız o yazar. Girişli kaynak isteyen notu Mac'teki yürütücü okur. Başka
makinedeki yürütücü notta "girişli kaynak gerek: <künye>" yazar. Kapalı siteye dolambaçlı yoldan girilmez; açılmayan "okunmadı" yazılır.

## Sağlık ölçümü (model harcamaz)
`py arac/not.py zincir` → her not kimde bekliyor, sahipsiz ve sahibi uyuyan sayısı. İyi durum: sahipsiz 0, uyuyan 0.
