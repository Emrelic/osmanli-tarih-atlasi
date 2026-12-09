# kunye-duzeltme-1209 @b9559a493 — yayın öncesi örneklem (LAB, 9 Aralık 2026)

- **Fark aracı:** `node arac/kunye_fark.mjs b410480e1 b9559a493 …`
- **Fark:** devletler.js künye kronolojisinde 57 madde değişti, silinen 0. Değişen alanlar:
  `ic_not` 57, `b` 17, `t` 4.

## İstenen 8 madde
| Kimlik | Değişiklik | Hüküm |
|---|---|---|
| m-024304 Saruhan | `t` 1402-07-28 → 1402-08-17 | **GEÇTİ.** TDV «Saruhanoğulları» birebir: "Orhan Bey … 17 Ağustos 1402'de beyliğin başına geçti" (LAB ham eşleme) |
| m-025249 Safevî, Amasya | `t` 1555-05-29 → 1555-06-01 | **KALDI.** LAB denetiminde bu kimliğin iki satırı var: satır 38 BELİRSİZ (TDV «Amasya Antlaşması» 1 Haziran ↔ TDV «Bağdat» 29 Mayıs; TDV kendi içinde çelişiyor), satır 39 DOĞRU (TDV «Bağdat» "29 Mayıs 1555'te Amasya muahedesi" atlas günüyle aynı). Gün değişikliğini destekleyen bir DOĞRU hükmü yok. 29 Mayıs yaygın kabul gören gündür. **Öneri:** 29 Mayıs'ta kalsın, 1 Haziran `ic_not`ta beyan edilsin (iç not zaten iki kaynağı yazıyor) |
| m-031135 İran | `t` 1979-03-31 → 1979-04-01, `b` | **GEÇTİ.** Cumhuriyetin ilanı 1 Nisan 1979; referandum 30-31 Mart |
| m-025309 Rusya | `t` 1568 → 1569-01-01 | **GEÇTİ.** Ejderhan (Astarhan) seferi 1569; yıl hassasiyeti beyanlı |
| m-023290 Karaman | `b` "kardeşi" → "babası" | **GEÇTİ.** TDV birebir: "babası da Nûre Sûfî … diye anılan Nûreddin Bey'dir" |
| m-024047 Karaman | `b` "kalıcı… başkent yaptı" çıkarıldı | **GEÇTİ** |
| m-027741 Napoli | `b` → Gaeta teslimi, `t` 1861-02-13 | **GEÇTİ.** `t` ile metin uyumlu (Gaeta 13 Şubat 1861) |
| m-029230 Buhara | `b` "Hanlık" → "Emirlik" | **GEÇTİ.** Gün (6 Ekim) değişmedi, 8 Ekim farkı `ic_not`ta beyanlı |

## 6 rastgele ic_not
Seçim, yalnız `ic_not` eklenen kimlikler arasından eşit aralıklıydı.

| Kimlik | Hüküm |
|---|---|
| m-022982 | **GEÇTİ**: 13 ↔ 12 Nisan 1204 beyanı |
| m-023988 | **GEÇTİ**: `b` "Rumeli'ye ilk kez" → "Gelibolu'ya"; Çimpe 1352 doğru |
| m-024278 | **GEÇTİ**: Halep 1400 ↔ Şam 1401 ayrıldı; `t` 1400 |
| m-024631 | **GEÇTİ**: 15 Ağustos ↔ 26 Ekim 1461 beyanı |
| m-025299 | **GEÇTİ**: Malta 18/19 Mayıs ↔ 25 Mayıs beyanı |
| m-026327 | **GEÇTİ**: Poniatowski 7 Eylül 1764; TDV 7 Ekim farkı beyanlı |

## Ek çapraz kontrol
57 değişen kimliğin 12'sinde LAB denetiminin en az bir satırı DOĞRU değil (kimlik başına birden çok
satır var). Değişiklik çoğunlukla DOĞRU satırdan geliyor:
- **Tarih değiştiren tek örnek** m-025249; yukarıda KALDI.
- **m-023708 ic_not** (Rodos): Catholic Encyclopedia'nın "1309-1522" etiketini dayanak olarak
  anıyor. LAB denetimi bunu YANLIŞ saydı (satır 104: unvan etiketi, fetih tarihi değil). Küçük;
  beyandan çıkarılması önerilir.
- Öteki 10 örnek yalnız `ic_not` beyanı ekliyor ve metinleri kaynakla tutarlı.

## Tarayıcı
- Yerel sunucu, gerçek CDN, headless Chrome.
- Açılış konsolu masaüstünde **0**, telefonda **0**; başarısız istek 0.
- Derin bağlantı (?madde=, ?gun= ×2) hata 0. Tur kapalı.
- Değişiklikler sitenin yüklediği pakete inmiş (`paket_05.js`: m-024304 1402-08-17, m-031135,
  "Emirlik", "babası Nûre Sûfî"). **GEÇTİ.**
