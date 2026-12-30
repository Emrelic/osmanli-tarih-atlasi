# Tarayıcı başlıklı istekler: üç kaydın sınanması (30.12.2026)

Yazan: abi-osmanli3 oturumu. Kapsam yalnız üç alt ajan kaydı: ab3a347945abea160, a0f377048ae434d81, a954c0b92a0f9ddbd. Veri değiştirilmedi.

**Yöntem:** kayıtlardaki `Mozilla/5.0` başlıklı komutların adresleri çıkarıldı. Her adres düz curl ile bir kez istendi; aynı sunucuya istekler arası 5 sn, DergiPark için 12 sn. TDV ve Iranica bu komutlarda yoktu. Robot doğrulaması aşılmadı.

## Sonuç

- 187 adres. 158 tanesi düz istemciyle metniyle açıldı: sorun yok.
- 29 adres kullanılabilir metin vermedi. Başlıklı isteğin çıktısı saklanmış olanların hiçbirinde o istek de metin getirmemişti. Çıktısı saklanmayanlar: 明史 20-24 (metni başka başlıktan açılıyor) ve iki Leiden adresi. Tarayıcı başlığıyla okunup düz istemciyle okunamayan metne rastlanmadı.
- Tersi var: countrystudies.us (iki sayfa) başlıklı istekte 403 vermişti, düz istemciyle açıldı. Karşılaştırma boyut ve sayfa türüyle yapıldı; metinler cümle cümle karşılaştırılmadı.
- encyclopediaofukraine «PereiaslavKhmelnytskyi» sayfası açılıyor ama gövdesi çok kısa (980 karakter); madde metni içerdiği doğrulanmadı.
- 429 ya da 503 gelmedi, bekleme gerekmedi.
- Üçüncü kayıttaki tek komut iki Leiden adresine gitti; ikisi de açılıyor (tanıtım sayfası).

## Metin vermeyen adresler

