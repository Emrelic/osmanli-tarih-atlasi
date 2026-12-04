# B dolgusu 1281+ (HAVVA) — 23 Ekim 2026. Yeniden başlatılabilir: önbellek kaldığı yerden sürdürür.
# Kod DONUK: bu worktree'de arac\dolgu.py'yi DEĞİŞTİRMEYİN (tuz modül özetidir → önbellek düşer).
$env:MOTOR_DOLGU_TARIH_BAS = "1281-01-01"
$env:MOTOR_DOLGU_AD = "_SONRA"
$env:MOTOR_DOLGU_CIKTI = "C:\atlas-dolgu-1281\data\dolgu_sonra1281.js"
$env:MOTOR_ONBELLEK_DIZIN = "C:\atlas-dolgu-1281-onbellek"
$env:MOTOR_DOLGU_IZ = "0"
$env:KAP_GB = "6.5"
Set-Location C:\atlas-dolgu-1281
& py kosucu_dolgu.py *>> C:\atlas-dolgu-1281\dolgu_sonra1281.log
