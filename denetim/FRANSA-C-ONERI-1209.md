# FRANSA C — künye / yerleşim / s: önerileri (9 Aralık 2026)

Yalnız ÖNERİDİR; `devletler.js`, `yerlesimler*.js` değiştirilmedi. Ölçüm: `origin/main` tabanlı worktree (dal `fransa-C-1209`), `grep` ile.
Kaynak okuma durumu: veri dosyalarının başlık yorumlarında (kronoloji/kişi/ek okuma/halka).

## 1. `fransiz-cinhindi`: s: sonu 1955-05-01 > künye t 1954-07-21 (AŞIM)

Ölçülen: künye `t:"1954-07-21"` (Cenevre günü). Yerleşim `s:` dönemleri iki farklı güne biter:
- 15 yerleşim kaydı `t:"1954-07-21"` ile biter (künyeyle uyumlu).
- Hai Phong'da (`data/yerlesimler_gdasya.js:84`) `{f:"1883-08-25",t:"1955-05-01",d:"fransiz-cinhindi"}` → ardından `vietnam-dc` 1955-05-01.
- Bir kayıt (`data/yerlesimler_asya.js:3902`) `t:"1954-10-10"` ile biter (Hanoi devri, 10 Ekim 1954).

Kaynaklarda (okunan): Cenevre antlaşması 20 Temmuz 1954 tarihli, hükümlerin çoğu 22 Temmuz gece yarısı yürürlükte (Avalon Project); kuzey Vietnam'ın Hanoi devri 10 Ekim 1954, Hai Phong'un Mayıs 1955 devri yerleşim kaydında beyanlı (gün teyitsiz, «yalnız ay»).
Öneri (künye kuralı: «künye aşımında önce sınıflandır»):
- Aynı polity sürüyor mu? Fransa Hai Phong'u fiilen Mayıs 1955'e kadar elinde tuttu (Cenevre 300 gün takvimi). Bu bir **geçiş dönemi**; devlet (Fransız Çinhindi) Cenevre'de sona erdi. Seçenek A: künye t'yi **GENİŞLETME**, onun yerine Hai Phong'un 1954-07-21 → 1955-05-01 dilimini «Fransız askerî varlığı (Cenevre geçiş)» olarak beyanlı yaklaşıklıkla tut (künye dışı yerleşim kaydı).
  Seçenek B (tercih): Hai Phong s: sonu 1954-07-21'e çekilsin, 1954-07-21 → 1955-05-01 arası `vietnam-dc` dışı **`__BOSLUK__` değil**, `vietnam-dc`'ye geçiş beyanı yazılsın (kaynak: Cenevre 300 gün hükmü); yani toprağı Mayıs 1955'te devrettiğini kronolojiye ayrı madde olarak ekle (Değişmez 2: ±30 gün içinde madde şart).
- Aksi hâlde Değişmez 1/2 ölçümünde 1955-05-01 kırılmasına ±30 günde kronoloji maddesi aranır; parça C bu günlü maddeyi YAZMADI (kaynak gün teyitsiz) → BORÇ.
- Hanoi `t:"1954-10-10"`: künyenin 81 gün sonrası; aynı aşım türünden (geçiş dönemi). Öneri: künye t'yi değiştirme; her iki yerleşimin sonunu 1954-07-21'e çek, devir günlerini kronolojiye taşı.

## 2. Dilimsizlik (künye var, yerleşim `s:` ya da kronoloji bağı yok)

