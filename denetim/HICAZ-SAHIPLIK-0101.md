# Hicaz beş şehir 1517-1919: sahiplik önerisi (31.12.2026, kaynak masası; veri değişmedi)

Ayrıntı ve aynen alıntılar: `hicaz_sahiplik.tsv` (31 satır: KARAR 18 · TEK-KAYNAK 9 · COZULEMEDI 4).
Doğrudan Osmanlı idaresi = `d:` (devletler.js'te `osmanli` künyesi yok, `d:` dizisinin kendisi).

## Doğrudan mı, tâbi mi

| Dönem | Mekke | Medine | Tâif | Cidde | Yenbu |
|---|---|---|---|---|---|
| 1517-07-06 → Vehhâbî | tâbi (v: mekke-serifligi) ✔ | tâbi ✔, ama **karma** | tâbi ✔ | **doğrudan** (Cidde sancağı) ✔ | **doğrudan** (Mısır valiliği → muhafız) ✔ |
| Vehhâbî | 1803-04-30→08-06; 1806-01→1813-01-23 ✔ | 1805-06→1812-12-03 ✔ | 1803-02→1813-05-02 ✔ | **açık** (aşağıda) | 1805-07-20 (açık)→1811-10 |
| Mısır vesâyeti | v: misir-kavalali ✔ | ✔ | ✔ | ✔ | ✔ |
| 1840 → isyan | **d: olmalı** (bugün v: şeriflik ✘) | **d: olmalı** (bugün v: ✘) | **d: olmalı** (bugün v: ✘) | d: ✔ | d: ✔ |
| İsyan / teslim | 06-10 ✔ (garnizon 07-07) | 1919-01-10 ✔ | 09-22 ✔ | 06-16 ✔ | 07-27 **dayanaksız** |

**Asıl bulgu: 1840 sonrası Hicaz bir Osmanlı eyaleti/vilâyetidir. Emirlik devletin içindeki bir makamdır, tâbi bir devlet değildir.**
- TDV hicaz (Kurşun, c.17 s.437-439): «idare ancak bu tarihten sonra tekrar doğrudan Bâbıâli’nin kontrolüne geçti». Ayrıca «Mekke vilâyet merkezi yapılıp … Cidde ile Medine birer sancak».
- TDV cidde (Bilge): «1840 yılından sonra … doğrudan Bâbıâli’ye bağlanmış».
- Buzpınar, Tarih Dergisi 75 (2021):
  - s.227: «bu tarihten itibaren doğrudan Osmanlı hükümetine tâbi»
  - s.228: «ikili bir sistem … vali, yetkilerinin bir kısmını Mekke Emiri ile paylaşmak durumundaydı». Emîr de «vali ile aynı yöntemle atanıp görevden alınıyordu».
  - s.229: emîrin yetkisi «Mekke ve bu şehre bağlı köylerden ibaret» sayılabiliyordu.
- Medine'yi şeyhülharemliği de tutan **muhafız** yönetiyordu (TDV medine, TDV hicaz). Emîre bağlılık bu dönem için hiçbir kaynakta geçmiyor.

## Atlasta ne değişmeli (öneri, Emre onayı)

1. **Mekke:** `v:` mekke-serifligi 1841-05-24→1916-06-10 silinir, yerine `d:` (aynı uçlar) yazılır. `ic_not`: "ikili sistem: vali + Osmanlı makamı olarak emîr (Buzpınar 2021 s.228)".
2. **Medine:** `v:` 1841-05-24→1910-07-01 silinir. Mevcut `d:` 1910-07-01→1919-01-10 başa uzatılır: `d:` <1840 ucu>→1919-01-10. Böylece 1910'daki v→d kırılması kalkar, 1910 maddesi yalnız idarî madde olarak kalır.
3. **Tâif:** `v:` 1841→1916-06-10 silinir. `d:` <1840 ucu>→1916-09-22 yazılır ve mevcut kuşatma `d:`'si bununla birleşir.
4. **Kaynak alanı düzeltmeleri:**
   - Yenbu m-017148'in `kaynak:"hicaz"` alanı 27 Temmuz'u taşımıyor (sahte dayanak).
   - Cidde `s:`'nin kaynak alanı 06-10 maddesini anıyor, 06-16 maddesine çevrilmeli.
   - Tâif: 22 Eylül'ü dört bağımsız kaynak veriyor: AAMD s.368, Erickson, Bostancı s.126, Beyoğlu. TDV 17 Eylül diyor; bu çelişki `ic_not`ta beyanlı kalmalı.
5. **1517 öncesi dönem değişmez:**
   - Mekke ve Tâif tâbi: TDV mekke «eyâlet-i mümtâze», TDV taif «Şehrin yönetimi Mekke şeriflerine bırakıldı».
   - Medine `v:` kalsın ama `ic_not` "karma statü" beyanı alsın. Sebep: TDV medine «Mekke Emirliği’ne bağlı konumunu değiştirmediler» diyor, ama idareyi Mısır beylerbeyi, Cidde sancak beyi ve Habeş beylerbeyiyle anlatıyor.
6. **Mısır 1811/13-1840:** `v:` misir-kavalali doğru. Mısır'ın kendi künyesi `tabi ust:osmanli` olduğu için gösterim zaten ikili. Admiralty s.270: «Sharifs … mere nominees of Muhammad ‘Ali».

## Uçların günleri
- **1517-07-06** — TDV cidde ve TDV mekke: iki ayrı müellif, aynı hicrî gün. Bağımsız ikinci kaynak (Emecen, TED 14) okunamadı.
- **1840 ucu GÜNSÜZ.** Dört kaynak 1840 diyor (TDV hicaz, Buzpınar, Admiralty s.270, el-Batrık s.149), hiçbiri gün vermiyor.
  - Atlasın 1841-05-24'ü Mısır irsî valilik fermanının günüdür; Hicaz'ın günü değildir.
  - `1840-01-01` kuralı yanlış güne düşer: Londra Sözleşmesi 15 Temmuz 1840, el-Batrık'a göre tahliye 1840 sonuna kadar sürdü.
  - Öneri: uç geçici olarak 1841-05-24'te kalsın, "[uç teyitsiz; kaynak 1840 der]" beyanıyla. Aranacak gün: Osman Paşa'nın Cidde valiliğine tayini.
- **1916:**
  - Mekke 06-10: Erickson, Admiralty s.293, Bostancı. Son garnizon (Ecyad) 07-07'de teslim oldu (AAMD, Bostancı, Beyoğlu); `d:` 06-10→07-07 eklenip eklenmeyeceği Emre kararı. TDV mekke'deki «27 Haziran» Hüseyin'in bildirisinin günüdür.
  - Cidde 06-16: TDV, AAMD, Bostancı. Admiralty 17 Haziran'ı «unconditional surrender» günü olarak verir.
  - Tâif 09-22.
  - Medine 1919-01-10: TDV hicaz, TDV medine, Beyoğlu PDF s.33. Şartname 7 Ocak'ta imzalandı, Fahreddin 9 Ocak'ta çıktı, Abdullah 13 Ocak'ta girdi.
  - **Yenbu 07-27 yalnız Vikipedi'de var.** Admiralty yalnız "Eylül'den önce" der; TDV yenbu ise "1917 İngiliz işgali" der.

## Değişmez 2 için gereken maddeler
- **YENİ, 5 şehrin 1840 ucu:** "Hicaz Mısır idaresinden alınıp doğrudan Bâbıâli'ye bağlandı — Osman Paşa Cidde valisi". Gün bulunana kadar bugünkü 1841-05-24 madde ucunda kalır, çünkü 1841-05-24 maddesi Hicaz'ı anlatmıyor.
- **Mekke 07-07'ye taşınırsa YENİ:** "Mekke'deki son Osmanlı kuvvetleri (Ecyad) teslim oldu", 1916-07-07.
- **Mevcutlar yeterli:** 1517-07-06 · 1803-02/04-30/08-06 · 1805-06 · 1806-01 · 1811-10 · 1812-12-03 · 1813-01-23/05-02 · 1916-06-10/06-16/07-27/09-22 · 1919-01-10.
- **1910 Medine maddesi kırılma olmaktan çıkar** (d→d).

## Açık kalanlar
- 1840 günü (BOA tayin kaydı; Ochsenwald 1984 açılamadı).
- Cidde 1806-1813: TDV «şehri alamamakla birlikte» der, Admiralty «Jidda was surrendered by Ghalib» der. Bugün Osmanlı gösteriliyor, karar yok.
- Yenbu Vehhâbî başlangıcı: Burckhardt 1805-07-20 der, Admiralty 1804'e işaret eder.
- Yenbu 1916 günü: Genelkurmay, *Türk Harbi* VI (1978) denenmedi.
- Medine 1910 ayı tek kaynakta (TDV Şerîf Hüseyin).
- Açılamayanlar:
  - Bugün 403 veren TDV maddeleri: hicaz-vilayeti, mekke-serifligi, habes-eyaleti, haremeyn. medine, cidde, taif, yenbu ve serif-huseyin depodaki 28.10.2026 önbelleğinden okundu.
  - Uzunçarşılı (TTK 1972), Ochsenwald, Gülsoy, Kurşun.


---

# Buhara Ekim 1920: 6 Ekim mi, 8 Ekim mi (31.12.2026)

Girdi satırları:
- `kg_cikti_04.tsv` m-017591 (olaylar_ek8.js, `t` 1920-10-08 → 1920-10-06)
- `kg_cikti_09.tsv` m-029230 (devletler.js, `t` 1920-10-06 kalır)

Bu oturumda yeniden okundu. TDV buhara ve tacikistan 31.12.2026'da tdv_oku önbelleğinden okundu (HTTP 200); UNESCO VI ve Belleten metni de okundu.

| Kaynak | Gün | Neyi tarihliyor | Aynen cümle |
|---|---|---|---|
| TDV «Buhara» (Ramazan Şeşen), c.6 (1992) s.363-367 | **6 Ekim** | hanlığın **ilgası** | «1920 yılı Ağustos sonunda son emîr Âlim Han Kızılordu’nun şehri işgali sonunda tahtından uzaklaştırıldı ve 6 Ekim 1920’de Buhara Hanlığı ilga edildi.» |
| TDV «Tacikistan» 2/2 (İsmail Türkoğlu), c.39 (2010) s.347-351 | **8 Ekim** | BHSC'nin **kuruluşu** | «8 Ekim 1920 tarihinde bugünkü Tacikistan’ın kuzey topraklarını içine alan Buhara Halk Sovyet Cumhuriyeti kuruldu.» |
| UNESCO, *History of Civilizations of Central Asia* VI (2005), bölüm 13 «Turkmenistan» (Annanepesov - Moshev), **s.312**, dn.42 (Tashanov 1969) | **6 Ekim** | **kurultayın BHSC'yi ilanı** | «On 6 October 1920, in Bukhara, the first All-Bukhara Qurultay proclaimed the formation of the Bukhara People’s Soviet Republic (Bukhara NSR).» |
| UNESCO HCCA VI, «Establishment of Soviet Power» bölümü, **s.173** (kg satırı «s.172» der; metinde 172 sayfa sonu, cümle 173'te) | **6-8 Ekim** | **kurultayın toplantı süresi**; ilan bu aralıkta | «The All-Bukharan Qurultay of People’s Representatives held on 6-8 October 1920 proclaimed the Bukharan People’s Soviet Republic.» |
| Belleten 85/302 (Nisan 2021) s.227-277, S. Yıldırım - M. Egamberdiyev, «Türkistan’ın İşgali ve Sovyetleştirilmesi Sürecinde Ermeniler…», PDF s.35 (bask. **s.261**) | **6 Ekim** | **1. Genel Buhara Halk Vekilleri Kurultayı**, Hocayev'in seçimi | «Nihayet 29 Ağustos 1920’de Said Âlimhan Buhara’yı terk etti ve 6 Ekim 1920 tarihinde gerçekleşeşn [sic] 1. Genel Buhara Halk Vekilleri Kurultayı’nda Feyzullah Hocayev BHSR Halk Nazırları Sovyeti’nin başkanlığına seçildi.» |
| S. Becker, *Russia's Protectorates in Central Asia* (Harvard UP 1968) s.294-295 | 6 Ekim | kurultayın hanlığı ilgası + BHSC'nin kuruluşu | kg satırındaki aktarım: «On October 6 the First All-Bukharan Kurultai of Soviets formally abolished the four-century-old khanate and established the Bukharan People's Soviet Republic.» — **DAYANAK OLAMAZ** (aşağıda) |

## Hüküm
- **6 Ekim 1920** kurultayın açılış günüdür. Hanlığın ilgası ve BHSC ilanı da bu güne konur. Dayanaklar:
  - TDV buhara (ilga)
  - UNESCO VI s.312 (ilan)
  - Belleten 85/302 s.261 (kurultay günü)
  - Bu üç bağımsız akademik kaynak aynı günü veriyor → **KARAR 1920-10-06**. m-017591 ve m-029230 hükümleri ayakta kalır.
- **8 Ekim** iki yerde geçer:
  - Kurultayın son günüdür (UNESCO s.173: «held on 6-8 October»).
  - TDV tacikistan bu günü BHSC'nin "kuruluşu" olarak verir.
  - İlan ile kurultayın kapanışı arasındaki fark bu olabilir; TDV tacikistan bunu açıklamıyor (çıkarım, kaynakla teyit edilmedi).
  - Öneri: `ic_not`a "8 Ekim = kurultayın kapanışı / TDV tacikistan'ın kuruluş günü" beyanı yazılsın. 8 Ekim'e ayrı bir madde ancak bir kaynak 8 Ekim'de ayrı bir işlem (anayasa, hükümet) gösterirse yazılmalı.
- **Becker uyarısı:** kg_cikti_04'teki Becker bağlantısı (archive.org `becker-1968-…`) `folkscanomy` koleksiyonuna bir kullanıcının yüklediği kopyadır. Telifli 1968 Harvard UP kitabının bu kopyası brif gereği **dayanak değildir**; kg satırındaki Becker alıntısı kaynak sütunundan çıkarılmalı. Karar Becker'siz de üç kaynakla ayakta.
- UNESCO VI'nın kg satırındaki archive.org bağlantısı da bir kullanıcı yüklemesidir (`Kashmir Treasure`). Kitabın resmî açık PDF'i UNESCO'nundur (unesdoc 141275e). Bağlantı unesdoc'a çevrilmeli. unesdoc'tan bu oturumda indirme denendi, HTML sayfa döndü; okunan metin SP'deki `hcca6.txt`.


## LAB notu (kaynak kopyası)
- Becker 1968 için kullanılan archive.org bağlantısı kullanıcı yüklemesi (folkscanomy); dayanak sayılmadı. 6 Ekim 1920 TDV buhara + UNESCO HCCA VI + Belleten ile ayakta.
- UNESCO HCCA VI metni SP'deki önceden indirilmiş bir kopyadan okundu; kaynağı belirsiz. UNESCO resmî PDF'i (unesdoc) açık erişimli ama bugün HTML döndü. Uygulamadan önce cümle ve sayfa resmî PDF'ten teyit edilmeli.
- TDV'de 403 veren medine, cidde, taif, yenbu, serif-huseyin maddeleri depodaki önbellekten okundu (denetim/GLM1-TDV-ONBELLEK, 28.10.2026); 403 aşılmadı.

