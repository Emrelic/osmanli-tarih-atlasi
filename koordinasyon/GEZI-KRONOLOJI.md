# Madde madde harita gezisi (Emre, 27 Aralık 2026)

Her bilgisayarda bir GEZGİN oturumu bir devletin kronolojisini baştan sona, madde madde yürür; tuhaflık ve yanlış görünce
post-it açar. Not çözme gezginin işi değildir (yürütücü: `POSTIT-ZINCIR.md`). Pilot: MAC, `osmanli`.

## Sıra ve paylaşım
`koordinasyon/GEZI-SIRA.md` (üreten: `node arac/gezi_sira.js`): tarihî ağırlık (yer sayısı × ömür, vekil ölçü) ve Osmanlı'ya
yakınlık; halka bölge ve çağ olarak genişler. Pay BÖLGEYLEDİR (Emre, 28.12.2026; `arac/gezi_pay.js`): makine sıradaki devleti
`node arac/gezi_devlet.js sirada <AD>` ile alır (bölge → zaman dilimi → bu listenin sırası), teker teker.
MAC pilot: önce `osmanli`. Bir devlet bitmeden sıradakine geçilmez.

## Döngü (devlet kimliği = `gezi_madde.js` argümanı)
1. `node arac/gezi_madde.js sirada <devlet> 10` → sıradaki on madde ve sitede açan bağlantılar.
2. Her madde için bağlantıyı aç (tek sekme) ya da sitede oynatma düğmesiyle ilerle. Başlığı **ve detayı** oku, sonra bak:
   - **Harita uyumu:** maddede anlatılan değişim haritada tam o günde görünüyor mu (bir gün öncesiyle karşılaştır).
   - **Semboller:** savaş, kuşatma, antlaşma işaretleri doğru yerde ve doğru günde mi.
   - **Boşluk, enklav, eksklav:** her biri sorgulanır; gerçek mi, veri eksiği mi.
   - **Etiketler:** o gün var olmayan ad, devlet ya da şehir adı (anakronizm).
   - **Ek okuma:** kartlar bu maddeyle ilgili mi, içlerinde yanlış var mı, son kullanıcıya anlamsız metin var mı
     (dosya adı, commit, not numarası, "BEYANLI YAKLAŞIKLIK" gibi çalışma dili, kırık karakter).
3. Sorun varsa: `py arac/not_ac.py --kim <AD> --gun <t> --enlem … --boylam … --dosya F`. İlk satır yer + sorun; sonra
   **Görünen · Olması gereken · Madde** (`t#n`) · **Veride**. Aynı kök nedenin birçok yeri tek nottur.
   **HARİTA ZORUNLU (Emre, 27.12 akşam):** her maddede `koordinasyon/GEZI-BAK.js`teki `geziBak(gün, başlık)` koşulur (sayfada bir kez
   yüklenir; madde başına ~6 sn). Bir gün önce ile o günü karşılaştırır: madde toprak değişimi anlatıyor ama `degisim` boşsa,
   ya da harita değişiyor ama madde anlatmıyorsa BULGUDUR. `bos` > 0 karada boyasız yer demektir. Toprak değişimi olan ya da
   sayımı tuhaf çıkan her maddede ekran görüntüsü alıp gözle bak: etiket, sembol, sınır hizası, leke, enklav.
   Metin kusurları (mükerrer, çalışma dili) önce betikle aranır; gezginin asıl işi haritadır.
4. Haritasına baktığın her maddeyi `node arac/gezi_madde.js bakti <devlet> <t#n>...` ile yaz; on madde bitince
   `node arac/gezi_madde.js bitti <devlet> <son t#n>` (dilimin en az %80'i `bakti` ile yazılmadıysa reddeder); 1'e dön.
5. Oturum sonunda döküm: `node arac/gezi_dokum.js <klasör>` → `GEZI-DURUM.md` + `GEZI-DEVLETLER.tsv` (ne gezildi, ne kaldı);
   `koordinasyon` dalına yazılır. "Okundu" ile "haritasına bakıldı" ayrı sayılır; bakılmayana gezildi denmez.

## Maddelerin birbiriyle ilintisi (Emre, 27 Aralık 2026)
Bir devlete başlarken `node arac/gezi_madde.js tekrar <devlet>` koştur: mükerrer madde ve yinelenen cümle ADAYLARINI listeler.
Gezerken de komşu maddelere birlikte bak: aynı olay iki kez mi anlatılıyor, aynı söz anlamsızca birkaç yerde mi geçiyor, sıra
ve neden-sonuç tutarlı mı, biri ötekiyle çelişiyor mu. Devletin bütün tekrarları tek notta toplanır (t#n çiftleriyle).

## Ayırt et
Yayındaki harita son koşunun çıktısıdır. Not açmadan önce `origin/main` verisine bak: veri doğru, yalnız harita eskiyse not
açma, raporunda "koşu bekliyor" yaz. Bakamadığın şeyi "baktım" yazma; site açılmıyorsa "yalnız veri" yaz.

## Sınırlar
- **Hız freni (Emre, 27.12: "açılma hızı çözülme hızıyla aynı olsun"):** son 2 saatte açılan gezi notu, aynı sürede biten
  (arşivlenen ya da "bitti" olan) nottan en çok 3 fazla olabilir. Reddedilen bulguyu biriktir, sonra yeniden dene.
- **Toplam fren:** çözüm bekleyen not (Claude + Antigravity) 100'e ulaşınca `not_ac.py` hiçbir makineye yeni not açtırmaz. O zaman
  geziyi sürdür, sorunları raporunda biriktir; aynı kök nedenli olanları tek notta toplamaya hazırla.
- Çözülmeyi bekleyen gezi notu 20'yi geçince `not_ac.py` açmaz: geziyi durdurma, sorunları raporuna biriktir.
- Veri, kod, üretilmiş dosya değiştirme; itme, koşu, denetle, paketle yok. Haiku kullanılmaz.
- 50 maddede bir ya da bağlam %60'ı geçince ≤5 satır rapor ver: gezilen aralık, açılan notlar, atlanan.
- Haftalık token tavanı geçerlidir (Pazar %79).
