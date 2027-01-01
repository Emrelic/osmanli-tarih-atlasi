# Doğu Asya 4: künye ve boya bekleyenler (1 Ocak 2027, DUZELT-DOGUASYA4-0101)

Motor dosyasına dokunulmadı. Yeni boya anahtarı tam yeniden inşa ister.

| Güç | Yer ve dönem | Gereken | Kaynak |
|---|---|---|---|
| Çin Komünist Partisi bölgeleri | 20 şehir, 5.04.1948 - 1.10.1949 | aşağıdaki YAMA (`ckp-bolgeleri`) | Mao Zedong, Selected Works, c. IV editör notları (marxists.org, okundu) |
| Çin Sovyet Cumhuriyeti (boyası var) | Bao'an ve Yan'an, 1935-1937 | yerleşim günleri; kaynak denenmedi | - |

## YAMA: `ckp-bolgeleri` (koordinatör kararı, 1 Ocak 2027; uygulanmaya hazır)

🔴 **Uyarı (birlesik16, 1 Ocak 2027):** yedi şehirde `cin-cumhuriyeti` diliminin **yalnız `t` değeri** değişir, `f` değerine dokunulmaz. Aşağıda yazan f `1912-02-12` bu şehirlerde bayattır, DOGU-ASYA5 başlangıcı 1911'e çekti: Xi'an 1911-10-23, Changsha 1911-10-22, Nanchang 1911-10-31, Şanghay 1911-11-04, Hangzhou 1911-11-05, Fuzhou 1911-11-09, Nanking 1911-12-02.

1 Ekim 1949'dan önce düşen şehirler Çin Halk Cumhuriyeti olamaz. Dört adım birlikte, tam yeniden inşadan hemen önce uygulanır. Veri bu dalda değiştirilmedi: boya anahtarı olmadan dilim boyanmaz.

### 1. `arac/renkler.py`, BOYALAR

