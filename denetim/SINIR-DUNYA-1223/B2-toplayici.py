# -*- coding: utf-8 -*-
"""B2 ortak toplayici (KASA v2 madde_topla'nin bagimsiz hali). YALNIZ OKUR.

Kullanim (depo kokunden, guncel origin/main'den acilmis worktree'de):
    py -I denetim/SINIR-DUNYA-1223/B2-toplayici.py [cikti.tsv]
Varsayilan cikti: denetim/SINIR-DUNYA-1223/B2-maddeler.tsv (commit'lenmez; her makine kendi uretir).

Evren: data/*.js icindeki "kimlik":"m-..." tasiyan HER nesne (kronoloji, olaylar, kunyeye gomulu
devlet kronolojisi). paket_* uretilmis kopya oldugu icin atlanir. KASA 23.12 olcumu: 34.480 madde.
Kimliksiz madde (bos kimlik, kapi kurali) evrene GIRMEZ: sayisi ayrica basilir; yeni dal maddeleri
kapida kimlik alinca evrene girer.
Ayni kimlik iki yerde gecerse ilk dosya alinir, cift sayisi basilir (kapida 0 olmali).
"""
import csv
import json
import os
import subprocess
import sys

BURA = os.path.dirname(os.path.abspath(__file__))
KOK = os.path.dirname(os.path.dirname(BURA))

NODE = r"""
const fs=require("fs"),path=require("path"),vm=require("vm");
const dir=process.argv[1], out=[], hata=[]; let kimliksiz=0;
for(const f of fs.readdirSync(dir).sort()){
  if(!f.endsWith(".js")||f.startsWith("paket_")) continue;
  const m=fs.readFileSync(path.join(dir,f),"utf8");
  if(!/kimlik["']?\s*:/.test(m)) continue;
  const W={console:{log(){},warn(){},error(){}}}; W.window=W; vm.createContext(W);
  try{vm.runInContext(m,W,{filename:f});}catch(e){hata.push(f+": "+e.message);continue;}
  const gor=new Set();
  const gez=(v,ad,sahip)=>{
    if(!v||typeof v!=="object"||gor.has(v)) return; gor.add(v);
    if("kimlik" in v && "t" in v && !(typeof v.kimlik==="string"&&v.kimlik.startsWith("m-"))) kimliksiz++;
    if(typeof v.kimlik==="string"&&v.kimlik.startsWith("m-"))
      out.push({dosya:"data/"+f,ad,sahip,o:v});
    if(Array.isArray(v)) v.forEach(x=>gez(x,ad,sahip));
    else for(const k of Object.keys(v))
      gez(v[k],ad,(ad==="DEVLETLER"&&k==="kronoloji")?v.id:sahip);
  };
  for(const k of Object.keys(W)) if(k!=="window"&&k!=="console") gez(W[k],k,null);
}
process.stdout.write(JSON.stringify({out,hata,kimliksiz}));
"""

KOLON = ["kimlik", "t", "toprak", "tur", "taraflar", "devlet", "yer_id", "yer", "b", "kaynak_dosya"]


def liste(v):
    if isinstance(v, list):
        return " ".join(str(x) for x in v)
    return "" if v is None else str(v)


def main():
    cikti = sys.argv[1] if len(sys.argv) > 1 else os.path.join(BURA, "B2-maddeler.tsv")
    r = subprocess.run(["node", "-e", NODE, os.path.join(KOK, "data")],
                       capture_output=True, encoding="utf-8", check=True)
    j = json.loads(r.stdout)
    if j["hata"]:
        sys.exit("OLCULEMEDI: okunamayan dosya: %s" % j["hata"])
    gorulen, cift, satir = set(), 0, []
    for x in j["out"]:
        o = x["o"]
        k = o["kimlik"]
        if k in gorulen:
            cift += 1
            continue
        gorulen.add(k)
        toprak = bool(o.get("toprak")) or str(o.get("tur") or "").startswith("toprak") or o.get("tur") == "antlasma"
        devlet = o.get("devlet") or x["sahip"] or ""
        satir.append([k, str(o.get("t") or ""), "1" if toprak else "0", str(o.get("tur") or ""),
                      liste(o.get("taraflar") or o.get("devletler")), liste(devlet), liste(o.get("yer_id")),
                      liste(o.get("yer")), (o.get("b") or "").replace("\t", " ").replace("\n", " "),
                      "%s:%s%s" % (x["dosya"], x["ad"], (":" + x["sahip"]) if x["sahip"] else "")])
    with open(cikti, "w", encoding="utf-8", newline="\n") as f:
        w = csv.writer(f, delimiter="\t", lineterminator="\n")
        w.writerow(KOLON)
        w.writerows(satir)
    print("madde", len(satir), "cift_kimlik", cift, "kimliksiz", j["kimliksiz"], "->", cikti)


if __name__ == "__main__":
    main()
