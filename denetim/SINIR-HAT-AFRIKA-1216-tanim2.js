// Parti 2: Bati Afrika kiyisi (Gana-Togo-Benin-Nijer-Nijerya-Volta)
const B = 'Brownlie, African Boundaries (1979)';
module.exports = [
  { ad: 'gha-tgo', ne: ['GHA', 'TGO'], not: 'Milner-Simon bolusumu 10.07.1919 ve 1929 isaretleme protokolu hatti.',
    dayanak: ['Milner-Simon Deklarasyonu 10.07.1919', 'Ingiliz-Fransiz sinir protokolu 1929', B], donem: [
      ['ingiliz-togoland', 'fransiz-togo', '1922-07-20', '1957-03-06'],
      ['gana', 'fransiz-togo', '1957-03-06', '1960-04-27'],
      ['gana', 'togo', '1960-04-27']] },
  { ad: 'ben-tgo', ne: ['BEN', 'TGO'], not: 'Fransiz-Alman sozlesmesi 23.07.1897; 1919 sonrasi Fransiz idare siniri.',
    dayanak: ['Fransiz-Alman Sozlesmesi 23.07.1897 (Hertslet)', B], donem: [
      ['fransiz-bati-afrika', 'fransiz-togo', '1922-07-20', '1959-01-01'],
      ['dahomey-benin', 'togo', '1960-08-01']] },
  { ad: 'ner-nga', ne: ['NER', 'NGA'], not: 'Ingiliz-Fransiz sozlesmesi 29.05.1906 (1910 isaretleme protokolu).',
    dayanak: ['Ingiliz-Fransiz Sozlesmesi 29.05.1906 (Hertslet)', B], donem: [
      ['fransiz-bati-afrika', 'ingiliz-nijerya', '1923-10-29', '1959-01-01'],
      ['nijer', 'nijerya', '1960-10-01']] },
  { ad: 'ben-nga', ne: ['BEN', 'NGA'], not: 'Ingiliz-Fransiz sozlesmesi 14.06.1898 ve 19.10.1906.',
    dayanak: ['Ingiliz-Fransiz Sozlesmesi 14.06.1898 (Hertslet)', B], donem: [
      ['fransiz-bati-afrika', 'ingiliz-nijerya', '1923-10-29', '1959-01-01'],
      ['dahomey-benin', 'nijerya', '1960-10-01']] },
  { ad: 'bfa-gha', ne: ['BFA', 'GHA'], not: 'Ingiliz-Fransiz anlasmasi 14.06.1898 (11. paralel kesimleri).',
    dayanak: ['Ingiliz-Fransiz Sozlesmesi 14.06.1898 (Hertslet)', B], donem: [
      ['fransiz-bati-afrika', 'ingiliz-altin-kiyisi', '1923-10-29', '1957-03-06'],
      ['yukari-volta-burkina', 'gana', '1960-08-05']] },
  { ad: 'civ-gha', ne: ['CIV', 'GHA'], not: 'Ingiliz-Fransiz duzenlemeleri 1889, 1898.',
    dayanak: ['Ingiliz-Fransiz Anlasmasi 10.08.1889 (Hertslet)', B], donem: [
      ['fransiz-bati-afrika', 'ingiliz-altin-kiyisi', '1923-10-29', '1957-03-06'],
      ['fildisi-sahili', 'gana', '1960-08-07']] },
  { ad: 'bfa-tgo', ne: ['BFA', 'TGO'], not: 'Fransiz-Alman sozlesmesi 23.07.1897 hatti.',
    dayanak: ['Fransiz-Alman Sozlesmesi 23.07.1897 (Hertslet)', B], donem: [['yukari-volta-burkina', 'togo', '1960-08-05']] },
  { ad: 'ben-bfa', ne: ['BEN', 'BFA'], sinif: 'C', not: 'Fransiz Bati Afrikasi idare siniri; bagimsizlikta devralindi.',
    dayanak: ['OAU Kahire karari AHG/Res.16(I), 1964', B], donem: [['dahomey-benin', 'yukari-volta-burkina', '1960-08-05']] },
  { ad: 'ben-ner', ne: ['BEN', 'NER'], sinif: 'C', not: 'Nijer-Mekrou nehir hatti (FBA idare siniri); Lete adasi ihtilafi (UAD 2005).',
    dayanak: ['UAD, Frontier Dispute (Benin/Niger), 12.07.2005', B], donem: [['dahomey-benin', 'nijer', '1960-08-03']] },
  { ad: 'bfa-ner', ne: ['BFA', 'NER'], sinif: 'C', not: 'FBA idare siniri (1927 kararnamesi); kesin hat UAD 16.04.2013 kararina kadar ihtilafli.',
    dayanak: ['UAD, Frontier Dispute (Burkina Faso/Niger), 16.04.2013', B], donem: [['yukari-volta-burkina', 'nijer', '1960-08-05']] },
  { ad: 'bfa-mli', ne: ['BFA', 'MLI'], sinif: 'C', not: 'FBA idare siniri; Agacher kesimi UAD 22.12.1986 kararina kadar ihtilafli (bugunku hat).',
    dayanak: ['UAD, Frontier Dispute (Burkina Faso/Mali), 22.12.1986', B], donem: [['yukari-volta-burkina', 'mali', '1960-09-22']] },
  { ad: 'mli-ner', ne: ['MLI', 'NER'], sinif: 'C', not: 'FBA idare siniri; bagimsizlikta devralindi.',
    dayanak: ['OAU Kahire karari AHG/Res.16(I), 1964', B], donem: [['mali', 'nijer', '1960-09-22']] },
  { ad: 'civ-bfa', ne: ['CIV', 'BFA'], sinif: 'C', not: 'FBA idare siniri (1947 Yukari Volta yeniden kurulusu).',
    dayanak: ['Fransiz yasasi 04.09.1947', B], donem: [['fildisi-sahili', 'yukari-volta-burkina', '1960-08-07']] },
  { ad: 'civ-mli', ne: ['CIV', 'MLI'], sinif: 'C', not: 'FBA idare siniri; bagimsizlikta devralindi.',
    dayanak: ['OAU Kahire karari AHG/Res.16(I), 1964', B], donem: [['fildisi-sahili', 'mali', '1960-09-22']] },
  { ad: 'civ-gin', ne: ['CIV', 'GIN'], sinif: 'C', not: 'FBA idare siniri; bagimsizlikta devralindi.',
    dayanak: ['OAU Kahire karari AHG/Res.16(I), 1964', B], donem: [['fildisi-sahili', 'gine', '1960-08-07']] },
  { ad: 'gin-mli', ne: ['GIN', 'MLI'], sinif: 'C', not: 'FBA idare siniri; bagimsizlikta devralindi.',
    dayanak: ['OAU Kahire karari AHG/Res.16(I), 1964', B], donem: [['gine', 'mali', '1960-09-22']] },
  { ad: 'gin-sen', ne: ['GIN', 'SEN'], sinif: 'C', not: 'FBA idare siniri; bagimsizlikta devralindi.',
    dayanak: ['OAU Kahire karari AHG/Res.16(I), 1964', B], donem: [['gine', 'senegal', '1960-08-20']] },
  { ad: 'gnb-sen', ne: ['GNB', 'SEN'], not: 'Fransiz-Portekiz sozlesmesi 12.05.1886.',
    dayanak: ['Fransiz-Portekiz Sozlesmesi 12.05.1886 (Hertslet)', B], donem: [
      ['portekiz-gine', 'senegal', '1960-08-20', '1973-09-24'],
      ['gine-bissau', 'senegal', '1973-09-24']] },
  { ad: 'gnb-gin', ne: ['GNB', 'GIN'], not: 'Fransiz-Portekiz sozlesmesi 12.05.1886.',
    dayanak: ['Fransiz-Portekiz Sozlesmesi 12.05.1886 (Hertslet)', B], donem: [
      ['portekiz-gine', 'gine', '1958-10-02', '1973-09-24'],
      ['gine-bissau', 'gine', '1973-09-24']] },
  { ad: 'gin-sle', ne: ['GIN', 'SLE'], not: 'Ingiliz-Fransiz anlasmasi 21.01.1895 ve 1912 protokolu.',
    dayanak: ['Ingiliz-Fransiz Anlasmasi 21.01.1895 (Hertslet)', B], donem: [
      ['fransiz-bati-afrika', 'ingiliz-siyera-leon', '1923-10-29', '1958-10-02'],
      ['gine', 'ingiliz-siyera-leon', '1958-10-02', '1961-04-27'],
      ['gine', 'siyera-leon', '1961-04-27']] },
  { ad: 'gin-lbr', ne: ['GIN', 'LBR'], sinif: 'C', not: 'Fransiz-Liberya antlasmalari 1907, 1911.',
    dayanak: ['Fransiz-Liberya Antlasmasi 18.09.1907; Anlasma 13.01.1911 (Hertslet)', B], donem: [['gine', 'liberya', '1958-10-02']] },
];
