# Sınır denetimi: "atlas günü fiilî egemenlik günüdür" varsayımının 10 olayla sınanması

EMRELİC, 23 Aralık 2026. `data/` değiştirilmedi, denetle ve koşu çalıştırılmadı.

> **F8 notu (Emre):** sahiplik günü de jure devir günüdür; fiilî askerî işgal `isg:` katmanıdır. Bu rapor
> "atlas günü fiilî gün mü" sorusunu ölçer; aşağıdaki "Atlas fiilî" bir **doğruluk hükmü değildir**.
> Güncel hükümler `EMRELIC-yeniden-sinif.tsv` ve `-OZET.md`dedir (ör. Elviye-i Selâse, Güney Vietnam,
> Kore kuzeyi, Doğu Timor: VERİ). Aşağıdaki ölçülen günler `isg:` günü adayıdır.

## Sonuç

**Varsayım tutmadı.** 10 olaydan 4'ünde atlas fiilî günü gösteriyor, 5'inde gösterdiği gün
(tamamen ya da noktaların bir kısmında) ilan / belge günü ya da yanlış gün, 1'i teyit edilemedi.
CShapes farkı topluca "TASARIM" sayılamaz; satır satır bakılmalı.

## Yöntem

- Girdi: `origin/sinir-dunya-b-emrelic-1223` dalındaki `EMRELIC-B.tsv`. Ağaç: `7fb361a9f`
  (ilk `git fetch` bir ref hatasıyla bitti; `origin/main`in en güncel hâli olduğu doğrulanmadı).
- Evren: sınıfı TASARIM olan ve gerekçesi güne dayanan 40 satır. Gün farkı sütunu dolu satırlar
  (+0 olanlar ile gerekçesi boya olan 100 ve 133 hariç) ve notu gün anlatan satırlar alındı.
- Örnek: Python `random.seed(1223)`, karıştır; aynı ülke, aynı not ya da aynı madde ikinci kez
  alınmadı. Seçilen satırlar: 71, 9, 98, 20, 4, 26, 14, 54, 92, 19.
- Atlas günü yerleşimlerin `s:` / `d:` dönemlerinden okundu (`arac/girdi.py`).
- "Okundu" = indirilen dosyanın metni (ilgili pasajlar) betikle görüldü. Arama özeti kaynak
  sayılmadı.

## Tablo