| Kayıt | Adres | Sonuç |
|---|---|---|
| ab3a | https://adb.anu.edu.au/biography/leggatt-sir-william-watt-bill-10808 | sayfa geldi, gövde boş (madde metni betikle yükleniyor); başlıklı istek 403 almıştı |
| ab3a | https://journal.uii.ac.id/IUSTUM/article/download/4524/3995/6936 | 403, robot doğrulaması; başlıklı istek de 403 |
| a0f3 | https://www.treccani.it/enciclopedia/plock_(Enciclopedia-Italiana)/ | 200, madde yok (boş sayfa kalıbı); başlıklı istekte de aynı |
| a0f3 | https://www.treccani.it/enciclopedia/steyr_(Enciclopedia-Italiana)/ | 200, madde yok (boş sayfa kalıbı); başlıklı istekte de aynı |
| a0f3 | https://www.treccani.it/enciclopedia/albarracin_(Enciclopedia-Italiana)/ | 200, madde yok (boş sayfa kalıbı); başlıklı istekte de aynı |
| a0f3 | https://www.treccani.it/enciclopedia/dunkeld/ | 200, madde yok (boş sayfa kalıbı); başlıklı istekte de aynı |
| a0f3 | https://www.treccani.it/enciclopedia/perejaslav_(Enciclopedia-Italiana)/ | 200, madde yok (boş sayfa kalıbı); başlıklı istekte de aynı |
| a0f3 | https://www.treccani.it/enciclopedia/patara_(Enciclopedia-Italiana)/ | 200, madde yok (boş sayfa kalıbı); başlıklı istekte de aynı |
| a0f3 | https://www.treccani.it/enciclopedia/zela_(Enciclopedia-Italiana)/ | 200, madde yok (boş sayfa kalıbı); başlıklı istekte de aynı |
| a0f3 | https://www.treccani.it/enciclopedia/dhar_(Enciclopedia-Italiana)/ | 200, madde yok (boş sayfa kalıbı); başlıklı istekte de aynı |
| a0f3 | https://www.treccani.it/enciclopedia/tanis_(Enciclopedia-Italiana)/ | 200, madde yok (boş sayfa kalıbı); başlıklı istekte de aynı |
| a0f3 | https://www.treccani.it/enciclopedia/cranganore/ | 200, madde yok (boş sayfa kalıbı); başlıklı istekte de aynı |
| a0f3 | https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/steyr | 404 sayfa yok; başlıklı istek de 404 |
| a0f3 | https://www.ooegeschichte.at/suche?q=Steyr | 404; başlıklı istekte robot doğrulama sayfası gelmişti |
| a0f3 | https://encyclopedia.ushmm.org/content/en/article/plock | 404; başlıklı istek de 404 |
| a0f3 | https://www.treccani.it/enciclopedia/bac-ninh/ | 200, madde yok (boş sayfa kalıbı); başlıklı istekte de aynı |
| a0f3 | https://digibug.ugr.es/bitstream/handle/10481/30243/CEM-010-011.001-Artículo-005.pdf?sequence=1 | bağlantı hatası (HTTP/2); başlıklı istekte robot doğrulama sayfası gelmişti |
| a0f3 | https://juntadeandalucia.es/cultura/tabula/bitstream/20.500.11947/5999/1/AAA_2010_202_leoncruz_postigo1_granada_borrador.pdf | 404; başlıklı istek de 404 |
| a0f3 | https://muse.jhu.edu/document/2376 | 200, ama robot doğrulama sayfası; başlıklı istekte de aynı |
| a0f3 | https://www.enciklopedija.hr/pretrazivanje?q=Nin | 404, boş; başlıklı istek de boş |
| a0f3 | https://zh.wikisource.org/w/index.php?title=明史/卷20&action=raw | 200, metin yok (50 bayt, yönlendirme); metin «維基文庫點校本» başlığından açıldı |
| a0f3 | https://zh.wikisource.org/w/index.php?title=明史/卷21&action=raw | 200, metin yok (50 bayt, yönlendirme); metin «維基文庫點校本» başlığından açıldı |
| a0f3 | https://zh.wikisource.org/w/index.php?title=明史/卷22&action=raw | 200, metin yok (50 bayt, yönlendirme); metin «維基文庫點校本» başlığından açıldı |
| a0f3 | https://zh.wikisource.org/w/index.php?title=明史/卷23&action=raw | 200, metin yok (50 bayt, yönlendirme); metin «維基文庫點校本» başlığından açıldı |
| a0f3 | https://zh.wikisource.org/w/index.php?title=明史/卷24&action=raw | 200, metin yok (50 bayt, yönlendirme); metin «維基文庫點校本» başlığından açıldı |
| a0f3 | https://zh.wikisource.org/w/index.php?title=續明紀事本末/卷十一&action=raw | 404 sayfa yok; başlıklı istek de 404 |
| a0f3 | https://zh.wikisource.org/w/index.php?title=續明紀事本末&action=raw | 200, yalnız içindekiler (2309 bayt) |
| a954 | https://hdl.handle.net/1887/13547 | 200, tanıtım sayfası; kitap metni değil |
| a954 | https://scholarlypublications.universiteitleiden.nl/handle/1887/13547 | 200, tanıtım sayfası; kitap metni değil |

## Bunlara atıf veren kayıtlar

| Dal | Kimlik / yer | Atıf | Durum |
|---|---|---|---|
| deniz-osmanli3 (ay-takvimi2, deniz-komsu da taşır) | m-029690 (devletler.js) | ADB «Leggatt» | ADB gövdesi okunamadı. İkinci kaynak AWM (Manera) düz istemciyle açılıyor |
| deniz-osmanli3 (öncüller: aynı) | m-029886 (devletler.js), m-018516 (kronoloji_sinir_halef_1923_2000.js), Surakarta 1816 ve 1946 dilimleri (yerlesimler_asya.js) | Huda, IUSTUM 20/3, dergi PDF'i | Dergi PDF'i okunamadı. Aynı yazarın law.uii.ac.id metni açılıyor; sayfa numarası (s. 402-422) dergiden doğrulanmadı |
| bit-yasayan3, deniz-osmanli3, gezi-gda3 | m-018191, m-018196, m-018201 (olaylar_ek16.js) | Project MUSE | Zaten "okunmadı" beyanlı, sorun yok |

Metin vermeyen öteki adreslere (Digibug, Junta de Andalucía, ooegeschichte, USHMM «Plock», boş Treccani sayfaları, 續明紀事本末) taranan dört dalın `data/` dosyalarında atıf bulunmadı.

## encyclopedia.com ve JewishGen (açılsa da dayanak sayılmaz)

