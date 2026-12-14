# GÖREV — Önem ağırlıklı ek okuma dalgaları (14 Aralık 2026)

Bu dosya TEK BAŞINA uygulanır: bir bilgisayar (ör. HAVVA, mesai sonrası) her dalgada baştan sona okuyup uygular.
Amaç (Emre): tarihin en önemli devletleri kıstaslara göre sıralanır; ek okuma kartları **önem sırasına ve eksiğe göre**,
yani en önemli ama en az kartlı devletten başlayarak yazılır. Önce `CLAUDE.md` (Kaynak kuralı, Ölçüm disiplini, Worktree/push) ve
`EK-OKUMA.md` (kart şeması, kesinlik:, tavanlar) okunur. Çalışma dalı: `ek-okuma-onem-<ad>-1214`; `main`e push YOK (KASA kapısı).

## 0. Durum etiketleri
- **SIRALAMA KABATASLAKTIR — Emre ağırlıkları onaylayana kadar** (bkz. §6 karar noktaları). Onaylanana kadar sıra yalnız "hangi devletle başlanır" içindir, kesin hüküm değildir.
- **Toplu üretim Emre onayı olmadan başlamaz** (pilot/ilk dalga dahil: Emre "başla" demeden kart yazılmaz).
- Pilot (14.12, MAC): 0 kart yazıldı — TDV/Iranica erişimi engelliydi (`BORC-DEFTERI.md` D-ONEM-1214-1).

## 1. Ölçüm komutları (her dalga başında yeniden çalıştır; modelsiz, node + py gerekir)

```bash
git fetch origin --quiet
py arac/devlet_onem.py --yaz denetim/DEVLET-ONEM-SIRALAMA-1214.md --tsv denetim/DEVLET-ONEM-TAM-1214.tsv --uye denetim/DEVLET-ONEM-UYE-1214.tsv
py arac/devlet_onem_adaylar.py --kayit <devlet-kimligi> --dal-tara --en-fazla 40
```
- `devlet_onem.py`: dört kıstakla (① yayılma 0,30 · ② merkezlik 0,30 · ③ olay 0,25 · ④ ömür 0,15) çizgi (devlet ailesi) puanı. Ağırlıklar, vekiller, çizgi tanımları (`CIZGILER`) ve ③ için elle paylar (`ELLE_OLAY_PAYI`: Çin +25, Hint +15, Moğol +12, Japonya +10) betiğin başında yazılıdır. Çıktılar:
  - `DEVLET-ONEM-SIRALAMA-1214.md` (ilk 60, kademe sayıları, sezgi kontrolü) · `DEVLET-ONEM-TAM-1214.tsv` (bütün çizgiler: sıra, kademe, alt puanlar, madde, önem 5-4, kartlı) · `DEVLET-ONEM-UYE-1214.tsv` (çizgideki **kayıtlar**: Tang, Song… ayrı satır).
