# EK OKUMA — Ekonomi sistemleri (dünya) pilotu + plan (MAC, 14.12.2026)

Dal: claude/ek-okuma-ekonomi-1214-239074 (main'e push yok). Kartlar: data/ekokuma_ekonomi_1214.js (ad alanı EKOKUMA_EKONOMI_1214; yükleyici satırı KASA borcu).
Osmanlı ekonomisi `ekokuma_ekonomi.js` (5 kart) ve `ekokuma_iktisat.js` (7 kart) ile zaten kartlı; VOC 1602 ve Lale 1637 `ekokuma_hollanda.js`te kartlı. Bu pilot Osmanlı dışı sistemlere gitti.

## Sonuç: 6 konu seçildi, 4 kart yazıldı

| konu | bölge | durum |
|---|---|---|
| 1720 Mississippi + Güney Denizi | Fransa/İngiltere | YAZILDI, 3 bağımsız kaynak (Garber, Velde, Temin-Voth) |
| Memlük fülûs 1403 + Barsbay 1429 | Mısır | YAZILDI, yayin_adayi:false (Wollina/Schultz kısmî okundu; 1403 ve baharat günü kaynakta yok) |
| Medici Bankası 1397 | İtalya | YAZILDI, yayin_adayi:false (tek kaynak, de Roover 1963) |
| Manila 1571 + Tek Kırbaç 1581 | Çin | YAZILDI; bağımsızlık sınırlı (Giráldez ve Flynn-Giráldez aynı yazar; Liang bağımsız); 1581 genel karar doğrulanmadı |
| Çav 1294 (İlhanlı) + Tuğluk jetonu 1329 | İran/Hindistan | YAZILMADI: Tuğluk için akademik kaynak okunamadı (403), çav için iki kaynak süre/gün vermiyor |
| Allahabad 1765 divânî | Hindistan | YAZILMADI: modern kaynak okunamadı (yalnız Hunter 1868 ve antlaşma metni; metinde divânî maddesi yok) |

Bölge: Fransa+İngiltere, Mısır, İtalya, Çin = 4 bölge. Dil: yalnız İngilizce kaynak okundu (Türkçe, Almanca, Fransızca, Arapça, Çince, Rusça, İspanyolca kaynak ARANMADI/okunmadı).

## Gerçek maliyet (ölçülen)
- İki Sonnet alt ajan: A 158.665 token (50 araç), B 146.346 token (59 araç) = 305.011 token; ana oturum ek ≈ (ölçülmedi; /usage ile alınmalı).
- Kart başına: 305.011 / 4 = ≈76 bin token (yalnız ajan); koordinatör tahmini 39 bin/kart ile uyuşmaz, 2 kat. Neden: konu başına 3 kaynak açma + 2 konuda kaynak yetmeyip boşa gitti (2 kart çıkmadı). Verim: 6 konudan 4 kart (%67).
- Sonraki dalgada hedef: konu başı yalnız açık tam metni bilinen kaynakla başla (aşağıda).

## Aday havuzu (kronolojide madde var, kartsız; kaynak adayları)
Açık tam metin kolay (önce): Mamluk Studies Review (Chicago, CC-BY; Schultz 1999/2001, Bacharach), Chicago Fed/NBER/UPF/UvA çalışma kâğıtları (Quinn-Roberds Amsterdam Wisselbank 1609; Gelderblom-Jonker VOC finansmanı), eScholarship, DergiPark (Türkçe). Aday maddeler:
- Wisselbank 1609 (Hollanda), Banco della Piazza di Rialto 1587 (Venedik), Bank of England 1694, Banque de France 1800, Banco de San Carlos 1782
- Casa de Contratación 1503, Cartaz 1502 (Portekiz), Azpilcueta miktar teorisi 1556 (Salamanca), Serbest Ticaret Kararnamesi 1778 (İspanya)
- Fugger-Karl V 1519, Hansa/Utrecht 1474, Köln Hansa 1367 (Almanya)
- Wang Anshi Yeni Politikalar 1069, Kanton Sistemi 1757 (Çin); Kamakura Tokusei-rei 1297 (Japonya)
- Mátyás kapu adı vergisi 1467 (Macaristan), Haugwitz 1749 (Habsburg)
- İngiliz Doğu Hindistan Şirketi 1601, Plasi 1757, Allahabad 1765 (modern kaynak gerekli: Marshall, Roy, Chaudhury, Guha)
- Köle Ticareti Yasası 1807; 1807 sonrası dönem (Tahıl Yasaları, Zollverein, altın standardı, Bretton Woods, Büyük Buhran, Marshall Planı) BU TARAMADA bakılmadı: bir sonraki dalgada kronoloji araması 1807 sonrası için yapılmalı.
Bölge/dil dağılımı hedefi sonraki dalgalar: Doğu Asya (Çince/Japonca), Arapça (Memlük/Abbasî), İspanyolca (Salamanca), Almanca (Fugger/Hansa), Rusça (Rus maliyesi), Fransızca (Law).

## Sonraki dalgalar
1. Dalga 2 (≈6 kart): Wisselbank + Rialto + Bank of England (banka üçlüsü), Wang Anshi, Casa de Contratación/Salamanca; açık çalışma kâğıtlarıyla.
2. Dalga 3: 1807 sonrası (sanayileşme, altın standardı, Bretton Woods, Büyük Buhran) için önce kronoloji taraması.
3. Borçtaki 2 konuyu (çav-Tuğluk, Allahabad) kütüphane/JSTOR erişimiyle (Jackson, Marshall, Chaudhury).