Tarama: origin/bit-yasayan3, deniz-osmanli3, gezi-gda3 ve ornek-arap dallarında, main'den sonra eklenen atıflar. Çeviri ve paket dosyaları hariç. "Anma": notta "arandı / bulunamadı / çelişki" bağlamında geçiyor. "Atıf": kaynak olarak geçiyor; kaydın tek dayanağı olup olmadığı ayrıca incelenmedi. Bu kayıtların çoğunu üç alt ajan yazmadı.

**JewishGen:** Płock (yerlesimler_once1281_yt_avrupa.js, bit-yasayan3), yedi dilim: 1569-07-01, 1793-01-23, 1807-07-09, 1815-06-09, 1918-11-11, 1939-10-06, 1945-01-17. Asıl kaynak Pinkas Hakehillot Polin IV (Yad Vashem 1989); okunan metin JewishGen çevirisidir.

| encyclopedia.com: dosya | Kimlik / yer | Dal | Tür |
|---|---|---|---|
| d_sinirlar_levant3012.js | Litani 1978 atfı, sınır dilimi | deniz-osmanli3,gezi-gda3 | atıf |
| devletler.js | m-022511 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | anma |
| devletler.js | m-023778 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | atıf |
| devletler.js | m-024743 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | anma |
| devletler.js | m-024752 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | anma |
| devletler.js | m-024943 | bit-yasayan3 | anma |
| devletler.js | m-024973 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | anma |
| devletler.js | m-025337 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | anma |
| devletler.js | m-025508 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | atıf |
| devletler.js | m-025596 | deniz-osmanli3 | atıf |
| devletler.js | m-025747 | deniz-osmanli3 | atıf |
| devletler.js | m-025896 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | atıf |
| devletler.js | m-026089 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | atıf |
| devletler.js | m-026273 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | anma |
| devletler.js | m-026327 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | anma |
| devletler.js | m-026385 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | anma |
| devletler.js | m-026459 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | anma |
| devletler.js | m-026558 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | anma |
| devletler.js | m-027701 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | anma |
| devletler.js | m-027703 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | anma |
| devletler.js | m-027781 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | atıf |
| devletler.js | m-028187 | deniz-osmanli3 | atıf |
| devletler.js | yeni-granada-valiligi 1717-05-27 | deniz-osmanli3,gezi-gda3 | atıf |
| kronoloji_bohemya_a.js | m-039040 | deniz-osmanli3,gezi-gda3 | atıf |
| kronoloji_cok_guney_amerika.js | m-013938 | gezi-gda3 | atıf |
| kronoloji_lehistan.js | m-012694 | deniz-osmanli3,gezi-gda3 | atıf |
| kronoloji_rusya.js | m-012693 | deniz-osmanli3,gezi-gda3 | atıf |
| kronoloji_sinir_lehistan_ukrayna_1028.js | m-007962 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | atıf |
| kronoloji_sinir_maddesiz3012.js | m-012282 | deniz-osmanli3 | atıf |
| kronoloji_sinir_maddesiz3012.js | m-012562 | deniz-osmanli3 | atıf |
| kronoloji_sinir_maddesiz3012.js | m-012625 | deniz-osmanli3 | atıf |
| kronoloji_sinir_maddesiz3012.js | m-013938 | deniz-osmanli3 | atıf |
| kronoloji_sinir_maddesiz3012.js | m-016188 | deniz-osmanli3 | atıf |
| kronoloji_sinir_maddesiz3012.js | m-016260 | deniz-osmanli3 | atıf |
| kronoloji_sinir_maddesiz3012.js | m-027368 | deniz-osmanli3 | atıf |
| kronoloji_sinir_maddesiz3012.js | m-027369 | deniz-osmanli3 | atıf |
| kronoloji_sinir_maddesiz3012.js | m-027403 | deniz-osmanli3 | atıf |
| kronoloji_sinir_maddesiz3012.js | m-027422 | deniz-osmanli3 | atıf |
| kronoloji_sinir_maddesiz3012.js | m-951032 | deniz-osmanli3 | atıf |
| kronoloji_sinir_maddesiz3012.js | m-951036 | deniz-osmanli3 | atıf |
| kronoloji_sinir_maddesiz3012.js | m-951040 | deniz-osmanli3 | atıf |
| olaylar_ek16.js | m-011349 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | atıf |
| olaylar_ek16.js | m-011350 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | atıf |
| olaylar_ek5.js | m-990005 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | atıf |
| yer_ad_donem.js | Budapeşte 1873 ad notu | bit-yasayan3,deniz-osmanli3,gezi-gda3 | atıf |
| yerlesimler_amerika.js | Ciudad Bolívar (Angostura) 1830-01-13 | deniz-osmanli3 | atıf |
| yerlesimler_amerika.js | Quito 1717-05-27 | deniz-osmanli3 | atıf |
| yerlesimler_amerika.js | Quito 1812-12-01 | deniz-osmanli3 | atıf |
| yerlesimler_avrupa.js | Gent 1581-07-26 | bit-yasayan3,deniz-osmanli3,gezi-gda3 | atıf |
| yerlesimler_once1281_yt_avrupa.js | Bamburgh 1281-01-01 | bit-yasayan3 | atıf |