- **Madde↔devlet eşlemesi:** kronoloji maddesinin `devlet`/`devletler`/`taraflar`ı + `KRONOLOJI_<ID>` dosya adı + künyenin gömülü kronolojisi + **yan eşleme `data/madde_devlet.js`** (şimdilik `origin/claude/madde-devlet-1214-b0f97f` dalında, main'de değil; betikler onu `git show` ile okur, dal yoksa uyarı verir ve yalnız etiketli maddelerle çalışır → o halde önce dalın durumunu sor). Kart↔madde bağı: kartın `olay:["gün|ad"]` günü (+ ad ayırt edicisi), `js/app.js ekKartBagliMi` ile aynı.
- `devlet_onem_adaylar.py`: bir kayıt için **kartsız önem ≥4** maddeler (dunya↓, önem↓, gün↑); savaş türü (`savas, ic-savas, fetih, kusatma, sefer`) varsayılan atlanır; `--dal-tara` başka `origin/*` dallarında (main'e girmemiş) zaten `olay:` günü yazılmış maddeleri de eler.
- Bu ölçümler yalnız bu dalın `data/`sına birleşmiş kartları sayar; `--dal-tara` ve `git branch -r` taraması eksik kalanı kapatır.

## 2. Yöntem (Emre'nin 8 adımı) — bir dalga = 1 devlet çizgisi

**Adım 1 — Devletler önem sırasıyla.** `DEVLET-ONEM-TAM-1214.tsv` sırası (kabataslak; K1 ilk 25, K2 26-80, K3 kalan).

**Adım 2 — Yukarıdan aşağıya madde ve kart sayısına bak.** Her çizgi için `TAM` tsv'deki `madde`, `onem54`, `onem54_kartli`, `kart` sütunları; kayıt düzeyi için `UYE` tsv. (`madde_devlet.js` eşlemesi dahil sayılır — bkz. §1.)

**Adım 3 — Yeterince kart üretilmemiş devleti seç.** Hedef: devletin **savaşsız önem 5-4** maddelerinin kartlı oranı — **K1 %35 · K2 %20 · K3 %8** (öneri; Emre onayı bekler). `açık = max(0, hedef × n − kartlı)`; `öncelik = önem puanı × açık / 100`. İlk ölçüm (14.12, savaşsız önem 5-4, bu daldaki kartlarla): Britanya açık 66 · Çin çizgisi 55 · Rusya 50 · Fransa 45 · Almanya 41 · İspanya 35 · Moğol 18 · Cenova 17 · Roma 16 · Abbâsî 16 · Hint 15 · Papalık 14 · Bizans 14. Başka dalda yazılmış ama birleşmemiş kartlar açığı küçültür (`--dal-tara`); açık sıfırlanırsa devlet atlanır. Başka oturumun üzerinde çalıştığı devlet/dal (`git branch -r`, açık oturumlar) atlanır. Önem 5 ve dunya ≥4 olaylarında kota yüksek tutulabilir (`ek_okuma_aday.py butce`: sabit 1-2 sınırı yok).

**Adım 4 — Seçilen devletin kronoloji maddelerini TEK TEK oku.** Önce önem 5, sonra 4 (`devlet_onem_adaylar.py` listesi; madde metni ve `ic_not`ları ilgili `data/kronoloji_*.js` / `olaylar_*.js` dosyasında kimlikle bulunur). **Atla:** savaş/muharebe maddeleri (`savas-kartlari` oturumunun, `data/ekokuma_savas_1214.js`); aynı maddede kart varsa (önce mevcut kartı eşle, ikinci kart yazma).

**Adım 5 — Her maddeden UNSURLAR çıkar** (başlıktan ve detay metninden): ① mekân ② zaman ③ kişi ④ kurum/sistem ⑤ kavram ⑥ materyal/nesne ⑦ olay türü.

**Adım 6 — Kart çeşitleri × unsurlar ÇAPRAZ sorgusu.** Mevcut `tur` değerleri: `sebep-sonuc, kimdir, tartisma, magazin` (ilginç olay), `teknik-bilimsel, nesne-teknik, mimari, kultur-sanat, edebiyat, hukuk-kurum, kavram, hanedan, karsi-anlati, dis-yankilar, yer-hikayesi, kahramanlik, menkibeler, sok-haberler, bu-ulke-neden-var, merak` (`savas-hikayesi` yok: savaş kartı yazılmaz). Her unsur için sor: “bu mekânla ilgili ilginç olay? · bu kişi için kimdir kartı? · bu sistemle ilgili sebep-sonuç? · bu materyalle ilgili teknik kart? · bu kavramla ilgili tartışma?… ne yazabilirim?” **Çıktı:** madde başına aday kart listesi (tür, konu, tek cümle gerekçe).

**Adım 7-8 — DEĞER FİLTRESİ, sonra yaz.** Her aday için “yazmaya değer mi?”; **hepsi** sağlanmalı:
1. okurun merak edeceği bir şey (başlık, madde metninin tekrarı değil);
2. madde metninde OLMAYAN yeni bilgi taşır;
3. güvenilir kaynak bulunabilir (Kaynak kuralı sırası; Vikipedi tek dayanak olamaz; kaynak karta adıyla yazılır);
4. aynı konuda mevcut kart yok (`data/ekokuma*.js`, `merak*.js`, `--dal-tara` ile başka dallar);
5. **madde başına 0-3 kart; değmiyorsa 0.** Elenen adaya kısa neden yazılır → `denetim/EK-OKUMA-ONEM-ILERLEME-1214.md` “elenen” sütunu.
Değenler yazılır: Osmanlı tarzı kart (`data/ekokuma_dev_*` ve `ekokuma_osm*` örneklerine bak), `EK-OKUMA.md` tavanları (kısa 2-4 cümle, metin tavanı, `kesinlik:` zorunlu, kullanıcı yorumu karta girmez), `olay:["gün|ad"]` ile kronoloji maddesine bağ, hakemli teyit yoksa `yayin_adayi:false` + `ic_not` (hangi kaynak okundu / okunmadı).

## 3. Kaynak kuralı (özet; tam metin CLAUDE.md)
TDV → İSAM/TTK → DergiPark/TR Dizin hakemli dergi → YÖK tez → akademik yayınevi → yabancı akademik (Iranica, EI, TIB…) → birincil belge neşri. **TDV 403 / "erişim sınırlandı" verirse UA taklidi, CAPTCHA/Cloudflare aşma, toplu tarama YOK** (TDV kullanım şartı otomatik toplu çekmeyi yasaklar); tek tek, yavaş, ilgili madde sayfası okunur; olmazsa DergiPark/akademik kaynakla ilerle, TDV'ye sonra dön. **Bulunamadı ≠ okunmadı ≠ denenmedi** diye ayrı yaz; okunmayan kaynak karta "okundu" diye yazılmaz. Kaynaklar çelişirse `CELISKI-DEFTERI.md` satırı (kaynaklar, tarih, çelişen iddialar, durum).

## 4. Dosya, ad alanı, denetim, push
- Her dalga kendi dosyasını açar: `data/ekokuma_onem_<devlet>_1214.js`, ad alanı **yalnız** `window.EKOKUMA_ONEM_<DEVLET>_1214` (başka dosyada aynı ad yok; ayrı dosya ≠ ayrı ad alanı). `index.html`/`js/app.js`e DOKUNMA: yükleyici `<script>` satırı **KASA'ya borçtur** (`BORC-DEFTERI.md`: dosya adı + ad alanı + kart sayısı).
- Dalga sonunda: `py arac/denetle.py` **çıkış 0** (2 temiz değildir; worktree'de önce `py arac/kodla.py coz-c data data/devletler_harita.js` ve `py arac/kodla.py coz-c data data/donemler.js donem`) · her kartın `olay:` günü bir kronoloji maddesine **%100 bağlı** · kimlik (kart `id`) **çift 0** (tüm `data/ekokuma*.js` + `merak*.js` + başka dallar).
- Commit: dosyaları adıyla ekle (`git add -A` yasak); mesajı `Write` ile dosyaya yaz, `git commit -F`; bash'te heredoc/backtick yok. Push dalı `ek-okuma-onem-<ad>-1214`; dal adı KASA'ya bildirilir (`BORÇ:` / dal mesajı). `main`e push yok.
- Çelişki → `CELISKI-DEFTERI.md`; bulunamayan/erişilemeyen kaynak, yarım iş, Emre'den bekleyen karar → hemen `BORC-DEFTERI.md` (CLAUDE.md "Borç defteri").

## 5. Bütçe, takip, rapor
- **Dalga bütçesi:** ≤ **12 kart** ve ≤ **%2 haftalık kullanım**. Dalga öncesi ve sonrası `get_usage` ile ölç (CLAUDE.md haftalık tavan tablosu: günün birikimli tavanı aşılacaksa dalga başlatılmaz; başlamış parça bitirilir, kalanı `BORC-DEFTERI.md`ye). Alt ajan yalnız bağımsız parça için, en çok 2, Sonnet; kaynak okumada Haiku yok; yoklama turu yok. Bağlam %80'i geçerse DEVAM notu yaz, yeni oturum.
- **Makine:** MAC (TDV Chrome eklentisi var; TDV oran sınırı verebilir) · HAVVA mesai sonrası (Pzt-Cmt 19:00 sonrası, Pazar; TDV eklentisi yok → dergi/akademik ağırlıklı dalga) · kaynak darlığında bulut (`claude/<ad>` dalı; bulutta TDV çoğu kapalı).
- **İlerleme dosyası:** `denetim/EK-OKUMA-ONEM-ILERLEME-1214.md` (ilk dalga açar). Sütunlar: sıra · çizgi/kayıt · hedef kart · değerlendirilen madde · yazılan · **elenen (neden)** · teyitsiz (`yayin_adayi:false`) · dal · tarih.
- **Dalga sonu raporu (≤8 satır):** ① ne ölçtüm (devlet, madde/kartlı önce→sonra, yazılan kart, kart başı token, kullanım %) ② ne bulamadım/okuyamadım (kaynak, TDV durumu) ③ ne istiyorum (borç/karar, önerinle). Açık borç sayısı eklenir.

## 6. Emre karar noktaları (onay bekleyenler)
(a) ağırlıklar 0,30/0,30/0,25/0,15 ve ③ elle paylar (Çin +25, Hint +15, Moğol +12, Japonya +10) · (b) kademe hedef oranları %35/%20/%8 · (c) çizgi birleştirmeleri (Çin, Moğol, Hint, Japonya tek çizgi; Roma/Bizans ayrı) · (d) hangi makine · (e) toplu üretime geçiş. Kayıtlar: `BORC-DEFTERI.md` A-ONEM-1214-2, A-ONEM-1214-3, D-ONEM-1214-1.
