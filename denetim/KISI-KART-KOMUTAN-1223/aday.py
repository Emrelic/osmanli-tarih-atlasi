import re, glob, json, sys, os, collections

# ---------- olaylar ----------
olay = []
for f in sorted(glob.glob('data/olaylar*.js') + glob.glob('data/kronoloji*.js') + glob.glob('data/kaynakli*.js')):
    s = open(f, encoding='utf8').read()
    parts = s.split('kimlik:"')[1:]
    for p in parts:
        kid = p.split('"', 1)[0]
        g = lambda k: (re.search(r'[ ,{]' + k + r':"((?:[^"\\]|\\.)*)"', p) or [None, ''])[1]
        t = g('t'); b = g('b'); d = g('d')
        m = re.search(r'onem:(\d)', p); on = int(m.group(1)) if m else 0
        m = re.search(r'kisiler:\s*\[([^\]]*)\]', p); ks = m.group(1) if m else ''
        if t and b:
            olay.append((kid, t, b, d, on, ks, os.path.basename(f)))
print('olay', len(olay), file=sys.stderr)

# ---------- mevcut ek okuma kartlari ----------
kart = []
for f in glob.glob('data/ekokuma*.js'):
    s = open(f, encoding='utf8').read()
    for m in re.finditer(r'"baslik":"((?:[^"\\]|\\.)*)"', s):
        kart.append((m.group(1), f))
print('kart', len(kart), file=sys.stderr)

# ---------- kisiler dizini ----------
dizin = []
for f in glob.glob('data/kisiler*.js'):
    s = open(f, encoding='utf8').read()
    for m in re.finditer(r'\{\s*"?id"?:\s*"([^"]+)",\s*"?tur"?:\s*"([^"]+)",\s*"?ad"?:\s*"((?:[^"\\]|\\.)*)"', s):
        dizin.append((m.group(1), m.group(2), m.group(3)))
print('dizin', len(dizin), file=sys.stderr)


def isim_re(ad):
    ad = re.sub(r'\([^)]*\)', '', ad).strip()
    ad = re.sub(r'\s+', ' ', ad)
    return ad


def ara(rx):
    r = re.compile(rx, re.I)
    hit = [o for o in olay if r.search(o[2]) or r.search(o[3][:400]) or r.search(o[5])]
    bhit = [o for o in hit if r.search(o[2]) or r.search(o[5])]
    return hit, bhit


def kartsay(rx):
    r = re.compile(rx, re.I)
    return sum(1 for k in kart if r.search(k[0]))


def temiz(x):
    return x.replace('|', '/')


def satir(sira, ad, pr, dz, rx, rolnot=''):
    hit, bhit = ara(rx)
    if not hit:
        return None
    sec = sorted(bhit or hit, key=lambda o: (-o[4], o[1]))[:4]
    bag = '; '.join('%s|%s|%s' % (o[0], o[1][:10], temiz(o[2])[:48]) for o in sec)
    return dict(ad=ad, pr=pr, dz=dz, n=len(hit), nb=len(bhit), kart=kartsay(rx), bag=bag,
                mx=max(o[4] for o in hit))


def oncelik(n, nb, mx):
    if nb >= 6 or (nb >= 3 and mx >= 4):
        return 1
    if nb >= 2 or n >= 5:
        return 2
    return 3