## Kapsam dışı kalan (daha geniş)

Aynı tarama bu makinede, üç kayıt dışında 109 oturum/alt ajan kaydında daha tarayıcı başlığı dizgesi içeren komut ya da betik buldu (bir kısmı yalnız anma olabilir, tek tek bakılmadı); 33 tanesi 30.12.2026 gecesinden (TR) sonra. Önceki raporumdaki "üç alt ajan" eksikti: o tarama yalnız abi-osmanli-3012 adı geçen kayıtlara bakıyordu. Bunların adresleri, TDV/Iranica içerip içermediği ve etkisi incelenmedi. Kayıtlar (30.12 gecesinden sonrakiler):

agent-a02e07cc83e61029a, agent-a0c88ececd2f9247e, agent-a133052a6a47afe6c, agent-a186f996dcabcb8d4, agent-a1c2e826cb6748ea2, agent-a1d7fd9f5e72e7314, agent-a1e5383441c583c03, agent-a22bc7fe6d3a02d94, agent-a24e40d0dbd73a54e, agent-a2c17f59a2ff52eb3, agent-a466f3a3859b6475f, agent-a4be8c0d91028b906, agent-a5643490fe9bc30ff, agent-a56f408770cee97f5, agent-a598e67f6103bc8e8, agent-a62e3417401053ab7, agent-a71122a5475b26c49, agent-a73cc9f1d1b7ecbff, agent-a76c6d1bd2fe80145, agent-a854cb2df191d04f3, agent-a8f8ed83cb98b5914, agent-a90af150a74b4a565, agent-a91e051c870d8d135, agent-ab2e1fd1cd956934d, agent-acd6ba185ab62b690, agent-ad07da97d865a9a3c, agent-ad9600da2d5d051fc, agent-aeb16fe3d8ce51595, agent-aedb32fd9a0449e37, agent-aee60e5d062306bb6, agent-afbac132cc0d8cb94, cd826906-c835-49c9-a1f0, fbcaf903-dc41-4f4f-b17e

## Düz istemciyle açılan adresler

