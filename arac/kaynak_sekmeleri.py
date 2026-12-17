"""Akademik kaynak sitelerini tek pencerede sekme olarak açar.

Kullanıcı adı / parola GİRMEZ ve saklamaz: girişleri Emre yapar, tarayıcının
parola yöneticisi doldurur. Kullanım:  py arac/kaynak_sekmeleri.py
"""
import os
import shutil
import subprocess
import sys
import webbrowser

SITELER = [
    "https://kutuphane.anadolu.edu.tr/",      # Anadolu Üniv. kütüphanesi (kampüs dışı erişim)
    "https://www.jstor.org/",
    "https://www.cambridge.org/core",
    "https://brill.com/",
    "https://muse.jhu.edu/",
    "https://academic.oup.com/",
    "https://www.degruyter.com/",
    "https://www.tandfonline.com/",
    "https://archive.org/account/login",
    "https://islamansiklopedisi.org.tr/",
    "https://dergipark.org.tr/tr/",
    "https://www.iranicaonline.org/",
    "https://tez.yok.gov.tr/UlusalTezMerkezi/",
]


def chrome_ac():
    if sys.platform == "darwin":
        return subprocess.call(
            ["open", "-na", "Google Chrome", "--args", "--new-window", *SITELER]) == 0
    aday = [shutil.which("chrome")] + [
        os.path.join(os.environ.get(k, ""), r"Google\Chrome\Application\chrome.exe")
        for k in ("PROGRAMFILES", "PROGRAMFILES(X86)", "LOCALAPPDATA")]
    for yol in aday:
        if yol and os.path.isfile(yol):
            subprocess.Popen([yol, "--new-window", *SITELER])
            return True
    return False


if __name__ == "__main__":
    if not chrome_ac():
        for adres in SITELER:
            webbrowser.open_new_tab(adres)
    print(f"{len(SITELER)} sekme açıldı.")
