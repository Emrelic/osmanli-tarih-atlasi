# UMIT — sabah 09:00'dan önce açılacaklar

Bu programlar 4 Kasım 2026 akşamı kapatıldı.

- Kapatma yöntemi: `Stop-Process`, oturumun içinden, yönetici yetkisi olmadan.
- **Hiçbir servis durdurulmadı.** SQL Server'ı durdurma denemesi "Erişim engellendi" hatası verdi. Servis hâlâ çalışıyor; sabah bunun için bir şey yapmaya gerek yok.

## Servisler (dokunulmadı ya da durdurulamadı)
| Servis | Durum | Not |
|---|---|---|
| MSSQL$BOTANIKSQL (eczane SQL Server) | **Running**, Automatic | Yönetici yetkisi yok, durdurulmadı |
| SQLBrowser, SQLWriter | Running | Dokunulmadı |
| SQLAgent$BOTANIKSQL | Stopped, Disabled | Önceden de kapalıydı |

SQL Server sonradan durdurulursa yönetici PowerShell'de şu komutla açılır: `Start-Service 'MSSQL$BOTANIKSQL'`.

## Eczane programları (`Stop-Process` ile kapatıldı) — sabah açılacak
| Süreç | Başlatma yolu |
|---|---|
| Bütün Botanik* süreçleri (BotanikEczane, BotanikMedula, BotanikKasa, BotanikBildirim, BotanikOtomatik, BotanikSignalClient, BotanikChat…) | Ana program: `C:\BotanikEczane\BotanikEczane.exe`. Yan süreçleri kendisi açar; öteki exe'ler aynı klasörde. |
| StokMatik_PC | `C:\Program Files\StokMatik PC\StokMatik_PC.exe` (Başlangıç'ta da kayıtlı) |
| Medicine | `C:\Program Files\ALTERNET\Medicine\Medicine.exe` |
| İlaçTarif tepsi uygulaması (pythonw `launch_ui.py --tray`) — 4 Kasım gece kapatıldı | `"C:\Users\user\AppData\Local\Programs\Python\Python313\pythonw.exe" "C:\Users\user\OneDrive\Belgeler\GitHub\ilactarif\scripts\launch_ui.py" --tray` (Başlangıç'taki İlaçTarif kısayolu da açar) |

## Kişisel uygulamalar (kapatıldı; açmak isteğe bağlı)
| Süreç | Başlatma yolu |
|---|---|
| Google Drive (GoogleDriveFS) | `C:\Program Files\Google\Drive File Stream\133.0.2.0\GoogleDriveFS.exe` |
| Chrome (26 süreç), Edge (7 süreç) | Başlat menüsü. JSTOR sekmesi de bunlarla birlikte kapandı. |
| WhatsApp, Telefon Bağlantısı (PhoneExperienceHost), Pencere öğeleri (WidgetBoard), CrossDevice*, MicrosoftStartFeedProvider, PrintDialog, FileCoAuth, AppActions, ArchiveObserver | Windows gerektiğinde kendisi açar |

## Gece ikinci tur (Emre'nin "boşta işlemci/RAM kalmasın" emri, EMRELİC üzerinden) — kapatıldı
| Süreç | Başlatma yolu |
|---|---|
| ArkSigner güncelleyici (e-imza) | `C:\Users\user\AppData\Local\Programs\Ark\ArkSigner\ArkSignerGuncelleme.exe` — 🔴 e-imza gerekiyorsa sabah ArkSigner'ı aç (Başlangıç'ta `ArkSignerManagement.exe service`) |
| OneDrive eşitleme hizmeti | `C:\Program Files\Microsoft OneDrive\26.195.1006.0007\OneDrive.Sync.Service.exe` (OneDrive açılınca kendisi gelir) |
| Java güncelleme denetimi (jucheck) | `C:\Program Files (x86)\Common Files\Java\Java Update\jucheck.exe` |
| Pencere öğeleri (WidgetBoard, WidgetService), Microsoft Start, Telefon Bağlantısı | Windows gerektiğinde kendisi açar |
| TabTip (dokunmatik klavye) | kapatılamadı (erişim engellendi) |

## Dokunulmayanlar
- Claude ve bütün Python süreçleri (başka oturumlarınkiler dahil).
- `remoting_*` (Chrome Uzak Masaüstü) ve Tailscale; uzaktan erişim kopmasın diye.
- Yönetici yetkisi gerektirdiği için kapatılamayanlar: Taskmgr, OfficeClickToRun, OneApp.IGCC.WinService, IntelAudioService, sqlservr.