Ölçülen (`data/yerlesimler*.js` içinde `d:"<id>"` sayımı): `vichy-fransasi` 0, `madagaskar-fransiz` 0, `komorlar` 0, `fransiz-somali` 0 yerleşim dilimi.
- **vichy-fransasi** (künye f 1940-07-10, t 1944-08-20): hiçbir yerleşim `s:` dilimi yok; Vichy bölgesi (Fransa güney «serbest bölge»si ile sömürgeler) haritada yalnız `fransa-cumhuriyet` olarak boyanıyor. Öneri: Vichy dönemi için Fransa metropol yerleşimlerinde (Vichy, Lyon, Marsilya, Toulouse, Cezayir/Tunus/Fas sömürge merkezleri) `1940-07-10 → 1944-08-20` dilimi **kaynakla** (MJP «Actes constitutionnels», TDV «Fransa»); Kuzey Fransa 1940-44 Alman işgali ayrı karar (Almanya işgal yerleşimleri).
- **madagaskar-fransiz** (f 1896-08-06, t 1960-06-26): dilim yok. Antananarivo, Toamasina vb. nokta zinciri aranmalı; 1896 ilhak yasası günü künyede «aramada gün çıkmadı» yazıyor — parça C yerleşim sahibi kanıtı okumadı → BORÇ.
- **komorlar** (f 1975-07-06): dilim yok; Fransız dönemi (1912/1946-1975) için ayrı Komorlar sömürge künyesi yok. Öneri: Fransız dönemi için künye ya da beyanlı `fransiz-bati-afrika` benzeri bağ sorulur (kaynak okunmadı → BORÇ).
- **fransiz-somali** (f 1884-01-01, t 1977-06-27): dilim yok; künye f yıl hassasiyetli (`YYYY-01-01`), Obock 1884/1862 ayrımı okunmadı → BORÇ.
Kronoloji: C parçasındaki maddeler `devlet:` alanında yalnız künyesi bilinen id'lerle (fransa-cumhuriyet, vichy-fransasi, cezayir-fransiz, tunus-beyligi-fransiz, fas-fransiz-himayesi, fransiz-cinhindi, suriye-lubnan-mandasi, madagaskar-fransiz) yazıldı; komorlar/fransiz-somali için madde YAZILMADI (dilim olmadan kırılma Değişmez 2'yi karşılamaz).

## 3. III / IV / V. Cumhuriyet künye ayrımı önerisi

