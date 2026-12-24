import json, sys, collections
r = json.load(open(sys.argv[1], encoding='utf8'))
out = []
w = out.append
w('# KİŞİ KART KUYRUĞU (komutan · hanedan · ikinci kişi) — 23 Aralık 2026')
w('')
w('Yalnız kuyruk; **kart yazılmadı, kaynak okunmadı** (modelsiz betik; adaylar el yazması ad listesi + kronoloji/dizin taraması).')
w('Ölçüm: Mac, bu worktree (origin/main tabanı). Taranan: 10613 kronoloji maddesi (data/olaylar*.js, kronoloji*.js, kaynakli*.js), 238 mevcut ek okuma kartı başlığı, 893 kişi dizin kaydı.')
w('Adaylar: ad kalıbı kronoloji `b:` (başlık) ve `d:` (ilk 400 harf) ile `kisiler:` alanında aranır; **`b` = adın madde başlığında geçtiği sayı, `n` = toplam eşleşme**. Eşleşme kabadır (ad çakışması, ör. Lee/Pitt/Han): kart yazılırken bağ maddesi okunup doğrulanır.')
w('Bağ biçimi: `kimlik|gün|madde başlığı` (önem sırasıyla en çok 4). Gün `YYYY-MM-DD` değilse madde yıl/ay hassasiyetlidir: karta o gün aynen yazılmaz.')
w('Kart türü: ek okuma `tur:"kimdir"` (mevcut). Hanedan kartı da `kimdir` (ya da `kavram`) olarak açılır; tür kararı yazım oturumunda. Kart başına TEK CİDDİ AKADEMİK KAYNAK (CLAUDE.md 22.12): Osmanlı/İslâm → TDV/İSAM; Avrupa → Treccani, HLS, ODNB/DBF/NDB-ADB, Cambridge hakemli; Çin/Japon → Cambridge History / hakemli; Iranica 403 verirse engel aşılmaz, kart "kaynak okunamadı"ya yazılır. Vikipedi/forum/blog/YZ kaynak olamaz.')
w('Öncelik 1 = dünya tarihinde belirleyici ve kronolojide madde başlığında geçen · 2 = önemli, bağ var · 3 = ikincil / tek bağ. `kart` = başlığında ad geçen mevcut ek okuma kartı sayısı (kaba; >0 ise önce o kart okunur, mükerrer açılmaz).')
w('')


def tablo(baslik, liste, ek=''):
    w('## ' + baslik)
    if ek:
        w(ek)
    sira = 0
    cnt = collections.Counter(x['pr'] for x in liste)
    w('')
    w('Aday %d · öncelik 1/2/3 = %d/%d/%d' % (len(liste), cnt[1], cnt[2], cnt[3]))
    w('')
    w('| # | Aday | Ö | b | n | kart | Bağlanacak maddeler (kimlik\\|gün\\|başlık) |')
    w('|---|---|---|---|---|---|---|')
    for x in liste:
        sira += 1
        w('| %d | %s | %d | %d | %d | %d | %s |' % (sira, x['ad'].replace('|', '/'), x['pr'], x['nb'], x['n'], x['kart'], x['bag'].replace('|', '\\|')))
    w('')


tablo('1. HANEDANLAR (ek okuma: hanedan kartı)', sorted(r['hanedan'], key=lambda x: (x['pr'], -x['nb'], -x['n'])))
tablo('2. BÜYÜK KOMUTANLAR (kişi kartı)', sorted(r['komutan'], key=lambda x: (x['pr'], -x['nb'], -x['n'])))
tablo('3. SADRAZAM / İKİNCİ KİŞİ — yabancı ülkeler (kraldan sonra gelen: vezir, başbakan, kardinal-başbakan, hâcib, mayor of palace…)', sorted(r['yab2'], key=lambda x: (x['pr'], -x['nb'], -x['n'])), 'Not: aynı bölümde bazı modern başbakanlar/dışişleri de var; "ikinci kişi" tanımı sınır vakalarında yazım oturumuna bırakıldı.')

# dizin: Osmanlı sadrazam/vezir-pasa + dizindeki komutan/denizci/hanedan
tt = collections.defaultdict(list)
for tur, x in r['dizin']:
    tt[tur].append(x)
for tur, bas in (('sadrazam', '4. OSMANLI SADRAZAMLARI (data/kisiler*.js dizini)'), ('vezir-pasa', '5. VEZİR/PAŞA (dizin)'), ('komutan', '6. DİZİNDE KAYITLI KOMUTANLAR (Osmanlı)'), ('yabanci-komutan', '7. DİZİNDE KAYITLI YABANCI KOMUTANLAR'), ('denizci', '8. DİZİNDE KAYITLI DENİZCİLER'), ('hanedan', '9. DİZİNDE KAYITLI HANEDAN')):
    l = sorted([x for x in tt[tur] if x['n'] > 0], key=lambda x: (x['pr'], -x['nb'], -x['n']))
    sifir = [x['ad'] for x in tt[tur] if x['n'] == 0]
    tablo(bas, l)
    if sifir:
        w('Kronolojide adı geçmeyen (ölçüm: 0 eşleşme; kart yalnız Emre isterse): ' + '; '.join(sifir[:40]) + ('…' if len(sifir) > 40 else ''))
        w('')
w('## KAYNAK OKUNAMADI / BORÇ')
w('Bu dosya kaynak okumaz; "kaynak okunamadı" listesi kart yazımı sırasında buraya eklenir. Henüz boş.')
open(sys.argv[2], 'w', encoding='utf8').write('\n'.join(out) + '\n')
print(len(out))