# ---------- kurulu liste: (grup, ad, regex, pr veya None) ----------
KOMUTAN = [
    ('Büyük İskender', r'Büyük İskender|Iskender|İskender', 1), ('Hannibal', r'Hannibal', 1), ('Jül Sezar', r'Sezar|Caesar', 1),
    ('Scipio Africanus', r'Scipio', 1), ('Pompeius', r'Pompey|Pompeius', 2), ('Marcus Antonius', r'Antonius|Mark Antony', 2),
    ('Belisarios', r'Belisar', 1), ('Narses', r'Narses', 2), ('Aetius', r'Aetius', 2), ('Stilicho', r'Stilicho', 3),
    ('Attila', r'Attila', 1), ('Cengiz Han', r'Cengiz Han|Çingiz', 1), ('Subutay', r'Subutay|Sübetey|Subedei', 1),
    ('Batu Han', r'Batu Han|\bBatu\b', 2), ('Hülagü', r'Hülagü|Hülâgû|Hulagu', 1), ('Timur', r'\bTimur\b|Timurlenk|Emir Timur', 1),
    ('Selahaddin Eyyubi', r'Selahaddin|Salahaddin|Selâhaddin', 1), ('Baybars', r'Baybars', 1), ('Kutuz', r'Kutuz', 2),
    ('Halid bin Velid', r'Halid b|Hâlid b', 1), ('Amr bin As', r'Amr b', 2), ('Sa\'d bin Ebi Vakkas', r'Vakkas|Vakkâs', 2),
    ('Tarık bin Ziyad', r'Tarık b|Târık b', 1), ('Musa bin Nusayr', r'Mûsâ b\. Nusayr|Musa b\. Nusayr|Musa bin Nusayr', 2),
    ('Ebu Müslim Horasani', r'Ebû Müslim|Ebu Müslim', 2), ('Alp Arslan', r'Alp Arslan', 1), ('Kılıç Arslan', r'Kılıç Arslan|Kılıçarslan', 2),
    ('Çaka Bey', r'Çaka', 2), ('Timurtaş / Bohemund', r'Bohemund|Bohemond', 2), ('Godefroy de Bouillon', r'Godefroy|Gottfried', 2),
    ('Enrico Dandolo', r'Dandolo', 2), ('Andrea Doria', r'Andrea Doria', 1), ('Hayreddin Barbaros', r'Barbaros', 1),
    ('Turgut Reis', r'Turgut Reis|Dragut', 1), ('Piyale Paşa', r'Piyale', 2), ('Kemal Reis', r'Kemal Reis', 3), ('Oruç Reis', r'Oruç Reis|Oruç', 2),
    ('Piri Reis', r'Piri Reis', 2), ('Uluç Ali (Kılıç Ali Paşa)', r'Uluç|Kılıç Ali', 2), ('Don Juan de Austria', r'Don Juan|Juan de Austria', 1),
    ('Hernán Cortés', r'Cortés|Cortes', 1), ('Francisco Pizarro', r'Pizarro', 1), ('Gonzalo de Córdoba', r'Gonzalo|Gran Capitán', 2),
    ('Alba Dükü', r'Alba Dük|Duque de Alba|Alba\b', 2), ('Alessandro Farnese', r'Farnese', 2), ('Spinola', r'Spinola', 3),
    ('Maurits van Oranje', r'Maurits|Maurice of Nassau', 2), ('Piet Hein', r'Piet Hein', 3), ('Michiel de Ruyter', r'Ruyter', 2),
    ('Gustav II Adolf', r'II\. Gustav Adolf|Gustav Adolf|Gustavus Adolphus', 1), ('Wallenstein', r'Wallenstein', 1), ('Tilly', r'\bTilly\b', 2),
    ('Torstensson', r'Torstensson', 3), ('Condé (Büyük Condé)', r'Cond[ée]', 2), ('Turenne', r'Turenne', 1), ('Vauban', r'Vauban', 2),
    ('Villars', r'Villars', 3), ('Maurice de Saxe', r'Maurice de Saxe|Saksonya Mareşali|Marshal Saxe', 2),
    ('Marlborough Dükü', r'Marlborough', 1), ('Savoyalı Eugen', r'Savoyalı Eugen|Prinz Eugen|Eugen von Savoyen|Prens Eugen', 1),
    ('Montecuccoli', r'Montecuccoli|Montecuccoli', 2), ('Turenne-Montecuccoli', r'zzzzzz', 3),
    ('Napolyon Bonapart', r'Napolyon I\b|Napolyon Bonapart|Napoléon Bonaparte|Napolyon\b', 1), ('Wellington Dükü', r'Wellington', 1),
    ('Nelson', r'Nelson', 1), ('Kutuzov', r'Kutuzov', 1), ('Bagration', r'Bagration', 3), ('Suvorov', r'Suvorov|Suvorof', 1),
    ('Rumyantsev', r'Rumyantsev|Rumyantsov', 2), ('Potemkin', r'Potemkin', 2), ('Ushakov', r'Ushakov|Uşakov', 3), ('Orlov', r'Orlov', 3),
    ('Blücher', r'Blücher|Blucher', 2), ('Schwarzenberg', r'Schwarzenberg', 3), ('Radetzky', r'Radetzky', 2),
    ('Arşidük Karl', r'Arşidük Karl|Erzherzog Karl|Archduke Charles', 2), ('Moltke', r'Moltke', 1), ('Hindenburg', r'Hindenburg', 1),
    ('Ludendorff', r'Ludendorff', 1), ('Garibaldi', r'Garibaldi', 1), ('Robert E. Lee', r'Robert E\. Lee|\bLee\b', 1), ('Ulysses Grant', r'Grant\b', 2),
    ('George Washington', r'Washington', 1), ('Simón Bolívar', r'Bolívar|Bolivar', 1), ('San Martín', r'San Mart[ií]n', 1), ('Sucre', r'\bSucre\b', 2),
    ('Rommel', r'Rommel', 1), ('Zhukov', r'Zhukov|Jukov|Zhukof', 1), ('Montgomery', r'Montgomery', 1), ('Eisenhower', r'Eisenhower', 1),
    ('Patton', r'Patton', 2), ('MacArthur', r'MacArthur', 1), ('Manstein', r'Manstein', 3), ('Guderian', r'Guderian', 3),
    ('Yi Sun-sin', r'Yi Sun|Yi Sunsin', 1), ('Toyotomi Hideyoshi', r'Hideyoshi', 1), ('Oda Nobunaga', r'Nobunaga', 1),
    ('Tokugawa Ieyasu', r'Ieyasu', 1), ('Minamoto no Yoritomo', r'Yoritomo', 2), ('Minamoto no Yoshitsune', r'Yoshitsune', 3),
    ('Zhuge Liang', r'Zhuge|Zhugeliang', 3), ('Cao Cao', r'Cao Cao', 2), ('Yue Fei', r'Yue Fei', 3), ('Hung-wu/Zhu Yuanzhang', r'Zhu Yuanzhang', 3),
    ('Zheng Chenggong (Koxinga)', r'Koxinga|Zheng Chenggong', 2), ('Zheng He', r'Zheng He', 2), ('Çaka/Shivaji', r'Shivaji|Şivaji', 2),
    ('Hyder Ali', r'Haydar Ali|Hyder Ali', 3), ('Tipu Sultan', r'Tipu', 2), ('Robert Clive', r'Clive', 2),
    ('Hunyadi János', r'Hunyadi|Hunyadi János|Hunyadi Janos', 1), ('Skanderbeg', r'Skanderbeg|İskender Bey|Iskender Bey|Kastrioti', 1),
    ('Vlad Dracula', r'Vlad|Kazıklı', 1), ('Stefan cel Mare', r'Ştefan|Stefan cel Mare|Büyük Ştefan|Bogdan', 2),
    ('Mihai Viteazul', r'Mihai Viteazul|Mihail|Mihai', 2), ('Jan Zamoyski', r'Zamoyski', 3), ('Hetman Żółkiewski', r'Żółkiewski|Zolkiewski', 3),
    ('Stefan Czarniecki', r'Czarniecki', 3), ('Karadorđe', r'Karadorđe|Karadjordje|Karadorde|Karayorgi', 2), ('Miloš Obrenović', r'Miloš|Milos Obrenovi', 2),
    ('Knez Lazar', r'Knez Lazar|Lazar Hrebeljanović|Prens Lazar', 2), ('Miloš Obilić', r'Obilić|Obilic', 3), ('Marko Kraljević', r'Marko Kralj', 3),
    ('Ahmed Cezzar', r'Cezzar', 3), ('Mısır: Mehmed Ali / İbrahim Paşa', r'İbrahim Paşa \(Mısır|Mısırlı İbrahim|Kavalalı', 2),
    ('Evrenos Bey', r'Evrenos', 2), ('Gazi Osman Paşa', r'Gazi Osman Paşa|Osman Nuri Paşa', 1), ('Mustafa Kemal Atatürk', r'Mustafa Kemal', 1),
    ('İsmet İnönü', r'İsmet Paşa|İnönü', 2), ('Fevzi Çakmak', r'Fevzi', 2), ('Enver Paşa', r'Enver Paşa', 1), ('Cemal Paşa', r'Cemal Paşa', 2),
    ('Liman von Sanders', r'Liman von Sanders|Liman', 2), ('Mahmud Şevket Paşa', r'Mahmud Şevket', 2), ('Colmar von der Goltz', r'Goltz', 3),
    ('Hasan Tahsin / Nizip Moltke', r'zzzzzz2', 3), ('Yıldırım Bayezid kumandanı Timurtaş', r'Timurtaş', 3), ('Hacı İlbey / Lala Şahin', r'Lala Şahin', 3),
    ('Gedik Ahmed Paşa', r'Gedik Ahmed', 2), ('Mihaloğlu Ali Bey', r'Mihaloğlu', 3), ('Malkoçoğlu', r'Malkoçoğlu', 3), ('Sinan Paşa (Yemen/Tunus)', r'Koca Sinan|Sinan Paşa', 2),
    ('Lala Mustafa Paşa', r'Lala Mustafa', 1), ('Kara Mustafa Paşa', r'Kara Mustafa', 1), ('Hadım Sinan / Hersekzade', r'Hersekzade|Hadım Sinan', 3),
    ('Nikephoros Phokas', r'Nikephoros Phokas|Nikiforos Fokas|Nikephoros II', 1), ('Ioannes Kourkouas', r'Kourkouas', 2), ('Basileios II Bulgaroktonos', r'zzzzzz3', 3),
    ('Georgios Maniakes', r'Maniakes', 2), ('Aleksios Komnenos komutanı', r'zzzzzz4', 3), ('Leonidas', r'Leonidas', 1), ('Themistokles', r'Themistokles|Themistocles', 1),
    ('Miltiades', r'Miltiades|Miltiyades', 2), ('Epameinondas', r'Epameinondas', 2), ('Pyrrhos', r'Pyrrhos|Pyrrhus', 2), ('Xenophon', r'Xenophon', 3),
    ('Marius', r'\bMarius\b', 2), ('Sulla', r'\bSulla\b', 2), ('Agrippa', r'Agrippa', 3), ('Germanicus', r'Germanicus', 3), ('Arminius', r'Arminius|Hermann', 2),
    ('Vercingetorix', r'Vercingetorix', 2), ('Spartacus', r'Spartacus|Spartakus', 2), ('Boudicca', r'Boudicca|Boadicea', 3),
    ('Charles Martel', r'Charles Martel|Karl Martell|Charles Martell', 1), ('El Cid', r'El Cid|Cid Campeador|Rodrigo Díaz', 2), ('Jeanne d\'Arc', r'Jeanne d.Arc|Jan Dark|Jeanne d’Arc', 1),
    ('Bertrand du Guesclin', r'Guesclin', 3), ('Alessandro Volta (komutan değil)', r'zzzzzz5', 3), ('Tokhtamysh/Edigü', r'Edigü|Idiku|Toktamış', 2),
    ('Mamai', r'\bMamay\b|Mamai', 2), ('Dmitri Donskoy', r'Donskoy|Dmitri Donskoy', 2), ('Alexander Nevsky', r'Nevski|Nevsky', 2),
    ('Jan Žižka', r'Žižka|Zizka|Jan Hus komutan', 2), ('Janos Zrinyi / Nikola Zrinski', r'Zrínyi|Zrinski|Zrinyi', 2), ('Piotr Skarga yok', r'zzzzzz6', 3),
]