Ölçülen: `fransa-cumhuriyet` tek künye, f 1792-09-22 (I. Cumhuriyet'ten beri), ad: «Fransa (1792 Sonrası — Cumhuriyet/İmparatorluk/Restorasyon)»; t yok. Yani I. Cumhuriyet, Napolyon imparatorluğu, Restorasyon, Temmuz Monarşisi, II. Cumhuriyet, II. İmparatorluk, III., IV., V. Cumhuriyet tek polity.
Öneri (künye kuralı «ardıl yapı geçtiyse ardıl künye»; Emre'ye KRİTİK karar: yapı değişimi, geri alınamaz renk/boya etkisi):
- Anayasal süreklilik kesintisi (MJP/Élysée, okundu) ile bölünebilecek günler: 
  - III. Cumhuriyet: 4 Eylül 1870 (cumhuriyet ilanı) – 10 Temmuz 1940 (yetki Pétain'e, MJP «Actes constitutionnels» 11 Temmuz 1940 anayasal kararla).
  - Vichy: künye var (1940-07-10 / 1944-08-20).
  - IV. Cumhuriyet: 1946 (anayasa referandumu 13 Ekim 1946; kaynaklarda 27 Ekim yürürlük) – 1958 (27 Eylül/4 Ekim 1958 V. Cumhuriyet anayasası); gün seçimi bu partide KESİNLEŞTİRİLMEDİ.
  - V. Cumhuriyet: 4 Ekim 1958 – bugün (MJP «1958… Constitution»).
- Haritada tek renk kalacağı için (aynı toprak, aynı devlet) bölme **zorunlu değil**; kronoloji günleri işliyor. Öneri: bölme yapma, künye `ad`ına «(çok rejimli süreklilik)» beyanı zaten var; yalnız `t`/`f` aralığı temiz kalsın. Bölünürse yeni künyeler (`fransa-iii-cumhuriyet`, `fransa-iv-cumhuriyet`, `fransa-v-cumhuriyet`) ve `BOYALAR` eşlemesi gerekir (motor dondurma dosyası `renkler.py` → koşu).
- Karar Emre'de; C parçası bu nedenle kronoloji maddelerinde `devlet:"fransa-cumhuriyet"` kullandı.

## 4. Künye günü ↔ kaynak günü çelişkileri (çelişki defterine)

- **Cezayir bağımsızlığı**: künye `cezayir-fransiz t:"1962-07-05"`; okunan kaynaklar: Fransa Cumhurbaşkanı bildirisi 3 Temmuz 1962 (MJP, Resmî Gazete 4 Temmuz); TDV 1 Temmuz referandum %91; 5 Temmuz ise Cezayir'in kendi ulusal bayram günü (bu partide okunan metinde YOK). Kronoloji C'de 3 Temmuz maddesi var, `ic_not_d` beyanlı. Öneri: künye t 3 Temmuz'a (tanıma) ya da 5 Temmuz'da (egemenlik devri/ilan) kalsın — **hakem BORÇ**.
- **Büyük Lübnan**: MJP 1 Eylül 1920 vs TDV Eylül 1921 (bkz. ek okuma `fr-c-buyuk-lubnan-tartisma`). Künye 1 Eylül 1920 ile başlıyor; hakemli üçüncü kaynak BORÇ.
- **Cenevre günü**: 20 Temmuz 1954 (Avalon + Larousse) vs künye t 1954-07-21 (yerleşim kaydı «21 Temmuz 1954 Cenevre»). Tek günlük fark; Cenevre belgelerinin imza/yürürlük ayrımı beyan edilip künye 20 Temmuz'a çekilebilir; hükümlerin çoğunun yürürlük günü 22 Temmuz (Avalon).
- **Fransa Élysée içi**: Deschanel seçimi 17 Ocak (Élysée) vs 16 Ocak 1920 (Larousse); Loubet bitişi 18 Şubat vs Fallières başı 17 Şubat 1906 (Élysée içi); Casimir-Perier istifası 16 vs 15 Ocak 1895 (Élysée vs EB1911). Kişi kartlarında beyanlı.
- **Louis-Philippe başlangıcı**: 7 Ağustos (EB1911) / 9 (MJP kabul) / 14 Ağustos 1830 (imza).

## 5. Yerleşim ad eşlemesi (odak_yer doğrulaması)

Kronolojide `odak_yer` yalnız `yerlesimler*.js`'te ad: alanıyla bulunan adlara verildi (Paris, Cezayir, Tunus, Beyrut, Lyon, Verdun, Hanoi (Thăng Long), Saygon (Gia Định), Phnom Penh, Rabat, Fas (Fez), Huế (Phú Xuân), Versailles, Cenevre, Konstantin, Lübnan, Kahire, Setif, Strazburg). **Atlasta bulunamayan** (odak_yer düşürüldü): Ankara (ad eşlemesi farklı yazım), Antananarivo/Tananarive, Brazzaville, Vichy, Şam (kodlama düşmesi). Öneri: yerleşim ekleme kararı (mükerrer taraması: ad + 3 km) — özellikle Vichy, Brazzaville, Antananarivo.

## 6. BORÇ özeti

1. Cezayir bağımsızlık günü hakemi (3 / 5 Temmuz 1962).
2. Büyük Lübnan 1920/1921 hakemi.
3. 1955-05-01 Hai Phong devri gün teyidi + kronoloji maddesi.
4. Vichy, Madagaskar, Komorlar, Fransız Somali yerleşim dilimleri.
5. III/IV/V. Cumhuriyet bölme kararı (Emre).
6. XVIII. Louis ve X. Charles kişi kartları (EB1911 slug 404, TDV tek madde bulunamadı; «TDV'de yok» denmez).
7. Okunamayan: defense.gouv.fr / cheminsdememoire (boş/yankı), Légifrance (403), Britannica.com (403), vie-publique.fr (503/404), conseil-constitutionnel (404).
8. Kronoloji maddelerinde Marne, Verdun, Dien Bien Phu gibi askerî olayların Savunma Bakanlığı teyidi okunmadı; Larousse destek düzeyi, hakemli akademik teyit BORÇ.

## 9 Ara ek — Britannica (MACAIR 9.5, Mac tarayıcısı; sayfa metninden birebir)
- **Cenevre 1954:** britannica.com/event/Geneva-Accords — "agreements were finally signed on July 21 between the French and Vietnamese, Laotian, and Cambodian representatives"; "Final Declaration of the Geneva Conference (July 21, 1954)". → künye t 21 Tem 1954 Britannica ile uyumlu; Avalon + Larousse 20 Tem. 1-2 eşitlik: üçüncü bağımsız kaynak gerek (Fransızca imza 20 Tem gece yarısından sonra mı tartışması). Karar yok.
- **XVIII. Louis:** britannica.com/biography/Louis-XVIII — "On May 2, Louis XVIII promised a constitutional monarchy" (Saint-Ouen); "on May 3, 1814, Louis was welcomed by Parisians". 6 Nis 1814 ve ölüm günü bu sayfada geçmiyor → okunmadı. Kart için ölüm günü hâlâ teyitsiz.
- **Louis-Philippe:** britannica.com/biography/Louis-Philippe — "declared 'king of the French' on August 9, 1830". 7 Ağu (Meclis oylaması) sayfada yok. → 9 Ağu bir kaynak daha kazandı; 7/14 Ağu teyitsiz.
- **Cezayir 1962:** britannica.com/event/Algerian-War — yalnız "fought from 1954 to 1962"; 3/5 Temmuz günü sayfada YOK → okunmadı (çelişki sürüyor).
- **X. Charles:** tahmini adres (biography/Charles-X-king-of-France) 404 → okunmadı.