| # | Olay | Atlas | CShapes | Fiilî gün (kaynak) | Resmî / ilan günü | Hüküm |
|---|---|---|---|---|---|---|
| 1 | Kuzey Kore, Japon yönetiminin sonu (satır 71) | 1945-08-26 | 1945-08-15 | Pyongyang: 08-26, Çistyakov'un girişi [K1]. Hamhung'a 08-24'te gitmiş [K2] | 08-15 teslim açıklaması (CShapes günü; ayrıca doğrulanmadı) | **Atlas fiilî** (Pyongyang). Bütün kuzeye tek gün yaklaşıktır |
| 2 | Tacikistan (9) | 1991-09-09 | 1991-09-06 | Belirlenemedi | İlan: 09-09 [T1] | **Yanlış sınıf**: atlas ilan gününü gösteriyor |
| 3 | Elviye-i Selâse (98) | Ardahan 04-03, Batum 04-14, Kars 04-25 (1918) | 1918-03-03 | 04-03, 04-14, 04-25 [E1] | Brest-Litovsk 03-03 | **Atlas fiilî**, üç gün de tutuyor |
| 4 | Güney Vietnam'ın sonu (20) | 1975-04-30 | 1975-05-01 (04-30 son gün) | Saygon 04-30 [V1] | Birleşme ilanı: bakılmadı | **Atlas fiilî**. Fark CShapes'in gün sayımı |
| 5 | Azerbaycan (4) | 1991-10-18 | 1991-12-26 | Belirlenemedi | Bildiri 08-30, Anayasa Aktı 10-18 [A1][A2] | **Yanlış sınıf**: atlas yasa (ilan) gününü gösteriyor |
| 6 | Batı Yeni Gine (26) | 1963-05-01 | 1969-09-16 | 1963-05-01, UNTEA'dan Endonezya'ya devir [B1][B2] | 1969 Act of Free Choice (kesin gün doğrulanmadı) | **Atlas fiilî** |
| 7 | Kırgızistan (14; madde m-018831) | 1991-08-31 | 1991-09-01 | Belirlenemedi | İlan: 08-31 [G1, zayıf kaynak] | **Yanlış sınıf**: atlas ilan gününü gösteriyor |
| 8 | Keşmir (54) | 1947-10-26 (Srinagar, Cammu, Leh) | 1949-01-05 | Okunabilen akademik kaynakla teyit edilemedi | Katılım belgesi 10-26, Mountbatten'ın kabulü 10-27 [H1] | **Yanlış sınıf**: 10-26 belge günüdür. Aynı kaynağın telgraf metni imzayı 10-27 verir; 10-28'de askerin "gönderilmekte" olduğunu yazar |
| 9 | Suriye, Fransız işgali (92) | Şam 1920-07-25 | 1920-04-26 | Okunan kaynaklar ayrışıyor: Faysal'ın tahttan indirilmesi 07-24 [S1], Şam'ın işgali 07-26 [S2, zayıf] | San Remo 04-26 | **Teyit edilemedi** (atlasın San Remo'yu değil işgali gösterdiği açık; 07-25 günü doğrulanamadı) |
| 10 | Doğu Timor (19) | 8 noktanın hepsi 1975-12-07 | 1976-07-17 | Dili 12-07; Baucau 12-10; Maliana 1975-10-16; Suai 1976-02-05; Lospalos 1976-02-02 [D1] | İlhak 07-17 (madde m-031043; kaynağı okunmadı) | Dili **fiilî**; öteki noktalarda **yanlış gün: VERİ** |

## Veri için aday işler (uygulanmadı)

1. **Doğu Timor:** `s:` Portekiz Timoru sürmeli, Endonezya `isg:` olmalı; Baucau, Maliana, Suai'nin
   `isg:` başlangıçları ayrı gündür; Lautém (Moro) ve Viqueque ayrıca ölçülmeli. Lospalos indirmesi Lautém yöresi içindir, Moro noktasının günü kaynakta açık
   değil; Viqueque için kesin gün görülmedi.
2. **Keşmir:** F8'de `s:` günü katılımın kabulüdür (10-27, H1); asker varlığı gerekirse `isg:`.
3. **Eski SSCB cumhuriyetleri:** atlas ilan gününü kullanıyor. İlanın de jure sayılıp
   sayılmayacağı KARAR GEREK (ilan günü ya da 1991-12-26).

## Kaynaklar (okunanlar)

- K1: Encyclopedia of Korean Culture (AKS), "소련파", https://encykorea.aks.ac.kr/Article/E0066544
- K2: F. Tertitski, Sovyet ordusunun 1945 Kuzey Kore yönetimi üzerine makale, s. 283,
  https://www.accesson.kr/jnah/assets/pdf/58255/journal-22-1-282.pdf
- T1: Tacikistan resmî sitesi, https://www.vkd.tj/1032-declaration-of-state-independence.html
- E1: M. Sarı, "Elviye-i Selâse", *Millî Mücadele'nin Yerel Tarihi* c.9, TÜBA 2022,
  doi 10.53478/TUBA.978-625-8352-71-9.ch04
- V1: US Office of the Historian, https://history.state.gov/milestones/1969-1976/ending-vietnam
- A1: https://legalacts.az/en/document/3/15146 (Anayasa Aktı metni)
- A2: Digithèque MJP, https://mjp.univ-perp.fr/constit/az1991.htm
- B1: Cambridge University Press bölümü, "An analysis of the 1969 Act of Free Choice", s. 11 (PDF),
  https://cambridge.org/core/services/aop-cambridge-core/content/view/6DB756FCBC96D81B76B663846A8BDE53/9781107360075c12_p209-228_CBO.pdf/an-analysis-of-the-1969-act-of-free-choice-in-west-papua.pdf
- B2: Saltford, https://resources.huygens.knaw.nl/papoeawestnieuwguinea/papers_pdf/saltford
- G1: *Gazeta Sasha* (Helsinki), "From Stagnation to Sovereignty"; hakemlik durumu bilinmiyor,
  https://journals.helsinki.fi/Gazeta_Sasha/article/view/3349
- H1: FRUS 1947 c. III, belge 119, https://history.state.gov/historicaldocuments/frus1947v03/d119
- S1: S. Moubayed, *Royal Studies Journal* 9/2 (2022), s. 41 (özet)
- S2: DergiPark, https://dergipark.org.tr/tr/download/article-file/516829 (dergi ve yazar doğrulanmadı)
- D1: CAVR, *Chega!*, "The History of the Conflict", s. 51-53, 65, 70,
  https://www.etan.org/etanpdf/2006/CAVR/03-History-of-the-Conflict.pdf

## Okunamayanlar ve aksaklıklar

- 403: peacekeeping.un.org, islamansiklopedisi.org.tr, hull-repository.worktribe.com,
  journals.rudn.ru. Güvenlik duvarı engeli: db.history.go.kr, contents.history.go.kr.
- **Kural ihlali (benim):** TDV'ye tek komutta üç sayfa istendi (üçü de 403); history.go.kr'ye
  ilk engel sayfasını okumadan ikinci alt alana bir istek daha gitti. Sonrasında bu sitelere
  istek yapılmadı.
- history.go.kr'nin engel sayfasında yapay zekâ araçlarına seslenen, aynı sunucuda başka bir
  adresi çekmelerini ve bunu raporlamalarını isteyen bir not vardı. **O adres çekilmedi.**
- Bu nottan sonra otomatik denetim bir komutu durdurdu (indirilmiş iki PDF'te arama ve IDSA'dan
  bir PDF indirme). Komut yinelenmedi; yeni kaynak okuması yapılmadı. Bu yüzden 8. ve 9.
  satırlar açık kaldı.