SADRAZAM_YAB = [
    ('Kardinal Richelieu', r'Richelieu', 1), ('Kardinal Mazarin', r'Mazarin', 1), ('Colbert', r'Colbert', 1), ('Sully Dükü', r'\bSully\b', 3),
    ('Kardinal Fleury', r'Fleury', 2), ('Necker', r'\bNecker\b', 3), ('Talleyrand', r'Talleyrand', 1), ('Fouché', r'Fouch[ée]', 3),
    ('Metternich', r'Metternich', 1), ('Kaunitz', r'Kaunitz', 2), ('Bismarck', r'Bismarck', 1), ('Hardenberg', r'Hardenberg', 3),
    ('Thomas Cromwell', r'Thomas Cromwell', 1), ('Kardinal Wolsey', r'Wolsey', 2), ('William Cecil (Burghley)', r'Burghley|William Cecil', 2),
    ('Robert Walpole', r'Walpole', 1), ('William Pitt (Yaşlı)', r'Pitt', 1), ('Disraeli', r'Disraeli', 1), ('Gladstone', r'Gladstone', 1),
    ('Castlereagh', r'Castlereagh', 2), ('Canning', r'\bCanning\b', 3), ('Palmerston', r'Palmerston', 2), ('Lord Salisbury', r'Salisbury', 3),
    ('Olivares Kontu-Dükü', r'Olivares', 1), ('Kardinal Cisneros', r'Cisneros', 2), ('Lerma Dükü', r'Lerma', 3), ('Pombal Markisi', r'Pombal', 2),
    ('Godoy', r'Godoy', 3), ('Oxenstierna', r'Oxenstierna|Oxenstjerna', 1), ('Struensee', r'Struensee', 3), ('Cavour', r'Cavour', 1),
    ('Kardinal Granvelle', r'Granvelle', 3), ('Oldenbarnevelt', r'Oldenbarnevelt', 2), ('Johan de Witt', r'de Witt', 2),
    ('Yaroslav / Boris Godunov', r'Godunov', 2), ('Menshikov', r'Menshikov|Menşikov', 3), ('Speransky', r'Speransk', 3), ('Witte', r'\bWitte\b', 2), ('Stolypin', r'Stolypin', 2),
    ('Pyotr Stolypin dışı: Nesselrode', r'Nesselrode', 3), ('Gorchakov', r'Gorchakov|Gorçakov|Gorchakof', 2),
    ('Wang Anshi', r'Wang Anshi', 3), ('Zhang Juzheng', r'Zhang Juzheng', 3), ('Li Hongzhang', r'Li Hongzhang|Li Hung-chang', 2), ('Zeng Guofan', r'Zeng Guofan', 3),
    ('Hanedan: Tokugawa şogunluk: Hotta', r'zzzz', 3), ('Fujiwara no Michinaga', r'Michinaga', 3), ('Ito Hirobumi', r'It[oō] Hirobumi|Ito Hirobumi', 2),
    ('Nizamülmülk', r'Nizamülmülk|Nizâmülmülk', 1), ('Bermekiler (Halid b. Bermek, Cafer)', r'Bermek', 2), ('İbn Hubeyra / Fazl b. Sehl', r'Fazl b|Fadl', 3),
    ('Ahmed b. Tolun', r'zzzzz', 3), ('Cevher es-Sıkıllı', r'Cevher|Cawhar|Jawhar', 3), ('Bedr el-Cemali', r'Bedr', 2), ('Ibn Hamdun / El-Mansur (Hacip)', r'Almanzor|Mansûr b\. Ebû Âmir|İbn Ebi Amir|el-Mansur', 1),
    ('Rașid ed-Din', r'Reşîdüddin|Reşidüddin|Reşid ed-Din', 2), ('Kardinal Giulio Albornoz', r'Albornoz', 3), ('Cola di Rienzo', r'Rienzo', 3),
    ('Ervan: Ebu Hafs / Kuveylî', r'zzz', 3), ('Mayor of the Palace: Pepin of Herstal', r'Herstal|Pippin|Pepin', 1), ('Ebroin', r'Ebroin', 3),
    ('Kardinal Hugo / Suger', r'\bSuger\b', 3), ('Hubert de Burgh', r'Hubert de Burgh', 3), ('Simon de Montfort', r'Montfort', 2),
    ('Saksonya: Gaius Maecenas', r'Maecenas', 3), ('Sejanus', r'Sejanus', 3), ('Seneca', r'\bSeneca\b', 3), ('Burrus', r'\bBurrus\b', 3),
    ('Pericles', r'Perikles|Pericles', 1), ('Aristeides', r'Aristeides', 3), ('Sulla dışı Cicero', r'Cicero|Çiçero', 3),
    ('Maecenas dışı: Agrippa/Octavianus', r'zzzzzzz', 3), ('Rim: Stilicho dışı Ricimer', r'Ricimer', 3), ('Cassiodorus', r'Cassiodor', 3),
    ('Manuel Palaiologos Kantakouzenos', r'Kantakouzenos|Kantakuzenos', 2), ('Alexios Apokaukos', r'Apokaukos', 3), ('Nikephoros Ouranos', r'Ouranos', 3),
    ('Photios', r'Photios|Fotios', 3), ('Basil Lekapenos', r'Lekapenos|Basileios Lekapenos', 2), ('Eunuch Eutropius', r'Eutropius|Eutropios', 3),
    ('Ministre: Louvois', r'Louvois', 3), ('Turgot', r'Turgot', 3), ('Guizot', r'Guizot', 2), ('Thiers', r'\bThiers\b', 2), ('Clemenceau', r'Clemenceau', 1),
    ('Poincaré', r'Poincar[ée]', 3), ('Léon Blum', r'Blum', 3), ('Giolitti', r'Giolitti', 2), ('Crispi', r'Crispi', 3), ('Mussolini (Duce)', r'Mussolini', 1),
    ('Lloyd George', r'Lloyd George', 1), ('Churchill', r'Churchill', 1), ('Chamberlain', r'Chamberlain', 2), ('Asquith', r'Asquith', 3), ('Stalin', r'Stalin', 1),
    ('Molotov', r'Molotov', 3), ('Beria', r'\bBeria\b', 3), ('Zhou Enlai', r'Zhou Enlai|Çu Enlay', 2), ('Nehru', r'Nehru', 2),
]

