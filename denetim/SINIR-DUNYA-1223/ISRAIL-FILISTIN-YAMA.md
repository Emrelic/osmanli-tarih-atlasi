# İsrail-Filistin veri yaması (23.12.2026)

Dal: `israil-filistin-emrelic-1223`. Karar: aynı klasörde `ISRAIL-FILISTIN-KARARLAR.md`, "KARAR 23.12".
Ölçüt: tanınmayan fiilî işgal/ilhak = `isg:` — yalnız 07.01.1932 (Stimson Doktrini) sonrası; öncesinde §151.

## Kapıdan önce bilinmesi gerekenler
1. **`arac/renkler.py` DEĞİŞTİ** (tek satır: `filistin-statusu-belirsiz`, `#d224c0`). Motor tuzu: **7-8 saat tam inşa**;
   yalnız yeni koşudan önce girer. Mevcut boyaların adı ("Filistin Mandası", "Filistin Devleti") 1948-88 için yanlış
   olacağından yeni boya açıldı.
2. **Ürdün işgali GRİ çizilecek.** `isg:` kimliği `urdun-hasimi-krallik`; `arac/uret_devirler.py` rengi yalnız
   `BOYALAR.get(id)` ile arar, `harita:` takma adına bakmaz ⇒ `#888888`. Üreteç koduna dokunulmadı.
   Öneri: üreteç `harita:`ya düşsün (renk `urdun-emirligi`).
3. Aynı üreteç, tabanında `d:/v:` olmayan `isg:`de sahip şeridini **Osmanlı tâbi tonu** ile çizer
   (altta Filistin ya da Suriye olsa da). Mevcut davranış; dokunulmadı.

## Yazılan
| Kayıt | Sahip (`s:`) | `isg:` |
|---|---|---|
| Kudüs, Nablus | 14.05.1948 belirsiz Filistin → 15.11.1988 Filistin Devleti | Ürdün 14.05.1948-07.06.1967; İsrail 07.06.1967- |
| Gazze, Han Yûnus, Refah | aynı | Mısır -02.11.1956; İsrail -07.03.1957; Mısır -05.06.1967; İsrail 05.06.1967- |
| Fîk, Mecdel Şems (yeni) | zincir Şam'dan (Suriye) | İsrail 10.06.1967- |
| Kuneytra (yeni) | zincir Şam'dan (Suriye) | İsrail 10.06.1967-26.06.1974 |

- Yeni künye `filistin-statusu-belirsiz` (`statu-bolgesi`, 1948-05-14 → 1988-11-15; devlet değildir).
- `misir-gazze-idaresi` künyesinin `f`si 1949-02-24 → 1948-05-14 (aynı yönetim; `ic_not_f`).
- Kimliksiz 3 madde (`kronoloji_sinir_halef_1923_2000.js`): 02.11.1956, 07.03.1957, 26.06.1974.

## Kaynak durumu (bu turda okunan / okunmayan)
- Okunan: Encyclopaedia Judaica "Sinai Campaign" (encyclopedia.com); J. Parker, Tel Aviv Notes 2013 (26.06.1974);
  FRUS 1969-76 XXVI belge 88 (anlaşma, takvim); G. Kazzaz, Sabancı yl. tezi 2021 s.15/24/58 (Kuneytra kazası,
  Mecdel Şems); OpenStreetMap/Nominatim (3 koordinat).
- Okunmayan: 10.06.1967 günü (karar günü; eski madde 9 Haziran der), 28.06.1967, 30.07.1980, BM ve devletlerin
  tanıma görüşleri, 07.03.1957 (önceki oturumun UNEF alıntısı), Fîk'in kaza bağı (BEYANLI).

## Yazılmayan / açık
- El Halil, Ramallah, Eriha noktası açılmadı: Kudüs ve Nablus aynı sahip ve işgal zincirini taşıyor, çevre
  petekleri doğru boyanır. Kayıttaki `bit:1281` noktaları olduğu gibi.
