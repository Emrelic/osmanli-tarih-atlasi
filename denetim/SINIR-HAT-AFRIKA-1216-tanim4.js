// Parti 4: Dogu Afrika, Afrika Boynuzu, Orta Afrika
const B = 'Brownlie, African Boundaries (1979)';
const O = 'OAU Kahire karari AHG/Res.16(I), 1964';
const ET = (x, f, t) => [x, f, t];
// Etiyopya kimlikleri: imparatorluk / Derg / gecis / federal
const eth = (diger, f0) => [
  ['habesistan', diger, f0, '1974-09-12'], ['etiyopya-derg', diger, '1974-09-12', '1991-05-29'],
  ['etiyopya-gecis-hukumeti', diger, '1991-05-29', '1995-08-22'], ['etiyopya-federal', diger, '1995-08-22', '2000-12-31']]
  .filter(d => d[2] < d[3]);
const d = (L, s) => L.map(x => s ? [x[0], x[1], x[2], x[3], s] : x);
module.exports = [
  { ad: 'eth-som', ne: ['ETH', 'SOM+SOL'], sinif: 'D', km: 30, not: 'GECICI IDARI HAT (1950/1960 devri, Ogaden): 1897/1908 antlasmalari isaretlenmedi, Somali tanimadi. NE cizimi; 1897 Ingiliz (kuzey) ve 1908 Italyan hatlarindan sapabilir.',
    dayanak: ['Ingiliz-Etiyopya Antlasmasi 14.05.1897', 'Italyan-Etiyopya Sozlesmesi 16.05.1908 (Hertslet)', B], donem: eth('somali-cumhuriyeti', '1960-07-01') },
  { ad: 'eth-ken', ne: ['ETH', 'KEN'], not: 'Etiyopya-Kenya sinir antlasmasi 09.06.1970 (oncesi 1907 ve 1947 hatlari).',
    dayanak: ['Etiyopya-Kenya Sinir Antlasmasi 09.06.1970', B], donem: eth('kenya', '1963-12-12') },
  { ad: 'eth-sud', ne: ['ETH+ERI', 'SDN+SDS'], sinif: 'C', not: '15.05.1902 antlasmasi (Gwynn isaretlemesi 1903); el-Faseka ihtilafli. Eritre kesimi dahil.',
    dayanak: ['Ingiliz-Etiyopya Antlasmasi 15.05.1902 (Hertslet)', B], donem: [['habesistan', 'sudan-cumhuriyeti', '1956-01-01', '1974-09-12'], ['etiyopya-derg', 'sudan-cumhuriyeti', '1974-09-12', '1991-05-29']] },
  { ad: 'eth-sud-b', ne: ['ETH', 'SDN+SDS'], sinif: 'C', not: '15.05.1902 antlasmasi; Eritre ayrildiktan sonra Etiyopya kesimi.',
    dayanak: ['Ingiliz-Etiyopya Antlasmasi 15.05.1902 (Hertslet)', B], donem: [['etiyopya-gecis-hukumeti', 'sudan-cumhuriyeti', '1991-05-29', '1995-08-22'], ['etiyopya-federal', 'sudan-cumhuriyeti', '1995-08-22']] },
  { ad: 'eri-sud', ne: ['ERI', 'SDN'], not: 'Ingiliz-Italyan anlasmalari 1898-1901 hatti.',
    dayanak: ['Ingiliz-Italyan Protokolleri 1898-1901 (Hertslet)', B], donem: [['eritre', 'sudan-cumhuriyeti', '1991-05-24']] },
  { ad: 'eri-eth', ne: ['ERI', 'ETH'], sinif: 'C', not: '1900, 1902, 1908 antlasmalari; 1998-2000 savasi, komisyon karari 13.04.2002 (kesit disi).',
    dayanak: ['Italyan-Etiyopya Antlasmalari 1900, 1902, 1908', 'Eritre-Etiyopya Sinir Komisyonu karari 13.04.2002'], donem: [['eritre', 'etiyopya-gecis-hukumeti', '1991-05-29', '1995-08-22'], ['eritre', 'etiyopya-federal', '1995-08-22']] },
  { ad: 'dji-eth', ne: ['DJI', 'ETH+ERI'], not: 'Fransiz-Etiyopya sozlesmesi 20.03.1897 ve 16.01.1954 protokolu. Eritre kesimi dahil.',
    dayanak: ['Fransiz-Etiyopya Sozlesmesi 20.03.1897 (Hertslet)', 'Protokol 16.01.1954', B], donem: [
      ['afar-issa-fransiz-bolgesi', 'habesistan', '1967-07-03', '1974-09-12'], ['afar-issa-fransiz-bolgesi', 'etiyopya-derg', '1974-09-12', '1977-06-27'], ['cibuti', 'etiyopya-derg', '1977-06-27', '1991-05-29']] },
  { ad: 'dji-eth-b', ne: ['DJI', 'ETH'], not: 'Fransiz-Etiyopya sozlesmesi 20.03.1897 ve 1954 protokolu.',
    dayanak: ['Fransiz-Etiyopya Sozlesmesi 20.03.1897 (Hertslet)', B], donem: [['cibuti', 'etiyopya-gecis-hukumeti', '1991-05-29', '1995-08-22'], ['cibuti', 'etiyopya-federal', '1995-08-22']] },
  { ad: 'dji-som', ne: ['DJI', 'SOM+SOL'], not: 'Ingiliz-Fransiz anlasmasi 02.02.1888 (Zeyla-Loyada).',
    dayanak: ['Ingiliz-Fransiz Anlasmasi 02.02.1888 (Hertslet)', B], donem: [
      ['afar-issa-fransiz-bolgesi', 'somali-cumhuriyeti', '1967-07-03', '1977-06-27'], ['cibuti', 'somali-cumhuriyeti', '1977-06-27']] },
  { ad: 'ken-som', ne: ['KEN', 'SOM'], not: 'Jubaland devri: Ingiliz-Italyan antlasmasi 15.07.1924 hatti.',
    dayanak: ['Ingiliz-Italyan Antlasmasi 15.07.1924', B], donem: [
      ['ingiliz-kenya-kolonisi', 'italyan-somali', '1925-06-29', '1941-02-25'],
      ['ingiliz-kenya-kolonisi', 'somali-italyan-vesayet', '1950-04-01', '1960-07-01'],
      ['ingiliz-kenya-kolonisi', 'somali-cumhuriyeti', '1960-07-01', '1963-12-12'],
      ['kenya', 'somali-cumhuriyeti', '1963-12-12']] },
  { ad: 'ken-uga', ne: ['KEN', 'UGA'], sinif: 'C', not: '1926 Rudolf bolgesi devri sonrasi Ingiliz idare siniri.',
    dayanak: ['Kenya Colony and Protectorate (Boundaries) Order in Council 1926', B], donem: [
      ['ingiliz-kenya-kolonisi', 'ingiliz-uganda-himayesi', '1926-02-01', '1962-10-09'],
      ['ingiliz-kenya-kolonisi', 'uganda', '1962-10-09', '1963-12-12'], ['kenya', 'uganda', '1963-12-12']] },
  { ad: 'ken-sud', ne: ['KEN', 'SDS+SDN'], sinif: 'D', km: 20, not: 'Fiili idare hatti (Ilemi ucgeni ihtilafli; 1914 ve 1938 hatlari farkli).',
    dayanak: ['Uganda-Sudan sinir duzenlemesi 1914', B], donem: [['kenya', 'sudan-cumhuriyeti', '1963-12-12']] },
  { ad: 'uga-sud', ne: ['UGA', 'SDS+SDN'], sinif: 'C', not: '21.04.1914 Sudan-Uganda duzenlemesi.',
    dayanak: ['Sudan-Uganda Boundary Rectification 21.04.1914 (Hertslet)', B], donem: [['uganda', 'sudan-cumhuriyeti', '1962-10-09']] },
  { ad: 'uga-rwa', ne: ['UGA', 'RWA'], not: 'Ingiliz-Alman-Belcika duzenlemesi 14.05.1910.',
    dayanak: ['Ingiliz-Alman Anlasmasi 14.05.1910 (Hertslet)', B], donem: [['uganda', 'ruanda-cumhuriyeti', '1962-10-09']] },
  { ad: 'rwa-tza', ne: ['RWA', 'TZA'], not: 'Ingiliz-Belcika duzenlemesi 03.08.1923 / 22.11.1934 (Kagera nehri).',
    dayanak: ['Ingiliz-Belcika Antlasmasi 22.11.1934', B], donem: [['ruanda-cumhuriyeti', 'tanzanya', '1964-04-26']] },
  { ad: 'sds-sdn', ne: ['SDS', 'SDN'], sinif: 'C', km: 20, not: 'Guney Sudan ozerk bolge idare siniri (01.01.1956 vilayet siniri); NE bugunku hat vekil, Abyei belirsiz.',
    dayanak: ['Addis Ababa Anlasmasi 27.02.1972', B], donem: [['guney-sudan-ozerk-bolge', 'sudan-cumhuriyeti', '1972-02-27', '1983-06-05']] },
  { ad: 'caf-sud', ne: ['CAF', 'SDN+SDS'], not: 'Ingiliz-Fransiz sozlesmesi 08.09.1919 ve protokol 10.01.1924 (su bolumu).',
    dayanak: ['Ingiliz-Fransiz Beyannamesi 21.03.1899 ve Sozlesmesi 08.09.1919', 'Protokol 10.01.1924', B], donem: [
      ['fransiz-ekvator-afrikasi', 'ingiliz-sudani', '1924-01-10', '1956-01-01'], ['orta-afrika-cumhuriyeti', 'sudan-cumhuriyeti', '1960-08-13']] },
  { ad: 'tcd-sud', ne: ['TCD', 'SDN'], not: 'Ingiliz-Fransiz sozlesmesi 08.09.1919 ve protokol 10.01.1924.',
    dayanak: ['Ingiliz-Fransiz Sozlesmesi 08.09.1919', 'Protokol 10.01.1924', B], donem: [
      ['fransiz-ekvator-afrikasi', 'ingiliz-sudani', '1924-01-10', '1956-01-01'], ['cad', 'sudan-cumhuriyeti', '1960-08-11']] },
  { ad: 'cmr-nga', ne: ['CMR', 'NGA'], not: '1961 plebisitinden sonraki hat (guneyde 1913 Ingiliz-Alman, kuzeyde manda hatlari; UAD 10.10.2002). Cad Golu kesimi vekil.',
    dayanak: ['Ingiliz-Alman Anlasmasi 11.03.1913', 'UAD, Cameroon v. Nigeria, 10.10.2002', B], donem: [['kamerun', 'nijerya', '1961-10-01']] },
  { ad: 'cmr-tcd', ne: ['CMR', 'TCD'], sinif: 'C', not: 'FEA idare siniri / 1908 Alman-Fransiz hatti; bagimsizlikta devralindi.',
    dayanak: ['Alman-Fransiz Sozlesmesi 18.04.1908 (Hertslet)', B], donem: [['kamerun', 'cad', '1960-08-11']] },
  { ad: 'cmr-caf', ne: ['CMR', 'CAF'], sinif: 'C', not: '1908 Alman-Fransiz hatti; bagimsizlikta devralindi.',
    dayanak: ['Alman-Fransiz Sozlesmesi 18.04.1908 (Hertslet)', B], donem: [['kamerun', 'orta-afrika-cumhuriyeti', '1960-08-13']] },
  { ad: 'cmr-cog', ne: ['CMR', 'COG'], sinif: 'C', not: '1908 Alman-Fransiz hatti (1919 sonrasi manda siniri).',
    dayanak: ['Alman-Fransiz Sozlesmesi 18.04.1908 (Hertslet)', B], donem: [['kamerun', 'kongo-brazzaville', '1960-08-15']] },
  { ad: 'cmr-gab', ne: ['CMR', 'GAB'], sinif: 'C', not: '1908 Alman-Fransiz hatti.',
    dayanak: ['Alman-Fransiz Sozlesmesi 18.04.1908 (Hertslet)', B], donem: [['kamerun', 'gabon', '1960-08-17']] },
  { ad: 'cmr-gnq', ne: ['CMR', 'GNQ'], not: 'Fransiz-Ispanyol sozlesmesi 27.06.1900 (Alman donemi 1885/1900 hatti).',
    dayanak: ['Fransiz-Ispanyol Sozlesmesi 27.06.1900 (Hertslet)', B], donem: [['kamerun', 'ekvator-ginesi', '1968-10-12']] },
  { ad: 'gab-gnq', ne: ['GAB', 'GNQ'], not: 'Fransiz-Ispanyol sozlesmesi 27.06.1900.',
    dayanak: ['Fransiz-Ispanyol Sozlesmesi 27.06.1900 (Hertslet)', B], donem: [['gabon', 'ekvator-ginesi', '1968-10-12']] },
  { ad: 'gab-cog', ne: ['GAB', 'COG'], sinif: 'C', not: 'FEA idare siniri; bagimsizlikta devralindi.',
    dayanak: [O, B], donem: [['gabon', 'kongo-brazzaville', '1960-08-17']] },
  { ad: 'cog-caf', ne: ['COG', 'CAF'], sinif: 'C', not: 'FEA idare siniri; bagimsizlikta devralindi.',
    dayanak: [O, B], donem: [['kongo-brazzaville', 'orta-afrika-cumhuriyeti', '1960-08-15']] },
];
