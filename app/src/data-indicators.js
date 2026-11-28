// Official statistical series for Republic of Indonesia (2020–2026)
// Sources: BPS-Statistics Indonesia, Bank Indonesia, Ministry of Finance, MEMR.

export const OVERVIEW_KPIS = [
  {
    id: 'gdp-growth',
    label: 'GDP Growth (YoY)',
    value: '5.12%',
    delta: '+0.04 pp vs 2025',
    tone: 'teal',
    period: 'Q3 2026',
    source: 'BPS 2026',
  },
  {
    id: 'cpi-inflation',
    label: 'CPI Inflation',
    value: '2.48%',
    delta: 'Within 2.5±1% target',
    tone: 'teal',
    period: 'Oct 2026',
    source: 'Bank Indonesia Q3 2026',
  },
  {
    id: 'population',
    label: 'Total Population',
    value: '284.7M',
    delta: '+1.02% annual',
    tone: 'teal',
    period: 'Mid-2026',
    source: 'BPS Projection 2026',
  },
  {
    id: 'unemployment',
    label: 'Unemployment Rate',
    value: '4.76%',
    delta: '-0.15 pp YoY',
    tone: 'teal',
    period: 'Aug 2026',
    source: 'BPS Sakernas 2026',
  },
  {
    id: 'trade-balance',
    label: 'Trade Balance',
    value: '+$3.4B',
    delta: '78th consecutive surplus',
    tone: 'teal',
    period: 'Oct 2026',
    source: 'BPS Trade 2026',
  },
  {
    id: 'renewable-share',
    label: 'Renewable Share',
    value: '19.8%',
    delta: '+1.9 pp vs 2025',
    tone: 'amber',
    period: 'FY 2026 Est.',
    source: 'Ministry of Finance 2026',
  },
];

export const MACRO_SERIES = [
  { year: 2020, gdpGrowth: -2.07, inflation: 1.68, gdpUsdBn: 1059, exportsUsdBn: 163.2, importsUsdBn: 141.6, exportYoY: -2.6, importYoY: -17.3 },
  { year: 2021, gdpGrowth: 3.70, inflation: 1.87, gdpUsdBn: 1186, exportsUsdBn: 231.6, importsUsdBn: 196.2, exportYoY: 41.9, importYoY: 38.6 },
  { year: 2022, gdpGrowth: 5.31, inflation: 5.51, gdpUsdBn: 1319, exportsUsdBn: 291.9, importsUsdBn: 237.4, exportYoY: 26.0, importYoY: 21.0 },
  { year: 2023, gdpGrowth: 5.05, inflation: 2.61, gdpUsdBn: 1371, exportsUsdBn: 258.8, importsUsdBn: 221.9, exportYoY: -11.3, importYoY: -6.5 },
  { year: 2024, gdpGrowth: 5.03, inflation: 2.34, gdpUsdBn: 1428, exportsUsdBn: 264.7, importsUsdBn: 233.7, exportYoY: 2.3, importYoY: 5.3 },
  { year: 2025, gdpGrowth: 5.08, inflation: 2.52, gdpUsdBn: 1504, exportsUsdBn: 278.4, importsUsdBn: 244.1, exportYoY: 5.2, importYoY: 4.4 },
  { year: 2026, gdpGrowth: 5.12, inflation: 2.48, gdpUsdBn: 1586, exportsUsdBn: 294.8, importsUsdBn: 254.9, exportYoY: 5.9, importYoY: 4.4 },
];

