# Motor tasarım belgesi — tek koşu (18 Aralık 2026, MAC, Opus)

Girdi: `origin/worktree-havva-ortak-akil-1218` @60235cb3c `denetim/ORTAK-AKIL-POSTIT-1218.md` (iş **M**),
post-it #246 #236 #244 #233 #225 #218 (`py arac/not.py oku N`), `BORC-DEFTERI.md` B-GECE-1218-246/218/244/225.
Ağaç: `origin/main` @c5674866e (worktree `motor-tasarim-1218`). **Kod, veri, motor dosyası değişmedi**; bu
yalnız tasarımdır. Koşu 1218 bu Mac'te sürerken yazıldı: ağır betik koşulmadı, süreç öldürülmedi.

Kabul edilen ilke (Emre, 18.12): *ölü ya da sahipsiz noktanın toprağı komşuya geçer (kaynaksız sahip
yazılmaz); gerçekten eksik yer kaynakla nokta alır; kesin E/D hattı olan sınırda boya hatta kadar uzanır.*
#246'da **a** kabul edildi: MÖ'de 100 km sınırı yalnız deniz şeridinde kalır, 5 kural MÖ'de de geçerlidir.

## 0. Ölçülenler (bu belgenin dayanağı)

| Ne | Değer | Nerede / nasıl |
|---|---|---|
| Koşu 1218 bayrakları | `MOTOR_SINIR_KISIT=1 MOTOR_B_DOLGU=1 MOTOR_KUR_DEVIR=1 MOTOR_KUSATMA_BILESEN=1 MOTOR_YURUYUS_SAAT=40 MOTOR_UFUK_BANT=40 MOTOR_MO_YURUYUS_GUN=5 MOTOR_DOLGU_UFUK_GUN=10` … **`MOTOR_MO_SINIR` YOK** (varsayılan `1281-01-01`) | MAC, çalışan `dolgu.py` sürecinin ortamı (`ps eww`) |
| Koşu 1218 süresi | A (petek) **8 sa 43 dk** (00:31→09:14); Ⓑ dolgu 4.814 kesit, 5 işçi, ~10 GB, ısıtma ~2 sa (09:14'te başladı, 1,08 sa'da 2.580/4.814) | `~/atlas-kosu-1218.noindex/zaman.txt`, `dolgu.out` |
| Koşu 1218 tabanı | `4a7d7c9f4`: Biberach/Ravensburg/Kempten (`6eebbdc83`, #218) ve basamak düzeltmesi (`d5509cf97`, #225) **içinde**; #265 BOŞLUK beyanı (`4360da82c`) **içinde değil** | `git merge-base --is-ancestor` |
| `s:[] d:[] bos:"veri-yok" bit:` kaydı | **301** (toplam `bos:"veri-yok"` 406 · `devletsiz` 172 · `kabile` 71 · `insansiz` 13 · `hata` 6 · `col` 1) | `grep data/yerlesimler*.js` |
| `d1923-de-at` hattı | var: kategori D, `sol_taraf` almanya, 1918-11-12→1938-03-13, Bodensee içinde (9,5475 · 47,5345) **açık uçla** başlıyor | `data/d_sinirlar_avrupa_orta.js:21` |
| A'nın çok ölçekli yakası (2·5·10·25·50·80 km, `uret_petek.py` ~8058 ile aynı yol, `_sk_bolge` hariç) | Biberach, Ravensburg, Kempten → DE · Bregenz → AT · **Friedrichshafen (Alman kıyısı) → AT** | scratchpad betiği, yalnız bu hat |
| Dolgu duvarının tek ölçekli yakası (250 km, `_dg_duvar_hazirla` ile aynı yol) | Beş noktanın **beşi de iki yakada birden** (Biberach, Ravensburg, Friedrichshafen, Bregenz, Kempten) | aynı betik |

"Ölçülmedi" yazan her hüküm koddan okunmuş çıkarımdır.

## 1. Maddeler

### M1 — Ölü ama sahipsiz noktanın peteği devredilmiyor (K2; #265, #252 #253 #262 #264)
- **Kök (kod, ölçüldü):** `uret_petek.py` `devir_kumesi()` (~5890): `bit ≤ g` olan nokta ancak `_sahipli(y, g)`
  doğruysa devir kümesine girer. `bit:1281` ile ömrü biten, `s:[]` taşıyan nokta MS günlerinde sahnede değildir
  ama sahibi de yoktur ⇒ devredilmez, peteği delik kalır. Koşuda `MOTOR_MO_SINIR` yok, yani MÖ sahne kuralı
  (`_mo_sahne_disi`, bit ≤ g'yi her durumda çıkarır) 1281 sonrasına uygulanmıyor. #265'in `__BOSLUK__` dönemi
  `_sahipli`yi yapay olarak doğru yaptığı için işe yaradı: aynı kökün veri tarafındaki hilesi.
- **Öneri:** `yazili` kümesinde `bit` kolundan `_sahipli` şartı kalkar: `bit ≤ g` ⇒ devir (ölü nokta toprak
  tutamaz). `kur > g` kolu zaten `MOTOR_KUR_DEVIR=1` ile şartsız. `kasitli_bosluk` istisnası iki kola da
  eklenir (bugün `KUR_DEVIR` kolu bunu sınamıyor: Kuveyt `kur:1716` 1716 öncesi devrediliyor olabilir,
  ölçülmedi). Bayrak: `MOTOR_OLU_DEVIR=1` (kapalıyken bit bit eski).
  Aynı dalda #265'in 8 `__BOSLUK__` dönemi geri alınır (`yerlesimler_once1281_yt_iran_orta_asya.js`,
  Tirmiz, Bactria, Bagram, Soğd, Tohâristân, Yahudiyye…) — yoksa veri "1281–2000 boşluk" der.
- **Risk:** Alıcı en yakın sahnedeki komşudur (`petek_epok`, kural değişmez); yanlış renk riski devirdeki
  bilinen riskle aynı (#Kuşatma notu: "yanlış renk boşluktan kötüdür"). Çöl/kasıtlı boşluk noktalarının çoğu
  `kasitli_bosluk` ya da `bos:"col"/"insansiz"` taşır; `bit:` taşıyan kasıtlı boşluk sayısı ölçülmedi
  (sınama ①).
- **Etki:** `bit:1281` sahipsiz ~301 kaydın (çoğu `yerlesimler_once1281_yt_*`) 1281 sonrası petekleri; Ceyhun,
  Anadolu, Levant, İtalya MS dilimleri. `petek_epok` önbellek anahtarı (`devir`) değişir ⇒ ilgili epoklar yeniden.
- **Sınama:** ① koşudan önce betik: bayrak açık/kapalı `devir_kumesi` farkı, 6 örnek günde (−0508, 0001, 1078,
  1281, 1923, 2000) eklenen nokta listesi; içinde `kasitli_bosluk`/`bos∈{kabile,devletsiz,insansiz,col}` olan
  0 olmalı. ② koşu logunda "② PAYLAŞTIRMA" sayaçları; `denetle` Değişmez 1 (sahipsiz) düşmeli, artmamalı.
  ③ T7: #265 #252 #253 #262 #264 alanları 81 nokta örneklemesi, boyasız sayısı.
- **Maliyet:** kod ~15 satır; A'ya dokunduğu için tam koşu (zaten gerekiyor). Epok paylaştırma süresi artar
  (devredilen petek artar), tahmin +%5–10 A süresi, ölçülmedi.
- **Sıra:** 1 (en ucuz, en geniş etki, hilenin ilacı).

### M2 — Sahnede olup sahibi olmayan nokta (veri-yok) toprağı tutuyor (K2; #246 Caere, Falerii, Vulci…)
- **Kök (kod, ölçüldü):** `_mo_sahne_disi()` (~5788): "bit: taşıyan ama kur:/sahipliği olmayan nokta UFUK
  başından bit:'e kadar sahnededir" (Girsu kuralı). Bu noktalar sahnede ama `_sahipli` yanlış ⇒ ne devredilir
  ne boyanır; üstelik `_yasakli_mi()` (~3727) `bos` taşıyan noktayı `"kb"` sayar, B1/B2/B3 delik doldurma da
  üstünü örtmez. #246'daki 5 bölgenin hepsinin en yakın noktaları böyle (Caere, Falerii `s:[] bos:"veri-yok"
  bit:"1281-01-01"`). Kural, 18 Ağustos kararı "veri-yok KATILMAZ" (`uret_petek.py` ~7590) ile tutarlıydı.
- **Öneri:** Yeni ilke uyarınca sahnede + o gün sahipsiz + `kasitli_bosluk` yok + `bos ∈ {None, "veri-yok",
  "hata"}` olan nokta **toprak tutmaz**: devir kümesine girer (nokta haritada sahipsiz pin olarak kalır, yalnız
  peteği komşuya geçer). `kabile`, `devletsiz`, `insansiz`, `col` dokunulmaz (bunlar "biliyoruz: devlet yok").
  `_yasakli_mi` aynı ayrımla daralır. Bayrak `MOTOR_SAHIPSIZ_DEVIR=1`.
- **Risk:** Bir yerin "kimin olduğunu bilmiyoruz" hâli komşu rengiyle "biliyoruz" gibi görünür — 18 Ağustos
  kuralının tersidir ⇒ **Emre kararı** (aşağıda K1). Komşu yoksa (MÖ pencere dışı) delik kalır, değişmez.
- **Etki:** MÖ/MS-öncesi İtalya, Anadolu, Ortadoğu (301 kaydın sahnede olduğu dilimler); 1281 sonrası
  `veri-yok` + sahipsiz noktalar (sayı ölçülmedi).
- **Sınama:** M1 ① ile aynı betik, ayrı sütun; #246 beş kutusunda boyasız sayısı (21/45/39/27/32 → düşmeli).
- **Maliyet:** M1 ile aynı yerde ~10 satır; ek süre ölçülmedi.
- **Sıra:** 2 (M1 ile aynı commit; Emre "hayır" derse bayrak kapalı gider).

### M3 — Hat yakası yanlış: açık uç ve dolgu duvarının çift yakası (#218, K1/K5 ile kesişir)
- **Kök (ölçüldü, yalnız `d1923-de-at` geometrisinde):**
  (a) A kısıtı (`MOTOR-SINIR-KISIT-1015`, yaka kurulumu ~8058): tek yanlı tampon, hattın **açık ucunun ötesine
  dolanıyor**. DE–AT hattı Bodensee içinde başlıyor; çok ölçekli yaka Friedrichshafen'i (Alman kıyısı)
  **Avusturya yakasına** koyuyor. Sonuç: o kesimde Alman gövdesi "karşı yakada" sayılıp kesilebilir, Bregenz
  peteği kesilmez — #218'deki Bodensee kuzeyi "Avusturya dili" ile aynı yer. `_sk_bolge` (hat Voronoi'si)
  bu ölçüme girmedi; dilin gerçekten bu yoldan doğduğu **ölçülmedi** (koşu sonrası sınama ②).
  (b) Dolgu duvarı (`_dg_duvar_hazirla`, ~10481) aynı hattı **tek ölçekte 250 km** tamponluyor: beş sınama
  noktasının beşi de **iki yakada birden** ⇒ dolgu, kıvrık hatların iç bükey yanında iki devlet için de
  yasak alan üretir (dolgu deliği). A'daki çok ölçekli çözüm ("dönemeç/menderes") dolguya taşınmamış.
- **Öneri:** (a) Yaka ataması "en yakın hat noktası" ile yapılır: bir yer, hattın **iç** noktasına en yakınsa
  o parçanın işaretli yanına düşer; en yakın nokta hattın **ucu** ise yer bu hat için *kararsız*dır (kesilmez,
  verilmez; komşu hat ya da petek karar verir). Uygulama: tampon yerine segmentize edilmiş hat noktalarının
  Voronoi'si + işaret (`_sk_bolge` zaten aynı Voronoi'yi kuruyor; yeni bölge değil, yeni etiket).
  (b) Dolgu duvarı A'nın kurduğu `_SOL/_SAG` yakasını (80 km) ve kuyruk zarfını **aynen** kullanır (tek kaynak;
  `_dg_duvar` A'nın `_SK_HATLAR` kaydını okur), 250 km tek ölçekli tampon kalkar.
- **Risk:** Yaka değişince Değişmez 8 sayısı iki yönde oynayabilir; kısa hatlarda (Cenevre, Basel) uç
  kararsızlığı fazla alan bırakabilir ⇒ petek kararı devreye girer (bugünkü "kısıtsız" davranış).
- **Etki:** Bütün C/D/E/F hatları (2.252 kayıt, 2.057'si `sol_taraf`lı) — özellikle göl/deniz içinde biten
  hatlar (Bodensee, Cenevre Gölü, Ohri, Prespa, Hazar kıyıları) ve kıvrık nehir hatları (Ren, Tuna, Rio Grande).
- **Sınama:** ① koşudan önce birim sınavı: `d1923-de-at` için Friedrichshafen → DE ya da kararsız; düz hat
  sınavı (S1/S2) eski sonucu verir. ② koşu sonrası `denetle` Değişmez 8 (8a birimleri) düşmeli; #218 kutusunda
  AT payı 26/81 → ~0. ③ log: `Ⓑ dolgu DUVAR: aşan 0 parça`, "duvarın kestiği km²" (önbelleksiz kesitte) artık
  iki yana birden düşmez.
- **Maliyet:** A yaka kurulumu bir kez (hat başına), koşu süresine etkisi küçük (tahmin <10 dk, ölçülmedi).
- **Sıra:** 3.

### M4 — Hattın yanlış yakasında kopuk parçalar kalıyor (#236 Cenevre, K5)
- **Kök (kod, ölçüldü):** `_sinir_kisit_uygula()` (~8350) ve `_sk_pay()` (~8310) karşı yakadaki gövdeden yalnız
  `_sk_degiyor` (hatta ≥ ~2 km² değen) parçaları keser; "yetim" kuyruğu yalnız kesilen parçaya **değen**
  parçaları ekler. Hatta değmeyen ve kesilen parçaya dokunmayan ada (Cenevre güneyindeki İsviçre parçaları,
  ~1.000 km², #236) kalır.
- **Öneri:** Karşı yakada (koridor + kuyruk) kalan, **kendi tohumu olmayan** (`not _sk_tohumlu`) her parça
  değme şartı aranmadan kesilir; `_sk_pay` aynı ölçütle ekler (iki taraf aynı kümeyi görmeli, yoksa delik/binme).
  Tohumlu parça (karşı yakada o devlete yazılı nokta) kesilmez, `_SK_CELISKI`ye yazılır (veri çelişkisi:
  ya nokta yanlış ya hat).
- **Risk:** Gerçek eksklavlar (Büsingen, Campione, Llívia, Baarle) noktasızsa kesilir — bugün de noktasız
  eksklav doğru çizilmiyor; çözüm nokta eklemek (kaynakla). Simetri bozulursa delik: sınama ②.
- **Etki:** Bütün kısıt hatları; en çok küçük ülkeler ve göl kıyıları (İsviçre, Lüksemburg, Balkan).
- **Sınama:** ① birim: yapay iki devlet, karşı yakada değmeyen ada → kesilir ve öbür tarafa eklenir, toplam
  alan korunur. ② koşu: `_SK_SAYAC` "yetim_kes"/"yetim_ekle" eşit olmalı; Değişmez 8; #236 kutusu.
- **Maliyet:** küçük (parça başına bir `contains` sorgusu, mevcut).
- **Sıra:** 4 (M3 ile aynı blok, aynı sınav).

### M5 — Dolgu kuralları (#246: beş kural, MÖ 100 km kararı **a**)
Hepsi `arac/dolgu.py`; A'ya dokunmaz. Dolgu tuzu kendi kaynağından (`_TALEP_KAYNAK`, `KURAL_SURUM`) gelir.

- **M5a — MÖ 100 km yalnız deniz şeridinde.** Kök: `kesit_dolgu_cagli()` (~1961) MÖ günlerinde **bütün**
  kapanış yarıçapını `MO_YARICAP_KM=50`'ye indiriyor (100 km'den geniş devlet-içi ve iki-devlet boşluğu MÖ'de
  hiç kapanmıyor). Deniz şeridi zaten her tarihte `DENIZ_YARICAP_KM=50` (#226 a). Öneri: `kesit_dolgu_cagli`
  yalnız `ESIK_KM2=MO_ESIK_KM2` (ince yarık) ayarını tutar, `r_km` kısıtı kalkar (ya da `MO_YARICAP_KM=0`
  varsayılanı). Risk: MÖ'nün asıl kusuru (Roma 12.088 km² gövde → 131.360 km² dolgu) deniz kuralından
  geliyordu ve o artık 50 km'de; ama çok parçalı ağlar (Yunan koloni kıyıları, Etrüsk birliği) arasındaki
  ≤403 km kara, araya **sahipli** nokta düşmüyorsa birliğe yazılır (Lucania, Bruttium sahipsizse). Azaltıcı:
  M2 ile sahipsiz noktalar zaten komşuya gider; kalan risk koşu sonrası MÖ 509 / MÖ 300 İtalya ölçümüyle
  görülür. Maliyet: kapanış önbelleği MÖ kesitleri için yeniden (anahtarda `r_km` var). Sıra 5.
- **M5b — İki devlet arası boşluk sürtünmeli paylaşım, 10 güne kadar (kural 5).** Kök: `_paylas` /
  `_paylas_surtunme` (~576/632) yalnız iki devletin **taleplerinin çakıştığı** yerde çalışır; talep tek gövdenin
  kapanışıdır ve iki ayrı gövde arasındaki boşluğu kapsamaz. Izgara `_YR_SAHIP` 40 sa (5 gün) bütçeli; ötesi
  etiketsiz. Öneri: kesit başına "arada kalan sahipsiz kara" = kara − bütün gövdeler − dolgu talepleri − duvar
  − engel; bileşen bileşen, en az iki devlete değen bileşen, hücre hücre **sürtünmeli en yakın yerleşimin
  devletine** gider (`_YR_SAHIP` etiketi); etiketsiz hücre en yakın etiketli hücreyi alır (`distance_transform_edt`,
  bugünkü yol) ama **en yakın iki şehre 10 günden uzak** hücre boş kalır. 10 gün sınırı için iki seçenek
  (Emre K2): (i) 80 sa ikinci ızgara (`MOTOR_UFUK_BANT=40,80`; eski koşular 40,56,80 ile koşuyordu, süre farkı
  o logdan okunmalı — ölçülmedi) ya da (ii) 5 gün ızgara + EDT uzaklığına 403 km kuşuçuşu tavanı (ucuz,
  sürtünmesiz yaklaşık; beyanlı). Önerim (i) yalnız tavan için, paylaşım ızgarası aynı. Risk: çöl/dağ "deniz"
  kuralı (`_BTB`, "kum denizini bölüştürmeyiz") ile çakışmamalı ⇒ `bos:"col"` noktası ve çöl maskesi engel.
  Sıra 6.
- **M5c — Geniş ağızlı girinti (kural 3) — bayrak `MOTOR_DOLGU_GIRINTI=1`.** Kök: `_koridor_kirp()` (~746)
  yalnız kapanışın ürettiği (ağzı < 2r ≈ 403 km) girintiye uygulanıyor; daha geniş ağızlı derin girinti hiç
  doğmuyor (kod yorumu "HENÜZ YOK").
  **Tasarım (kapanış yerine yerel dışbükey örtü — kapanışın r₂=2r ile tekrarı en pahalı adımı ikiye katlardı):**
  ① Devletin her kara gövde bileşeni için pencere = bileşen kutusu + `UFUK_KM` (403 km); pencere içindeki
  gövde parçalarının dışbükey örtüsü H. ② Cep adayı C = (H − bütün gövdeler − bu kesitin öteki dolgu
  parçaları − `duvar[kim]`) ∩ kara. ③ C'nin her bileşeni c için: **ağız** = c sınırının H kenarı üstündeki kısmı
  (`_agiz`'ın H'ye göre biçimi); **üç yan şartı**: c sınırının ≥ %60'ı bu devletin gövdesine değmeli ve ağız tek
  parça olmalı ("tek yerden bağlantı"); başka devletin noktası, `engel` noktası ya da `kasitli_bosluk` noktası
  c'nin içindeyse c atlanır. ④ Doldurulan = c − ağız·tampon(ağız uzunluğu) (bugünkü `_koridor_kirp` kuralının
  aynısı: ağız genişliği kadar derinlik boş kalır), sonra **10 gün sürtünme süzgeci**: yalnız bu devletin bir
  şehrine 80 sa içinde varılan hücreler (K2'nin 80 sa ızgarası; ızgara yoksa kuşuçuşu 403 km, logda beyan).
  ⑤ Cins `koridor`, kapanıştan gelen parçalarla birleşir; kapanışın zaten ürettiği parça iki kez yazılmaz
  (önce mevcut talep çıkarılır). Ağız üst sınırı: 2·`UFUK_KM` (806 km); daha genişi girinti sayılmaz.
  **Risk:** dışbükey örtü kıtasal kıvrımlarda (Karadeniz kuzeyi, Hazar) dev cep üretir ⇒ %60 üç yan şartı ve
  pencere bunu süzer; süzgecin kaçırdığı vaka koşu öncesi dar dilimde ölçülür (sınama ⑥). Yanlış toprak
  iddiası riski: cep içinde noktası olmayan başka bir halk ⇒ M2 ile birlikte ancak nokta varsa korunur.
  **Etki:** geniş girintili kara gövdeleri (Osmanlı Arabistan/Kuzey Afrika kıyıları, Rus/Moğol bozkır
  kenarları, MÖ büyük imparatorluklar). **Maliyet:** devlet-kesit başına bir dışbükey örtü + fark; tahmin
  +0,5–1 sa dolgu, ölçülmedi. **Sıra:** 9.
- **M5d — Eksklav yol koridoru (kural 2) — bayrak `MOTOR_DOLGU_ENKLAV_YOL=1`.** Kök: kodda yok; `_cins`
  yalnız kapalı cebi `enklav-bag` sayar (mevcut `MOTOR_DOLGU_KORIDOR` başka şeydir: girinti kırpması).
  **Tasarım:** ① Girdi: dolgu bağlamına (`_dg_izgara`) yürüyüş **sürtünme dizisi** ve kara maskesi eklenir
  (bugün yalnız `_YR_SAHIP` sahiplik ızgarası gidiyor); `ANLIK_SURUM` `dolgu-anlik-2` olur. ② Kesit başına,
  bosluk/paylaşım/girinti dolgusundan SONRA, her devletin kara bileşenleri (gövde ∪ kendi dolgusu) sayılır; en
  büyük bileşen ana kara, ötekiler aday eksklav. ③ Aday, ana karaya kuşuçuşu ≤ `B2_ENKLAV_KM` (400 km) ise:
  pencere = iki bileşenin kutusu + 50 km; **geçilebilir hücre** = kara ∧ (sahipsiz ∨ bu devletin) ∧ başka
  devletin gövdesi/dolgusu değil ∧ `duvar[kim]` değil ∧ `engel`/`kasitli_bosluk` noktasının petek hücresi değil.
  ④ Yol: eksklavdaki şehirlerden ana karadaki şehirlere çok kaynaklı Dijkstra (`_yr_dijkstra` ile aynı
  8/16 yön, aynı sürtünme ve nehir bedeli), tavan 80 sa (10 gün). Yol yoksa ya da tavanı aşıyorsa eksklav
  **kalır** (Kaliningrad, Nahçıvan, Alaska, Kabinda arada başka devlet olduğu için doğal olarak korunur).
  ⑤ Koridor = yol hücrelerinden 24 sa (3 gün) sürtünmeli erişim, yalnız geçilebilir ve **sahipsiz** hücreler;
  rasterio `shapes` + `coverage_simplify` (petekle aynı yol) ile poligon; `GOVDE_KIRP` ve duvar kesimi uygulanır.
  ⑥ Cins `enklav-bag`. Önbellek anahtarı: (kim, bileşen özetleri, geçilebilir maske özeti).
  **Risk:** yanlış yol = yanlış toprak iddiası (sahipsiz ama başka halkın yaşadığı vadi). Azaltıcı: yalnız
  sahipsiz hücre, 3 gün şerit, 400 km kapı; koridor sayısı ve km²'si logda devlet adıyla basılır.
  Dijkstra pencereleri küçüktür (400 km / 5 km ≈ 80–160 hücre kenar), aday sayısı ölçülmedi.
  **Etki:** kopuk parçalı devletler (adalar hariç: deniz geçilmez). **Maliyet:** tahmin +0,5–1,5 sa dolgu,
  ölçülmedi. **Sıra:** 10.

### M6 — ABD–Meksika şerit gövdeler (#244)
- **Kök: bulunamadı, ölçülmedi.** Gözlem (#244, 17.12): ~4 km enli, ~5 km aralıklı parçalar, gövde verisinin
  içinde. Yürüyüş ızgarası adımı `KV_ADIM = 0,05°` (~5 km) — aralık bir hücreye denk; en güçlü şüpheli ızgara
  kenarının (`_yr_etiket_poligon`, `connectivity=4`, sadeleştirme `YURUYUS_SADE`) yaslanmış hat ile
  (`d1960gb-abd-meksika`, M3/M4 kesimi) kesişince kalan diş artıkları. İkinci şüpheli: M4'teki değme şartı.
- **Öneri:** Önce ölçüm (koşu 1218 çıktısında, hafif betik): 2000 ABD/Meksika gövdelerinde eni < 1 hücre olan
  parçalar; köşelerinin 0,05° ızgarasına oturup oturmadığı; hatta uzaklıkları. Kök ızgara ise: kısıt sonrası
  **kıymık emme** — tohumsuz, eni < 1 hücre (−½ hücre açılışta yok olan) parçalar, sınırını en uzun paylaştığı
  komşu gövdeye verilir. M4 ile aynı blokta, aynı simetri sınavıyla.
- **Sıra:** 7 — ölçüm bu koşudan önce yapılabilirse koşuya girer, yapılamazsa sonraki koşuya.

### M7 — Dolgu ile gövde arasında kıymık boşluk (#233; #225'in basamak düzeltmesi koşu 1218'de)
- **Kök: kesin satır bulunamadı.** Gözlem (#233): 1078 Bolu doğusu, ~120 km² ince dilimler; dolgunun atladığı
  köşeler `KABA_TOL` (0,05°) sadeleştirmesinin attığı köşelerle aynı. `_talep()` (~477) kapanışı kaba hatta
  alıp çıkarmayı ham gövdeyle yapıyor (kod yorumu "eksik kalabilir, fazla olamaz") — kıymık bu "eksik" ile
  uyumlu: kaba gövdenin içe kaçtığı yerde kapanış ham gövdeye kadar uzanmaz.
- **Öneri:** Devlet başına, parça sadeleştirmesinden sonra **kıymık süpürme**: R = (kapanış ∩ kara) − gövdeler −
  dolgu; R'nin hem kendi gövdesine hem kendi dolgusuna değen ve 2·`KABA_TOL` açılışında yok olan bileşenleri
  aynı dolgu parçasına katılır (başka devlete değen bileşen katılmaz). Dolgu-içi; A'ya dokunmaz.
- **Risk:** Kapanış sonrası ikinci geometri birleşimi (süre); başka devletin gövdesine değen dilim bırakılır.
- **Sınama:** #233 kutusu 81 nokta (48/30/3 → boyasız 0–1); `Ⓑ dolgu ÇAKIŞMA 0`; `GOVDE_KIRP` sonrası
  gövde×dolgu binmesi 0.
- **Sıra:** 8.

## 2. Tek koşu kapsamı (Emre kararlarıyla güncel, 18.12)

Emre kararları (18.12): **K1 evet** (sahibi bilinmeyen noktanın toprağı komşuya; kabile/devletsiz/insansız/çöl ve
`kasitli_bosluk` hariç) · **K2 sürtünmeli** (80 sa ikinci ızgara) · **K3 girinti ve eksklav yol koridoru da
bu koşuya** · **K4 yeni koşu, koşu 1218'in inişi ve yayını bittikten sonra**.

**Bu koşuya:** M1 + M2 + M3 + M4 + M5a + M5b + M5c + M5d + M7; M6 koşu öncesi ölçüm kök gösterirse.
Dosyalar: `arac/uret_petek.py` (M1–M4, M6, 80 sa ızgaranın dolguya verilmesi) · `arac/dolgu.py` (M3b, M5a–d,
M7) · veri: #265'in 8 `__BOSLUK__` dönemi geri. `renkler.py`, `girdi.py`, `motor_onbellek.py` değişmez.

### Bayraklar — her biri tek başına kapatılabilir (kapalıyken o maddenin kodu bit bit eski davranır)

| Madde | Bayrak | Aşama | Kapatınca |
|---|---|---|---|
| M1 ölü-sahipsiz devir | `MOTOR_OLU_DEVIR=1` | A | tam A gerekir |
| M2 sahnede-sahipsiz devir | `MOTOR_SAHIPSIZ_DEVIR=1` | A | tam A |
| M3a hat ucu kararsız | `MOTOR_SK_UC_KARARSIZ=1` | A | tam A |
| M4 kopuk parça kes | `MOTOR_SK_KOPUK_KES=1` | A | tam A |
| M6 şerit/kıymık emme | `MOTOR_SK_KIYMIK_EM=1` | A | tam A |
| K2 80 sa ızgara | `MOTOR_UFUK_BANT=40,80` | A (yürüyüş) | tam A; M5b–d kuşuçuşu tavana düşer (logda beyan) |
| M3b dolgu duvarı = A yakası | `MOTOR_DOLGU_DUVAR_A=1` | Ⓑ | yalnız dolgu |
| M5a MÖ sınırı yalnız deniz | `MOTOR_DOLGU_MO_YARICAP_KM=0` (+ `MO_ESIK_KM2` korunur, küçük kod) | Ⓑ | yalnız dolgu |
| M5b arada paylaşım | `MOTOR_DOLGU_ARA_PAYLASIM=1` | Ⓑ | yalnız dolgu |
| M5c geniş girinti | `MOTOR_DOLGU_GIRINTI=1` | Ⓑ | yalnız dolgu |
| M5d eksklav yolu | `MOTOR_DOLGU_ENKLAV_YOL=1` | Ⓑ | yalnız dolgu |
| M7 kıymık süpürme | `MOTOR_DOLGU_KIYMIK=1` | Ⓑ | yalnız dolgu |

A bayrakları motor tuzuna girer (birini değiştirmek A'yı baştan koşturur). Ⓑ bayrakları yalnız dolgu
önbelleğinin anahtarına girer: A anlık görüntüsü (`_dolgu_anlik`) korunduğu sürece **yalnız dolgu yeniden
koşar**. Dolgu sırası: kapanış → paylaşım (M5b) → girinti (M5c) → eksklav yolu (M5d) → kıymık (M7) → sadeleştirme
→ gövde kırpma → duvar.

### Sınama sırası (bir koşu içinde)
1. **Koşu öncesi, MAC boşken (≤2 GB, ~2 sa):** birim sınavları (M3 yaka: `d1923-de-at` Friedrichshafen → DE/
   kararsız · M4 simetri: kesilen = eklenen · M5d yapay iki parça: yol var/yok) → M1/M2 devir farkı betiği
   (6 gün; yasaklı `bos` ve `kasitli_bosluk` 0) → M6 şerit ölçümü → **3 kesitlik dar dilim** dolgu (MÖ 509
   İtalya, 1078 Anadolu, 1923 Alpler) bayraklar **birikimli** açılarak: M3b → M5a → M5b → M5c → M5d → M7; her
   adımda süre, km², çakışma. Aşan bayrak koşuya kapalı girer ve borca yazılır.
2. **Koşu içi log kabulü:** A: "② PAYLAŞTIRMA" sayaçları, `_SK_SAYAC` yetim_kes = yetim_ekle, kıymık emme sayısı.
   Ⓑ: `DUVAR aşan 0` · `ÇAKIŞMA 0` · `SESSİZ YUTMA 0` · girinti/koridor km²'si devlet adıyla.
3. **Koşu sonrası:** `denetle` 0 (Değişmez 1 ve 8 gerilemez, tavanlar iner) → T7 81 nokta örneklemesi (#218
   #233 #236 #244 #246 #265 ve arşivli notlar). Ⓑ bayrağı kabulü bozarsa yalnız o kapatılıp dolgu yeniden
   koşar (~2–4 sa); A bayrağı bozarsa yayın eski haritayla kalır, bayrak sonraki koşuya.

### Süre ve risk (yeniden tahmin)
- A: koşu 1218 ölçümü 8 sa 43 dk · M1/M2 epok paylaştırması +0,5–1 sa · 80 sa ızgara +1–2 sa (eski 40,56,80
  koşularının logundan okunmalı; ölçülmedi) ⇒ **~10–12 sa**.
- Ⓑ dolgu: koşu 1218 ~2 sa (ısıtma) · M5a MÖ kapanışları yeniden · M5b +0,5 · M5c +0,5–1 · M5d +0,5–1,5 ·
  M7 +0,3 ⇒ **~4–5,5 sa**.
- **Toplam ~14–17,5 sa** (tahmin) + koşu öncesi sınavlar ~2 sa + iniş/yayın. Bellek: dolgu 5 işçi ~10 GB
  (koşu 1218); 80 sa ızgara A tepe belleğini artırır, ölçülmedi.
- En büyük riskler: (1) M2 + M5b/M5c birlikte "bilinmeyen" toprağı komşu renge boyar — yanlış renk boşluktan
  kötüdür; koşu sonrası MÖ İtalya ve Anadolu'da örnekleme şart. (2) M5c/M5d yeni algoritma: dar dilim
  sınavı geçmezse kapalı girer. (3) A bayraklarından biri sorunluysa geri almak tam A ister ⇒ A maddeleri koşu
  öncesi en sıkı sınanır. (4) Süre 17 saati aşabilir; koşu sürerken MAC'te yan iş ≤3 GB.

## Normal koşudan farkı
Ayrı bir "motor koşusu" türü yok: bu, her zamanki **tam harita üretimidir** (A petek + Ⓑ dolgu + iniş/yayın).
"Tek koşu" yalnız şunu demek: bütün motor düzeltmeleri **bir** tam üretimde toplanır. Sebep: `uret_petek.py`
değişince motor önbelleğinin tuzu değişir ve A baştan koşar (~9 sa); düzeltmeler ayrı ayrı girse her biri
ayrı 9 saat yakardı. Tetikleme zinciri: `uret_petek.py`/A bayrağı → **tam A** → yeni anlık görüntü → **tam
dolgu** → iniş. Yalnız `dolgu.py` ya da Ⓑ bayrağı değişirse **kısmi koşu** mümkündür: A'nın anlık
görüntüsünden yalnız dolgu yeniden koşar (~2–5 sa). Veri değişikliği (#265 geri alma) yalnız ilgili epokları
yeniden hesaplatır. Fark yalnız bayrak listesinin uzunluğu ve koşu öncesi sınavlardır; iniş (kodla, paketle,
denetle, push kapısı) aynıdır.

## 3. Emre kararları
- Verildi (18.12): K1 evet · K2 sürtünmeli · K3 girinti ve koridor bu koşuya · K4 koşu 1218 inişi/yayını sonrası.
- Kalan: koşu başlatma emri (KOSU-YAYIN: yalnız Emre) ve kod dalını yazacak oturum (Opus, MAC, koşu 1218
  inişinden sonra). Teknik seçimler (yaka ucu kararsızlığı, %60 üç yan şartı, 400 km kapı) oturumun kararıdır.