- Batı Kudüs ayrı nokta değil (3 km): Kudüs peteğinin batısı da işgal örtüsü altında görünür (BEYANLI).
- Necef: Bîrüssebi noktası `bit:1281`; güneyi Gazze/Kudüs peteklerine düşebilir (petek koşusu ölçülmedi).
- Golan dışı komşu petekler koşudan sonra gözle bakılmalı.
- **Çeviri yok:** yeni künye adı/özeti, 3 madde ve 3 yer adı aktif dillere çevrilmedi.
- `paketle`, damga, koşu, `denetle_yayin` koşturulmadı. `bolge_etiket` vb. üretilmiş dosyalara dokunulmadı.

## Denetle
`py arac/denetle.py` (bu worktree, veri commit'i 152c15943): **çıkış 0, "SONUÇ: temiz"**.
Değişmez 1: 218 sahipsiz (beklenen 220) · 2: 0 açık · 2i: 400 işgal kırılması, 1 açık (tavan 1).
Uyarı (bloke etmiyor): 2sk "yalnız taraf" 7491, tavan 7483; payın bu yamadan geldiği ayrıca ölçülmedi.
Harita ölçen denetimler (3, 8) eski üretilmiş gövdeyi okur; yeni veriyi koşudan sonra görür.
152c15943 mesajındaki "DENETLE ÖLÇÜLEMEDİ" bu sonuçla geçersizdir (o koşu 480 sn sınırında kesilmişti).

## Tarama: aynı ölçüte göre egemen boyalı kayıtlar (yalnız rapor; veri değişmedi)
Betikle ölçüldü (kimlik türü, kaynak metninde "ilhak", coğrafî kutu). Liste adaydır, tam değildir.

**A — yabancı işgal/ilhak, `s:` egemen boyalı (öneri: `isg:`; tanınma durumu önce kaynaktan okunmalı)**
| Vaka | Kayıt | Sayı | Not |
|---|---|---|---|
| K. Kıbrıs 1974- | `kibris-turk-federe-devleti` 1975-, `kktc` 1983- (Magosa, Girne, Güzelyurt) | 3 | altta `kibris-cumhuriyeti` + `isg:` Türkiye; 1974-75 arası işgal hiç görünmüyor. Emre kararı ister |
| Dağlık Karabağ | `daglik-karabag` 1991/92- (Hankendi, Ağdere, Hadrut, Askeran, Şuşa, Khojavend) | 6 | altta Azerbaycan + `isg:` Ermenistan/yerel yönetim; çevre rayonlarda nokta görünmedi |
| Batı Sahra | `fas-krallik` 1976/79- | 6 | altta belirsiz statü/SADC + `isg:` Fas |
| Doğu Timor | `endonezya-dogu-timor` 1975/76- | 8 | altta Portekiz/Doğu Timor + `isg:` |
| Baltıklar | `sovyet-rusya` 1940-41, 1944-91 (Vilnius, Kaunas, Şiauliai, Riga, Cēsis, Daugavpils, Jelgava, Tartu, Pärnu, Tallinn) | 10 | ABD vd. ilhakı tanımadı (bu turda okunmadı) |
| Almanya 1938-40 | Villach; Łódź, Poznań vb.; Metz, Strazburg vb. | 14+ | Avusturya Anschluss dahil ayrıca taranmalı |
| Habeşistan 1936-41 | `italyan-dogu-afrikasi` | 64 | tanınma karışık; karar ister |
| 1939-45 öteki | Vilnius (Litvanya 1939), Ljubljana ili, Subotica, Kişinev/Odessa/Çernovitz (1941), Çernovitz/Hotin/İsmail/Bolgrad (1940) | ~10 | ayrı ayrı karar |

**B — ayrılıkçı tanınmamış yönetimler (yabancı ilhak değil; ölçütün bunlara uygulanıp uygulanmayacağı Emre'ye sorulmalı):**
Güney Osetya, Transdinyester, Sırp Krajina, Herzeg-Bosna, Bosna Sırp, İçkerya, Somaliland, Anjuan, Biafra, Katanga, Rodezya.

**Golan:** yeni üç nokta dışında Golan kutusunda egemen İsrail boyalı kayıt yok.
Öneri: önce K. Kıbrıs ve Karabağ için Emre'den tek karar, sonra A listesi tek elden.