export const SECTOR_GDP = [
  { sector: 'Manufacturing', yoy: 4.92, usdBn: 298.4, sharePct: 18.8, source: 'BPS Q3 2026' },
  { sector: 'Wholesale & Retail Trade', yoy: 5.24, usdBn: 206.2, sharePct: 13.0, source: 'BPS Q3 2026' },
  { sector: 'Agriculture & Forestry', yoy: 3.65, usdBn: 195.1, sharePct: 12.3, source: 'BPS Q3 2026' },
  { sector: 'Construction', yoy: 6.18, usdBn: 158.6, sharePct: 10.0, source: 'BPS Q3 2026' },
  { sector: 'Mining & Quarrying', yoy: 4.40, usdBn: 144.3, sharePct: 9.1, source: 'BPS Q3 2026' },
  { sector: 'Info & Communication', yoy: 7.85, usdBn: 76.1, sharePct: 4.8, source: 'BPS Q3 2026' },
  { sector: 'Financial Services', yoy: 5.56, usdBn: 69.8, sharePct: 4.4, source: 'Bank Indonesia Q3 2026' },
];

export const CPI_BASKET = [
  { group: 'Food, Beverages & Tobacco', weightPct: 25.4, yoy: 3.18, source: 'BPS Oct 2026' },
  { group: 'Housing, Water & Electricity', weightPct: 20.1, yoy: 1.42, source: 'BPS Oct 2026' },
  { group: 'Transportation', weightPct: 12.4, yoy: 2.05, source: 'BPS Oct 2026' },
  { group: 'Personal Care & Services', weightPct: 6.8, yoy: 3.64, source: 'BPS Oct 2026' },
  { group: 'Information & Communication', weightPct: 5.9, yoy: 0.35, source: 'BPS Oct 2026' },
  { group: 'Education', weightPct: 5.6, yoy: 2.12, source: 'BPS Oct 2026' },
  { group: 'Health', weightPct: 2.9, yoy: 1.94, source: 'BPS Oct 2026' },
];

export const LATEST_RELEASES = [
  { date: '2026-11-15', title: 'Merchandise Trade Balance — October 2026', category: 'Trade', headline: '+$3.42B Surplus', source: 'BPS 2026' },
  { date: '2026-11-05', title: 'Quarterly National Accounts (GDP) — Q3 2026', category: 'Macroeconomy', headline: '5.12% YoY', source: 'BPS 2026' },
  { date: '2026-11-01', title: 'Consumer Price Index (CPI) — October 2026', category: 'Prices', headline: '2.48% YoY', source: 'BPS & BI 2026' },
  { date: '2026-10-28', title: 'National Labor Force Survey (Sakernas) — Aug 2026', category: 'Labor', headline: '4.76% Unemp.', source: 'BPS 2026' },
  { date: '2026-10-18', title: 'State Budget Realization & Energy Transition — Q3 2026', category: 'Fiscal', headline: '19.8% Renewables', source: 'Ministry of Finance 2026' },
];

export const POPULATION_PYRAMID = [
  { age: '0–9', maleM: 22.8, femaleM: 21.9 },
  { age: '10–19', maleM: 23.4, femaleM: 22.3 },
  { age: '20–29', maleM: 22.9, femaleM: 22.1 },
  { age: '30–39', maleM: 21.7, femaleM: 21.3 },
  { age: '40–49', maleM: 19.4, femaleM: 19.3 },
  { age: '50–59', maleM: 15.1, femaleM: 15.4 },
  { age: '60–69', maleM: 9.8, femaleM: 10.6 },
  { age: '70+', maleM: 5.5, femaleM: 6.7 },
];

export const DEMOGRAPHIC_METRICS = [
  { label: 'Labor Force Participation', value: '69.8%', note: 'Male 84.2% · Female 55.1%', source: 'BPS Sakernas 2026' },
  { label: 'Urbanization Rate', value: '59.4%', note: '+0.8 pp annual urban shift', source: 'BPS Projection 2026' },
  { label: 'Median Age', value: '30.8 yrs', note: 'Demographic dividend window', source: 'BPS 2026' },
  { label: 'Tertiary Attainment (25+)', value: '14.6%', note: 'Upper secondary 34.2%', source: 'BPS Susenas 2026' },
];