- ab3a · www.awm.gov.au (1): articles/blog/1942-timor
- ab3a · law.uii.ac.id (2): wp-content/uploads/2013/12/Ni'matul-Huda.docx ; wp-content/uploads/2013/12/'matul-huda.pdf
- ab3a · tigpi.ru (1): iz-protokola-vsetuvinskogo-uchreditelnogo-hurala-13-16-avgusta-1921-goda-2/
- ab3a · sciup.org (1): problemy-jetnopoliticheskogo-razvitija-burjat-i-tuvincev-v-1920-e-gody-140206102
- ab3a · derechos.org (1): peace/ws/doc/wsalgiers1.html
- ab3a · portal.amelica.org (1): ameli/journal/463/4632029003/html/index.html
- ab3a · www.lawglobalhub.com (1): ?p=48730
- ab3a · www.hrw.org (1): reports/1999/angola/Angl998-04.htm
- ab3a · api.parliament.uk (2): historic-hansard/commons/1948/feb/04/constitution ; historic-hansard/lords/1956/nov/15/sarawak
- ab3a · www.nlb.gov.sg (2): main/article-detail?cmsuuid=72e9ebe6-7a0f-4512-aa48-3da99d598525 ; main/article-detail?cmsuuid=e8db672a-3571-4fa3-9df0-220e83ee2a88
- ab3a · natmus.dk (1): fileadmin/user_upload/Editor/natmus/etnografisksamling/dokumenter/Serampore_report_2010_web.pdf
- ab3a · lex.dk (1): Jacob_Kræfting
- ab3a · zh.wikisource.org (2): wiki/隋書/卷01 ; wiki/舊唐書/卷6
- ab3a · kotobank.jp (6): word/藤原鎌足-15087 ; word/桓武天皇-58676 ; word/藤原良房-124724 ; word/菅原道真-83478 ; word/平将門-92230 ; word/源頼朝-139240
- ab3a · www.persee.fr (1): doc/outre_1631-0438_2007_num_94_354_4266
- ab3a · www.encyclopedia.com (1): humanities/encyclopedias-almanacs-transcripts-and-maps/central-america-independence
- ab3a · ciram.unimc.it (1): it/focus/diritto-geopolitica-mare/WesternSahara/ConvenioEspMarr_1956_en.pdf
- ab3a · ojs.bibl.u-szeged.hu (1): index.php/acthist/article/download/10556/10448/10913
- ab3a · essentiels.bnf.fr (1): fr/en-images/720f93c1-225a-4fb4-b2b3-cec167b6e239-revolution-francaise-1789-1799
- ab3a · rivisteopen.unimc.it (1): index.php/gsc/article/download/4378/7797
- ab3a · www.ibiblio.org (9): hyperwar/UN/India/EAfrica/EAfrica-9.html ; hyperwar/UN/India/EAfrica/EAfrica-2.html ; hyperwar/UN/India/EAfrica/EAfrica-3.html ; hyperwar/UN/India/EAfrica/EAfrica-4.html ; hyperwar/UN/India/EAfrica/EAfrica-5.html ; hyperwar/UN/India/EAfrica/EAfrica-6.html ; hyperwar/UN/India/EAfrica/EAfrica-7.html ; hyperwar/UN/India/EAfrica/EAfrica-8.html ; hyperwar/UN/India/EAfrica/EAfrica-10.html
- ab3a · mjp.univ-perp.fr (3): constit/ne1960ind.htm ; constit/bi1962.htm ; constit/ma1956.htm
- ab3a · history.state.gov (9): countries/niger ; countries/guinea-bissau ; countries/congo-democratic-republic ; countries/rwanda ; historicaldocuments/frus1961-63v19/d76 ; milestones/1945-1952/chinese-rev ; countries/cambodia ; historicaldocuments/frus1949v07p1/d413 ; countries/kenya
- ab3a · ibiblio.org (4): hyperwar/UN/SouthAfrica/EAfrica/EAfrica-15.html ; hyperwar/UN/SouthAfrica/EAfrica/EAfrica-13.html ; hyperwar/UN/SouthAfrica/EAfrica/EAfrica-14.html ; hyperwar/UN/SouthAfrica/EAfrica/EAfrica-16.html
- ab3a · www.defensa.gob.es (1): gabinete/multimedia/audioteca/2009/11/DGC_091124LaultimaguerradeEspana_trsc.html
- ab3a · revistas.uned.es (1): index.php/ETFV/article/download/2733/2593/6021
- ab3a · parlimen.gov.my (1): index.php?action=001&id=106&lang=en&modload=content&uweb=dr
- ab3a · countrystudies.us (2): ethiopia/28.htm ; cambodia/23.htm
- ab3a · www.bpb.de (1): kurz-knapp/hintergrund-aktuell/551887/10-september-1974-guinea-bissau-erlangt-die-unabhaengigkeit/
- ab3a · nasirlawsite.com (1): laws/clauses.htm
- ab3a · archive.org (2): stream/in.ernet.dli.2015.207474/2015.207474.White-Paper_djvu.txt ; stream/in.ernet.dli.2015.126137/2015.126137.White-Paper-On-Indian-States_djvu.txt
- ab3a · researchonline.lse.ac.uk (1): id/eprint/32805/1/Sherman_Integration_princely_state_2007.pdf
- ab3a · www.dsal.gov.mo (1): en/text/law_detail/article/iahnqetg.html
- ab3a · english.president.gov.tw (1): NEWS/3780
- ab3a · appf17.na.gov.la (1): lao_history.html
- ab3a · www.ushmm.org (1): confront-genocide/cases/cambodia/background
- ab3a · www.wipo.int (1): wipolex/en/legislation/details/5886
- ab3a · biblioasia.nlb.gov.sg (1): all-sections/vol-22-issue-2-jul-sep-2026-the-lions-of-the-lion-city/
- ab3a · avalon.law.yale.edu (1): wwii/j4.asp
- ab3a · www.legislation.gov.uk (2): ukpga/1969/29/enacted/data.html ; ukpga/1949/22/enacted
- a0f3 · www.treccani.it (14): enciclopedia/worms_(Enciclopedia-Italiana)/ ; enciclopedia/bonn_(Enciclopedia-Italiana)/ ; enciclopedia/tirolo_(Enciclopedia-Italiana)/ ; enciclopedia/nona_(Enciclopedia-Italiana)/ ; enciclopedia/falkirk_(Enciclopedia-Italiana)/ ; enciclopedia/almunecar_(Enciclopedia-Italiana)/ ; enciclopedia/rochester/ ; enciclopedia/sparta_(Enciclopedia-Italiana)/ ; enciclopedia/pella_(Enciclopedia-Italiana)/ ; enciclopedia/samosata_(Enciclopedia-Italiana)/ ; enciclopedia/patna_(Enciclopedia-Italiana)/ ; enciclopedia/merano_(Enciclopedia-Italiana)/ ; enciclopedia/pelusio_(Enciclopedia-Italiana)/ ; enciclopedia/mistra_(Enciclopedia-Italiana)/
- a0f3 · www.enciklopedija.hr (5): clanak/nin ; clanak/nin-grad ; clanak/43853 ; clanak/nin-naselje ; clanak/nin-hrvatska
- a0f3 · www.enciclopedia.cat (5): gran-enciclopedia-catalana/albarrasi ; gran-enciclopedia-catalana/el-divuit-de-juliol ; gran-enciclopedia-catalana/guerra-civil-espanyola ; gran-enciclopedia-catalana/terol ; gran-enciclopedia-catalana/senyoria-dalbarrasi
- a0f3 · www.encyclopediaofukraine.com (3): display.asp?linkpath=pages\P\E\PereiaslavKhmelnytskyi.htm ; display.asp?linkpath=pages\P\E\Pereiaslav.htm ; display.asp?linkpath=pages\K\Y\Kyivprincipality.htm
- a0f3 · www.encyclopedia.com (1): religion/encyclopedias-almanacs-transcripts-and-maps/plock
- a0f3 · austria-forum.org (1): af/AEIOU/Steyr
- a0f3 · avalon.law.yale.edu (1): 20th_century/inch001.asp
- a0f3 · revistas.ucm.es (2): index.php/ELEM/article/download/ELEM8282220595A/25270/26431 ; index.php/ELEM/article/download/ELEM8686221197A/24332/25493
- a0f3 · www.jewishgen.org (1): Yizkor/pinkas_poland/pol4_00358.html
- a0f3 · dergipark.org.tr (8): en/download/article-file/832025 ; en/download/article-file/183368 ; en/download/article-file/1167822 ; en/download/article-file/781190 ; en/download/article-file/2669224 ; en/download/article-file/1635622 ; en/download/article-file/1834274 ; en/download/article-file/2013994
- a0f3 · ipn.gov.pl (1): download/2/31072/SzubarczykPZiemiewcieloneENCorkor-skonwertowany.pdf
- a0f3 · zh.wikisource.org (43): 清史稿/卷4 ; 清史稿/卷5 ; 清史稿/卷6 ; 清史稿/卷7 ; 清史稿/卷8 ; 清史稿/卷9 ; 清史稿/卷10 ; 清史稿/卷11 ; 清史稿/卷12 ; 清史稿/卷13 ; 清史稿/卷14 ; 清史稿/卷15 ; 清史稿/卷16 ; 清史稿/卷17 ; 清史稿/卷18 ; 清史稿/卷19 ; 清史稿/卷20 ; 清史稿/卷21 ; 清史稿/卷22 ; 清史稿/卷23 ; 清史稿/卷24 ; 清史稿/卷25 ; 清史稿/卷217 ; 清史稿/卷218 ; 清史稿/卷233 ; 清史稿/卷236 ; 清史稿/卷254 ; 清史稿/卷256 ; 清史稿/卷260 ; 清史稿/卷474 ; 清史稿/卷475 ; 明史 (維基文庫點校本)/卷20 ; 明史 (維基文庫點校本)/卷21 ; 明史 (維基文庫點校本)/卷22 ; 明史 (維基文庫點校本)/卷23 ; 明史 (維基文庫點校本)/卷24 ; 明史 (維基文庫點校本)/卷309 ; 明史 (維基文庫點校本)/卷276 ; 續明紀事本末/卷11 ; 清史稿/卷237 ; 清史稿/卷240 ; 蜀碧 ; w/api.php?action=query&list=search&srsearch=續明紀事本末 成都 楊展&format=json&srlimit=12
