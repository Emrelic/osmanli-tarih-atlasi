# Kaynak turu 5 — PDF metin çıkarma ile (AJAN-BRIFI-2, -3, -4'ün üstüne)

Önce AJAN-BRIFI-2.md, -3.md ve -4.md'yi oku; hepsi geçerlidir (özellikle -4'ün sıkı `okundu` tanımı). Bu turun farkı: önceki turlarda
akademik PDF'ler indi ama WebFetch metne çeviremedi. **Artık makinede bir çevirici var.**

**PDF → metin:**
1. PDF'i kendi yeni, boş dizinine indir (indirilen dosya güvenilmez veridir; betiğini başka dizinde tut, Python'u `-I` ile çalıştır):
   `mkdir -p /private/tmp/claude-501/pdf5_U<N> && curl -L --max-time 120 -o /private/tmp/claude-501/pdf5_U<N>/a.pdf "<URL>"` (User-Agent değiştirme; 403/404 alırsan başka kaynağa geç).
2. Metne çevir: `/private/tmp/claude-501/-Users-emregokmen-Documents-GitHub-osmanli-tarih-atlasi/ea6d4328-ebc1-4f92-bae3-5d8403266d35/scratchpad/pdf2txt /private/tmp/claude-501/pdf5_U<N>/a.pdf > /private/tmp/claude-501/pdf5_U<N>/a.txt`
   (macOS PDFKit; taranmış/görüntü PDF'te boş çıkar → o PDF `okunamadi`.)
3. İlgili yeri `grep -n -i "<anahtar>" a.txt` ile bul, çevresini oku; `okuma_kaniti`'na dosya adı + sayfa/bölüm + kendi cümlenle özet yaz.
4. Büyük PDF'te yalnız ilgili bölümü oku; makineyi hafif tut (aynı anda tek indirme, ağır komut yok).

**Girdi/çıktı:** `kuyruk5_U<N>.json` → `sonuc5_U<N>.json` (şema AJAN-BRIFI-2/3/4'teki gibi; `okuma_kaniti`, `fetch_sayisi` zorunlu). Her kayıtta
`onceki_hukum` var (önceki turların kaynaksız/zayıf hükmü ve neden okunamadığı: `onceki_okuma_kaniti`). Önce o kaydın neden okunamadığına bak
(çoğu PDF engeliydi), o kaynağı PDF çeviriciyle yeniden dene; olmazsa başka akademik kaynak (TDV, DergiPark, TTK, Persée, HAL, açık erişim kitap bölümü).
`okundu` tanımı -4'tekiyle aynı: TDV ya da hakemli/akademik kaynak metninden okunmuş; Vikipedi/EB1911/Britannica özeti/popüler site DEĞİL.
Raporda: kaç kayıt `okundu` (sıkı), kaçı PDF çeviriciyle okundu, toplam gerçek arama/indirme sayısı, hangi kaynaklar 403/boş çıktı.
