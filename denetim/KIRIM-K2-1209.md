# KIRIM K2 — Altın Orda künye aşımı, eksik yerler, Kuban/Kazak künyesi (9 Aralık 2026)

Ölçüm yeri: bu worktree (dal `kirim-K2-1209`, taban `origin/kirim-K1b-1209` @ `abcd453bb`); node+vm, `arac/girdi_listesi.py` GIRDI_DOSYALARI: 128 dosya yüklendi, 5.635 yerleşim (envanterin 5.650/129'undan 15/1 az: fark ölçülmedi). Hiçbir data/arac dosyasına yazılmadı; denetle/paketle/koşu yok. Betikler scratchpad'de (`k2.js`, `k2b.js`, `k2c.js`). **KARAR VERİLMEDİ.**

## 1. Künye aşımı: 24 `s:` kaydı (altinorda, `t:"1502-03-01"`; künye `t:"1502-01-01"`)
Ardıl = kaydın hemen sonraki dönemi (`s:` f=1502-03-01 ya da `v:` f=1502-03-01).

| ardıl | n | yerleşimler (dosya) |
|---|---|---|
| `v:` kirim vassal (kid kirim; kendi `s:` sonra 1774/1552/1570) | 11 | Kuban (Yekaterinodar) (yerlesimler.js) · Yediçkul · Camboyluk (ek3) · Zaporojye Seçi (ek4; sonra `zaporojye` 1552) · Don bozkırı (Sal) (ek6; sonra `don-kazak` 1570) · Balta (ek29) · Yedisan · Kuban Nogay · Stavropol–Kuma · Kuban deltası · Aşağı Dinyeper bozkırları (ek_bozkir) |
| `s:` nogay | 7 | Terek deltası (Kızlar) · Kalmuk bozkırı · Ural eteği (yerlesimler.js) · Rın kumulları (seyrek) · Kamışin · Syzran · Samara (ek22) |
| `s:` astarhan | 2 | Astrahan (yerlesimler.js) · Petrovsk (Saratov) (ek22) |
| `s:` `__BOSLUK__` (1502-03-01→1552/1570) | 4 | Bozkır (Deşt-i Kıpçak) (yerlesimler.js) · Çerkask (Razdory) · Zaporojye bozkırı · Donets bozkırı (ek6) |

Aynı günde bütün kırılma: 24 `s.t altinorda` + 11 `v.f kirim` + 7 `s.f nogay` + 2 `s.f astarhan` + 4 `s.f __BOSLUK__` = **48 uç** (k2b.js, tüm `s/d/v/isg`). 1502-01-01'de zaten: 5 `s.t altinorda`, 2 `s.f nogay`, 3 `s.f buhara`, 26+26 Akkoyunlu→Safevî. Envanter "25 aşım" demişti; bu ölçüm 24 buldu (25.'si bulunamadı, ölçülmedi). Altın Orda sonu kaynağı: TDV yalnız yıl 1502 (K1b); 1502-03-01 gününe kaynak YOK. Gün tek yerde yazılı: `olaylar_ek5.js:151` m-010381 (`t:"1502-03-01"`, ama `gun:"1502"` = yıl hassasiyeti).

