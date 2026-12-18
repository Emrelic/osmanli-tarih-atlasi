"""Ortak akıl kapanışı (18.12, HAVVA, Emre'nin yetkisiyle): her nota ortak plan yazısı,
iş/karar bitmişse arşiv. Kullanım: py denetim/ortak_akil_kapanis_1218.py [--kuru]"""
import os, subprocess, sys, tempfile
sys.stdout.reconfigure(encoding="utf-8")
KURU = "--kuru" in sys.argv
PLAN = "Plan: `denetim/ORTAK-AKIL-POSTIT-1218.md`."
BAS = ("**Ortak inceleme (18.12).** Gece açılan 45 not birkaç ortak kökten çıkıyordu; Emre ortak planı kabul etti "
       "ve notları kapatma işini bana verdi. ")
T7 = ("Arşiv \"haritada görüldü\" demek değil: bir sonraki koşudan sonra arşivlenen bütün notların alanı aynı "
      "81 noktalık örneklemeyle yeniden ölçülecek (iş T7); düzelmeyen not yeniden açılır.")
T1 = "Yakındaki benzer taşmalar tek tek değil, bütün sınır hatlarının iki yakasını tarayan işte (T1) toplu ele alınacak."
T6 = "Eklenen noktaların zayıf kaynakları (Vikipedi, belediye sitesi, arama özeti, atlastan devralınan zincir) kaynak teyit turunda (T6) yeniden okunacak."
M = "Motor işi (M): tek tasarım belgesi, tek tam koşu; Opus ile."
D = "Yaslama işi (D): `js/d_katman.js` tek elde, Mac'teki hız işiyle birlikte; Opus ile."

