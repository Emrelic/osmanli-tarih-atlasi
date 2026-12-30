# BİRLEŞİK-3012, dördüncü tur (30.12.2026)

Tur tabanı aab770b75. `main`e push, koşu, `paketle topla`, tavan ve motor değişikliği yapılmadı.

## Alınan dallar

yayin-duzelt-3012 4864b8d81 · amerika-duzelt-3012 e938f6434 · gezi-lab2-3012 c7b96e509 (son uç; ilk provadan önce fb748a06f alınmıştı) · aytakvimi-3012 fd283232d · postit-havva2-3012 3049f7ddd · gezi-arap3-3012 af5d3e144 (yalnız belge) · gezi-orta2-3012 8d014329a (ikinci provanın `devirler` adımında alındı; paketleme, denetle ve yayın kapısı bu uçla koştu).

Alınmayan: bit-yasayan2, cizim, motor-pencere, deneme-cizim, gezi-dogu-asya2, gezi-arap4, gezi-afrika.

## Çakışma kararları ve düzeltmeler

- m-940628 / m-940629: ay takvimi günleri (1400-03-23, 1527-07-12); üçüncü turun `ic_not_birlesim` kaydı korundu.
- Thanh Hoa: LAB'ın 1400-04-01'i ve eski 1802-06-20 kalmıştı; 1400-03-23 ve 1802-07-20 oldu, `kd:` de 1400-03-23. Yerleşim, künye ve madde günlerinde eski gün kalmadı; yalnız `ic_not` metinlerinde geçmiş olarak geçer. Dokunulmayan: karantinadaki `yer_yama_1923_1945.js`, yama dosyası `kademe_f5c9a5.js`, şehir tarihçesi notları ve koşu çıktısı (koşuda yenilenir).
- m-940628 yer listesine Huế, Vinh, Ninh Binh, Quang Tri ve Thanh Hoa eklendi.
- Yeni m-945401: Vijaya 1471-03-22 (Toàn thư q. 12, Hall 1981). Yalnız yıl veren m-009960 buna, künye maddesi m-024703 de m-024702'ye birleşti.
- Mükerrer antlaşma/sefer: m-940655→m-013355, m-940656→m-013368, m-940657→m-013433 (gün 1732-01-01 → 1732-02-01, ay hassasiyeti, Iranica), m-940650→m-013238. Silinenin metni ve kaynağı kalanın kaydında.
- m-013195'te çift `yer_id` teke indi; m-026030'a (Rusya künyesi, Prut) kamera odağı yazıldı (ilk provada yayın kapısını durduran tek ihlal).
- 1381-02-09 (Eretna → Kadı Burhaneddin), Bağdat 1469-01-01 ve Luristan'a dokunulmadı.

## Sınama

Yeni çift anahtar 0 (iki `isg:` dizisi yok) · ters/sıfır/çakışan/ömür dışı 0 · yeni nokta 0 · maddesi olmayan `s:` kırılması 651 → 634 · işgal kırılması 3 → 3 · `v:`/`d:`–`s:` örtüşmesi 184 → 184.

Mükerrer adayı olarak çıkıp bırakılan 5 çift: m-008863/m-940645, m-010641/m-010644, m-013194/m-013195, m-013192/m-013195 (ayrı bakış ya da kapsam), m-991015/m-991209 (1823 ve 1824, ayrı olay).

## ISGALLER (main 433 kayıt, birleşik 690)

Kaybolan 4 (kimlik, tarih) kaydının dördü de gün kaymasıdır; veri düzeltmesi gerekmedi. Main örtülerinin içindeki yerleşimler, dönemin ortasındaki günde tek tek yeni örtülerle karşılaştırıldı (1654 sınama):

- avusturya 1878-09-18: Bihaç 1878-09-19, Ostrovica 1878-09-26.
- yunanistan 1912-10-01: Alasonya 1912-10-22.
- polonya 1918-11-22..1923-03-15: Lvov'da iki dilim (1918-11-22..1919-07-01 ve 1919-09-10..1923-03-15); aradaki sürede sahip Polonya'nın kendisi.
- almanya 1918-02-16..1919-07-01: bütün yerleri yeni örtülerde Alman işgalinde.

Ayrıca bulundu, düzeltilmedi (main verisinde de `isg:` yok, kaynak ister): Tartus, Mısyâf, Havran, Katna, Krak des Chevaliers, Bâlis (1918-1923), Köysancak (1918-1921), Thasos (1912-1923), Pella (1912-1913). Yeni petekleri olduğu için bu yerler taralı alanda delik kalır.

## Tam prova

1. koşu (gezi-lab2 fb748a06f ile): denetle 0, denetle_yayin 1. Tek ihlal m-026030'un kamera odağıydı; düzeltildi.
2. koşu (son uçlarla): coz-c, devirler, paketle, damga, odak, renk 0 · **denetle 0 · denetle_yayin 0**.

Prova artıkları (paketler, `devirler.js`, `index.html`) geri alındı, commit'lenmedi.

## Çeviri

Yayındaki 29 dilde bekleyen madde 0 (tavan aşılmadı, açık borç 0). ro, hu, sr, uz, he yayında değil, sayılmadı.

## Açık

- İşgal örtüsündeki delikler (yukarıda, 9 yer): `isg:` kaynağı aranacak.
- Maddesi olmayan `s:` kırılması 634.