| | (a) 48 ucu `1502-01-01`e indir | (b) künye `t`yi `1502-03-01`e genişlet |
|---|---|---|
| CLAUDE.md sınıfı | "künye aşımı: aynı polity sürüyorsa GENİŞLET; devlet öldüyse KISALT" — Altın Orda 1502'de öldü (TDV) ⇒ **kısalt** sınıfı | "genişlet" aynı polity sürerse; kaynak 1502 yıl der, 2 ay Büyük Orda uzantısı kaynaksız |
| Etki | 24 `s.t` + 11 `v.f` + 13 `s.f` = 48 uç, ≥ 4 dosya (yerlesimler, ek3/4/6/22/29/ek_bozkir, seyrek) | 1 künye alanı (`altinorda t`) + `ic_not_t` + renkler/paket yeniden üretim; 48 uç elle değişmez |
| Komşu çakışması | **Yok**: nogay (f 1440), astarhan (1466), kirim (1441) ardıl künyeleri 1502-01-01'de zaten canlı; `__BOSLUK__` 4 yerde 2 ay erken başlar (delik, boyanmaz) | **Yok** (künye uzar); ama Altın Orda ile ardıl 2 ay üst üste biner: ardıl `f` 1502-03-01 kalır ⇒ dönemler çakışmaz ama Altın Orda künyesi nogay/astarhan/kirim künyeleriyle 2 ay içiçe |
| Değişmez 2 (tahmin, `denetle` koşulmadı) | Kırılma 1502-01-01'e taşınır; `olaylar_ek5` m-010381 (1502-03-01, `olaylar*` evreninde) 59 gün uzakta kalır ⇒ **±30 ihlali ya da maddenin 1502-01-01'e çekilmesi şart** (zaten yıl-temsili). `olaylar_ek11` m-010371 1502-01-01 (Erzurum/Van; ±30 içinde ama konu farklı). Tarih-uydurma kuralıyla uyumlu (gün yoksa YYYY-01-01) | Kırılma 1502-03-01'de kalır ve m-010381 ile eşleşir: ihlal yok. Ama künyeye KAYNAKSIZ gün (03-01) yazılır — "Tarih uydurma" kuralına aykırı |
| Kronoloji uyumu | `kronoloji_altinorda` m-010377 + `kronoloji_kirim` m-010374 (ikisi 1502-01-01) ile **aynı güne iner** (hizalanır) | iki kronoloji maddesi 1502-01-01, harita 1502-03-01: 59 gün sapma (amaç: "madde = haritada o değişim") |
| Not | 5 `s.t` zaten 1502-01-01 (tutarlılık artar) | 1502-03-01 kökeni açıklanmamış (UMIT/eski parti); `ic_not` ile beyan gerekir |

Çelişki bağı: Büyük Orda'nın fiilî sonu 1505 (Encyclopedia of Ukraine, yalnız özet; K1) ↔ TDV 1502; `CELISKI-DEFTERI.md` kaydı K1'den bekliyor, hakem yok.

