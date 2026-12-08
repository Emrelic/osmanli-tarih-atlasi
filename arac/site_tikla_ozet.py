# -*- coding: utf-8 -*-
"""site_tikla.mjs çıktısının (denetim/SITE-ELESTIRI-1208/tikla.json) okunur özeti → tikla_ozet.md"""
import json, os, sys
from collections import Counter

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
yol = os.path.join(KOK, "denetim", "SITE-ELESTIRI-1208")
j = json.load(open(os.path.join(yol, "tikla.json"), encoding="utf-8"))
out = ["# Tıklama denetimi — düğme / menü / ayar envanteri", "",
       f"Üretim: `node arac/site_tikla.mjs` ({j['tarih'][:16]}Z, {j['url']}). Gerçek fare olayı (CDP), her profilde temiz depolama.",
       "Durum: ÇALIŞIYOR = tıklamadan sonra görünür durum değişti · ETKİSİZ = 1,5 sn içinde gözlenen değişim yok "
       "(ayarlar çoğu zaman bir sonraki uçuşta etkilidir; bozuk demek değildir) · HATA = istisna ya da console.error · "
       "DENENMEDİ = yan etkili (giriş, forum, sayfayı yeniden yükleyen görünüm seçimi) · ÖRNEKLENMEDİ = aynı aileden 2 öğe denendi.", ""]
for p in j["tum"]:
    s = p["sonuc"]
    say = Counter(x["durum"].split(" ")[0] for x in s)
    out += [f"## {p['profil']} — envanter {p['envanter']} öğe", "", "Sayım: " + " · ".join(f"{k} {v}" for k, v in say.most_common()), "",
            "| durum | öğe | boyut | açan | değişen | olay |", "|---|---|---|---|---|---|"]
    for x in s:
        if x["durum"].split(" ")[0] in ("GÖRÜNMEZ", "ÖRNEKLENMEDİ", "KAPATMA"):
            continue
        ad = (x.get("ad", "") + " " + x.get("etiket", "")).strip().replace("|", "/")[:60]
        out.append(f"| {x['durum'].split(' (')[0]} | {ad} | {x.get('boyut','')} | {(x.get('ust') or '')[:20]} | "
                   f"{','.join(x.get('fark') or [])} | {' ; '.join(x.get('olaylar') or [])[:120].replace('|','/')} |")
    kucuk = [x for x in s if x.get("gorunur") and x["tag"] in ("button", "input", "select") and
             min(int(v) for v in x["boyut"].split("x")) < 24]
    out += ["", f"Görünür ve 24 px'ten küçük kenarlı düğme/girdi: {len(kucuk)} (örnek: " +
            ", ".join((x.get('ad') or x.get('etiket'))[:25] + ' ' + x['boyut'] for x in kucuk[:8]) + ")", ""]
open(os.path.join(yol, "tikla_ozet.md"), "w", encoding="utf-8").write("\n".join(out) + "\n")
print("\n".join(l for l in out if l.startswith(("## ", "Sayım", "Görünür"))))
