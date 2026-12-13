# HAVVA — DEVAM NOTU — 14.12.2026 00:10 (C:\eczane-rc oturumu; bağlamı %62 dolu, kart işine BAŞLAMADI)

C:\atlas'ta açılacak temiz oturum buradan devam eder. Altta 12.12 raporu aynen duruyor.

## Ölçüm (14.12 00:05)
- CPU %17-31 (5 ölçüm) · boş RAM 13,7 / 23,7 GB · Atlas süreci yok · eczane öncelik bekçisi çalışmıyor.
- Eczane programları AÇIK (BotanikEczane, Medula, Otomatik, Tarama, Bildirim, Medicine). EczAsist oturumu ("Git pull son hali") boşta; son kaydı 13.12 21:39.

## 1 · İtme (Emre onayı yeni oturumun ekranında istenir)
Beş dal YALNIZ HAVVA diskinde (origin'de yok, 14.12'de ls-remote ile bakıldı). Koordinatörün listesinde dördü var; beşincisi unutulmasın:
- almanya-ayikla-1212 @21627e4b0 (16 dosya, +1768) · kampanya-ayikla-yok-1212 @20cad4fb8 (24 dosya, +1252)
- ek-okuma-d1-roma-b-1212 @c163b3103 (14 dosya, +1409) · ekokuma-bes-devlet-1212 @a4897c956 (7 dosya, +268)
- worktree-havva-olcum-1212 @4be27dd62 (ölçüm betiği + rapor)
İlk dördünün farkında anahtar/token kalıbı arandı: 0. Denetle koşmadı. kampanya dalındaki 83 kayıt teyitsiz (B-HAVVA-1212-2): itilebilir, siteye BAĞLANMAZ.

## 2 · Almanya / Habsburg ek okuma kartları (başlanmadı)
- Kurallar (koordinatör, 14.12): kota olayın önemine göre · önemsiz konuya kart yok · kart 2-4 cümle · kesinlik: zorunlu · yayin_adayi:false · kendi dalına commit, main'e push yok.
- Araç ve şema: origin/ek-okuma-tespit-1212 @1d737ac7d (arac/ek_okuma_aday.py, önem bütçesi). Kapsam: c163b3103:denetim/EK-OKUMA-KAPSAM-1212.md.
- Kapsam tablosundaki kartı az dosyalar (sayılar 12.12 tablosundan, sütun başlıklarına oradan bak): SINIR_ALMANYA_1919_1949, SINIR_ALMANYA_1866, ALMAN_HABSBURG_EK, ALMANYA, HABSBURG_A, COK_HABSBURG.
- Başlamadan bak: origin/habsburg-1209 @459a10aa3 ve almanya-ayikla-1212 (mükerrer kart olmasın).

## Sınır
- 14.12 saat 09:00'a kadar; eczane işi önceliklidir, yükü artarsa dur. 09:00-19:00 yalnız hafif iş.

---

# HAVVA raporu — 12.12.2026 15:43 — HAVVA 12 ARALIK (C:\atlas, ref 48ccd1)

## Yapılan (beşi de YEREL; itme Emre onayı bekliyor; hiçbirinde denetle/paketle koşmadı, hiçbiri siteye bağlı değil)
- **ek-okuma-d1-roma-b-1212 @c163b3103** (taban origin/ek-okuma-d1-roma-1212): Roma dalga 1'in kalanından 10 kart (Aspar, Pharsalus, Zama, Kartaca nedenleri, Atina ×2, Mora, Kariye ×2, Plethon). Borç D-EKOKUMA-ROMA-1212-3, çelişki Ç-EO-4 (Kariye 1317/1321), Ç-EO-5 (Fâtih'in Atina ziyareti).
- **ekokuma-bes-devlet-1212 @a4897c956**: kartı olmayan 5 devlete 20 kart (fatimi, samani, muvahhidler, cin-cumhuriyeti, goryeo). Açık erişim PDF metninden; ana iddiaların bir kısmı PDF'te arandı, hepsi tek tek karşılaştırılmadı. Şema, kimlik, madde bağı sınandı. yayin_adayi:false. Rapor: denetim/EKOKUMA-BES-DEVLET-1212.md.
- **almanya-ayikla-1212 @21627e4b0**: 263 kayıttan 44 mükerrer çıktı, 219 kaldı (195 madde, 24 kişi). Borç B-HAVVA-1212-1.
- **kampanya-ayikla-yok-1212 @20cad4fb8**: 40 YOK satırı → 110 kayıt (39 kişi, 18 madde, 53 kart).
- **worktree-havva-olcum-1212 @4be27dd62**: ek okuma sayım betiği, ölçüm raporu, borç C-HAVVA-1212-1.
- Çelişki: Ç36-Ç40. Hakem bekleyen: Ç37 Şîr Şah, Ç38 Merv 999, Ç39 Merakeş 1146/1147, Ç40 Sâmânî valilikleri.

## Yarım
- B-HAVVA-1212-2: kampanya dalında 83 kayıt WebFetch özetine dayanıyor; birebir okunmadı (Mac okuyacak). Teyitsiz siteye BAĞLANMAMALI.

## Yapılacak
- Roma: Trasimenus, Kartaca tuz iddiası, Alesia, hanedan kartları, pronoia yazılamadı; cursus honorum ve Senato aranmadı.
- Arayüz denetiminde EMRELIC'in boşlukları (A-1 ms ölçümü, A-2 tarayıcı gezintisi): başlanmadı.

## Emre'den beklenen
- Beş dalı itme onayı.
- Eski worktree'leri silme kararı (atlas-w-m3k ve atlas-w-motor3 silinmemeli).

## Ölçülemeyen
- Haftalık token (koordinatör ölçümü ~12:30: %14). 83 teyitsiz kaydın doğruluğu.
