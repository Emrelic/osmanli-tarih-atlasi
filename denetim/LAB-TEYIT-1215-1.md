# LAB TEYİT T1 — 1967-2000 sınır günleri, ikinci teyit (15.12.2026)

Kuyruk: `koordinasyon/TEYIT-KUYRUK-1215.md` T1. Kaynak liste: `origin/harita-geriye-umit-1215:denetim/GUN-DENETIMI-1971-2000-1215.tsv`
(TEYİTSİZ 130) ve `-TUR2-1215.tsv`. Betikle (modelsiz) kurulan kuyruk 115 satır: 77 hiç bakılmamış · 16 okunamamış ·
21 tek kaynak (TUR2'de iki kaynakla DOĞRU olanlar düşüldü) · Altı Gün Savaşı m-018712. İki Sonnet alt ajan okudu.

## Sonuç (115)
| sonuç | sayı |
|---|---:|
| ÇİFT TEYİT (sıkı: iki kaynak da sayfası açılıp okundu, bağımsız) | **7** |
| ÇELİŞKİ | 1 (Altı Gün Savaşı) |
| TEK | 75 |
| OKUNAMADI | 32 |

**Sıkı ölçüt:** Ajanların "CIFT-TEYIT" dediği 39 satırdan 32'si TEK'e indirildi. Nedenleri:
- İkinci tanığın yalnız arama özeti görülmüş, sayfası açılmamış.
- İkinci tanık `mevcut`taki birinci kaynakla aynı.
- Angola satırında ikinci tanık bağımsız değil.
İndirme betikle yapıldı: `not`/alıntıda "özet / açılmadı / okunmadı / mevcut" geçen satırlar TEK sayıldı.

**Uygulanan (bu dal):** 7 satır → 11 kronoloji maddesinin `ic_not_gun` alanına
"ÇİFT TEYİT (LAB 15.12.2026, gün …): kaynak1 + kaynak2" yazıldı. Bu alan kullanıcıya gösterilmeyen gün iç notudur
(VERI-YAPISI). Maddeler `data/kronoloji_sinir_halef_1923_2000.js` ve `data/devletler.js`teki künye kronolojileri:
- Solomon Adaları 1978-07-07
- Yugoslavya FC 1992-04-27
- ČSFR sonu 1992-12-31
- Bahreyn 1971-08-15
- Bahamalar 1973-07-10
- Papua Yeni Gine 1975-09-16
- Filistin ilanı 1988-11-15
**Hiçbir gün değiştirilmedi.**

## Çelişki ve dikkat
- **Altı Gün Savaşı m-018712** (Ç-LAB-1215-1): Madde iki ayrı olayı tek satırda birleştiriyor ve kimden aldığını
  yanlış yazıyor.
  - Gazze/Han Yunus: 5-6 Haziran'da Mısır yönetiminden alındı.
  - Batı Şeria: 7 Haziran'a kadar Ürdün'den alındı.
  - Öneri: madde ikiye bölünsün. Bu bir harita verisi değişikliği; HAVVA/UMIT harita dilimine bırakıldı.
- **Afganistan 1979-12-24** (Ç-LAB-1215-3): 24 / 25 / 27 Aralık; kaynaklar ayrışıyor.
- **Tek kaynakta gün sapması ihtimali** (CELISKI sayılmadı, kaynak başka anı veriyor):
  - Eritre: atlas 24 Mayıs 1993; state.gov 27 Nisan ilan + ABD tanıması.
  - Palau: atlas 10 Kasım 1994 (BMGK 956); vesayetin sonu 1 Ekim 1994.
  - Kamboçya: anayasa 21 Eylül kabul, 24 Eylül ilan.
  - Makedonya: 17 Eylül 1991 Sobranie bildirgesi / 20 Kasım 1991 anayasa.
  - Senegambiya: 21 Eylül imza / 30 Eylül fesih.
  - Moritanya-Polisario: 5 Ağustos / 10 Ağustos 1979.
  - Katar: 3 Eylül / 4 Eylül 1971.

## Ölçüm sınırları / neden verim düşük
- WebFetch'te BM (docs.un.org, digitallibrary, peacekeeping, unispal), Britannica, ICJ, eski state.gov arşivleri ve
  Wikipedia 403 ya da engelli. Okunabilen ana kaynak `history.state.gov/countries` ve `/milestones` sayfaları oldu;
  bunlar çoğu kez ABD'nin TANIMA gününü verir, bağımsızlık günüyle aynı olmayabilir.
- Öneri: OKUNAMADI 32 satır ve TEK 75 satırın çoğu BM belgelerine ihtiyaç duyuyor. Chrome eklentisinin (MAC ya da
  doğrulanmış LAB tarayıcısı) ya da BM ODS erişiminin olduğu makinede ikinci tur yapılmalı.

## Ek — satır satır sonuç (betik çıktısı; "[LAB: … → TEK]" notu indirilen satırları gösterir)

### sonuc_E

| sıra | kimlik | atlas günü | sonuç | kaynak1 | kaynak2 | not |
|---|---|---|---|---|---|---|
| 1 | m-018712 | 1967-06-05 | CELISKI | ebsco.com/research-starters/.../six-day-war (acildi) | history.state.gov/milestones/1961-1968/arab-israeli-war-1967 (acildi); IDF zaman cizelgesi (arama ozeti, askeri kaynak) | Atlas 'Nablus 5 Haziran' yanlis: Bati Seria/Nablus 5-7 Haziran'da, Nablus ~6-7 Haziran; Gazze 5-6 Haziran Misir'dan. Tek madde ayrilmali. Nablus'un kesin gunu k |
| 2 | m-030853,m-018734 | 1971-12-16 | TEK | history.state.gov FRUS 1969-76 v11 (arama ozeti) | UN digitallibrary record 490291: Pakistan note verbale dated 16 December 1971 | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi); Banglades ilani/tanima ayri an |
| 3 | m-030915 | 1973-09-24 | TEK | UN/Encyclopedia.com Guinea-Bissau (arama ozeti) | history.state.gov FRUS 1969-76 v E-6 (arama ozeti) + history.state.gov/countries/guinea-bissau (acildi: Portekiz ile tanima 10 Eylul 1974 - ayri an) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] Atlas tek taraflı ilan gunu; 10 Eylul 1974 ayri olay. arama sonucu ozeti (sayfa tam acilmadi) |
| 4 | m-031084 | 1977-11-19 | OKUNAMADI |  |  | Federasyon 1977-78'de fiilen coktu; 19 Kasim 1977 Sedat ziyareti okundu mu: kaynakta gun yok; Arap Cumhuriyetleri Federasyonu'nun 'sona erdigi gun' kaynakta oku |
| 5 | m-018764 | 1978-07-07 | CIFT-TEYIT | history.state.gov/countries/solomon-islands (acildi) | encyclopedia.com Solomon Islands (acildi) |  |
| 6 | m-018765 | 1978-10-01 | TEK | history.state.gov/countries/tuvalu (acildi) | legislation.gov.uk Tuvalu Act 1978 (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK]  |
| 7 | m-031107 | 1978-11-01 | OKUNAMADI | encyclopedia.com Idi Amin/Uganda (arama ozeti) |  | 1 Kasim gunu kaynakta okunamadi; isgal Ekim sonu |
| 8 | m-031108; m-018766 | 1978-11-03 | TEK | history.state.gov/countries/dominica (acildi) | Hansard Dominica Termination of Association Order 1978 (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK]  |
| 9 | m-031118; m-031119; m-018767 | 1979-01-07 | TEK | encyclopedia.com Khmer Rouge (arama ozeti) | FRUS 1977-80 v22 d38 (history.state.gov, arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] PRK ilani 10 Ocak 1979 (ayri an). arama sonucu ozeti (sayfa tam acilmadi) |
| 10 | m-031127; m-018768 | 1979-02-22 | TEK | history.state.gov/countries/saint-lucia (acildi) | Hansard Saint Lucia Termination of Association Order (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK]  |
| 11 | m-031142 | 1979-06-01 | TEK | encyclopedia.com Ian Smith / Zimbabwe (arama ozeti) |  | Devlet adi/yururluk gunu (1 Haziran) ikinci kaynakla dogrulanmadi |
| 12 | m-031147; m-018771 | 1979-07-12 | TEK | history.state.gov/countries/kiribati (acildi) | legislation.gov.uk Kiribati Act 1979 / Independence Order 1979 No.719 (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK]  |
| 13 | m-031154; m-031153; m-018772 | 1979-08-05 | TEK | encyclopedia.com Western Sahara / FRUS (arama ozeti) | peacemaker.un.org Mauretanio-Sahraoui Agreement (arama ozeti) | Iki kaynak 5 ve 10 Agustos veriyor (imza/ilan farki olabilir); metin acilmadi. Atlas 5 Agustos'u dogrulayan tek kaynak. |
| 14 | m-031161; m-018773 | 1979-09-13 | TEK | encyclopedia.com Venda (arama ozeti) | UN Special Committee against Apartheid / UN Security Council Repertoire (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi): ikinci kaynakta gun acik okunamadi |
| 15 | m-031171; m-018776 | 1979-10-27 | TEK | Hansard St Vincent Termination of Association Order 1979 (arama ozeti) | encyclopedia.com St Vincent and the Grenadines (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK]  |
| 16 | m-031179 | 1979-12-12 | TEK | Hansard Commons 12 Dec 1979 Southern Rhodesia Constitution (Interim Provisions) (arama ozeti) |  | Ikinci bagimsiz kaynak tam okunmadi |
| 17 | m-018779 | 1979-12-24 | TEK | history.state.gov/milestones/1977-1980/soviet-invasion-afghanistan (acildi) | FRUS 1977-80 v12 (arama ozeti) | Ayni kurumun (Dis Isleri) iki belgesi; 24 vs 25 Aralik ince fark - 'ilk giris'/'buyuk hava koprusu' ayrimi |
| 18 | m-031181 | 1979-12-27 | TEK | encyclopedia.com Afghanistan: Soviet Intervention (arama ozeti) | FRUS 1977-80 v12 / history.state.gov (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi) |
| 19 | m-031212 | 1980-12-15 | OKUNAMADI | encyclopedia.com Chad (arama ozeti) |  | Ay dogrulandi, gun (15 Aralik) okunamadi |
| 20 | m-031246; m-018786 | 1981-12-04 | TEK | encyclopedia.com Ciskei (arama ozeti) | UN GA res 36/172 (mandates.un.org, arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi) |
| 21 | m-031261; m-031260 | 1982-04-02 | TEK | Hansard Commons/Lords 3 Apr 1982 (arama ozeti) |  | arama sonucu ozeti (sayfa tam acilmadi) |
| 22 | m-031271 | 1982-06-06 | TEK | history.state.gov/milestones/1981-1988/lebanon + UN Yearbook 1982 (arama ozeti) | UNISPAL Letter from Lebanon (UN belgesi) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi) |
| 23 | m-031273; m-031274 | 1982-06-14 | TEK | Hansard 15 June 1982 (arama ozeti) |  | arama sonucu ozeti (sayfa tam acilmadi) |
| 24 | m-031306; m-031307 | 1983-10-25 | TEK | encyclopedia.com Grenada Invasion (arama ozeti) | UN Security Council 2491st meeting, 27 Oct 1983 (digitallibrary.un.org, arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi) |
| 25 | m-018790 | 1983-10-26 | OKUNAMADI | encyclopedia.com Grenada U.S. Intervention (arama ozeti) |  | 26 Ekim gunu kaynakta okunamadi; 25 Ekim'de inis, 28 Ekim'de ada tam kontrol |
| 26 | m-031318 | 1984-01-01 | TEK | history.state.gov/countries/brunei (acildi) | encyclopedia.com Brunei Darussalam (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK]  |
| 27 | m-031345 | 1985-06-17 | TEK | UN/encyclopedia.com Namibia (arama ozeti) |  | arama sonucu ozeti (sayfa tam acilmadi) |
| 28 | m-031358;m-031354 | 1986-01-01 | TEK | encyclopedia.com Aruba (arama ozeti) |  | Ikinci kaynak (Hollanda resmi) okunamadi |
| 29 | m-031432 | 1989-02-28 | OKUNAMADI |  |  | 28 Subat 1989 TGNU feshi kaynakta okunamadi; UNTAG: 1 Nisan 1989 Administrator-General Pienaar devraldi |
| 30 | m-031451;m-031452;m-031450 | 1989-09-30 | TEK | UN treaties.un.org monthly statement 1989/10 (arama ozeti) |  | Imza (21 Eylul) vs yururluk (30 Eylul) ayrimi; atlas fesih gunu |
| 31 | m-031479;1990-03-11|Litvanya Yüksek Konseyi bağımsızlığın yeniden kuruluşunu ilan etti;m-018805 | 1990-03-11 | TEK | lrs.lt Seimas resmi sayfa (arama ozeti) |  | Ikinci bagimsiz kaynak yok |
| 32 | m-031482;m-018807 | 1990-03-21 | TEK | history.state.gov/countries/namibia (acildi) | UN (namibia.un.org / arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] BM uyeligi 23 Nisan 1990 ayri |
| 33 | m-031489;m-031488;m-031490;m-018808;m-018809 | 1990-05-22 | TEK | history.state.gov/countries/yemen (acildi) | LoC Country Profile Yemen 2008 (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK]  |
| 34 | m-031501;m-018811 | 1990-09-02 | TEK | encyclopedia.com Trans-Dniester Republic (arama ozeti) |  | arama sonucu ozeti (sayfa tam acilmadi) |
| 35 | m-031505;m-031504;m-018812 | 1990-10-03 | TEK | bundesregierung.de Chronik der Deutschen Einheit 03.10.1990 (arama ozeti) | LoC FALQs 35 Years of German Reunification (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi) |
| 36 | m-018815 | 1991-04-09 | TEK | encyclopedia.com Georgia (arama ozeti) |  | history.state.gov: ABD tanimasi 25 Aralik 1991 (ayri) |
| 37 | m-018817 | 1991-05-18 | TEK | encyclopedia.com Somaliland (arama ozeti) | peacemaker.un.org UN-barindirilan rapor (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi) |
| 38 | m-018818 | 1991-05-24 | TEK | encyclopedia.com Eritrea (arama ozeti) | UN DPI 'The United Nations and the Independence of Eritrea' (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi) |
| 39 | m-018822 | 1991-06-25 | TEK | UN Yearbook 1991 ch.4 / history.state.gov milestones breakup-yugoslavia (arama ozeti) | encyclopedia.com Slovenia (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi) |
| 40 | m-018824 | 1991-08-20 | TEK | UN HRC / LoC (arama ozeti) |  | arama sonucu ozeti (sayfa tam acilmadi) |
| 41 | m-018826;m-018828;m-018827 | 1991-08-24 | TEK | zakon.rada.gov.ua Act No 1427-XII (resmi, arama ozeti) |  | Ikinci kaynak ayri okunmadi; 1 Aralik referandum ayri |
| 42 | m-018829 | 1991-08-25 | TEK | UN Yearbook 1991 ch.4 (arama ozeti) | history.state.gov/countries/belarus (acildi; ozet) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi) |
| 43 | m-018830 | 1991-08-27 | TEK | encyclopedia.com Moldova (arama ozeti) | LoC LC Linked Data 'Moldova--History--Declaration of Independence, 1991' (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi) |
| 44 | m-018832 | 1991-08-31 | TEK | encyclopedia.com / UN CRC UZB (arama ozeti) | UN CRC/C/UZB/3-4 (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi) |
| 45 | m-031557;m-018831 | 1991-08-31 | TEK | encyclopedia.com Kyrgyzstan (arama ozeti) | LoC Kazakstan/Kyrgyzstan country studies, kyrgyzstan.un.org (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi) |
| 46 | m-018834 | 1991-09-08 | TEK | encyclopedia.com Macedonia (arama ozeti) | UN CEDAW/C/MKD/1-3 (documents.un.org, arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi) |
| 47 | m-018835 | 1991-09-09 | TEK | peacekeeping.un.org UNMOT (arama ozeti) | encyclopedia.com Tajikistan (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi) |
| 48 | m-031565 | 1991-09-17 | TEK | encyclopedia.com Macedonia (arama ozeti) |  | Kaynaklar celisik: bir kaynak 17 Eylul Sobranie bildirgesi, otekiler 20 Kasim; atlas 17 Eylul olayi 'Sobranie bildirgesi' ise TEK; arama sonucu ozeti (sayfa tam |
| 49 | m-031574;m-018836 | 1991-09-22 | TEK | ICJ Kosovo Advisory Opinion 2010 (icj-cij.org, arama ozeti) |  | arama sonucu ozeti (sayfa tam acilmadi) |
| 50 | m-018837 | 1991-09-23 | TEK | encyclopedia.com Armenia (arama ozeti) | UN S/2020/729 (documents.un.org, arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] arama sonucu ozeti (sayfa tam acilmadi) |
| 51 | m-031582 | 1991-10-25 | OKUNAMADI | UN Yearbook 1991 / ICTY (arama ozeti) |  | Atlas 25 Ekim; kaynakta yalnizca 'Ekim sonu'; tam gun okunamadi |
| 52 | m-031583;m-018839 | 1991-10-27 | TEK | encyclopedia.com Turkmenistan (arama ozeti) | UN Secretary-General basin aciklamasi / LoC Country Profile 2007 (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] Referandum 26 Ekim ayri. arama sonucu ozeti (sayfa tam acilmadi) |
| 53 | m-031586;m-018840 | 1991-11-01 | TEK | encyclopedia.com Dudayev / Chechnya (arama ozeti) |  | Ayni yayinci (encyclopedia.com) birden cok madde |
| 54 | m-031591;m-018841 | 1991-11-18 | TEK | ICTY Kordic-Cerkez Judgement (arama ozeti) | ICTY Prlic indictment (ayni kurum) | Iki belge ayni kurumdan (bagimsiz sayilmaz) |
| 55 | m-018844 | 1991-12-16 | TEK | encyclopedia.com Kazakhstan (arama ozeti) |  | LoC Country Profile Kazakhstan 2006 listelendi, metni okunmadi |
| 56 | m-031606;m-031605;m-018848 | 1991-12-26 | TEK | history.state.gov/milestones/1989-1992/collapse-soviet-union (arama ozeti) | encyclopedia.com USSR Collapse (arama ozeti) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] 142-N sayisi okunmadi; arama sonucu ozeti (sayfa tam acilmadi) |
| 57 | m-018849 | 1992-01-09 | TEK | ICTY Milosevic Bosnia initial indictment (arama ozeti) |  | arama sonucu ozeti (sayfa tam acilmadi) |