A = {  # arşiv: (kök, ne oldu)
 221: ("modern sınır hatları", "Lihtenştayn hatları ve hat çizimi main'de; koşu gerekmez. 2000'deki bütün komşu çiftleri ayrıca taranıyor (T4)."),
 225: ("dolgu basamakları", "Düzleme kodu main'de (d5509cf97), sonraki koşuda görünür. Yetmezse 1-2 km hücre önerin motor işine (M) alındı. " + M),
 228: ("Selçuklu çelişkisi", "Senin seçtiğin a uygulandı ve main'de (28506781f); harita sonraki koşuda değişir."),
 234: ("kenar çizimi", "İğne düzeltmesi main'de. #233 ve #237'nin düzeltmeleriyle aynı aşamada; üçü birlikte başka tarihlerde de sınanacak."),
 237: ("kenar çizimi", "Delik/şerit eleme main'de. #233 ve #234'ün düzeltmeleriyle birlikte başka tarihlerde de sınanacak."),
 242: ("nokta eksikliği", "Dört yerleşim main'de. " + T1 + " " + T6),
 248: ("nokta eksikliği", "Aricia düzeltmesi main'de; sonraki koşuda görünür."),
 251: ("nokta eksikliği", "Süveyde ve Der'â main'de. Ürdün hattına oturmama yaslama işine (D) alındı. " + D),
 254: ("modern sınır hatları", "Türkiye–Gürcistan hattı main'de. Hattı atlatan 5 km eşiği başka çiftleri de atlamış olabilir: 2000'deki bütün komşu çiftleri taranıyor (T4); Türkiye–Nahçıvan bunun içinde."),
 256: ("nokta eksikliği", "Sekiz köy main'de. Tanınmayan devletlerin gösterimi #260'ta ele alınıyor."),
 258: ("tanınmayan devlet", "Gudermes, Urus-Martan ve açıklama main'de. Gösterim kararı #260'ta. " + T6),
 259: ("nokta eksikliği", "Yedi yerleşim main'de. " + T1 + " " + T6),
 262: ("sahipsiz nokta", "Dört çöl noktası main'de. " + T6),
 263: ("nokta eksikliği", "Altı nokta main'de. " + T1),
 264: ("sahipsiz nokta", "Meymene zinciri main'de. " + T6),
 266: ("nokta eksikliği", "Żywiec ve Žilina main'de. 2000'de \"Polonya II. Cumhuriyet\" adının çıkması ortak bir ad hatası (K6), ayrı düzeltiliyor. " + T6),
 268: ("modern sınır hatları", "Fas–Cezayir hattı main'de. Renk oturmasının yavaşlığı yaslama işinde (D)."),
 269: ("nokta eksikliği + yaslama", "Longwy ve üçlü nokta main'de. Belçika renginin üçlü noktanın doğusunda kesilmemesi #267'deki kusurla aynı; #267 düzeltmesi yalnız Karpat'a sabitlendiği için genelleştirilecek (D). " + D),
 270: ("nokta eksikliği", "Prüm, Neuerburg, Vianden main'de. " + T1 + " " + T6),
 271: ("nokta eksikliği", "Goes ve Bergen op Zoom main'de. " + T1 + " " + T6),
 272: ("nokta eksikliği", "Emden, Leer, Delfzijl, Winschoten main'de. Aurich/Oldenburg/Emsland boşluğu T1'de. " + T6),
 273: ("nokta eksikliği", "Emden, Borkum, Norderney main'de. " + T6),
 274: ("nokta eksikliği", "Niebüll ve Padborg main'de. Husum/Schleswig T1'de. " + T6),
 275: ("nokta eksikliği", "Yedi Alman şehri main'de. " + T6),
 276: ("nokta eksikliği", "Suwałki ve Marijampolė main'de. Kaliningrad güneyi ve Belarus–Polonya hattı T1'de."),
 277: ("nokta eksikliği", "Visaginas ve Braslaw main'de. " + T1 + " " + T6),
 279: ("nokta eksikliği", "Võru main'de; Valga/Valka T1'de. " + T6),
 278: ("doğru bulundu", "Finnmark'taki Norveç toprağı gerçek. Kirkenes/Pasvik noktası T1'de."),
 233: ("kenar çizimi + dolgu kıymıkları", "Düz çizgi düzeltmesi main'de. Kıymık boşluklar için önerilen a kabul edildi: motor işine (M) alındı. " + M),
 236: ("motor: kopuk parçalar", "Önerilen a kabul edildi: hattın yanlış yakasında kalan kopuk parçalar motorda kesilecek (M). " + M),
 244: ("motor: şeritler", "Önerilen a kabul edildi: şeritleri üreten adım motorda bulunacak (M). " + M),
 246: ("motor: dolgu kuralları", "Önerilen a kabul edildi: MÖ'de 100 km sınırı yalnız deniz şeridinde kalır; senin 5 kuralın MÖ'de de geçerli. Kurallar motor işinde (M). " + M),
 253: ("ölü nokta deliği", "Önerilen a kabul edildi (ortak ilke): ömrü biten noktanın toprağı motorda komşulara geçecek (M). İsrail–Lübnan hattı eksiği T4'te. " + M),
 265: ("ölü nokta deliği", "Önerilen a kabul edildi (ortak ilke): ömrü biten noktanın toprağı motorda komşulara geçecek (M). Motor değişince bu nottaki geçici \"boşluk beyanı\" dönemleri geri alınacak; Kunduz ve Bagram gerçek zincirleriyle yazılacak. " + M),
 223: ("motor şeritleri + son gün", "Son gün düzeltmesi main'de. Şeritler için önerilen a kabul edildi (M); renk oturmasının yavaşlığı D'de. " + M),
 250: ("yaslama", "Ters hat düzeltmesi main'de. Önerilen a kabul edildi: kesin modern sınırda renk boş çölde de hatta kadar uzanacak (D). " + D),
 252: ("sahipsiz nokta", "Hamâd main'de. Ortak ilke: öteki sahipsiz çöl noktaları kaynakla modern devletine yazılır; kesin hattı olan sınırda renk hatta uzanır (D). " + D),
 255: ("nokta eksikliği", "Svaneti noktaları main'de. Ortak ilke: deliği kaynaksız otomatik boyama yok (önerin b); ölü nokta deliği motorda (M), gerçek eksik yer kaynakla eklenir; `arac/delik_olc.py` T1'in parçası."),
 218: ("nokta eksikliği", "Önerilen a kabul edildi: eksik noktaları koşudan önce bulan tarama yazılıyor (T1)."),
 238: ("nokta eksikliği", "Önerilen a kabul edildi: Karpat sırtının iki yanına kaynaklı noktalar T1 listesinden eklenecek."),
 261: ("nokta eksikliği", "Önerilen a kabul edildi: koridora üç yardımcı nokta + 23 Ocak 1932 Tahran Antlaşması maddesi T1 listesinden eklenecek."),
 222: ("modern sınır", "Kanada–ABD hattı veride ve çiziliyor. Renk boşlukları T1 taramasında ölçülecek; 2000 için kalan delik varsa yeni not gerekmeden ele alınır."),
 257: ("nokta eksikliği", "Zakatala, Lagodehi, Hunzah, Tlyarata main'de. " + T1 + " " + T6),
 267: ("yaslama", "Üçlü sınır düzeltmesi main'de ama yalnız Karpat kutusuna sabitlenmiş. Aynı kusur #269'da Belçika–Fransa–Lüksemburg üçlü noktasında da var; düzeltme bütün üçlü noktalara genelleştirilecek (D). Birleştirilmemiş `postit-267` ve `postit-267b` dalları Mac'teki hız işiyle çakıştığı için kapıdan geçirilmeyecek. " + D),
 208: ("sahipsiz bölge", "Senin seçtiğin a (çevresi tek devletle çevrili boşluk yaklaşık o devlet) motor işine (M) alındı. " + M),
}
B = {  # açık kalanlar
 260: ("arastiriliyor", "Ölçüt kabul edildi: fiilî denetim + BM üyesi değil + BM üyelerinin yarısından azı tanıyor (1945 sonrası). "
       "Gösterim için önerilen a seçildi: kendi rengi, üstünde hukukî devletin renginde noktalar, kesikli kenar. "
       "Uygulanınca (KKTC, Çeçenistan, Dağlık Karabağ, Güney Osetya, Abhazya, Transdinyester) bu nota yazılır; not o zamana dek açık."),
 229: ("arastiriliyor", "Senin seçtiğin a (Erzincan, Kemah, Kelkit 1071'den yaklaşık Mengücüklü) henüz uygulanmadı; notun eski sahibi bitirmedi. Ortak iş listesine alındı, uygulanınca buraya yazılır."),
 239: ("arastiriliyor", "Bu not henüz işlenmedi. Fransa–Almanya–İsviçre 1923 bozukluğu, 1923 sınır taramasına (T1) ve yaslama işine (D) alındı; sonuç buraya yazılır."),
 245: ("arastiriliyor", "Bu not henüz işlenmedi. ABD'deki boşluklar, nokta eksikliği / sahipsiz nokta taramasına (T1) alındı; sonuç buraya yazılır."),
 249: ("arastiriliyor", "Bu not henüz işlenmedi. Ürdün renginin hatta dayanmaması yaslama işine (D) alındı (aynı kök: #250, #251); sonuç buraya yazılır."),
}


