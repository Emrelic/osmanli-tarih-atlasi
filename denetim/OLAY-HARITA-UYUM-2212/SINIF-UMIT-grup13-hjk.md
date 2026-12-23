# Grup 13 (Japonya/Kore) ve Hindistan — kaynak gerektiren satırların sınıflaması (UMIT [e8ceca], 23.12.2026)

Girdi: origin/olay-harita-inc-hjk `inceleme-hindistan-japonya-kore.md` (26 UYUMSUZ satır; incelemenin sınıfları A ölçüt-alarmı · B madde-günü-yanlış · C harita-hatası-muhtemel · D motor/petek yan etkisi · E ölçülemedi). Bu dosya o sınıfları MACAIR 23'ün istediği dörtlüye çevirir ve B/C satırlarını (kaynak gerektirenleri) tek tek yazar. Yöntem: yalnız o incelemenin gerekçeleri okundu; kaynak açılmadı, zincirler yeniden ölçülmedi. Veriye yazılmadı.

Eşleme: A (ölçüt/tür-kazanan alarmı) → **ARAÇ** · D (zincir doğru, eşik altı/petek yan etkisi) → **ARAÇ** (düzeltme yok) · C (zincirde dilim/nokta yok) → **GERÇEK** · B (madde günü ile zincir/kaynak uyuşmuyor) → **KAYNAK** · E → **ÖLÇÜLEMEDİ**.

## Sayı (26 satır)
ARAÇ 17 (A 10: Hindistan 7 + Japonya-Kore 3; D 7: Hindistan 2 + Japonya-Kore 5) · GERÇEK 5 · KAYNAK 4 · KOŞU 0 · ÖLÇÜLEMEDİ 0.

## GERÇEK (5): zincirde dilim ya da nokta eksik
| madde | gün | gerekçe (incelemeden) | gereken |
|---|---|---|---|
| m-014796 Sugauli onayı | 1816-03-04 | Kumaon/Garhwal'da yerleşim noktası yok, odak_yer Leh/Katmandu yanlış; petek komşuya emiliyor. | Kaynaklı nokta (post-it #357 Himalaya ile aynı borç) |
| m-015717 Batı Terai Nepal'e iade | 1860-11-01 | İade edilen Terai'de yerleşim yok, hiçbir gövde değişmiyor. | Noktalı yerleşim + Nepal dilimi, kaynakla |
| m-007934 Dhâr | 1305-01-01 | Zincirde paramara 1161-1305 bitiyor, delhi-sultanligi dilimi yok; 1305 sonrası sahipsiz (Değişmez 1 riski). Gün yer tutucu. | delhi dilimi (Majumdar V s.72 maddede), gün kaynağı |
| m-007499 Sambyeolcho'ya geçiş | 1270-11-17 | Jeju zincirinde sambyeolcho-rejimi dilimi yok (künye f 1270-06-20, t 1273-05-16). | goryeo > sambyeolcho dilimi; kaynak Goryeosa 26 |
| m-007534 Goryeo'ya dönüş | 1273-05-16 | Aynı eksiklik; zincirde goryeo 1273-07-13'e dek tek parça. | sambyeolcho > goryeo dilimi; 1273-07-13 günü ayrıca kaynak kontrolü |

Not: incelemenin "Gregoryen +7 gün dikkat" notu CLAUDE.md kuralıyla çelişir: 1582-10-15 öncesi kaynaktaki gün yazılır, toplu çevirme yapılmaz. 1270 ve 1273 için +7 eklenmemeli.

## KAYNAK (4): madde günü zincir ya da kaynakla uyuşmuyor
| madde | gün | gerekçe | gereken |
|---|---|---|---|
| m-006098 Kamakura | 1185-01-01 | Zincir 1185-12-22'de dönüyor (künye f); madde yıl düzeyinde, 355 gün kayma. Künye atlas kaydı olduğu için referans değil. | Günü bağımsız kaynakla teyit |
| m-008274 Nadia | 1338-01-01 | Maddenin kendi metni Nadia sahibinin 1342'ye dek dağınık olduğunu söylüyor; zincir 1340'ta çeviriyor. | 1338/1340/1342 için kaynak |
| m-006798 Multan | 1228-11-30 | TDV yalnız "626 h./1228" veriyor; 1228-11-30 uydurma-gün gibi (Tarih uydurma yasağı), zincir 1228-01-01. Hicrî aralık ∩ miladi yıl kuralı uygulanmalı. | Hicrî kesişim + ikinci kaynak; günü kaynakla ya da YYYY-01-01 |
| m-006887 Taiyuan | 1234-02-09 | Jin shi 18 Jin'in sonunu verir, Taiyuan'ı değil; zincir Taiyuan'ı Yuanshi'ye dayanarak 1218-08-23'te Moğol yapıyor. | Taiyuan için kaynak; madde ile zincir arasında hakemli karar |

## ARAÇ (17)
A (10): Hindistan Kalküta 1890 (m-016418), Londra 1894 (m-016480), Ravalpindi 1919 (m-017488), Kabil 1922 (m-017684), Asîrgarh 1857 (m-015632), Çandernagor 1950 (m-018593), Hemedan 1221 (m-006680) + Japonya-Kore Heian 1180 (m-006035), Kunashiri 1945 (m-018496), Chichijima 1968 (m-018720): sınır tarifi/onay ya da `devlet=kazanan, tur=toprak-kayip` yön alarmı; zincirler incelemeye göre doğru.
D (7): Hindistan m-007229 (Lin'an 1256), m-006751 (Zhangye 1226) + Japonya-Kore m-002184 (Osaka), m-001698 (Hakata), m-001670 (Gimhae), m-001705 (Sabi), m-016427 (Iwo Jima 1891): zincir doğru, tek yerleşim/eşik altı, düzeltme gerekmez.

## Sınırlar
- Zincirler yeniden okunmadı, incelemenin hükmüne güvenildi; incelemenin kendisi `devletler_harita.js` olmadan yapıldı.
- Sayımlar incelemenin tablosuyla uyumlu: Hindistan A7 B3 C3 D2, Japonya-Kore A3 B1 C2 D5.