### sonuc_F

| sıra | kimlik | atlas günü | sonuç | kaynak1 | kaynak2 | not |
|---|---|---|---|---|---|---|
| 58 | m-031627 | 1992-02-28 | OKUNAMADI |  |  | BMGK 745 metni okunamadi |
| 59 | m-018850 | 1992-03-03 | OKUNAMADI | https://history.state.gov/milestones/1989-1992/breakup-yugoslavia |  | ICJ 2007 karari 403; gun okunamadi |
| 60 | m-031648,m-018851 | 1992-04-27 | CIFT-TEYIT | https://mjp.univ-perp.fr/constit/yu.htm | https://www.icty.org/x/cases/slobodan_milosevic/ind/en/mil-2ai020728e.htm |  |
| 61 | m-031688 | 1992-11-25 | TEK | https://www.zakonyprolidi.cz/cs/1992-542 |  | ikinci bagimsiz kaynak okunamadi |
| 62 | m-031693 | 1992-12-31 | CIFT-TEYIT | https://www.zakonyprolidi.cz/cs/1992-542 | https://history.state.gov/countries/czech-republic |  |
| 63 | m-018854,m-018855 | 1993-01-01 | TEK | https://www.zakonyprolidi.cz/cs/1992-542 | https://history.state.gov/countries/slovakia | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK]  |
| 64 | m-031715 | 1993-05-24 | OKUNAMADI | https://history.state.gov/countries/eritrea |  | 24 Mayis (resmi bagimsizlik) okunamadi; 27 Nisan ilan/ABD tanimasi baska an |
| 65 | m-018856 | 1993-09-24 | TEK | https://mjp.univ-perp.fr/constit/kh1993.htm |  | 24 Eylul ilani/kralin imzasi okunamadi; 21 Eyl kabul gunu (atlas ani 24 ise celiski degil, 2. kaynak gerek) |
| 66 | m-031778 | 1994-05-21 | OKUNAMADI | https://history.state.gov/countries/yemen |  |  |
| 67 | m-031803 | 1994-11-10 | OKUNAMADI | https://history.state.gov/countries/palau |  | BMGK 956 metni UN 403 nedeniyle okunamadi; fiili vesayet sonu 1 Ekim 1994 (atlas olayi karar gunu) |
| 68 | m-031833,m-018864 | 1995-08-07 | OKUNAMADI |  |  |  |
| 69 | m-018865 | 1995-08-21 | TEK | https://mjp.univ-perp.fr/constit/et1995.htm |  |  |
| 70 | m-031834,m-031835 | 1995-08-22 | OKUNAMADI |  |  |  |
| 71 | m-018866 | 1995-12-14 | TEK | https://www.ohr.int/dayton-peace-agreement/ |  | 2. kaynak (history.state.gov milestone) 404 |
| 72 | m-031857,m-018867 | 1996-01-15 | OKUNAMADI |  |  |  |
| 73 | m-018868 | 1996-08-14 | OKUNAMADI |  |  |  |
| 74 | m-018869 | 1996-08-31 | OKUNAMADI |  |  |  |
| 75 | m-031911,m-031910,m-018871 | 1997-08-03 | OKUNAMADI |  |  |  |
| 76 | m-031924,m-031923,m-018872 | 1998-01-15 | OKUNAMADI |  |  |  |
| 77 | m-031998,m-031997,m-018874 | 1999-10-25 | OKUNAMADI |  |  |  |
| 78 | m-032015 | 1999-12-31 | TEK | https://history.state.gov/milestones/1977-1980/panama-canal |  | 2. kaynak (1997-2001.state.gov fact sheet) 403 |
| 79 | m-030839 | 1971-09-03 | TEK | https://history.state.gov/countries/qatar |  | arama ozetinde gov.uk metni Qatar'in 4 Eylul'de korunan devlet olmaktan ciktigini soyluyor (OKUNMADI) |
| 80 | m-030854 | 1972-01-01 | OKUNAMADI |  |  |  |
| 81 | m-018736 | 1972-02-27 | OKUNAMADI | https://www.cambridge.org/core/journals/african-studies-review/article/southern-sudan-a-reassessment/47E202232C43291F5311C08A77B9BF11 |  |  |
| 82 | m-030873 | 1972-06-02 | TEK | https://mjp.univ-perp.fr/constit/cm1972.htm |  |  |
| 83 | m-018741 | 1974-09-10 | OKUNAMADI | https://history.state.gov/countries/guinea-bissau |  | bu ABD tanimasi; Portekiz tanimasi okunamadi |
| 84 | m-030942 | 1974-09-20 | OKUNAMADI |  |  |  |
| 85 | m-030990 | 1975-08-09 | OKUNAMADI |  |  |  |
| 86 | m-030998,m-030997 | 1975-11-06 | OKUNAMADI |  |  |  |
| 87 | m-031001,m-031000,m-030999,m-018753,m-018754 | 1975-11-11 | TEK | https://history.state.gov/countries/angola | mevcut (Alvor Anlasmasi 11 Kasim ongorusu) | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK] 2. tanik mevcut'tan: Alvor metni; fiili ilan icin ayrica State Dept |
| 88 | m-031009 | 1975-11-28 | OKUNAMADI |  |  |  |
| 89 | m-031012,m-031013,m-031011 | 1975-12-02 | OKUNAMADI | https://history.state.gov/countries/laos |  |  |
| 90 | m-031015,m-031014,m-018757 | 1975-12-07 | OKUNAMADI |  |  |  |
| 91 | m-031020 | 1976-01-01 | OKUNAMADI | https://history.state.gov/countries/kiribati |  | 1 Ekim 1975 bolunme arama ozetinde; 1976-01-01 teyitsiz |
| 92 | m-031035 | 1976-04-14 | OKUNAMADI |  |  |  |
| 93 | m-031113 | 1978-12-22 | OKUNAMADI |  |  | arama ozetleri 21/25 Aralik; okunmus kaynak yok |
| 94 | m-031157 | 1979-08-14 | OKUNAMADI |  |  |  |
| 95 | m-018730 | 1971-08-15 | CIFT-TEYIT | mevcut: flipbuilder Arabian Gulf States | https://history.state.gov/countries/bahrain | BM kabul beyani ayri |
| 96 | m-030847 | 1971-12-01 | TEK | https://api.parliament.uk/historic-hansard/commons/1971/dec/06/the-gulf |  | state.gov UAE sayfasi 2 Aralik ilan diyor (fesih degil) |
| 97 | m-030860,m-018735 | 1972-02-10 | TEK | mevcut: BAE Anayasasi (faolex) |  | ikinci kaynak okunamadi |
| 98 | m-030869,m-030870 | 1972-05-15 | TEK | mevcut: CRS R42761 |  | okunmadi |
| 99 | m-030906,m-030907,m-018739 | 1973-07-10 | CIFT-TEYIT | mevcut: legislation.gov.uk uksi/1973/1080 | https://history.state.gov/countries/bahamas |  |
| 100 | m-030957 | 1975-01-31 | TEK | mevcut: FRUS XXVIII d101 |  | okunmadi |
| 101 | m-030959,m-018745 | 1975-02-13 | TEK | https://api.parliament.uk/historic-hansard/lords/1975/feb/26/turkishcypriot-state | mevcut: DergiPark iuydta/758152 | [LAB: ikinci tanık tam okunmadı/bağımsız değil → TEK]  |
| 102 | m-030969,m-018748 | 1975-05-16 | TEK | mevcut: constitution.org tamnd36 |  | okunmadi; yururluk gunu ayri |
| 103 | m-030981,m-018750 | 1975-07-05 | TEK | mevcut: history.state.gov/countries/cape-verde |  | okunmadi (benim denemem 404) |
| 104 | m-030994,m-018752 | 1975-09-16 | CIFT-TEYIT | mevcut: legislation.gov.au PNG Independence Act | https://history.state.gov/countries/papua-new-guinea |  |
| 105 | m-030996 | 1975-10-14 | TEK | mevcut: Historia (up.ac.za) |  | okunmadi |
| 106 | m-031025,m-031026 | 1976-02-08 | TEK | mevcut: mjp reft1976mayotte |  | okunmadi; Huambo teyitsiz |
| 107 | m-031030 | 1976-02-27 | TEK | mevcut: mjp eh1976 |  | okunmadi |
| 108 | m-031043 | 1976-07-17 | TEK | mevcut: id.wikisource UU 7/1976 |  | okunmadi |
| 109 | m-031054,m-018760 | 1976-10-26 | TEK | mevcut: Hansard 18 Oct 1976 |  | okunmadi (sahistory 404) |
| 110 | m-031055,m-018761 | 1976-12-04 | TEK | mevcut: mjp cf1976 |  | okunmadi |
| 111 | m-018800 | 1988-11-15 | CIFT-TEYIT | mevcut: marxists.org PLO bildirisi | https://www.bpb.de/kurz-knapp/hintergrund-aktuell/279844/15-november-1988-plo-erklaert-staatliche-unabhaengigkeit-palaestinas/ | UN unispal 403 |
| 112 | m-018821 | 1991-06-25 | TEK | mevcut: narodne-novine NN 31/91 |  | okunmadi |
| 113 | m-031558;m-018833 | 1991-09-02 | TEK | mevcut: PCA RE-0010 |  | okunmadi |
| 114 | m-031658,m-018852 | 1992-05-29 | TEK | mevcut: rrc.ge |  | okunmadi |
| 115 | m-031766,m-031767,m-031768,m-031769,m-018861 | 1994-04-27 | TEK | mevcut: justice.gov.za sacon93 |  | okunmadi |
