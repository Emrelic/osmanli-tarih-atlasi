# MAKİNELER — donanım ve roller

Emre'nin 13 Kasım 2026 kararı; **güncel roller 4 Aralık 2026**; **2 Aralık 2026'da 6 makineli yeni düzene geçildi** (MAC eklendi: koşu + genel koordinasyon). Donanım her makinenin kendi 13 Kasım oturumunda ölçüldü
(PowerShell `Win32_Processor`, `Win32_ComputerSystem`, `Get-PSDrive`). Donanım değişirse bu
tablo yeniden ölçülüp güncellenir.

## Donanım (ölçüm 13 Kasım 2026)

| Makine | İşlemci | Çekirdek / iş parçacığı | RAM | Disk boş | Kısıt |
|---|---|---|---|---|---|
| **MAC** | Apple M5 (MacBook Air) | 10 çekirdek | 16 GB | 360 GB (2 Aralık ölçümü, Emre) | genel koordinasyon + tam koşu; **yalnız prizde ve kapak açıkken** koşar; koşu varken yan iş ≤3 GB |
| **HAVVA** | Intel i5-1135G7 2,4 GHz | 4 / 8 | **23,7 GB** | C: 130,7 GB | eczane makinesi — mesaide düşük öncelik, mesai sonrası tam güç |
| **UMIT** | Intel i5-1135G7 2,4 GHz | 4 / 8 | 15,7 GB | C: 200 GB | eczanenin ana makinesi, SQL Server burada — mesaide Claude+Python ≤%25, boş RAM ≥4 GB |
| **EMRELİC** | Intel i5-8250U | 4 / 8 | 11,9 GB | C: 652 GB | Emre'nin dizüstüsü, eczane↔ev taşınır — kısıt yok |
| **KASA** | Intel i5-3330 3,0 GHz (2012) | 4 / 4 | 15,9 GB | D: 85 GB | sabit, eczane işi yok — işlemci zayıf; coz-c'de bellek yetmediği oldu |
| **LAB** | Intel i5-4430S 2,7 GHz | 4 / 4 | 7,9 GB | C: 53,6 GB (D: dolu) | en zayıf; büyük ekran (1920×1080), eczanede arka oda |

İşlemci sırası (aynı yük): MAC > HAVVA ≈ UMIT > EMRELİC > KASA ≈ LAB. RAM sırası: HAVVA > KASA ≈
UMIT > EMRELİC > LAB.

## Roller (Emre, 4 Aralık 2026 — az makine, dağılma yok)

| Rol | Makine | Not |
|---|---|---|
| **Koşu** (motor + dolgu) + **koordinasyon** | MAC | koordinatör: "MACAIR 4 KASIM KOORDINATÖR OTURUMU". Koşu yalnız prizde ve kapak açıkken; koşu varken yan iş ≤3 GB. Üretilmiş `data/*.js` koşu makinesinindir |
| **Tek yazıcı** (araştırma, veri, kod, post-it) | HAVVA | eczane makinesi: mesaide hafif, 19:00 sonrası tam kaynak. Dalda commit'ler, `origin`e iter |
| **Push kapısı + `main` birleştirme** + yayın + bulut dalları | KASA | `main`e tek yol. İçerik yazmaz. Eczasist işiyle makineyi paylaşır. `D:\atlas` (`C:\atlas` ona bağlantı) |
| **Yalnız bakış** (kullanıcı gözü) | LAB | iş üretmez |
| **Devre dışı** | UMIT, EMRELİC | yeni iş verilmez; origin'deki dalları KASA kapısı değerlendirir, yerel işleri silinmez |

**Bildirim rutini:** dallar kapıya (KASA) bildirilir; `BORÇ:` / `ÇELİŞKİ:` mesajları MACAIR koordinatör
oturumuna gider. **Post-it:** HAVVA'da dağıtılır ve yürütülür; aynı anda en çok 1 post-it oturumu
(`.claude/skills/postit/SKILL.md` 0. adım).

**İş dağıtımı önce ölçülür (Emre, 9 Aralık 2026 — kalıcı kural):** bir iş ya da oturum makineye
verilmeden önce ölçülür: ① işin büyüklüğü ② makinenin kapasitesi ③ makinenin o anki yükü (boş RAM,
CPU) ④ en boş uygun makine. İş en boş / en büyük bardağa verilir; ölçüm sayıları dağıtım mesajında
yazılır. (Eski "boş bilgisayarları doldur" kuralının ölçümlü hâli.) Örnek ölçüm 9.12 17:15, boş/toplam
RAM: HAVVA 12,5/23,7 GB (CPU %11) · KASA 7,1/15,9 · UMIT 6,0/15,7 · EMRELIC 5,2/11,9 · LAB 1,6/7,9.

## Komuta zinciri ve haberleşme

MACAIR koordinatör oturumu → her makinenin günlük oturumu ("<MAKİNE> 4 KASIM OTURUMU") → o makinedeki
öteki oturumlar. Haberleşme: Remote Control üzerinden `SendMessage`. Her makinede `\Claude-RC-Bekci`
görevi (`C:\eczane-rc\`) Remote Control döngüsünü ayakta tutar — **kapatılmaz**.

## Emekli sistemler (Emre, 13 Kasım 2026)

Tahta ve kutu atlas için kullanılmıyor; post-it sistemiyle (GitHub Issues + `arac/not.py` +
`js/gelistirici.js`) ilgileri yok. Yapılan:
- LAB: `tahta_sunucu.py` süreci kapatıldı; açılıştaki `Startup\atlas-tahta.vbs` →
  `atlas-tahta.vbs.emekli` (silinmedi).
- KASA: `\ClaudEmre Kutu Esitle` zamanlanmış görevi devre dışı.
- EMRELİC: `\ClaudEmre-gece-kipi` (`C:\claudemre\kutu\gece-kipi.bat`) devre dışı.
- HAVVA, UMIT: çalışan tahta/kutu süreci yoktu; `\ClaudEmre Kutu Esitle` zaten devre dışıydı.