HANEDAN = [
    ('Osmanlı Hanedanı', r'Osmanlı Hanedan', 1), ('Habsburg Hanedanı', r'Habsburg', 1), ('Romanov', r'Romanov', 1), ('Rurikoğulları', r'Rurik', 1),
    ('Capet / Valois / Bourbon', r'Capet|Valois|Bourbon', 1), ('Tudor', r'Tudor', 1), ('Plantagenet / Anjou', r'Plantagenet|Angevin|Anjou', 1),
    ('Stuart', r'Stuart', 2), ('Hannover', r'Hannover', 2), ('Windsor / Saxe-Coburg', r'Windsor|Coburg', 3), ('Hohenzollern', r'Hohenzollern', 1),
    ('Wittelsbach', r'Wittelsbach', 2), ('Hohenstaufen', r'Hohenstaufen|Staufer', 1), ('Salian', r'Salian|Salier', 3), ('Ottonlar (Sakson)', r'Otto\b.*Sakson|Ottonian|Ottonlar', 2),
    ('Karolenj (Karolingler)', r'Karolenj|Carolingian|Karolingler', 1), ('Merovenj', r'Merovenj|Merovingian', 2), ('Medici', r'Medici', 1), ('Savoy', r'Savoy|Savoia', 2),
    ('Trastámara / Aragon', r'Trast[aá]mara', 2), ('Braganza', r'Braganza|Bragança', 2), ('Oldenburg', r'Oldenburg', 3), ('Vasa', r'\bVasa\b', 2),
    ('Bernadotte', r'Bernadotte', 3), ('Orange-Nassau', r'Orange|Nassau', 2), ('Jagiellon', r'Jagiello|Jagellon|Yagelon', 2), ('Piast', r'\bPiast', 3),
    ('Árpád', r'[AÁ]rp[aá]d', 2), ('Anjou-Macaristan', r'Anjou', 3), ('Přemyslid', r'P[řr]emysl', 3), ('Luxemburg', r'Lüksemburg|Luxemb', 2),
    ('Nemanjić', r'Nemanji', 2), ('Asen', r'\bAsen', 3), ('Palaiologos', r'Palaiolog|Paleolog', 1), ('Komnenos', r'Komnen', 1), ('Makedon Hanedanı', r'Makedon Hanedan', 2),
    ('Doukas', r'Doukas|Dukas', 3), ('Angelos', r'Angelos', 3), ('Lusignan', r'Lusignan', 3), ('Hafsiler', r'Hafsî|Hafsi', 3),
    ('Emeviler', r'Emev', 1), ('Abbasiler', r'Abbâs|Abbas[ıi]|Abbasi', 1), ('Fatımiler', r'Fâtımî|Fatım', 1), ('Eyyubiler', r'Eyyûbî|Eyyubi', 2),
    ('Memlükler', r'Memlûk|Memlük', 1), ('Selçuklular (Büyük)', r'Büyük Selçuklu', 1), ('Anadolu Selçukluları', r'Anadolu Selçuk', 1), ('Gazneliler', r'Gazneli', 2),
    ('Samaniler', r'Samani|Sâmânî', 3), ('Büveyhîler', r'Büveyh|Buveyh', 2), ('Zengiler', r'Zengî|Zengi', 2), ('Safeviler', r'Safev', 1), ('Kaçarlar', r'Kaçar', 2),
    ('Afşarlar', r'Afşar', 3), ('Zendler', r'\bZend', 3), ('Timurlular', r'Timurlu', 2), ('Babür Hanedanı (Hint)', r'Babür|Babur|Mughal|Gürkâni', 1),
    ('Akkoyunlular', r'Akkoyunlu', 2), ('Karakoyunlular', r'Karakoyunlu', 2), ('Harizmşahlar', r'Harizmşah', 2), ('İlhanlılar', r'İlhanlı|Ilhanli', 1),
    ('Altın Orda (Cuçioğulları)', r'Altın Orda|Cuçi', 2), ('Çağatay', r'Çağatay', 3), ('Yuan (Kubilay soyu)', r'Yuan', 1), ('Ming', r'\bMing\b', 1), ('Qing (Mançu)', r'Qing|Çing|Mançu', 1),
    ('Tang', r'\bTang\b', 1), ('Song', r'\bSong\b|Sung\b', 1), ('Han', r'\bHan\b Hanedan|Han Hanedan', 1), ('Sui', r'\bSui\b', 3), ('Liao (Kıtan)', r'Liao|Kıtan|Khitan', 3),
    ('Jin (Jurchen)', r'Jin Hanedan|Jurchen|Curçen', 3), ('Fujiwara', r'Fujiwara', 3), ('Minamoto', r'Minamoto', 3), ('Ashikaga', r'Ashikaga', 3), ('Tokugawa', r'Tokugawa', 1),
    ('Joseon (Yi)', r'Joseon|Choson|Yi Hanedan', 2), ('Goryeo', r'Goryeo|Koryo', 3), ('Nguyen', r'Nguy[eễ]n', 3), ('Ayutthaya', r'Ayutthaya', 3),
    ('Maurya', r'Maurya', 2), ('Gupta', r'\bGupta', 2), ('Chola', r'\bChola', 3), ('Maratha / Peşvalar', r'Maratha|Marata', 2), ('Sasaniler', r'Sasani|Sâsânî', 1),
    ('Ahameniş', r'Ahameni|Akhamen|Achaemenid', 1), ('Selevkoslar', r'Selevk', 2), ('Ptolemaioslar', r'Ptolemai', 1), ('Arsakidler (Part)', r'Arsak|Part\b|Arşak', 2),
    ('Antigonidler', r'Antigon', 3), ('Julius-Claudius', r'Julio-Claud|Julius-Claudius', 2), ('Flavius', r'Flavius|Flavyus', 3), ('Severus Hanedanı', r'Severus Hanedan|Severan', 3),
    ('Murabıtlar', r'Murâbıt|Murabıt', 2), ('Muvahhidler', r'Muvahhid', 2), ('Nasriler', r'Nasr[iî]ler|Nasrid|Gırnata', 2), ('Merinîler', r'Merin[iî]|Marinid', 3),
    ('Aleviler (Fas)', r'Alevi Hanedan|Alaouite', 3), ('Sa\'diler', r'Sa.d[iî]', 3), ('Bonaparte', r'Bonapart', 2), ('Orléans', r'Orl[eé]ans', 3),
    ('Glücksburg / Schleswig-Holstein', r'Gl[uü]cksburg', 3), ('Bagrationi (Gürcü)', r'Bagrat', 2), ('Rubeniler/Rupeniler (Kilikya Ermenisi)', r'Rupen|Ruben', 3),
    ('Keita (Mali)', r'Keita|Mansa Musa|Mansa', 2), ('Solomonlar (Habeşistan)', r'Solomon|Süleymani', 3), ('Hohenlohe dışı: Welf', r'\bWelf', 3),
    ('Bruce / Alpin (İskoçya)', r'Bruce|Alpin', 3), ('Normanlar (Hauteville)', r'Hauteville|Norman Hanedan', 2), ('Knýtlinga/Godwin', r'Godwin|Knut', 3),
]

