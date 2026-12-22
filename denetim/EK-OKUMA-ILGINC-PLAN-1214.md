# EK OKUMA — İLGİNÇ OLAYLAR: PİLOT + PLAN (14 Aralık 2026)

Dal: `claude/ek-okuma-ilginc-1214-92f8f8`. İstek: Emre, 14.12. Pilot kartlar: `data/ekokuma_ilginc_1214_a.js` (Osmanlı + Çin), `data/ekokuma_ilginc_1214_b.js` (Arap-Fars + Avrupa).

## 1. Yöntem

**Etiketler** (kart alanı `ilgi:[...]`, 1-3 adet, ASCII): ilginc, ilgi-cekici, sok-edici, uzucu, hayret-edici, ofke-yaratan, eglenceli, gizemli, komik, enteresan, garip, korkunc, hayranlik-uyandirici, sasirtici, korkutucu, tiksindirici, olaganustu, ibret-verici, menkibevi, halk-rivayeti.

**Kesinlik ayrımı (rivayeti olgu yazma):**
- `kesinlik:"kesin"` — çoklu bağımsız kaynakta aynı olgu.
- `kesinlik:"tartismali"` — olgu çekirdeği var, ayrıntı/rakam kaynaklara göre değişiyor.
- `kesinlik:"rivayet"` + `tur:"menkibeler"` — anlatı sonradan/uzaktan; metin "rivayete göre…" diye yazılır; kartta ilk anlatıcı kaynak + onu inceleyen akademik çalışma.
- ≥2 bağımsız OKUNMUŞ kaynak yoksa `yayin_adayi:false`; okunamayan kaynak `ic_not`ta "okunmadı". Vikipedi/popüler site dayanak değil.