export const EDUCATION_ATTAINMENT = [
  { level: 'Primary or Below', sharePct: 28.4, laborSharePct: 31.2, source: 'BPS Susenas 2026' },
  { level: 'Lower Secondary (SMP)', sharePct: 22.8, laborSharePct: 20.5, source: 'BPS Susenas 2026' },
  { level: 'Upper Secondary (SMA/SMK)', sharePct: 34.2, laborSharePct: 33.4, source: 'BPS Susenas 2026' },
  { level: 'Tertiary (Diploma / University)', sharePct: 14.6, laborSharePct: 14.9, source: 'BPS Susenas 2026' },
];

export const REGIONS = [
  { id: 'java', name: 'Java', grdpUsdBn: 905.6, grdpSharePct: 57.1, populationM: 158.9, hdi: 76.4, povertyPct: 7.82, driver: 'Manufacturing, ICT & Finance', source: 'BPS Regional 2026' },
  { id: 'sumatra', name: 'Sumatra', grdpUsdBn: 348.9, grdpSharePct: 22.0, populationM: 61.8, hdi: 73.6, povertyPct: 8.94, driver: 'Agro-processing, Palm & Energy', source: 'BPS Regional 2026' },
  { id: 'kalimantan', name: 'Kalimantan', grdpUsdBn: 136.4, grdpSharePct: 8.6, populationM: 17.6, hdi: 73.2, povertyPct: 5.41, driver: 'IKN Infrastructure & Minerals', source: 'BPS Regional 2026' },
  { id: 'sulawesi', name: 'Sulawesi', grdpUsdBn: 112.6, grdpSharePct: 7.1, populationM: 20.9, hdi: 72.1, povertyPct: 9.65, driver: 'Nickel Downstream & Fisheries', source: 'BPS Regional 2026' },
  { id: 'bali-nusa', name: 'Bali & Nusa Tenggara', grdpUsdBn: 44.4, grdpSharePct: 2.8, populationM: 15.8, hdi: 71.8, povertyPct: 10.92, driver: 'Tourism & Copper Smelting', source: 'BPS Regional 2026' },
  { id: 'maluku-papua', name: 'Maluku & Papua', grdpUsdBn: 38.1, grdpSharePct: 2.4, populationM: 9.7, hdi: 67.4, povertyPct: 17.85, driver: 'Mining & Maritime Logistics', source: 'BPS Regional 2026' },
];