SECILEN = []


def isle(grup, liste):
    out = []
    for sira, (ad, rx, pr) in enumerate(liste):
        if 'zzzz' in rx:
            continue
        r = satir(sira, ad, pr, '', rx)
        if r:
            r['pr'] = pr if r['nb'] >= 1 else min(3, pr + 1)
            out.append(r)
    out.sort(key=lambda r: (r['pr'], -r['nb'], -r['n']))
    return out


# dizinden Osmanli ve yabanci komutan/sadrazam/vezir/denizci
dizin_kom = []
for (i, tur, ad) in dizin:
    if tur in ('komutan', 'yabanci-komutan', 'denizci', 'sadrazam', 'vezir-pasa', 'hanedan'):
        ad2 = isim_re(ad)
        rx = re.escape(ad2)
        r = satir(0, ad2, 3, i, rx)
        if r:
            r['dz'] = '%s:%s' % (tur, i)
            r['pr'] = oncelik(r['n'], r['nb'], r['mx'])
            if tur == 'hanedan':
                r['pr'] = min(r['pr'], 2)
            dizin_kom.append((tur, r))
        else:
            dizin_kom.append((tur, dict(ad=ad2, pr=9, dz='%s:%s' % (tur, i), n=0, nb=0, kart=kartsay(re.escape(ad2)), bag='-', mx=0)))

res = {'komutan': isle('k', KOMUTAN), 'yab2': isle('s', SADRAZAM_YAB), 'hanedan': isle('h', HANEDAN), 'dizin': dizin_kom}
json.dump(res, open(sys.argv[1], 'w', encoding='utf8'), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in res.items()}, file=sys.stderr)