**Aday havuzu (sırayla):**
1. *Kronolojiden puanlama (modelsiz, betik):* `madde başlığı + d:` içinde ilginçlik anahtar kelimeleri (öldür/kör/idam/zehir/esir/rivayet/efsane/veba/kıtlık/suikast/ihanet/mucize/garip…) + `onem` + `dunya`. Pilotta kaba ölçüm: benzersiz madde ≈22.900; başlığında anahtar kelime geçen ≈2.030 (kaba, yanlış-pozitifli).
2. *Kaynak-ilk aramalar (dil başına):* her dilde akademik "olağandışı olay / menkıbe / tarihî rivayet" literatürü: Türkçe (DergiPark "rivayet", "menkıbe", TDV), Çince (Sima Qian + modern eleştiri; Cambridge History of China), Arapça-Farsça (Tabarî/İbnü'l-Esîr + Daftary, Le Strange, Yule), Latince-Yunanca-Avrupa (Skylitzes, Liudprand, de' Mussi + modern), sonra Japonca, Rusça, İspanyolca, Hintçe-Sanskrit.
3. Aday = kronolojide günü olan bir madde + ≥2 aranabilir akademik kaynak. Kronolojide maddesi olmayan ilginç olay: önce madde önerisi (Değişmez 2'ye uyum), sonra kart.

## 2. Pilot sonucu (ölçülen)

Hedef 10 kart; yazılan sayı aşağıda "Sonuç" bölümünde. B kolu (Arap-Fars + Avrupa): 5 aday → **3 kart**; atlananlar: Bermekîler 0803 (Iranica/TDV 403, DergiPark PDF taranmış görüntü, ikinci kaynak yalnız özet) ve Kleidion 1014 (Skylitzes rakamı yalnız bir popüler siteden; Stephenson/Hupchick archive.org'da açılmadı). Her üç B kartında kaynak biri "yalnız özet" okunduğundan `yayin_adayi:false` ya da çift teyit yok.

**Bulgular:** (a) web okumalarının büyük kısmı 403/doğrulama ekranı/taranmış PDF; kart başına ~20-25 araç çağrısı, kaynak başarısızlığı en büyük maliyet. (b) Rivayet kartları (Haşhaşî bahçesi, halı, Kefe mancınığı) en çok ilgi çekenlerdir ama en zor teyit edilir: asıl değer "rivayet nerede başladı, akademi ne diyor" ayrımıdır. (c) Alt ajan başına 5 kart + çok dilli kaynak tek ajan için fazla; dil başına ayrı ajan daha isabetli.

**Kart başına maliyet (ölçüm):** B ajanı: 49 araç çağrısı, ~140 bin token, ~5,9 dk → 3 kart (≈47 bin token/kart, 17 araç çağrısı/kart; atlanan 2 konunun maliyeti dahil). A ajanı ölçümü aşağıda "Sonuç"ta.

## Sonuç (ölçülen, 14.12)

- **8 kart yazıldı** (hedef 10): A kolu 5 (Bayezid kafesi, Kazıklı/Gece Baskını, gemiler karadan, Qin kitap yakma, Tumu), B kolu 3 (Müsta'sım'ın ölümü, Alamut bahçesi, Kefe mancınığı). 2 konu atlandı (Bermekîler, Kleidion). Dil: Türkçe/Osmanlı 3, Çince 2, Arapça-Farsça 2, Latin-Avrupa 1.
- Çift teyitli kart yalnız 2 (Kazıklı; Alamut); 6 kart yayin_adayi:false. Zayıf halka: Qin kitap yakma tek kaynak (UCLA ders metni); yayından önce Kern/Nylan/Shiji ile güçlendirilmeli.
- **Maliyet:** A: 55 araç çağrısı, ~170 bin token, ~6 dk · B: 49 çağrı, ~140 bin token, ~5,9 dk. Toplam ~310 bin token / 8 kart ≈ **39 bin token/kart** (atlananlar dahil). 40 kartlık dalga ≈ 1,6 milyon token: haftalık tavana göre parçalanmalı.
- TDV hiçbir kartta okunamadı (403/okunmadı); Türkçe/İslâm dalgaları MAC'te TDV erişimiyle yapılmalı.

## 3. Aday havuzu büyüklüğü (tahmin, ölçülmedi)

- Kronoloji ≈22.900 madde (kaba regex ölçümü). İlginçlik taramasından sonra tahmini **1.500-2.500 aday**; bunlardan ≥2 bağımsız okunabilir akademik kaynağı çıkan oran pilotta ≈%60-70 (8/12 denenen konu) → **≈1.000-1.600 yazılabilir kart**.
- Etiket başına dengeli dağılım hedefi: her etiketten ≥%3; en kalabalık: korkunc, sasirtici, ibret-verici, gizemli.

## 4. Dil / devlet dağılımı (öneri)

Önce atlasın zaten güçlü olduğu devletler (kaynak + kronoloji hazır): Osmanlı 25% · Bizans-Roma 15% · İslâm dünyası (Abbâsî, Memlûk, İlhanlı, Safevî) 20% · Çin 10% · Avrupa (Fransa, İngiltere, İspanya, Habsburg, Venedik) 15% · Rusya-Orta Asya 5% · Japonya, Hindistan, Afrika, Amerika 10%. Dil başına ayrı alt ajan; kaynak dili = olayın yerel akademik dili (Çince → Çince/İngilizce akademik; Arapça-Farsça → Orientalist neşir + Türkçe/İngilizce inceleme).

## 5. Makine bölüşümü

- **Bulut (`claude/ilginc-<dil>-<no>` dalı):** arama + kart yazma, kaynak siteleri çoğu zaman kapalı olduğundan **yalnız kaynağın açık olduğu** Avrupa/Latince/İngilizce akademik işler.
- **MAC/HAVVA:** TDV, DergiPark, Iranica, YÖK okuması gerektiren Türkçe/İslâm kartları. HAVVA mesaide kastırılmaz. Yazan taraf dalını KASA'ya bildirir.
- **Betik (modelsiz):** aday puanlama, olay-tarihi-madde eşleşme denetimi (kartın `olay:` günü kronolojide var mı), etiket dağılım sayımı.

## 6. Önerilen dalgalar

| Dalga | İçerik | Kart | Not |
|---|---|---|---|
| 0 | `arac/ilginc_adaylar.py` betiği: puanlama + olay-madde eşleme denetimi | – | modelsiz, ucuz |
| 1 | Osmanlı/Türkçe (TDV+DergiPark) | ~40 | MAC |
| 2 | İslâm dünyası (Arapça-Farsça) | ~40 | MAC; menkıbe ağırlıklı |
| 3 | Bizans-Roma + Avrupa | ~40 | bulut olabilir |
| 4 | Çin, Japonya | ~30 | |
| 5 | Kalan diller | ~30 | |
Her dalga ≤2 Sonnet ajan, dil başına ayrı; her parça sonunda dur/devam; haftalık tavan tablosuna uy (Cmt %64 vb.).

## 7. Borçlar (KASA / BORC-DEFTERI'ne)

- **Yükleyici satırları KASA'ya:** `ekokuma_ilginc_1214_a`, `ekokuma_ilginc_1214_b` adları js/app.js `_EKOKUMA_DOSYA_ADLARI` listesine ve index.html `<script>` satırına eklenecek (bu görevde dokunulmadı). Kart şemasındaki yeni `ilgi:[...]` alanını arayüz şu an göstermez/okumaz; rozet gösterimi UI işidir.
- Atlanan: Bermekîler 0803, Kleidion 1014 (nedenler yukarıda); yeniden deneme MAC'te TDV/DergiPark erişimiyle.
- B kartlarında okunmayan kaynaklar: Neggaz 2020 tam metin, Daftary kitabı, Hodgson, TDV (403), Barker 2021, de' Mussi özgün metni, Zanders.
- Madde günü teyidi: Alamut 4 Eylül 1090 (TDV teyidi yalnız arama özeti).
- `ilgi` etiketli kartlar için `denetle` şema kontrolü yok; ilk dalgada eklenmeli.
