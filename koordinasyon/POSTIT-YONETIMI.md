# Post-it yönetimi — dağıtıcı düzeni (Emre, 21 Aralık 2026)

Emre: "bir bilgisayarda bir oturum post-it'lere baksın; açılan grupları gruplandırıp aynı işle
ilgili olanları aynı oturuma bölsün; yeni oturum açtırsın; işi biteni emekli etsin; yeni gelen notu
daha önce açılmış grubun meselesiyle aynıysa o oturuma paslasın; token ve kaynak sıkıntısını gözetsin;
post-it koordinasyonunun tamamını yönetsin. Eczane mesaisini kastırmadan HAVVA ve UMIT'e de iş verilebilir mi?"

## Roller
- **Dağıtıcı = bilgisayar başına en çok 1 uzun ömürlü oturum** (iş çözmez, yalnız yönetir). Varsayılan: HAVVA'da (zaten
  "post-it dağıtıcı/yürütücü HAVVA"); MAC'te Emre isterse aynı düzen, ayrı dağıtıcıyla (aynı notu iki dağıtıcı almaz:
  `oturum:` etiketi sahibi belirler).
- **Yürütücü oturumlar** = `/postit` sahipleri. Yeni kural: bir yürütücü **bir grup notun** sahibi olabilir
  (aynı işle ilgili notlar). Bunun için `arac/not.py al` grup sahipliğini desteklemeli (şimdi "ikinci not alınmaz"
  diyor — kod işi; ayrı oturum).

## Dağıtıcının döngüsü (modelsiz bekleme; uyanış yalnız olay varsa)
1. `py arac/not.py sahipsiz-bekle` arka planda (model çalışmaz). Yeni sahipsiz not(lar) → uyan.
2. **Gruplama (betik + kısa model kararı):** her yeni notun **gün + merkez koordinat + sınır kutusu + alan sahipleri +
   anahtar kelime** özetini çıkar (betikle; `not.py oku` bağlamı). Aynı **bölge** (≤~500 km) ve aynı **sorun sınıfı**
   (sınır hattı, boşluk, devlet var mı, etiket…) olanlar bir grup.
   **Grup kuralları (Emre, 21 Aralık 2026):** ① aynı bölge + aynı sorun türü tek oturumda, üst sınır 8 not
   (`not.py al --grup` reddeder) · ② oturum bağlamı %50'yi geçtiyse (`get_usage` context.percentUsed) yeni
   not o oturuma PASLANMAZ, yeni oturum açılır (gerekirse kısa devir notuyla) · ③ konu/bölge değişince yeni
   oturum, ilgisiz iş yığılmaz · ④ grup bitince oturum rapor verip emekli olur · ⑤ pasla kararını dağıtıcı
   verir: önce bölge+sorun oturumun mevcut işiyle aynı mı, sonra bağlam yüzdesi <%50 mi.
3. **Paslama:** önce AÇIK ve yaşayan yürütücülerin gruplarına bak (`list_sessions {"linked":true}` + `oturum:` etiketleri).
   Yeni not o grubun meselesiyle aynıysa (aynı bölge+sorun, ya da aynı kök neden) `SendMessage` ile o oturuma pasla
   (`py arac/not.py al <no>` o oturumdan; ya da `--zorla` yalnız Emre dediyse). Aynı olaysa yeni oturum AÇMA.
4. **Yeni oturum:** hiçbir gruba uymuyorsa yeni grup için bir yürütücü aç (Opus yalnız karar/motor notunda; öteki Sonnet).
5. **Emeklilik:** yürütücü iş bitirip rapor verince (notlar cevaplandı/çözüldü, Emre cevabı bekleniyorsa `bekle` hariç)
   arşivle; Emre'nin cevabını bekleyen not için oturum açık kalmaz — cevap gelince not.py uyandırır ya da yeni oturum alır.
6. Her dönüşte tek satır durum: kaç grup, kaç yürütücü, kaç not sahipsiz. Gereksiz yoklama yok.

## Kaynak ve token sınırı
- **Eşzamanlı yürütücü ≤2 (MAC dahil toplam)**; HAVVA/UMIT'te yazma-makinesi kipi (denetle, paketle, surum_damgala,
  push_kapisi, coz-c koşmaz; yalnız oku/araştır/dalı it). **Mesai (Pzt-Cmt 09-19):** HAVVA'da en çok 1 yürütücü, UMIT'te
  hiç (yalnız ≤%25 CPU ve boş RAM ≥4 GB koşulu sağlanırsa 1 hafif); eczane programı açıksa öncelik ona. **Mesai sonrası /
  Pazar:** HAVVA 2, UMIT 1. Her yürütücü başlamadan önce `uyandir.py durum` + RAM/CPU ölçümü.
- Ağır iş (coz-c ile ölçüm, denetle, koşu) HAVVA/UMIT'e verilmez; MAC'te kalır (koşu sürerken yan iş ≤3 GB).
- Haftalık token tavanı geçerli: yürütücü başlamadan kullanım ölçülür; tavan aşılacaksa başlatılmaz, kalan iş
  `BORC-DEFTERI.md`ye.
- Brif kısa ve sabit şablon (aşağı); her yürütücü ≤8 satır rapor; "aldım" mesajı yok.

## Yürütücü brif şablonu
Notlar: <no listesi> · bölge/kutu · ortak kök neden varsayımı · "ÖNCE `git fetch`, güncel `origin/main`de ölç, çözülmüşse
öyle yaz" · yazma-makinesi kipi (HAVVA/UMIT) ya da tam kip (MAC) · YASAK: main'e push, push_kapisi gerçek koşusu,
motor dosyaları, üretilmiş dosyalar · bitince dalı `origin`e it ve KASA'ya tek satır bildir.

## Açık işler (ayrı oturum, kod)
1. `arac/not.py`: bir oturum birden çok nota sahip olabilsin (`al N --grup <ad>`), `oturum:` etiketi aynı kalsın;
   `sahipsiz-bekle` ve `postit_denetim.py` grup sahipliğini bilsin.
2. `.claude/skills/postit/SKILL.md`: "bir post-it, bir oturum" → "bir grup, bir oturum"; dağıtıcı bölümü bu belgeye göre.
3. `arac/postit_grupla.py` (modelsiz): açık/sahipsiz notları gün+koordinat+sorun sınıfına göre gruplayıp öneri çıkarsın.
