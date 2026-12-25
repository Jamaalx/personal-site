export type PressKind = 'about' | 'quoted' | 'work' | 'byline';

export interface PressItem {
  title: string;
  outlet: string;
  url: string;
  /** ISO date printed on the article, or just the year when the exact day is unknown */
  date: string;
  /** about = the piece is about Alex; quoted = quotes Alex on a study; work = covers a product; byline = written by Alex */
  kind: PressKind;
  summary: string;
}

// Real coverage only: headline and date as published. Newest first.
const press: PressItem[] = [
  {
    title:
      'Restaurantele, barurile și firmele de catering din România au vândut 36,21 miliarde de lei în 2025; jumătate dintre firmele cu vânzări au păstrat cel mult 1,7 lei profit din 100 de lei încasați',
    outlet: 'Club Antreprenor',
    url: 'https://www.clubantreprenor.ro/2026/12/02/restaurantele-barurile-si-firmele-de-catering-din-romania-au-vandut-3621-miliarde-de-lei-in-2025-jumatate-dintre-firmele-cu-vanzari-au-pastrat-cel-mult-17-lei-profit-din-100-de-lei-incasati/',
    date: '2026-12-02',
    kind: 'quoted',
    summary:
      'ZED-ZEN’s ranking of 32,742 Romanian HoReCa companies by 2025 sales and profit.',
  },
  {
    title: 'HoReCaOS: cum poate inteligența artificială gestiona un local',
    outlet: 'RefleqtMedia',
    url: 'https://www.refleqtmedia.ro/horecaos-cum-poate-inteligenta-artificiala-gestiona-un-local/',
    date: '2026-11-30',
    kind: 'work',
    summary:
      'What HoReCaOS does for a restaurant and how it works with AI assistants.',
  },
  {
    title:
      'Clujul, pe locul doi în țară la afacerile HoReCa: 954 de firme au avut vânzări de 1,33 miliarde de lei în 2025 dar profituri surprinzător de mici',
    outlet: 'Actual de Cluj',
    url: 'https://actualdecluj.ro/clujul-pe-locul-doi-in-tara-la-afacerile-horeca-954-de-firme-au-avut-vanzari-de-133-miliarde-de-lei-in-2025-dar-profituri-surprinzator-de-mici-cine-sunt-cei-mai-mari-jucatori-din-piata-barurilor-r/',
    date: '2026-11-28',
    kind: 'quoted',
    summary: 'The Cluj-Napoca results of the same HoReCa ranking.',
  },
  {
    title:
      'HoReCa din Cluj-Napoca: afaceri de 1,33 miliarde de lei în 2025, dar marja netă mediană a firmelor a fost de numai 2,3%',
    outlet: 'Făclia',
    url: 'https://ziarulfaclia.ro/horeca-din-cluj-napoca-afaceri-de-133-miliarde-de-lei-in-2025-dar-marja-neta-mediana-a-firmelor-a-fost-de-numai-23/',
    date: '2026-11-26',
    kind: 'quoted',
    summary: 'Why high restaurant sales in Cluj-Napoca leave thin margins.',
  },
  {
    title:
      'Târgu Mureș, orașul barurilor: aproape 4 din 10 firme HoReCa sunt baruri, record între marile orașe ale țării',
    outlet: 'Punctul',
    url: 'https://punctul.ro/targu-mures-orasul-barurilor-aproape-4-din-10-firme-horeca-sunt-baruri-record-intre-marile-orase-ale-tarii/',
    date: '2026-11-23',
    kind: 'quoted',
    summary: 'The Târgu Mureș results: 131 of 328 HoReCa companies are bars.',
  },
  {
    title:
      'HoReCaOS, primul sistem pentru restaurante din România pregătit pentru agenţi AI, a ieşit din beta',
    outlet: 'BURSA',
    url: 'https://www.bursa.ro/horecaos-primul-sistem-pentru-restaurante-din-romania-pregatit-pentru-agenti-ai-a-iesit-din-beta-62159063',
    date: '2026-11-06',
    kind: 'work',
    summary:
      'HoReCaOS leaves beta after eight months in ten partner restaurants.',
  },
  {
    title:
      'Cum vinzi B2B către antreprenori din HoReCa: 5 lecții din marketingul către restaurante',
    outlet: 'Călin Biriș (guest post)',
    url: 'https://calinbiris.ro/cum-vinzi-b2b-catre-antreprenori-din-horeca-5-lectii-din-marketingul-catre-restaurante-guest-post/',
    date: '2026-06-03',
    kind: 'byline',
    summary: 'Five lessons from selling software to restaurant owners.',
  },
  {
    title: 'Calculator online pentru noua salarizare a bugetarilor',
    outlet: 'Cuvântul Liber',
    url: 'https://www.cuvantul-liber.ro/557640/calculator-online-pentru-salarizare/',
    date: '2026-06-02',
    kind: 'work',
    summary: 'The Mureș daily on the public-sector pay calculator.',
  },
  {
    title:
      'Calculator public gratuit pentru noua lege a salarizării: profesorii, directorii, universitarii și toți angajații din sectorul public își pot estima salariul din 2027',
    outlet: 'Edupedu',
    url: 'https://www.edupedu.ro/calculator-public-gratuit-pentru-noua-lege-a-salarizarii-profesorii-directorii-universitarii-si-toti-angajatii-din-sectorul-public-isi-pot-estima-salariul-din-2027-pe-baza-proiectului-publicat-de-g/',
    date: '2026-06-01',
    kind: 'work',
    summary:
      'The free, unofficial calculator for the draft public-sector pay law.',
  },
  {
    title:
      'ZED-ZEN, startup românesc care vrea să digitalizeze restaurantele care jonglează între Glovo, Bolt și Wolt',
    outlet: 'start-up.ro',
    url: 'https://start-up.ro/zed-zen-startup-romanesc-care-vrea-sa-digitalizeze-restaurantele-care-jongleaza-intre-glovo-bolt-si-wolt/',
    date: '2026-04-14',
    kind: 'about',
    summary:
      'Interview on moving from running cafés to building software for restaurants.',
  },
  {
    title:
      'Alex Mantello (ZEDZEN): Digitalizarea devine motorul de creștere pentru HoReCa',
    outlet: 'Business Catalog',
    url: 'https://businesscatalog.ro/alex-mantello-zedzen-digitalizarea-horeca-delivery-marketing-2026/',
    date: '2026-03-03',
    kind: 'about',
    summary:
      'Coverage of my talk at the tourism and HoReCa entrepreneurs forum in Bucharest.',
  },
  {
    title:
      'Calculatorul pentru noua lege a salarizării. Câți bani vor câștiga, de fapt, profesorii și angajații din educație. Își pot estima veniturile',
    outlet: 'Capital',
    url: 'https://www.capital.ro/calculatorul-pentru-noua-lege-a-salarizarii-cati-bani-vor-castiga-de-fapt-profesorii-si-angajatii-din-educatie-isi-pot-estima-veniturile.html',
    date: '2026',
    kind: 'work',
    summary:
      'What teachers and education staff would earn, using the same calculator.',
  },
  {
    title:
      'Radio Târgu Mureș: #GreenReghin – ecologizare prin artă și voluntariat',
    outlet: 'România de nota 10',
    url: 'https://www.romaniadenota10.ro/2020/08/20/radio-targu-mures-greenreghin-ecologizare-prin-arta-si-voluntariat/',
    date: '2020-08-20',
    kind: 'about',
    summary:
      'On #greenReghin, the volunteer clean-up project I started in Reghin in 2019.',
  },
];

export default press;