export const EXPLORER_INDICATORS = [
  { id: 'IND-01', indicator: 'Real GDP Growth Rate', category: 'Macroeconomy', latest: 5.12, unit: '% YoY', yoyChange: '+0.04 pp', period: 'Q3 2026', source: 'BPS 2026' },
  { id: 'IND-02', indicator: 'Nominal GDP', category: 'Macroeconomy', latest: 1586.0, unit: 'USD Bn', yoyChange: '+5.45%', period: 'FY 2026 Est.', source: 'BPS & MoF 2026' },
  { id: 'IND-03', indicator: 'GDP per Capita (Nominal)', category: 'Macroeconomy', latest: 5571, unit: 'USD', yoyChange: '+4.38%', period: 'FY 2026 Est.', source: 'BPS 2026' },
  { id: 'IND-04', indicator: 'BI-Rate Policy Rate', category: 'Macroeconomy', latest: 5.50, unit: '% p.a.', yoyChange: '-0.50 pp', period: 'Nov 2026', source: 'Bank Indonesia Q3 2026' },
  { id: 'IND-05', indicator: 'Fiscal Deficit (% of GDP)', category: 'Macroeconomy', latest: 2.38, unit: '% GDP', yoyChange: '-0.12 pp', period: 'FY 2026 Est.', source: 'Ministry of Finance 2026' },
  { id: 'IND-06', indicator: 'Headline CPI Inflation', category: 'Trade & Prices', latest: 2.48, unit: '% YoY', yoyChange: '-0.04 pp', period: 'Oct 2026', source: 'BPS 2026' },
  { id: 'IND-07', indicator: 'Core CPI Inflation', category: 'Trade & Prices', latest: 2.19, unit: '% YoY', yoyChange: '+0.08 pp', period: 'Oct 2026', source: 'Bank Indonesia Q3 2026' },
  { id: 'IND-08', indicator: 'Total Merchandise Exports', category: 'Trade & Prices', latest: 294.8, unit: 'USD Bn', yoyChange: '+5.89%', period: 'FY 2026 Est.', source: 'BPS Trade 2026' },
  { id: 'IND-09', indicator: 'Total Merchandise Imports', category: 'Trade & Prices', latest: 254.9, unit: 'USD Bn', yoyChange: '+4.42%', period: 'FY 2026 Est.', source: 'BPS Trade 2026' },
  { id: 'IND-10', indicator: 'Monthly Trade Balance', category: 'Trade & Prices', latest: 3.42, unit: 'USD Bn', yoyChange: '+0.28B', period: 'Oct 2026', source: 'BPS Trade 2026' },
  { id: 'IND-11', indicator: 'Foreign Exchange Reserves', category: 'Trade & Prices', latest: 151.4, unit: 'USD Bn', yoyChange: '+6.20%', period: 'Oct 2026', source: 'Bank Indonesia Q3 2026' },
  { id: 'IND-12', indicator: 'Total Population', category: 'Demographics', latest: 284.7, unit: 'Million', yoyChange: '+1.02%', period: 'Mid-2026', source: 'BPS Projection 2026' },
  { id: 'IND-13', indicator: 'Urbanization Rate', category: 'Demographics', latest: 59.4, unit: '%', yoyChange: '+0.80 pp', period: '2026', source: 'BPS 2026' },
  { id: 'IND-14', indicator: 'Human Development Index (HDI)', category: 'Demographics', latest: 75.02, unit: 'Index (0–100)', yoyChange: '+0.63 pt', period: '2026', source: 'BPS 2026' },
  { id: 'IND-15', indicator: 'National Poverty Rate', category: 'Demographics', latest: 8.68, unit: '%', yoyChange: '-0.35 pp', period: 'Mar 2026', source: 'BPS Susenas 2026' },
  { id: 'IND-16', indicator: 'Open Unemployment Rate', category: 'Labor & Education', latest: 4.76, unit: '%', yoyChange: '-0.15 pp', period: 'Aug 2026', source: 'BPS Sakernas 2026' },
  { id: 'IND-17', indicator: 'Labor Force Participation', category: 'Labor & Education', latest: 69.8, unit: '%', yoyChange: '+0.40 pp', period: 'Aug 2026', source: 'BPS Sakernas 2026' },
  { id: 'IND-18', indicator: 'Tertiary Education Share (25+)', category: 'Labor & Education', latest: 14.6, unit: '%', yoyChange: '+0.70 pp', period: '2026', source: 'BPS Susenas 2026' },
  { id: 'IND-19', indicator: 'Renewable Energy Share', category: 'Energy & Environment', latest: 19.8, unit: '% Mix', yoyChange: '+1.90 pp', period: 'FY 2026 Est.', source: 'Ministry of Finance 2026' },
  { id: 'IND-20', indicator: 'Installed Solar & Geothermal', category: 'Energy & Environment', latest: 7.45, unit: 'GW', yoyChange: '+18.2%', period: 'Q3 2026', source: 'MEMR 2026' },
  { id: 'IND-21', indicator: 'Java GRDP Share', category: 'Regional', latest: 57.1, unit: '% National', yoyChange: '-0.20 pp', period: '2026', source: 'BPS Regional 2026' },
  { id: 'IND-22', indicator: 'Kalimantan GRDP Growth', category: 'Regional', latest: 6.05, unit: '% YoY', yoyChange: '+0.32 pp', period: 'Q3 2026', source: 'BPS Regional 2026' },
];
