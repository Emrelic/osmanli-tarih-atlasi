// Parti 1: 1975 TSV cifti (Guney/Orta Afrika). donem: [A, B, f, t, sinif] - A = ne[0] tarafi
const B = 'Brownlie, African Boundaries (1979)';
module.exports = [
  { ad: 'mwi-moz', ne: ['MWI', 'MOZ'], not: 'Ingiliz-Portekiz antlasmasi 11.06.1891; Malavi Golu kesimi 18.11.1954 notalariyla (oncesinde gol hatti farkli).',
    dayanak: ['Ingiliz-Portekiz Antlasmasi 11.06.1891 (Hertslet, The Map of Africa by Treaty)', B], donem: [
      ['ingiliz-nyasaland', 'portekiz-mozambik', '1923-10-29', '1964-07-06'],
      ['malavi', 'portekiz-mozambik', '1964-07-06', '1974-09-20'],
      ['malavi', 'mozambik-gecis-hukumeti', '1974-09-20', '1975-06-25'],
      ['malavi', 'mozambik', '1975-06-25']] },
  { ad: 'cod-ago', ne: ['COD', 'AGO'], not: 'Lizbon sozlesmesi 25.05.1891 ve Luanda anlasmasi 22.07.1927 (Dilolo duzeltmesi); oncesi 1927 hattindan sapar. Kabinda dahil.',
    dayanak: ['Lizbon Sozlesmesi 25.05.1891 (Hertslet)', 'Luanda Anlasmasi 22.07.1927', B], donem: [
      ['kongo-kinsasa', 'portekiz-angola', '1960-06-30', '1975-11-11'],
      ['kongo-kinsasa', 'angola', '1975-11-11']] },
  { ad: 'ago-zmb', ne: ['AGO', 'ZMB'], not: 'Barotse hakemligi (Italya Krali, 30.05.1905) hatti.',
    dayanak: ['Italya Krali hakem karari 30.05.1905 (Hertslet)', B], donem: [
      ['portekiz-angola', 'ingiliz-kuzey-rodezya', '1923-10-29', '1964-10-24'],
      ['portekiz-angola', 'zambiya', '1964-10-24', '1975-11-11'],
      ['angola', 'zambiya', '1975-11-11']] },
  { ad: 'cod-zmb', ne: ['COD', 'ZMB'], not: 'Ingiliz-Kongo anlasmasi 12.05.1894 (Kongo-Zambezi su bolumu; 1927-1933 isaretlemesi oncesi yaklasik).',
    dayanak: ['Ingiliz-Kongo Serbest Devleti Anlasmasi 12.05.1894 (Hertslet)', B], donem: [
      ['kongo-serbest-devleti', 'ingiliz-kuzey-rodezya', '1894-05-12', '1908-11-15', 'C'],
      ['belcika-kongo', 'ingiliz-kuzey-rodezya', '1908-11-15', '1960-06-30'],
      ['kongo-kinsasa', 'ingiliz-kuzey-rodezya', '1960-06-30', '1964-10-24'],
      ['kongo-kinsasa', 'zambiya', '1964-10-24']] },
  { ad: 'cog-cod', ne: ['COG', 'COD'], sinif: 'C', not: 'Kongo-Ubangi nehir hatti (Fransiz-Kongo sozlesmeleri 1885-1894); nehir adalarinin dagilimi olculmedi.',
    dayanak: ['Fransa-Kongo Sozlesmesi 05.02.1885', 'Fransa-Kongo Anlasmasi 14.08.1894 (Hertslet)', B], donem: [
      ['kongo-brazzaville', 'kongo-kinsasa', '1960-08-15']] },
  { ad: 'cod-caf', ne: ['COD', 'CAF'], sinif: 'C', not: 'Ubangi-Mbomu nehir hatti (14.08.1894).',
    dayanak: ['Fransa-Kongo Anlasmasi 14.08.1894 (Hertslet)', B], donem: [
      ['kongo-kinsasa', 'orta-afrika-cumhuriyeti', '1960-08-13']] },
  { ad: 'cod-sud', ne: ['COD', 'SDS+SDN'], not: 'Kongo-Nil su bolumu; Londra anlasmasi 09.05.1906.',
    dayanak: ['Ingiliz-Kongo Anlasmasi 09.05.1906 (Hertslet)', B], donem: [
      ['kongo-kinsasa', 'sudan-cumhuriyeti', '1960-06-30']] },
  { ad: 'cod-uga', ne: ['COD', 'UGA'], not: 'Ingiliz-Belcika anlasmalari 14.05.1910 ve 03.02.1915.',
    dayanak: ['Ingiliz-Alman-Belcika duzenlemeleri 14.05.1910; 03.02.1915 protokolu', B], donem: [
      ['kongo-kinsasa', 'ingiliz-uganda-himayesi', '1960-06-30', '1962-10-09'],
      ['kongo-kinsasa', 'uganda', '1962-10-09']] },
  { ad: 'cod-rwa', ne: ['COD', 'RWA'], not: 'Bruksel sozlesmesi 1910 hatti.',
    dayanak: ['Almanya-Belcika Sozlesmesi 1910', B], donem: [['kongo-kinsasa', 'ruanda-cumhuriyeti', '1962-07-01']] },
  { ad: 'cod-bdi', ne: ['COD', 'BDI'], not: 'Bruksel sozlesmesi 1910 hatti.',
    dayanak: ['Almanya-Belcika Sozlesmesi 1910', B], donem: [
      ['kongo-kinsasa', 'burundi-krallik', '1962-07-01', '1966-11-28'],
      ['kongo-kinsasa', 'burundi-cumhuriyeti', '1966-11-28']] },
  { ad: 'mwi-tza', ne: ['MWI', 'TZA'], sinif: 'C', km: 10, not: 'Kuzeyde Songwe nehri (1890, 1901); Malavi Golu kesimi IHTILAFLI (Tanzanya orta hat, Malavi dogu kiyi iddiasi) - hat NE cizimidir.',
    dayanak: ['Ingiliz-Alman (Helgoland-Zengibar) Anlasmasi 01.07.1890 (Hertslet)', B], donem: [
      ['ingiliz-nyasaland', 'ingiliz-tanganika-mandasi', '1922-07-20', '1961-12-09'],
      ['malavi', 'tanzanya', '1964-07-06']] },
  { ad: 'mwi-zmb', ne: ['MWI', 'ZMB'], sinif: 'C', not: 'Ingiliz somurge idari siniri, bagimsizlikta devralindi (uti possidetis, OAU 1964).',
    dayanak: ['OAU Kahire karari AHG/Res.16(I), 1964', B], donem: [['malavi', 'zambiya', '1964-10-24']] },
  { ad: 'moz-tza', ne: ['MOZ', 'TZA'], not: 'Rovuma hatti (1890/1886; Kionga ucgeni 1919da Mozambike).',
    dayanak: ['Almanya-Portekiz Deklarasyonu 30.12.1886 (Hertslet)', B], donem: [
      ['portekiz-mozambik', 'tanzanya', '1964-04-26', '1974-09-20'],
      ['mozambik-gecis-hukumeti', 'tanzanya', '1974-09-20', '1975-06-25'],
      ['mozambik', 'tanzanya', '1975-06-25']] },
  { ad: 'moz-zwe', ne: ['MOZ', 'ZWE'], not: 'Ingiliz-Portekiz antlasmasi 11.06.1891 (Manica kesimi 1897 hakem karari).',
    dayanak: ['Ingiliz-Portekiz Antlasmasi 11.06.1891', 'Manica hakem karari 30.01.1897 (Hertslet)', B], donem: [
      ['portekiz-mozambik', 'ingiliz-guney-rodezya', '1953-01-01', '1965-11-11'],
      ['portekiz-mozambik', 'rodezya-udi', '1965-11-11', '1974-09-20'],
      ['mozambik-gecis-hukumeti', 'rodezya-udi', '1974-09-20', '1975-06-25'],
      ['mozambik', 'rodezya-udi', '1975-06-25', '1979-06-01'],
      ['mozambik', 'zimbabve-rodezya', '1979-06-01', '1979-12-12']] },
  { ad: 'moz-zaf', ne: ['MOZ', 'ZAF'], not: 'Portekiz-Transvaal antlasmasi 29.07.1869 ve MacMahon hakem karari 24.07.1875 hatti.',
    dayanak: ['MacMahon hakem karari 24.07.1875 (Hertslet)', B], donem: [
      ['portekiz-mozambik', 'guney-afrika-cumhuriyeti', '1961-05-31', '1974-09-20'],
      ['mozambik-gecis-hukumeti', 'guney-afrika-cumhuriyeti', '1974-09-20', '1975-06-25'],
      ['mozambik', 'guney-afrika-cumhuriyeti', '1975-06-25']] },
];