## 2. Eksik yerler (3 km + ad varyantı; k2.js `ara`, 128 dosya)
| aranan | sonuç | ölçüm |
|---|---|---|
| Saray-Berke (Saray-ı Cedid) | **VAR (başka adla):** `Yeni Saray (Tsarev)` `yerlesimler_h2_rusya.js` 48.688, 45.383; s: altinorda→1466 astarhan→1556 rusya (Saray-Batu `Saray (Selitrennoye)` 47.183, 47.7 ayrı kayıt; ikisi de dönem 1241/1281'den). Envanter "yok" demişti: yanlış. Selitrennoye koordinatının doğruluğu OKUNMADI | ad `Berke/Cedid` aramasıyla çıkmaz, `Tsarev` ile çıkar |
| Sarayçık | **YOK**; en yakın: `Guryev (Atyrau)` 47.11, 51.92 (s: yalnız 1640+ rusya) | Sarayçık koordinatı okunmadı |
| Çufut Kale / Kırkyer | **YOK** (K4: TDV'de ayrı madde yok, kart yazılmadı); en yakın `Bahçesaray` 44.753, 33.861 (Çufut Kale ~2-3 km ⇒ 3 km eşiğinde, koordinat okunmadı) | mükerrer riski yüksek |
| Mancup (Mangup) | **YOK**; K4/K5'te geçmiyor | koordinat okunmadı |
| Balıklava | **VAR:** `Balaklava (Cembalo)` `yerlesimler_kirim.js` 44.5, 33.5997; s: altinorda→1357 cenova→1475 (1475-1774 boşluk, `v:` yok)→kirim 1774 | 1475-06-06→1774-07-21 Kırım'a bağlı (Kefe zinciri); beyansız boşluk olabilir |
| Akkerman | **VAR:** `Akkirman` `yerlesimler.js` 46.1968, 30.3431; s: altinorda→1359 bogdan→1456 (v: bogdan→1484) sonra 1812 rusya; 1484-1812 `s:` yok ⇒ delik sorusu açık | ölçülmedi: Osmanlı yerleşim dönemi başka dosyada mı |
| Sivastopol/Akyar | **VAR:** `Akyar (Sivastopol)` `yerlesimler_ok106.js` 44.6138, 33.5254; s: yalnız 1784+ rusya (kuruluş 1783-84; öncesi yer yok = doğru) | Ahtiyar (Akhtiar) köyü 1475-1783: koordinat/varlık okunmadı |

Ekleme önerisi (koordinat KAYNAKLI değil ⇒ "koordinat okunmadı"; yazma işi K2 kapsamı dışı):
| ad | dönem/zincir önerisi | abi merkez (Boşluk merdiveni ⑤) |
|---|---|---|
| Sarayçık | altinorda→nogay (Yayık-Nogay ordasının başkenti, TDV doğrulanmalı) | Saray (Selitrennoye) / Guryev; zincir kaynağı okunmadı |
| Çufut Kale (Kırkyer) | 1281-1441 altinorda · 1441-1475 kirim · 1475-1774 `v:` kirim · 1774-83 kirim · 1783+ rusya (hanın ilk başkenti: kaynak okunmadı) | Bahçesaray (3 km altında olabilir; birleştirmeden önce ölç) |
| Mancup | bizans→teodoro (Gothia) → 1475 osmanlı (Kefe sancağı) | Kefe / Balaklava; `teodoro` künyesi var mı: OKUNMADI |

## 3. Kuban hanlığı / Nogay / Kazak künyeleri (devletler.js tarama; `kazak*, kuban*, nogay*, zaporog*`)
| id (ad) | f | t | harita | not |
|---|---|---|---|---|
| `zaporojye` (Zaporojye Kazak Hetmanlığı) | 1552-01-01 | 1775-06-16 | zaporojye | **1614 Sinop için dönem UYAR** (K1 "kimlik yok" demişti: yanlış) |
| `don-kazak` (Don Kazak Ordası) | 1570-01-01 | 1721-01-01 | don-kazak | 1625 Yeniköy akıncıları Zaporijya mı Don mu: okunmadı |
| `kazak-hetmanligi` (Hetmanat) | 1648-01-01 | 1764-11-21 | — | 1648 Hmelnitski öncesi 1614/1625'e uymaz |
| `kazak-hanligi` (Kazak Hanlığı) | 1465-01-01 | 1847-01-01 | kazak-hanligi | Orta Asya Kazakları; Kırım-Kuban Kazaklarıyla ilgisiz |
| `nogay` (Nogay Ordası) | 1440-01-01 | 1783-01-01 | nogay | Kuban Nogayları (1783-87) künye dışı |
| `kuban*` | — | — | — | **YOK** (grep boş): Kuban Hanlığı/Kuban Nogay yok; yalnız yer adı `Kuban (Yekaterinodar)` var |

Öneri (K1 maddeleri için, karar değil): ① m-012132 (1614 Sinop) ve m-012228 (1625 Yeniköy) `devletler`ine `zaporojye` eklenebilir (1614 kesin; 1625 için `zaporojye` mi `don-kazak` mı kaynakla teyit). ② Kuban Hanlığı (1787 Şehbaz Giray, m-014065) için ayrı künye gerekmez: `nogay` künyesi `t:1783-01-01` bitiyor, madde `kirim`+`osmanli`; yeni `kuban-hanligi` künyesi yalnız Kuban Nogaylarını 1787-90 haritada ayırmak isteniyorsa; kaynak (TDV `kuban`/`seh-baz-giray`) okunmadı. ③ Çerkes kimlikleri bu turda taranmadı (kapsam: istenen önekler).

## Okunmadı / açık
Sarayçık, Çufut Kale, Mancup koordinat ve dönemleri; Akkerman 1484-1812 sahibi; Zaporijya 1625 Yeniköy ayrımı; Selitrennoye koordinat doğruluğu; denetle'de 1502 etkisi (ölçülmedi, tahmin).
