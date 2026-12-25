# Tanınan / tanınmayan devlet sınırı görünümü — ölçüm ve tasarım (23.12.2026)

## 1. Ölçüm: istenen özelliğin çekirdeği ZATEN VAR
Emre'nin 18 Aralık 2026 post-it #260 kararı uygulanmış (ölçüldü, bu worktree, HEAD 68a3ba5f0):
- **Veri:** künyede `taninma:[{durum:"taninmadi"|"kismi", hukuki, f, t, kaynak, ic_not}]` — `VERI-YAPISI.md` §640-658.
  Denetleyen `arac/denetle.py` Değişmez 4t (`degismez4t`, `TANINMA_TUR`).
- **Çizim:** `js/app.js` `taninmaYazisi` (etikete "tanınmıyor"/"kısmen tanınıyor") + `taninmayanKenarGuncelle`
  (satır ~1270; katmanlar `taninmayan-zemin` + `taninmayan-cizgi`, satır ~3312: koyu ton, `line-dasharray [2.5,2]`, 2.4 px).
  Motor okumaz, koşu gerektirmez. Yani KASA önerisi (tanima alanı + katman stili) büyük ölçüde gerçekleşmiş.
- **Dolu künye (16, devletler.js):** Çin Cumhuriyeti/Tayvan (kismi, 1971-10-25), KKTC + KTFD, Somaliland, SADC (Batı Sahra),
  Transdinyester, Abhazya, Güney Osetya, Dağlık Karabağ, Içkerya, Sırp Krajina, Sırp Cumhuriyeti, Herzeg-Bosna,
  Anjuan, Katanga, Biafra, Rodezya (UDI).
- **Eksik tür=taninmamis/fiili:** yalnız `kosova-golge-cumhuriyeti` (kuralca yazılmaz: toprağı fiilen yönetmeyen gölge devlet).
- `isg:` işgal katmanı: `isgal-dolgu` (desen) + `isgal-cizgi` (1.4 px, dash [3,2], renk=işgalci). Ayrı mekanizma, çakışmaz.

## 2. Boşluklar (öneri, hiçbiri yapılmadı)
| # | boşluk | öneri | maliyet |
|---|---|---|---|
| a | Lejantta tanınmayan sınır satırı yok (`grep lejant` kesik/tanın: 0) | 1 satır: "▬ ▬ kesikli koyu sınır: tanınmayan/kısmen tanınan fiilî devlet" | küçük, js/app.js |
| b | Üç ayrı anlam kesikli: `bolge-cizgi` (iç bölge), `isgal-cizgi`, `taninmayan-cizgi` | ayırt: tanınmayan = **uzun kesik + koyu zemin şeridi** (bugünkü), `kismi` = nokta-kesik `[1,2]` (Tayvan/Kosova tipi); işgal = renk ve tarama zaten ayrı; renk körlüğü: yalnız renge dayanmaz, desen ve kalınlık farkı kullanılır | küçük |
| c | `kismi` ile `taninmadi` aynı kesikte | b'deki desen farkı | küçük |
| d | Modern Kosova (2008-), Filistin Devleti | Kosova 2008+ künyesi yok (dünya kapsamı kademeli): ayrı kaynaklı yazım işi. Filistin: tanıyanlar BM üyelerinin yarısından çok (~150+) ⇒ ölçüte göre `taninma` yazılmaz; ayrı kaynaklı ölçüm gerekir | veri, kaynaklı |
| e | Tartışmalı sınır katmanı (LoC, Golan, Yeşil Hat, Kuril, Berm) | `js/d_katman.js` hat altyapısına "tartisma" türü; ayrı karar | büyük, Emre kararı |
| f | BM geçiş idaresi (`tur:"uluslararasi-idare"`, 4 künye var) | zaten ayrı tür; görsel ayrım gerekirse nokta-kesik değil **çift çizgi**; Emre kararı | orta |
| g | 6 sınıflı Antigravity önerisi | 1-3-4 sınıfı bugünkü kodla karşılanıyor (hukuki = düz, fiilî ayrılıkçı = `taninma`, işgal = `isg:`); 5 (`tabi[]`) `himaye-hat` ile var; 6 yok (e) | — |

Performans: `taninmayan-*` yalnız o günün filtreli kimlik listesiyle çizilir (ölçülmedi, tahmin: ihmal edilebilir). Zoom okunurluğu: ölçülmedi.

## 3. Karar bekleyen (Emre)
1. a+b+c (lejant satırı + `kismi` için nokta-kesik) yapılsın mı? (küçük, motor yok)
2. e (tartışmalı sınır katmanı) açılsın mı? 3. Kosova 2008+ künyesi kaynaklı yazılsın mı?

## 4. Yapılmayan
Prototip/uygulama: haftalık kullanım %89 (≥%60 kuralı), ayrıca çekirdek mevcut olduğundan örnek künye yazımı gereksiz. Kaynaklı yeni veri yazılmadı.
