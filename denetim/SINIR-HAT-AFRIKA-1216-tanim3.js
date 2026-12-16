// Parti 3: Kuzey Afrika ve Sahra
const B = 'Brownlie, African Boundaries (1979)';
const O = 'OAU Kahire karari AHG/Res.16(I), 1964';
module.exports = [
  { ad: 'dza-mar', ne: ['DZA', 'MAR'], not: 'Rabat sozlesmesi 15.06.1972 (Fas onayi 1992); 1972 oncesi fiili hat (1963 Kum Savasi), D. Teniet Sasi guneyi 1845te cizilmedi.',
    dayanak: ['Cezayir-Fas Sinir Sozlesmesi, Rabat 15.06.1972', 'Lalla Maghnia Antlasmasi 18.03.1845', B], donem: [
      ['cezayir', 'fas', '1962-07-05', '1972-06-15', 'D'],
      ['cezayir', 'fas', '1972-06-15']] },
  { ad: 'dza-tun', ne: ['DZA', 'TUN'], not: 'Cezayir-Tunus anlasmalari 1970 ve 19.03.1983 (guney kesim); oncesi Fransiz idare hatti.',
    dayanak: ['Cezayir-Tunus sinir anlasmasi 19.03.1983', B], donem: [
      ['cezayir-fransiz', 'tunus-beyligi-fransiz', '1923-10-29', '1956-03-20', 'C'],
      ['cezayir', 'tunus', '1962-07-05']] },
  { ad: 'lby-tun', ne: ['LBY', 'TUN'], not: 'Trablus sozlesmesi 19.05.1910 (Osmanli-Tunus) hatti, 1911 isaretleme.',
    dayanak: ['Trablus Sozlesmesi 19.05.1910 (Hertslet)', B], donem: [
      ['italyan-libya', 'tunus-beyligi-fransiz', '1912-10-18', '1943-01-23'],
      ['libya-ingiliz-askeri-idaresi', 'tunus-beyligi-fransiz', '1943-01-23', '1951-12-24'],
      ['libya-krallik', 'tunus-beyligi-fransiz', '1951-12-24', '1956-03-20'],
      ['libya-krallik', 'tunus', '1957-07-25', '1969-09-01'],
      ['libya-krallik', 'tunus-krallik', '1956-03-20', '1957-07-25'],
      ['libya-cumhuriyet-cemahiriye', 'tunus', '1969-09-01']] },
  { ad: 'dza-lby', ne: ['DZA', 'LBY'], sinif: 'C', not: 'Fransiz-Libya antlasmasi 10.08.1955 ve 26.12.1956 duzenlemesi; guneydogu kesimi Libyaca tartisildi.',
    dayanak: ['Fransa-Libya Dostluk Antlasmasi 10.08.1955', B], donem: [
      ['cezayir', 'libya-krallik', '1962-07-05', '1969-09-01'],
      ['cezayir', 'libya-cumhuriyet-cemahiriye', '1969-09-01']] },
  { ad: 'dza-ner', ne: ['DZA', 'NER'], not: 'Cezayir-Nijer protokolu 05.01.1983 (oncesi Fransiz idare hatti).',
    dayanak: ['Cezayir-Nijer sinir protokolu 05.01.1983', B], donem: [['cezayir', 'nijer', '1962-07-05']] },
  { ad: 'dza-mli', ne: ['DZA', 'MLI'], not: 'Cezayir-Mali anlasmasi 08.05.1983 (oncesi Fransiz idare hatti).',
    dayanak: ['Cezayir-Mali sinir anlasmasi 08.05.1983', B], donem: [['cezayir', 'mali', '1962-07-05']] },
  { ad: 'dza-mrt', ne: ['DZA', 'MRT'], not: 'Cezayir-Moritanya sozlesmesi 13.12.1983 (oncesi Fransiz idare hatti).',
    dayanak: ['Cezayir-Moritanya sinir sozlesmesi 13.12.1983', B], donem: [['cezayir', 'moritanya', '1962-07-05']] },
  { ad: 'egy-lby', ne: ['EGY', 'LBY'], not: 'Italyan-Misir anlasmasi 06.12.1925 (25. meridyen ve Jaghbub hatti).',
    dayanak: ['Italya-Misir Anlasmasi 06.12.1925', B], donem: [
      ['libya-krallik', 'misir-kralligi', '1951-12-24', '1953-06-18'],
      ['libya-krallik', 'misir-cumhuriyeti', '1953-06-18', '1958-02-22'],
      ['libya-cumhuriyet-cemahiriye', 'misir-arap-cumhuriyeti', '1971-09-11']] },
  { ad: 'lby-sud', ne: ['LBY', 'SDN+SDS'], not: 'Ingiliz-Italyan notalari 20.07.1934 (Sarra ucgeni Libyaya).',
    dayanak: ['Ingiliz-Italyan-Misir nota teatisi 20.07.1934', B], donem: [
      ['italyan-libya', 'ingiliz-sudani', '1934-07-20', '1943-01-23'],
      ['libya-krallik', 'sudan-cumhuriyeti', '1956-01-01', '1969-09-01'],
      ['libya-cumhuriyet-cemahiriye', 'sudan-cumhuriyeti', '1969-09-01']] },
  { ad: 'lby-ner', ne: ['LBY', 'NER'], sinif: 'C', not: 'Fransiz-Italyan/1955 antlasmasina dayanan hat (Tummo); 1919 Ingiliz-Fransiz beyannamesi cizgisi.',
    dayanak: ['Fransa-Libya Antlasmasi 10.08.1955', B], donem: [
      ['nijer', 'libya-krallik', '1960-08-03', '1969-09-01'],
      ['nijer', 'libya-cumhuriyet-cemahiriye', '1969-09-01']] },
  { ad: 'lby-tcd', ne: ['LBY', 'TCD'], not: '1955 antlasmasi hatti; UAD 03.02.1994 teyit etti. 1973-1994 Aozou seridi Libya fiili isgalinde (isgal hatti cizilmedi, donem atlandi).',
    dayanak: ['Fransa-Libya Antlasmasi 10.08.1955', 'UAD, Territorial Dispute (Libya/Chad), 03.02.1994'], donem: [
      ['libya-krallik', 'cad', '1960-08-11', '1969-09-01'],
      ['libya-cumhuriyet-cemahiriye', 'cad', '1969-09-01', '1973-01-01'],
      ['libya-cumhuriyet-cemahiriye', 'cad', '1994-05-30']] },
  { ad: 'ner-tcd', ne: ['NER', 'TCD'], sinif: 'C', not: 'Fransiz idare siniri (Tibesti 1929da FEAya gecti); bagimsizlikta devralindi.',
    dayanak: [O, B], donem: [['nijer', 'cad', '1960-08-11']] },
  { ad: 'egy-sud', ne: ['EGY', 'SDN'], not: 'Ingiliz-Misir ortak idare sozlesmesi 19.01.1899 (22. paralel); Halayib ve Bir Tavil ihtilafli, NE cizimi.',
    dayanak: ['Sudan Sozlesmesi 19.01.1899 (Hertslet)', B], donem: [
      ['misir-cumhuriyeti', 'sudan-cumhuriyeti', '1956-01-01', '1958-02-22', 'C'],
      ['misir-arap-cumhuriyeti', 'sudan-cumhuriyeti', '1971-09-11', '2000-12-31', 'C']] },
];