```python
    "ckp-bolgeleri": ("Çin Komünist Partisi bölgeleri", "#7ae850"),   # MOTOR LISTESI 01.01.2027
```
Renk, `cin-halk-cumhuriyeti` (#72d824) yakınıdır ve dosyada başka yerde geçmiyor; `renk_olc.py` uygulamada koşturulur.

### 2. `data/devletler.js`, `cin-halk-cumhuriyeti` künyesinden önce

```js
{ id:"ckp-bolgeleri", ad:"Çin Komünist Partisi bölgeleri", tur:"cumhuriyet", bolge:"dogu-asya", f:"1945-01-01", t:"1949-10-01", kesinlik:"yil", baskent:"Yan'an", ozet:"Japonya'nın yenilgisinden sonra Çin Komünist Partisi'nin ve Halk Kurtuluş Ordusu'nun elindeki bölgeler. İç savaşta 1948 ve 1949 boyunca şehirler bu yönetime geçti; 1 Ekim 1949'da ardılı Çin Halk Cumhuriyeti ilan edildi.", kaynak:"Mao Zedong, Selected Works, c. IV (13 Ağustos 1945 konuşması, marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_01.htm, 01.01.2027 okundu): «They are the vast rural areas and the numerous towns in the provinces of Hopei, Chahar and Jehol» · bitiş: Office of the Historian, Milestones (ÇHC ilanı, 1 Ekim 1949; cin-halk-cumhuriyeti künyesinin kaynağı)", ic_not:"Başlangıç yıl düzeyinde: 13 Ağustos 1945 konuşması bölgeleri var olarak anar; kuruluş günü okunmadı.", kronoloji:[] },
```

### 3. `s:` dilimleri

Her noktada `cin-cumhuriyeti` diliminin `t` değeri `1949-10-01` yerine aşağıdaki gün olur; ardına verilen dilim eklenir. 1949-10-01'de başlayan `cin-halk-cumhuriyeti` dilimi değişmez.

- **Luoyang** (lat 34.663, lon 112.434): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1948-04-05`; yeni dilim:

```js
{"f": "1948-04-05", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_37.htm, 01.01.2027 okundu): «first took Loyang on March 14, 1948, subsequently evacuated the city on its own initiative … and recaptured Loyang on April 5, 1948»"},
```

- **Yan'an** (lat 36.585, lon 109.49): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1948-04-22`; yeni dilim:

```js
{"f": "1948-04-22", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_33.htm, 01.01.2027 okundu): «on April 22 recovered Yenan»"},
```

- **Pingyang (Linfen)** (lat 36.088889, lon 111.518889): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1948-05-17`; yeni dilim:

```js
{"f": "1948-05-17", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_48.htm, 01.01.2027 okundu): «Linfen, May 17, 1948»"},
```

- **Jinan** (lat 36.651, lon 117.12): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1948-09-24`; yeni dilim:

```js
{"f": "1948-09-24", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_43.htm, 01.01.2027 okundu): «On September 24, after eight days and nights of continuous fighting, the enemy garrison was completely wiped out»"},
```

- **Hsinking (Changchun)** (lat 43.884, lon 125.318): `cin-cumhuriyeti` dilimi f `1945-08-17`, t `1948-10-19`; yeni dilim:

```js
{"f": "1948-10-19", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_47.htm, 01.01.2027 okundu): «led the army troops of the 1st Army and the officers and men of the New 7th Corps to surrender on October 19, 1948»"},
```

- **Mukden (Şenyang)** (lat 41.805, lon 123.431): `cin-cumhuriyeti` dilimi f `1945-08-17`, t `1948-11-02`; yeni dilim:

```js
{"f": "1948-11-02", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_40.htm, 01.01.2027 okundu): «liberated Shenyang and Yingkow on November 2, wiping out over 149,000 enemy troops»"},
```

- **Kalgan (Zhangjiakou)** (lat 40.812, lon 114.879): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1948-12-24`; yeni dilim:

```js
{"f": "1948-12-24", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_46.htm, 01.01.2027 okundu): «On the 24th, Changchiakou was taken»"},
```

- **Pekin (Hanbalık)** (lat 39.904, lon 116.407): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1949-01-31`; yeni dilim:

```js
{"f": "1949-01-31", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_46.htm, 01.01.2027 okundu): «On January 31, our troops entered Peiping, the city was proclaimed peacefully liberated»"},
```

- **Nanking (Nanjing)** (lat 32.06, lon 118.797): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1949-04-23`; yeni dilim:

```js
{"f": "1949-04-23", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «On April 23 these forces liberated Nanking»"},
```

- **Taiyuan** (lat 37.87, lon 112.548): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1949-04-24`; yeni dilim:

```js
{"f": "1949-04-24", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «captured Taiyuan on April 24»"},
```

- **Hangzhou** (lat 30.274, lon 120.155): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1949-05-03`; yeni dilim:

```js
{"f": "1949-05-03", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «liberated Hangchow on May 3»"},
```

- **Wuchang (Wuhan)** (lat 30.5657, lon 114.3337): `cin-cumhuriyeti` dilimi f `1911-10-10`, t `1949-05-17`; yeni dilim:

```js
{"f": "1949-05-17", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «On May 16 and 17 it liberated Wuchang, Hanyang and Hankow»"},
```

- **Xi'an (Chang'an)** (lat 34.342, lon 108.94): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1949-05-20`; yeni dilim:

```js
{"f": "1949-05-20", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «after liberating Sian on May 20»"},
```

- **Nanchang** (lat 28.682, lon 115.858): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1949-05-22`; yeni dilim:

```js
{"f": "1949-05-22", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «liberated Hangchow on May 3 and Nanchang on May 22»"},
```

- **Şanghay** (lat 31.23, lon 121.474): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1949-05-27`; yeni dilim:

```js
{"f": "1949-05-27", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «captured Shanghai, China's biggest city, on May 27»"},
```

- **Changsha** (lat 28.228, lon 112.939): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1949-08-04`; yeni dilim:

```js
{"f": "1949-08-04", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «renounced their allegiance to the Kuomintang on August 4, and Hunan Province was peacefully liberated»"},
```

- **Fuzhou** (lat 26.074, lon 119.296): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1949-08-17`; yeni dilim:

```js
{"f": "1949-08-17", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «they liberated Foochow on August 17»"},
```

- **Lanzhou** (lat 36.061, lon 103.834): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1949-08-26`; yeni dilim:

```js
{"f": "1949-08-26", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «They captured Lanchow on August 26»"},
```

- **Xining** (lat 36.617, lon 101.778): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1949-09-05`; yeni dilim:

```js
{"f": "1949-09-05", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «liberated Sining on September 5»"},
```

- **Yinchuan (Ningxia)** (lat 38.487, lon 106.231): `cin-cumhuriyeti` dilimi f `1912-02-12`, t `1949-09-23`; yeni dilim:

```js
{"f": "1949-09-23", "t": "1949-10-01", "d": "ckp-bolgeleri", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «liberated Sining on September 5 and Yinchuan on September 23»"},
```

### 4. Maddeler: `data/kronoloji_sinir_asya_zincir_1024.js` dizisinin sonuna

```js
{"kimlik": "m-994037", "toprak": true, "t": "1948-04-05", "gun": "1948-04-05", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Luoyang'ı ikinci kez aldı", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Luoyang", "yer": "Luoyang", "d": "Halk Kurtuluş Ordusu Luoyang'ı ilk kez 14 Mart 1948'de aldı, sonra kendi isteğiyle boşalttı. Şehri 5 Nisan'da yeniden aldı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_37.htm, 01.01.2027 okundu): «first took Loyang on March 14, 1948, subsequently evacuated the city on its own initiative … and recaptured Loyang on April 5, 1948»"},
{"kimlik": "m-994038", "toprak": true, "t": "1948-04-22", "gun": "1948-04-22", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Yan'an'ı geri aldı", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Yan'an", "yer": "Yan'an", "d": "Kuzeybatı Sahra Ordusu, Xi'an'ın batısında ve doğu Gansu'da yürüttüğü seferde 22 Nisan 1948'de Yan'an'ı geri aldı. Şehir Mart 1947'ye kadar Çin Komünist Partisi Merkez Komitesi'nin karargâhıydı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_33.htm, 01.01.2027 okundu): «on April 22 recovered Yenan»"},
{"kimlik": "m-994039", "toprak": true, "t": "1948-05-17", "gun": "1948-05-17", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Linfen'i aldı", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Pingyang (Linfen)", "yer": "Pingyang (Linfen)", "d": "Halk Kurtuluş Ordusu, Shanxi'nin güneyindeki Linfen'i 17 Mayıs 1948'de aldı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_48.htm, 01.01.2027 okundu): «Linfen, May 17, 1948»"},
{"kimlik": "m-994040", "toprak": true, "t": "1948-09-24", "gun": "1948-09-24", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Jinan'ı aldı", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Jinan", "yer": "Jinan", "d": "Doğu Çin Sahra Ordusu Jinan'a 16 Eylül 1948 akşamı saldırdı. Sekiz gün süren çarpışmanın ardından şehir 24 Eylül'de düştü; Kuomintang komutanı Wang Yaowu esir alındı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_43.htm, 01.01.2027 okundu): «On September 24, after eight days and nights of continuous fighting, the enemy garrison was completely wiped out»"},
{"kimlik": "m-994041", "toprak": true, "t": "1948-10-19", "gun": "1948-10-19", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Changchun'daki Kuomintang garnizonu teslim oldu", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Hsinking (Changchun)", "yer": "Hsinking (Changchun)", "d": "1947 kışından beri kuşatma altında olan Changchun'un Kuomintang komutanı Zheng Dongguo, 19 Ekim 1948'de birlikleriyle teslim oldu.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_47.htm, 01.01.2027 okundu): «led the army troops of the 1st Army and the officers and men of the New 7th Corps to surrender on October 19, 1948»"},
{"kimlik": "m-994042", "toprak": true, "t": "1948-11-02", "gun": "1948-11-02", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Şenyang'ı aldı", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Mukden (Şenyang)", "yer": "Mukden (Şenyang)", "d": "Halk Kurtuluş Ordusu 2 Kasım 1948'de Şenyang ile Yingkou'yu aldı; 12 Eylül'de başlayan Liaoxi-Şenyang seferi bitti.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_40.htm, 01.01.2027 okundu): «liberated Shenyang and Yingkow on November 2, wiping out over 149,000 enemy troops»"},
{"kimlik": "m-994043", "toprak": true, "t": "1948-12-24", "gun": "1948-12-24", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Kalgan'ı aldı", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Kalgan (Zhangjiakou)", "yer": "Kalgan (Zhangjiakou)", "d": "Pekin-Tiencin seferinde Halk Kurtuluş Ordusu 24 Aralık 1948'de Kalgan'ı aldı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_46.htm, 01.01.2027 okundu): «On the 24th, Changchiakou was taken»"},
{"kimlik": "m-994044", "toprak": true, "t": "1949-01-31", "gun": "1949-01-31", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Pekin'e girdi", "tur": "toprak-kazanc", "onem": 4, "dunya": 3, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Pekin (Hanbalık)", "yer": "Pekin (Hanbalık)", "d": "Kuşatma altındaki Pekin'in Kuomintang garnizonu barışçı yoldan yeniden düzenlenmeyi kabul etti. Halk Kurtuluş Ordusu 31 Ocak 1949'da şehre girdi ve Pekin-Tiencin seferi sona erdi.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_46.htm, 01.01.2027 okundu): «On January 31, our troops entered Peiping, the city was proclaimed peacefully liberated»"},
{"kimlik": "m-994045", "toprak": true, "t": "1949-04-23", "gun": "1949-04-23", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Nanking'i aldı", "tur": "toprak-kazanc", "onem": 4, "dunya": 3, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Nanking (Nanjing)", "yer": "Nanking (Nanjing)", "d": "İkinci ve Üçüncü Sahra orduları 21 Nisan 1949 sabahı geniş bir cephede Yangtze'yi geçti. 23 Nisan'da yirmi iki yıldır Kuomintang'ın yönetim merkezi olan Nanking'i aldı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «On April 23 these forces liberated Nanking»"},
{"kimlik": "m-994046", "toprak": true, "t": "1949-04-24", "gun": "1949-04-24", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Taiyuan'ı aldı", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Taiyuan", "yer": "Taiyuan", "d": "Nie Rongzhen ile Xu Xiangqian'ın komutasındaki kuzey Çin orduları 24 Nisan 1949'da Taiyuan'ı aldı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «captured Taiyuan on April 24»"},
{"kimlik": "m-994047", "toprak": true, "t": "1949-05-03", "gun": "1949-05-03", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Hangzhou'yu aldı", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Hangzhou", "yer": "Hangzhou", "d": "Yangtze'yi geçen ordular güneye ilerledi ve 3 Mayıs 1949'da Hangzhou'yu aldı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «liberated Hangchow on May 3»"},
{"kimlik": "m-994048", "toprak": true, "t": "1949-05-17", "gun": "1949-05-17", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Wuhan'ı aldı", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Wuchang (Wuhan)", "yer": "Wuchang (Wuhan)", "d": "Dördüncü Sahra Ordusu 14 Mayıs 1949'da Wuhan'ın doğusunda Yangtze'yi geçti; 16 ve 17 Mayıs'ta Wuchang, Hanyang ve Hankou'yu aldı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «On May 16 and 17 it liberated Wuchang, Hanyang and Hankow»"},
{"kimlik": "m-994049", "toprak": true, "t": "1949-05-20", "gun": "1949-05-20", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Xi'an'ı aldı", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Xi'an (Chang'an)", "yer": "Xi'an (Chang'an)", "d": "Halk Kurtuluş Ordusu 20 Mayıs 1949'da Xi'an'ı aldı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «after liberating Sian on May 20»"},
{"kimlik": "m-994050", "toprak": true, "t": "1949-05-22", "gun": "1949-05-22", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Nanchang'ı aldı", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Nanchang", "yer": "Nanchang", "d": "Yangtze'yi geçen ordular 22 Mayıs 1949'da Nanchang'ı aldı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «liberated Hangchow on May 3 and Nanchang on May 22»"},
{"kimlik": "m-994051", "toprak": true, "t": "1949-05-27", "gun": "1949-05-27", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Şanghay'ı aldı", "tur": "toprak-kazanc", "onem": 4, "dunya": 3, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Şanghay", "yer": "Şanghay", "d": "Yangtze'yi geçen ordular 27 Mayıs 1949'da ülkenin en büyük şehri Şanghay'ı aldı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «captured Shanghai, China's biggest city, on May 27»"},
{"kimlik": "m-994052", "toprak": true, "t": "1949-08-04", "gun": "1949-08-04", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Hunan valisi Cheng Qian taraf değiştirdi; eyalet komünistlere geçti", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Changsha", "yer": "Changsha", "d": "Hunan'ın Kuomintang valisi Cheng Qian ile 1. Ordu komutanı Chen Mingren 4 Ağustos 1949'da Kuomintang'a bağlılıktan ayrıldı; eyalet çatışmasız el değiştirdi.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «renounced their allegiance to the Kuomintang on August 4, and Hunan Province was peacefully liberated»"},
{"kimlik": "m-994053", "toprak": true, "t": "1949-08-17", "gun": "1949-08-17", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Fuzhou'yu aldı", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Fuzhou", "yer": "Fuzhou", "d": "Haziranda Fujian'a yürüyen ordular 17 Ağustos 1949'da Fuzhou'yu aldı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «they liberated Foochow on August 17»"},
{"kimlik": "m-994054", "toprak": true, "t": "1949-08-26", "gun": "1949-08-26", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Lanzhou'yu aldı", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Lanzhou", "yer": "Lanzhou", "d": "Halk Kurtuluş Ordusu 26 Ağustos 1949'da Lanzhou'yu aldı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «They captured Lanchow on August 26»"},
{"kimlik": "m-994055", "toprak": true, "t": "1949-09-05", "gun": "1949-09-05", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Xining'i aldı", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Xining", "yer": "Xining", "d": "Halk Kurtuluş Ordusu 5 Eylül 1949'da Xining'i aldı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «liberated Sining on September 5»"},
{"kimlik": "m-994056", "toprak": true, "t": "1949-09-23", "gun": "1949-09-23", "devlet": "ckp-bolgeleri", "taraflar": ["ckp-bolgeleri", "cin-cumhuriyeti"], "b": "Halk Kurtuluş Ordusu Yinchuan'ı aldı", "tur": "toprak-kazanc", "onem": 3, "dunya": 2, "kapsam": "dis", "etiket": ["sinir", "konu-askeri"], "yer_id": "Yinchuan (Ningxia)", "yer": "Yinchuan (Ningxia)", "d": "Halk Kurtuluş Ordusu 23 Eylül 1949'da Yinchuan'ı aldı.", "kaynak": "Mao Zedong, Selected Works, c. IV, editör notu (marxists.org/reference/archive/mao/selected-works/volume-4/mswv4_61.htm, 01.01.2027 okundu): «liberated Sining on September 5 and Yinchuan on September 23»"},
```

Aynı adımda `m-018582` (1949-10-01): `taraflar` alanına `ckp-bolgeleri` eklenir; `b`: "Çin Halk Cumhuriyeti ilan edildi; Çin Komünist Partisi bölgeleri ile anakaranın kalan şehirleri ona geçti".

### Yamaya girmeyenler

- **Tiencin:** saldırı 14 Ocak 1949'da başladı, şehir yirmi dokuz saat sonra düştü (mswv4_46); gün 15 ya da 16 Ocak, kaynak günü yazmıyor.
- **Kaifeng:** 22 Haziran 1948'de alındı (mswv4_45, 48), Kuomintang geri almak için saldırdı; son geçiş günü okunmadı.
- **Fengxiang (Baoji):** 26 Nisan 1948 (mswv4_48); elde kaldığı okunmadı.
- **Yan'an 1945 - Mart 1947:** parti karargâhıydı (mswv4_59), bırakılış günü okunmadı; bu dönem Çin Cumhuriyeti kalır.
- **Kalgan 1945-1946:** Kuomintang 11 Ekim 1946'da aldı (mswv4_15); partinin şehre giriş günü okunmadı.
- **Shijiazhuang, Weixian, Yingkou:** günleri okundu, atlasta noktaları yok.
- **Sincan:** yalnız "eylül sonu"; Zhengzhou, Xuzhou, Baoding, Harbin, Qiqihar, Cilin ve ötekilerin günü okunmadı.
- Günü okunmayan komşu noktalar 1 Ekim 1949'a dek Çin Cumhuriyeti kalır; harita bu yüzden 1948-49'da parçalı görünür.