def yaz(no, metin, durum=None):
    with tempfile.NamedTemporaryFile("w", encoding="utf-8", suffix=".md", delete=False) as f:
        f.write(metin)
    kmt = ["py", "arac/not.py", "yanit", str(no), "--dosya", f.name, "--kim", "havva-ortak"]
    if durum:
        kmt += ["--durum", durum]
    if KURU:
        print("KURU", no, durum, metin[:90].replace("\n", " "))
        return True
    r = subprocess.run(kmt, capture_output=True, text=True, encoding="utf-8", errors="replace")
    os.unlink(f.name)
    print(no, (r.stdout + r.stderr).strip().splitlines()[-1:] if (r.stdout + r.stderr).strip() else "")
    return r.returncode == 0


YALNIZ = {int(x) for x in sys.argv[1:] if x.isdigit()}
if YALNIZ:
    A = {k: v for k, v in A.items() if k in YALNIZ}
    B = {k: v for k, v in B.items() if k in YALNIZ}
tsv = ["no\tkok\tdurum"]
for no, (kok, ne) in A.items():
    m = BAS + f"Bu notun kökü: **{kok}**.\n\n**Ne oldu:** {ne}\n\n{T7}\n\n{PLAN}\n\n---\n**ÖZET**\n- **Senden beklenen:** Yok.\n- **Bilgi:** Not arşive alındı; takibi T7'de."
    if yaz(no, m) and not KURU:
        r = subprocess.run(["py", "arac/not.py", "arsivle", str(no)], capture_output=True, text=True, encoding="utf-8")
        print("  ", r.stdout.strip() or r.stderr.strip()[-200:])
    tsv.append(f"{no}\t{kok}\tarsiv-T7")
for no, (durum, ne) in B.items():
    m = BAS + f"\n\n{ne}\n\n{PLAN}\n\n---\n**ÖZET**\n- **Senden beklenen:** Yok.\n- **Bilgi:** Not açık kalıyor; iş sürüyor."
    yaz(no, m, durum)
    tsv.append(f"{no}\t-\tacik-{durum}")
open("denetim/ortak-akil-1218-kapanis.tsv", "w", encoding="utf-8").write("\n".join(tsv) + "\n")
