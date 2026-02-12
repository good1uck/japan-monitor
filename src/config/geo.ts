import type { Hotspot, ConflictZone, MilitaryBase, UnderseaCable, NuclearFacility, StrategicWaterway, APTGroup, EconomicCenter, Spaceport, CriticalMineralProject } from '@/types';
import { MILITARY_BASES_EXPANDED } from './bases-expanded';

// Hotspot levels are NOT hardcoded - they are dynamically calculated based on news activity
// All hotspots start at 'low' and rise to 'elevated' or 'high' based on matching news items
// Escalation scores: 1=stable, 2=watchlist, 3=elevated, 4=high tension, 5=critical/active conflict
export const INTEL_HOTSPOTS: Hotspot[] = [
  {
    id: 'senkaku',
    name: 'Senkaku Islands',
    subtext: 'Territorial Dispute',
    lat: 25.75,
    lon: 123.47,
    location: 'East China Sea',
    keywords: ['senkaku', 'diaoyu', 'east china sea', 'japan coast guard', 'chinese vessels', 'territorial', 'jcg'],
    agencies: ['JCG', 'PLA Navy', 'JSDF'],
    description: 'Disputed islands administered by Japan, claimed by China and Taiwan. Frequent Chinese coast guard incursions into territorial waters.',
    status: 'Monitoring',
    escalationScore: 3,
    escalationTrend: 'escalating',
    escalationIndicators: ['Chinese coast guard patrols increasing', 'JSDF scrambles rising', 'Fishing fleet confrontations', 'CCG ships entering territorial waters'],
    history: {
      lastMajorEvent: 'Japan nationalization of islands',
      lastMajorEventDate: '2012-09-11',
      precedentCount: 3,
      precedentDescription: 'US reversion to Japan 1972, Japan nationalization 2012, China ADIZ declaration 2013',
      cyclicalRisk: 'Chinese fishing season (Aug-Sep), National Day provocations (Oct 1)',
    },
    whyItMatters: 'Could trigger Article 5 US-Japan alliance commitment; gateway to Taiwan contingency; East China Sea resource control',
  },
  {
    id: 'taiwan_strait',
    name: 'Taiwan Strait',
    subtext: 'China Military Threat',
    lat: 24.0,
    lon: 119.5,
    location: 'Taiwan Strait',
    keywords: ['taiwan', 'strait', 'pla', 'tsmc', 'chinese military', 'invasion', 'blockade', 'taipei', 'cross-strait'],
    agencies: ['PLA', 'ROC Military', 'US 7th Fleet', 'JSDF'],
    description: 'Flashpoint between China and Taiwan with direct implications for Japanese security, shipping lanes, and semiconductor supply chains.',
    status: 'Monitoring',
    escalationScore: 3,
    escalationTrend: 'stable',
    escalationIndicators: ['PLA exercises around Taiwan', 'Chinese military aircraft in Japan ADIZ', 'US arms sales to Taiwan', 'TSMC geopolitics'],
    history: {
      lastMajorEvent: 'Pelosi Taiwan visit / PLA exercises',
      lastMajorEventDate: '2022-08-02',
      precedentCount: 3,
      precedentDescription: '1954-55 Strait Crisis, 1995-96 missile crisis, 2022 PLA live-fire exercises',
      cyclicalRisk: 'US political visits, PRC National Day (Oct 1), Taiwan elections',
    },
    whyItMatters: 'TSMC produces 90% of advanced chips; direct threat to Japanese shipping lanes; potential US-Japan alliance activation',
  },
  {
    id: 'korean_dmz',
    name: 'Korean DMZ',
    subtext: 'North Korea Threat',
    lat: 38.0,
    lon: 127.0,
    location: 'Korean Peninsula DMZ',
    keywords: ['north korea', 'kim', 'pyongyang', 'dprk', 'missile', 'icbm', 'nuclear', 'dmz', 'korean peninsula', 'kim jong un'],
    agencies: ['KPA', 'RGB', 'Lazarus Group', 'US Forces Korea', 'ROK Military'],
    description: 'North Korean nuclear and missile threats directly target Japan. Ballistic missiles have overflown Japanese territory. Abductee issue unresolved.',
    status: 'Monitoring',
    escalationScore: 3,
    escalationTrend: 'stable',
    escalationIndicators: ['ICBM testing resumed', 'Russia-DPRK arms cooperation', 'Missiles over Japan', 'Nuclear warhead miniaturization'],
    history: {
      lastMajorEvent: 'Hwasong-18 ICBM test',
      lastMajorEventDate: '2023-12-18',
      precedentCount: 4,
      precedentDescription: 'Korean War 1950-53, nuclear tests 2006-2017, missiles over Japan 2017/2022, ICBM tests ongoing',
      cyclicalRisk: 'Kim Il-sung birthday (April 15), party anniversaries, missile provocations before summits',
    },
    whyItMatters: 'Nuclear-armed state with missiles targeting Japan; abductee issue unresolved; US-Japan-ROK trilateral security cornerstone',
  },
  {
    id: 'okinawa',
    name: 'Okinawa',
    subtext: 'US Bases / Local Tensions',
    lat: 26.34,
    lon: 127.77,
    location: 'Okinawa Prefecture, Japan',
    keywords: ['okinawa', 'futenma', 'henoko', 'us bases', 'marine corps', 'kadena', 'okinawan', 'base relocation'],
    agencies: ['USMC', 'US Air Force', 'JSDF', 'Okinawa Prefectural Govt'],
    description: 'Hosts 70% of US military facilities in Japan. Ongoing base relocation dispute. Strategic position near Taiwan.',
    status: 'Monitoring',
    escalationScore: 2,
    escalationTrend: 'stable',
    escalationIndicators: ['Henoko relocation protests', 'Base-related incidents', 'China proximity concerns', 'Force realignment plans'],
    history: {
      lastMajorEvent: 'Henoko landfill court ruling',
      lastMajorEventDate: '2023-09-04',
      precedentCount: 3,
      precedentDescription: 'US occupation 1945-1972, Futenma return agreement 1996, Henoko relocation dispute ongoing',
      cyclicalRisk: 'Reversion Day (May 15), G7/summit diplomacy, US election cycles',
    },
    whyItMatters: 'Keystone of US-Japan alliance; first-response position for Taiwan contingency; governance friction with Tokyo',
  },
  {
    id: 'kuril',
    name: 'Kuril Islands',
    subtext: 'Northern Territories',
    lat: 44.5,
    lon: 146.9,
    location: 'Kuril Islands / Northern Territories',
    keywords: ['kuril', 'northern territories', 'russia', 'sakhalin', 'etorofu', 'kunashiri', 'shikotan', 'habomai', 'hoppo ryodo'],
    agencies: ['Russian Eastern MD', 'JSDF', 'MOFA'],
    description: 'Disputed islands occupied by Russia since 1945. No peace treaty signed. Russia has increased military presence.',
    status: 'Monitoring',
    escalationScore: 2,
    escalationTrend: 'stable',
    escalationIndicators: ['Russia military buildup on islands', 'Peace treaty talks suspended', 'Russia-China joint patrols nearby', 'Fishing rights disputes'],
    history: {
      lastMajorEvent: 'Russia suspends peace treaty talks',
      lastMajorEventDate: '2022-03-21',
      precedentCount: 2,
      precedentDescription: 'Soviet occupation 1945, Japan-Soviet Joint Declaration 1956, repeated failed negotiations',
      cyclicalRisk: 'Northern Territories Day (Feb 7), diplomatic summits',
    },
    whyItMatters: 'Unresolved WWII territorial issue; blocks Japan-Russia peace treaty; Russia military buildup in Pacific',
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    subtext: 'Government / Economy',
    lat: 35.68,
    lon: 139.77,
    location: 'Tokyo, Japan',
    keywords: ['tokyo', 'kantei', 'diet', 'boj', 'bank of japan', 'nikkei', 'yen', 'ldp', 'japanese government', 'japan', 'prime minister', 'cabinet'],
    agencies: ['Kantei', 'MOD', 'MOFA', 'BOJ', 'FSA', 'NPA'],
    description: 'Japan\'s political and economic center. Government policy, BOJ monetary decisions, market movements.',
    status: 'Monitoring',
  },
  {
    id: 'fukushima',
    name: 'Fukushima',
    subtext: 'Decommission / Water',
    lat: 37.42,
    lon: 141.03,
    location: 'Fukushima Prefecture, Japan',
    keywords: ['fukushima', 'tepco', 'treated water', 'alps', 'decommission', 'nuclear', 'tritium', 'reactor', 'meltdown'],
    agencies: ['TEPCO', 'NRA', 'IAEA'],
    description: 'Fukushima Daiichi decommissioning ongoing. ALPS treated water ocean release. Regional diplomatic tensions with China and South Korea.',
    status: 'Monitoring',
    escalationScore: 2,
    escalationTrend: 'stable',
    escalationIndicators: ['ALPS water discharge ongoing', 'China seafood import ban', 'Decommission fuel debris removal', 'IAEA monitoring'],
    history: {
      lastMajorEvent: 'ALPS treated water release begins',
      lastMajorEventDate: '2023-08-24',
      precedentCount: 1,
      precedentDescription: 'Fukushima Daiichi triple meltdown March 11, 2011',
      cyclicalRisk: 'Anniversary (March 11), discharge batches, IAEA review cycles',
    },
    whyItMatters: 'Major nuclear decommissioning project; China trade retaliation trigger; public health and environmental concerns',
  },
  {
    id: 'nankai_trough',
    name: 'Nankai Trough',
    subtext: 'Mega-Earthquake Zone',
    lat: 33.0,
    lon: 135.0,
    location: 'Pacific coast, central-western Japan',
    keywords: ['nankai', 'trough', 'earthquake', 'tsunami', 'megaquake', 'tokai', 'tonankai', 'seismic', 'jma'],
    agencies: ['JMA', 'Cabinet Office', 'JSDF', 'FDMA'],
    description: 'Anticipated mega-earthquake zone. Government estimates M8-9 class event within 30 years at 70-80% probability.',
    status: 'Monitoring',
    escalationScore: 2,
    escalationTrend: 'stable',
    escalationIndicators: ['Seismic activity monitoring', 'Slow slip events detected', 'Evacuation drill cycles', 'Infrastructure hardening'],
    history: {
      lastMajorEvent: 'Nankai Trough advisory issued',
      lastMajorEventDate: '2024-08-08',
      precedentCount: 4,
      precedentDescription: 'Tokai 1854, Tonankai 1944, Nankai 1946 - historical ~100-150yr cycle; 2011 Tohoku quake raised awareness',
      cyclicalRisk: 'Disaster Prevention Day (Sep 1), seismic swarm periods',
    },
    whyItMatters: 'Could cause 300,000+ casualties; massive tsunami risk; global supply chain disruption; Japan economic shock',
  },
];

export const STRATEGIC_WATERWAYS: StrategicWaterway[] = [
  { id: 'tsushima_strait', name: 'TSUSHIMA STRAIT', lat: 34.0, lon: 129.5, description: 'Korea-Japan strait, Russian/Chinese naval transit route' },
  { id: 'tsugaru_strait', name: 'TSUGARU STRAIT', lat: 41.5, lon: 140.5, description: 'Honshu-Hokkaido strait, international waterway for Russian Navy' },
  { id: 'soya_strait', name: 'SOYA (LA PÉROUSE) STRAIT', lat: 45.5, lon: 142.0, description: 'Japan-Russia, Russian Pacific Fleet transit route' },
  { id: 'osumi_strait', name: 'OSUMI STRAIT', lat: 30.9, lon: 131.0, description: 'South Kyushu, Chinese naval Pacific access route' },
  { id: 'miyako_strait', name: 'MIYAKO STRAIT', lat: 25.2, lon: 126.5, description: 'Key PLA Navy Pacific access route, heavy JSDF monitoring' },
  { id: 'malacca_strait', name: 'MALACCA STRAIT', lat: 2.5, lon: 101.5, description: 'Japan energy import lifeline, ~80% of oil imports transit here' },
  { id: 'taiwan_strait', name: 'TAIWAN STRAIT', lat: 24.0, lon: 119.5, description: 'Critical shipping lane, PLA activity, Japan contingency scenario' },
  { id: 'south_china_sea', name: 'SOUTH CHINA SEA', lat: 15.0, lon: 115.0, description: 'Japan trade route, territorial disputes, freedom of navigation' },
];

export const APT_GROUPS: APTGroup[] = [
  { id: 'apt28', name: 'APT28/29', aka: 'Fancy Bear/Cozy Bear', sponsor: 'Russia (GRU/FSB)', lat: 55.0, lon: 40.0 },
  { id: 'apt41', name: 'APT41', aka: 'Double Dragon', sponsor: 'China (MSS)', lat: 38.0, lon: 118.0 },
  { id: 'lazarus', name: 'Lazarus', aka: 'Hidden Cobra', sponsor: 'North Korea (RGB)', lat: 38.5, lon: 127.0 },
  { id: 'apt33', name: 'APT33/35', aka: 'Elfin/Charming Kitten', sponsor: 'Iran (IRGC)', lat: 34.0, lon: 53.0 },
];

export const CONFLICT_ZONES: ConflictZone[] = [
  {
    id: 'taiwan_strait',
    name: 'Taiwan Strait Tensions',
    coords: [[117, 26], [122, 26], [122, 22], [117, 22]],
    center: [119.5, 24],
    intensity: 'medium',
    parties: ['China (PLA)', 'Taiwan (ROC)', 'USA (support)', 'Japan (affected)'],
    casualties: 'N/A (tensions)',
    displaced: 'N/A',
    keywords: ['taiwan', 'strait', 'pla', 'blockade', 'tsmc', 'invasion', 'cross-strait'],
    startDate: 'Ongoing',
    location: 'Taiwan Strait',
    description: 'Escalating military tensions. PLA exercises, ADIZ incursions. Critical for Japan shipping lanes and semiconductor supply chains.',
    keyDevelopments: ['PLA encirclement drills', 'ADIZ violations increasing', 'US arms sales to Taiwan', 'TSMC supply chain geopolitics'],
  },
  {
    id: 'east_china_sea',
    name: 'East China Sea / Senkaku',
    coords: [[122, 27], [126, 27], [126, 24], [122, 24]],
    center: [123.5, 25.7],
    intensity: 'low',
    parties: ['Japan (JCG/JSDF)', 'China (CCG/PLA)', 'Taiwan (claim)'],
    casualties: 'N/A',
    displaced: 'N/A',
    keywords: ['senkaku', 'diaoyu', 'east china sea', 'coast guard', 'adiz', 'territorial waters'],
    startDate: 'Ongoing (escalated 2012)',
    location: 'Senkaku Islands, East China Sea',
    description: 'Territorial dispute over Senkaku/Diaoyu Islands. Daily Chinese coast guard patrols. Overlapping ADIZ claims. Gray zone operations.',
    keyDevelopments: ['CCG armed vessels entering territorial waters', 'Record JASDF scrambles', 'Fishing fleet incidents', 'Resource exploration disputes'],
  },
  {
    id: 'korean_peninsula',
    name: 'Korean Peninsula',
    coords: [[124, 40], [130, 40], [130, 35], [124, 35]],
    center: [127, 37.5],
    intensity: 'medium',
    parties: ['North Korea (KPA)', 'South Korea (ROK)', 'USA (USFK)', 'Japan (affected)'],
    casualties: 'N/A (armistice)',
    displaced: 'N/A',
    keywords: ['north korea', 'dprk', 'missile', 'nuclear', 'dmz', 'kim jong un', 'icbm'],
    startDate: '1950 (armistice 1953)',
    location: 'Korean Peninsula',
    description: 'Technically still at war. Nuclear-armed North Korea conducts missile tests over/toward Japan. DPRK-Russia military cooperation deepening.',
    keyDevelopments: ['ICBM launches over Japan', 'Nuclear warhead miniaturization', 'Russia-DPRK arms cooperation', 'Trilateral US-Japan-ROK coordination'],
  },
  {
    id: 'south_china_sea',
    name: 'South China Sea',
    coords: [[110, 20], [120, 20], [120, 5], [110, 5]],
    center: [115, 12],
    intensity: 'low',
    parties: ['China (PLA Navy)', 'Philippines', 'Vietnam', 'Malaysia', 'USA (FONOPs)', 'Japan (support)'],
    casualties: 'N/A',
    displaced: 'N/A',
    keywords: ['south china sea', 'spratly', 'paracel', 'nine dash line', 'freedom of navigation', 'scs'],
    startDate: 'Ongoing',
    location: 'South China Sea',
    description: 'Territorial disputes affecting Japan energy shipping routes. China militarization of artificial islands. Japan supports ASEAN claimants via ODA and capacity building.',
    keyDevelopments: ['Second Thomas Shoal standoffs', 'China coast guard water cannon incidents', 'Island militarization', 'Japan defense cooperation with Philippines/Vietnam'],
  },
];

// Key bases outside Japan with direct relevance to Japan's security
const ADDITIONAL_BASES: MilitaryBase[] = [
  { id: 'pearl_harbor', name: 'Pearl Harbor-Hickam', lat: 21.35, lon: -157.95, type: 'us-nato', description: 'US Indo-Pacific Command HQ. Pacific Fleet.' },
  { id: 'san_diego', name: 'Naval San Diego', lat: 32.68, lon: -117.13, type: 'us-nato', description: 'Pacific Fleet. Carrier homeport. 3rd Fleet.' },
  { id: 'kitsap', name: 'Naval Kitsap', lat: 47.56, lon: -122.66, type: 'us-nato', description: 'Trident submarine base. Pacific nuclear deterrent.' },
];

// Merge expanded bases with domestic bases, deduplicating by proximity
function mergeAndDeduplicateBases(): MilitaryBase[] {
  const allBases = [...MILITARY_BASES_EXPANDED];
  const usedCoords = new Set<string>();

  // Index expanded bases by approximate location
  for (const base of MILITARY_BASES_EXPANDED) {
    const key = `${Math.round(base.lat * 10)}_${Math.round(base.lon * 10)}`;
    usedCoords.add(key);
  }

  // Add domestic bases if not already present (by location proximity)
  for (const base of ADDITIONAL_BASES) {
    const key = `${Math.round(base.lat * 10)}_${Math.round(base.lon * 10)}`;
    if (!usedCoords.has(key)) {
      allBases.push(base);
      usedCoords.add(key);
    }
  }

  return allBases;
}

// Combined military bases: 58 Japan-focused from bases-expanded + additional Pacific bases
// Total: ~60 bases covering Japan, US Pacific, Russia Pacific, China East, North Korea, Taiwan
export const MILITARY_BASES: MilitaryBase[] = mergeAndDeduplicateBases();

export const UNDERSEA_CABLES: UnderseaCable[] = [
  // === JAPAN - US TRANS-PACIFIC ===
  {
    id: 'faster',
    name: 'FASTER',
    points: [[-124.2, 43.4], [-155.0, 22.0], [139.95, 34.95]],
    major: true,
    capacityTbps: 60,
    rfsYear: 2016,
    owners: ['Google', 'China Mobile', 'China Telecom', 'KDDI', 'SingTel'],
    landingPoints: [
      { country: 'US', countryName: 'United States', city: 'Bandon, Oregon', lat: 43.37, lon: -124.22 },
      { country: 'JP', countryName: 'Japan', city: 'Chikura', lat: 34.95, lon: 139.95 },
      { country: 'JP', countryName: 'Japan', city: 'Shima', lat: 34.32, lon: 136.85 },
    ],
    countriesServed: [
      { country: 'US', capacityShare: 0.03, isRedundant: true },
      { country: 'JP', capacityShare: 0.15, isRedundant: true },
    ],
  },
  {
    id: 'unity',
    name: 'Unity',
    points: [[-118.3, 33.7], [-155.0, 22.0], [136.85, 34.32]],
    major: true,
    capacityTbps: 7.68,
    rfsYear: 2010,
    owners: ['Google', 'KDDI'],
    landingPoints: [
      { country: 'US', countryName: 'United States', city: 'Redondo Beach, CA', lat: 33.74, lon: -118.27 },
      { country: 'JP', countryName: 'Japan', city: 'Shima', lat: 34.32, lon: 136.85 },
    ],
    countriesServed: [
      { country: 'US', capacityShare: 0.01, isRedundant: true },
      { country: 'JP', capacityShare: 0.08, isRedundant: true },
    ],
  },
  {
    id: 'pc1',
    name: 'Pacific Crossing-1 (PC-1)',
    points: [[-122.2, 47.9], [-155.0, 30.0], [136.85, 34.32]],
    major: true,
    capacityTbps: 40,
    rfsYear: 1999,
    owners: ['NTT Communications'],
    landingPoints: [
      { country: 'US', countryName: 'United States', city: 'Harbor Pointe, WA', lat: 47.91, lon: -122.23 },
      { country: 'US', countryName: 'United States', city: 'Grover Beach, CA', lat: 35.12, lon: -120.62 },
      { country: 'JP', countryName: 'Japan', city: 'Shima', lat: 34.32, lon: 136.85 },
      { country: 'JP', countryName: 'Japan', city: 'Ajigaura', lat: 36.38, lon: 140.62 },
    ],
    countriesServed: [
      { country: 'US', capacityShare: 0.02, isRedundant: true },
      { country: 'JP', capacityShare: 0.12, isRedundant: true },
    ],
  },
  {
    id: 'juno',
    name: 'JUNO',
    points: [[-124.2, 43.4], [-155.0, 25.0], [139.69, 35.69]],
    major: true,
    capacityTbps: 350,
    rfsYear: 2024,
    owners: ['Google', 'NTT', 'Meta'],
    landingPoints: [
      { country: 'US', countryName: 'United States', city: 'Oregon', lat: 43.37, lon: -124.22 },
      { country: 'JP', countryName: 'Japan', city: 'Tokyo area', lat: 35.69, lon: 139.69 },
    ],
    countriesServed: [
      { country: 'US', capacityShare: 0.02, isRedundant: true },
      { country: 'JP', capacityShare: 0.20, isRedundant: true },
    ],
  },
  {
    id: 'japan_us',
    name: 'Japan-US Cable',
    points: [[-118.3, 33.7], [-155.0, 22.0], [140.75, 36.80]],
    major: true,
    capacityTbps: 20,
    rfsYear: 2001,
    owners: ['NTT', 'IDC'],
    landingPoints: [
      { country: 'US', countryName: 'United States', city: 'Los Angeles', lat: 33.74, lon: -118.27 },
      { country: 'JP', countryName: 'Japan', city: 'Kitaibaraki', lat: 36.80, lon: 140.75 },
    ],
    countriesServed: [
      { country: 'US', capacityShare: 0.01, isRedundant: true },
      { country: 'JP', capacityShare: 0.10, isRedundant: true },
    ],
  },
  {
    id: 'npc',
    name: 'NPC (North Pacific Cable)',
    points: [[-123.96, 45.20], [-170.0, 50.0], [139.24, 35.30]],
    major: true,
    capacityTbps: 5,
    rfsYear: 1991,
    owners: ['NTT', 'Various'],
    landingPoints: [
      { country: 'US', countryName: 'United States', city: 'Pacific City, OR', lat: 45.20, lon: -123.96 },
      { country: 'JP', countryName: 'Japan', city: 'Ninomiya', lat: 35.30, lon: 139.24 },
    ],
    countriesServed: [
      { country: 'US', capacityShare: 0.01, isRedundant: true },
      { country: 'JP', capacityShare: 0.05, isRedundant: true },
    ],
  },
  {
    id: 'tpe',
    name: 'TPE (Trans-Pacific Express)',
    points: [[-124.2, 43.4], [-155.0, 22.0], [121.82, 24.85], [128.62, 34.88], [139.95, 34.95]],
    major: true,
    capacityTbps: 5.12,
    rfsYear: 2008,
    owners: ['China Telecom', 'China Unicom', 'KDDI', 'Korea Telecom', 'Verizon'],
    landingPoints: [
      { country: 'US', countryName: 'United States', city: 'Oregon', lat: 43.37, lon: -124.22 },
      { country: 'TW', countryName: 'Taiwan', city: 'Toucheng', lat: 24.85, lon: 121.82 },
      { country: 'KR', countryName: 'South Korea', city: 'Geoje', lat: 34.88, lon: 128.62 },
      { country: 'JP', countryName: 'Japan', city: 'Chikura', lat: 34.95, lon: 139.95 },
      { country: 'CN', countryName: 'China', city: 'Qingdao', lat: 36.07, lon: 120.38 },
    ],
    countriesServed: [
      { country: 'US', capacityShare: 0.01, isRedundant: true },
      { country: 'JP', capacityShare: 0.06, isRedundant: true },
      { country: 'KR', capacityShare: 0.08, isRedundant: true },
      { country: 'TW', capacityShare: 0.10, isRedundant: true },
      { country: 'CN', capacityShare: 0.03, isRedundant: true },
    ],
  },

  // === JAPAN - ASIA REGIONAL ===
  {
    id: 'sjc',
    name: 'SJC',
    points: [[103.82, 1.35], [114.17, 22.32], [139.95, 34.95]],
    major: true,
    capacityTbps: 28,
    rfsYear: 2013,
    owners: ['China Mobile', 'China Telecom', 'Google', 'KDDI'],
    landingPoints: [
      { country: 'SG', countryName: 'Singapore', city: 'Singapore', lat: 1.35, lon: 103.82 },
      { country: 'HK', countryName: 'Hong Kong', city: 'Hong Kong', lat: 22.32, lon: 114.17 },
      { country: 'JP', countryName: 'Japan', city: 'Chikura', lat: 34.95, lon: 139.95 },
    ],
    countriesServed: [
      { country: 'JP', capacityShare: 0.10, isRedundant: true },
      { country: 'CN', capacityShare: 0.05, isRedundant: true },
      { country: 'SG', capacityShare: 0.08, isRedundant: true },
    ],
  },
  {
    id: 'apcn2',
    name: 'APCN-2',
    points: [[139.95, 34.95], [129.03, 35.10], [121.82, 24.85], [114.17, 22.32], [121.05, 13.77], [103.82, 1.35]],
    major: true,
    capacityTbps: 19.2,
    rfsYear: 2001,
    owners: ['Consortium (NTT, KDDI, KT, Chunghwa Telecom, SingTel)'],
    landingPoints: [
      { country: 'JP', countryName: 'Japan', city: 'Chikura', lat: 34.95, lon: 139.95 },
      { country: 'KR', countryName: 'South Korea', city: 'Pusan', lat: 35.10, lon: 129.03 },
      { country: 'TW', countryName: 'Taiwan', city: 'Toucheng', lat: 24.85, lon: 121.82 },
      { country: 'HK', countryName: 'Hong Kong', city: 'Hong Kong', lat: 22.32, lon: 114.17 },
      { country: 'PH', countryName: 'Philippines', city: 'Batangas', lat: 13.77, lon: 121.05 },
      { country: 'MY', countryName: 'Malaysia', city: 'Mersing', lat: 2.43, lon: 103.84 },
      { country: 'SG', countryName: 'Singapore', city: 'Singapore', lat: 1.35, lon: 103.82 },
    ],
    countriesServed: [
      { country: 'JP', capacityShare: 0.08, isRedundant: true },
      { country: 'KR', capacityShare: 0.10, isRedundant: true },
      { country: 'TW', capacityShare: 0.12, isRedundant: true },
      { country: 'SG', capacityShare: 0.06, isRedundant: true },
      { country: 'PH', capacityShare: 0.15, isRedundant: true },
    ],
  },
  {
    id: 'apg',
    name: 'APG',
    points: [[139.69, 35.69], [121.57, 25.03], [114.17, 22.32], [108.22, 16.05], [103.82, 1.35]],
    major: true,
    capacityTbps: 54,
    rfsYear: 2016,
    owners: ['NTT', 'China Telecom', 'PLDT', 'Viettel'],
    landingPoints: [
      { country: 'JP', countryName: 'Japan', city: 'Tokyo', lat: 35.69, lon: 139.69 },
      { country: 'TW', countryName: 'Taiwan', city: 'Taipei', lat: 25.03, lon: 121.57 },
      { country: 'HK', countryName: 'Hong Kong', city: 'Hong Kong', lat: 22.32, lon: 114.17 },
      { country: 'VN', countryName: 'Vietnam', city: 'Da Nang', lat: 16.05, lon: 108.22 },
      { country: 'SG', countryName: 'Singapore', city: 'Singapore', lat: 1.35, lon: 103.82 },
    ],
    countriesServed: [
      { country: 'JP', capacityShare: 0.08, isRedundant: true },
      { country: 'TW', capacityShare: 0.15, isRedundant: true },
      { country: 'VN', capacityShare: 0.25, isRedundant: true },
      { country: 'TH', capacityShare: 0.10, isRedundant: true },
    ],
  },
];

export const NUCLEAR_FACILITIES: NuclearFacility[] = [
  // Japan - Decommissioning
  { id: 'fukushima_daiichi', name: 'Fukushima Daiichi', lat: 37.42, lon: 141.03, type: 'plant', status: 'inactive' },
  { id: 'fukushima_daini', name: 'Fukushima Daini', lat: 37.32, lon: 141.03, type: 'plant', status: 'inactive' },
  // Japan - Inactive / Seeking Restart
  { id: 'kashiwazaki', name: 'Kashiwazaki-Kariwa', lat: 37.43, lon: 138.60, type: 'plant', status: 'inactive' },
  { id: 'hamaoka', name: 'Hamaoka', lat: 34.62, lon: 138.14, type: 'plant', status: 'inactive' },
  { id: 'shika', name: 'Shika', lat: 37.06, lon: 136.73, type: 'plant', status: 'inactive' },
  { id: 'shimane', name: 'Shimane', lat: 35.54, lon: 132.99, type: 'plant', status: 'inactive' },
  { id: 'tokai', name: 'Tokai', lat: 36.47, lon: 140.61, type: 'plant', status: 'inactive' },
  { id: 'tsuruga', name: 'Tsuruga', lat: 35.76, lon: 136.02, type: 'plant', status: 'inactive' },
  // Japan - Restarted / Active
  { id: 'takahama', name: 'Takahama', lat: 35.52, lon: 135.51, type: 'plant', status: 'active' },
  { id: 'ohi', name: 'Ohi', lat: 35.54, lon: 135.66, type: 'plant', status: 'active' },
  { id: 'sendai_npp', name: 'Sendai', lat: 31.83, lon: 130.19, type: 'plant', status: 'active' },
  { id: 'ikata', name: 'Ikata', lat: 33.49, lon: 132.31, type: 'plant', status: 'active' },
  { id: 'genkai', name: 'Genkai', lat: 33.52, lon: 129.84, type: 'plant', status: 'active' },
  { id: 'onagawa', name: 'Onagawa', lat: 38.40, lon: 141.50, type: 'plant', status: 'active' },
  { id: 'mihama', name: 'Mihama', lat: 35.70, lon: 135.96, type: 'plant', status: 'active' },
  // Japan - Enrichment/Reprocessing
  { id: 'rokkasho', name: 'Rokkasho Reprocessing', lat: 40.96, lon: 141.33, type: 'enrichment', status: 'active' },
  // North Korea - Intel Target
  { id: 'yongbyon', name: 'Yongbyon', lat: 39.8, lon: 125.75, type: 'weapons', status: 'active' },
  // China - Near Japan / Relevant
  { id: 'fuqing', name: 'Fuqing', lat: 25.44, lon: 119.44, type: 'plant', status: 'active' },
  { id: 'sanmen', name: 'Sanmen', lat: 29.10, lon: 121.41, type: 'plant', status: 'active' },
  { id: 'tianwan', name: 'Tianwan', lat: 34.69, lon: 119.46, type: 'plant', status: 'active' },
  { id: 'daya_bay', name: 'Daya Bay', lat: 22.60, lon: 114.54, type: 'plant', status: 'active' },
  // South Korea - Neighboring
  { id: 'kori', name: 'Kori', lat: 35.32, lon: 129.29, type: 'plant', status: 'active' },
  { id: 'hanbit', name: 'Hanbit', lat: 35.41, lon: 126.42, type: 'plant', status: 'active' },
  { id: 'hanul', name: 'Hanul', lat: 37.09, lon: 129.38, type: 'plant', status: 'active' },
  { id: 'wolsong', name: 'Wolsong', lat: 35.71, lon: 129.47, type: 'plant', status: 'active' },
];

export const SANCTIONED_COUNTRIES: Record<number, 'severe' | 'high' | 'moderate'> = {
  408: 'severe',   // North Korea
  728: 'severe',   // South Sudan
  760: 'severe',   // Syria
  364: 'high',     // Iran
  643: 'high',     // Russia
  112: 'high',     // Belarus
  862: 'moderate', // Venezuela
  104: 'moderate', // Myanmar
  178: 'moderate', // Congo
};

export const MAP_URLS = {
  world: 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json',
  us: 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json',
};

// Japan Economic Centers - Stock Exchanges, Central Banks, Financial Hubs
export const ECONOMIC_CENTERS: EconomicCenter[] = [
  // Japan - Primary Markets
  { id: 'tse', name: 'Tokyo SE (JPX)', type: 'exchange', lat: 35.6830, lon: 139.7744, country: 'Japan', marketHours: { open: '09:00', close: '15:30', timezone: 'Asia/Tokyo' }, description: 'Tokyo Stock Exchange - Nikkei 225, TOPIX. World\'s 5th largest exchange.' },
  { id: 'boj', name: 'Bank of Japan', type: 'central-bank', lat: 35.6855, lon: 139.7579, country: 'Japan', description: 'Japan Central Bank - Controls JPY monetary policy, yield curve control, ETF purchases' },
  { id: 'ose', name: 'Osaka Exchange', type: 'exchange', lat: 34.6937, lon: 135.5023, country: 'Japan', marketHours: { open: '09:00', close: '15:30', timezone: 'Asia/Tokyo' }, description: 'Osaka Exchange - Derivatives, Nikkei 225 futures, options' },
  // Japan - Regional Economic Centers
  { id: 'tokyo_hub', name: 'Tokyo', type: 'financial-hub', lat: 35.6762, lon: 139.6503, country: 'Japan', description: 'Japan political/economic center. Government, finance, tech HQs. GDP ~$2T metro area.' },
  { id: 'osaka_hub', name: 'Osaka', type: 'financial-hub', lat: 34.6937, lon: 135.5023, country: 'Japan', description: 'Kansai economic center. Manufacturing, pharma, trade. Expo 2025 host.' },
  { id: 'nagoya_hub', name: 'Nagoya', type: 'financial-hub', lat: 35.1815, lon: 136.9066, country: 'Japan', description: 'Chubu industrial center. Toyota HQ, automotive, ceramics manufacturing.' },
  { id: 'fukuoka_hub', name: 'Fukuoka', type: 'financial-hub', lat: 33.5902, lon: 130.4017, country: 'Japan', description: 'Kyushu gateway. National Strategic Special Zone, startup ecosystem, Asia trade.' },
  { id: 'sapporo_hub', name: 'Sapporo', type: 'financial-hub', lat: 43.0621, lon: 141.3544, country: 'Japan', description: 'Hokkaido economic center. Agriculture, tourism, semiconductor (Rapidus).' },
  { id: 'yokohama_hub', name: 'Yokohama', type: 'financial-hub', lat: 35.4437, lon: 139.6380, country: 'Japan', description: 'Major port city. Shipping, heavy industry, Nissan HQ, R&D.' },
  // Regional - Japan Trade-relevant
  { id: 'sse', name: 'Shanghai SE', type: 'exchange', lat: 31.2304, lon: 121.4737, country: 'China', marketHours: { open: '09:30', close: '15:00', timezone: 'Asia/Shanghai' }, description: 'Shanghai Stock Exchange - Largest Japan trade partner' },
  { id: 'pboc', name: 'PBOC', type: 'central-bank', lat: 39.9208, lon: 116.4074, country: 'China', description: 'People\'s Bank of China - CNY/JPY policy, trade finance' },
  { id: 'kospi', name: 'KRX', type: 'exchange', lat: 37.5665, lon: 126.9780, country: 'South Korea', marketHours: { open: '09:00', close: '15:30', timezone: 'Asia/Seoul' }, description: 'Korea Exchange - KOSPI. Japan-Korea trade/investment flows.' },
  { id: 'hkex', name: 'HKEX', type: 'exchange', lat: 22.2833, lon: 114.1577, country: 'Hong Kong', marketHours: { open: '09:30', close: '16:00', timezone: 'Asia/Hong_Kong' }, description: 'Hong Kong Exchange - Asia financial hub, Japan cross-listings' },
  { id: 'sgx', name: 'SGX', type: 'exchange', lat: 1.2834, lon: 103.8607, country: 'Singapore', description: 'Singapore Exchange - Nikkei 225 futures trading hub' },
  { id: 'fed', name: 'Federal Reserve', type: 'central-bank', lat: 38.8927, lon: -77.0459, country: 'USA', description: 'US Central Bank - USD/JPY key driver, US-Japan rate differential' },
];

export const SPACEPORTS: Spaceport[] = [
  // Japan
  { id: 'tanegashima', name: 'Tanegashima Space Center', lat: 30.40, lon: 130.97, country: 'Japan', operator: 'JAXA', status: 'active', launches: 'Medium' },
  { id: 'uchinoura', name: 'Uchinoura Space Center', lat: 31.25, lon: 131.08, country: 'Japan', operator: 'JAXA', status: 'active', launches: 'Low' },
  // Regional - Relevant to Japan Security
  { id: 'jiuquan', name: 'Jiuquan SLC', lat: 40.96, lon: 100.29, country: 'China', operator: 'CNSA', status: 'active', launches: 'High' },
  { id: 'wenchang', name: 'Wenchang SLC', lat: 19.61, lon: 110.95, country: 'China', operator: 'CNSA', status: 'active', launches: 'Medium' },
  { id: 'xichang', name: 'Xichang SLC', lat: 28.24, lon: 102.02, country: 'China', operator: 'CNSA', status: 'active', launches: 'High' },
  { id: 'vostochny', name: 'Vostochny Cosmodrome', lat: 51.88, lon: 128.33, country: 'Russia', operator: 'Roscosmos', status: 'active', launches: 'Low' },
  { id: 'naro', name: 'Naro Space Center', lat: 34.43, lon: 127.54, country: 'South Korea', operator: 'KARI', status: 'active', launches: 'Low' },
  { id: 'sohae', name: 'Sohae Satellite Station', lat: 39.66, lon: 124.71, country: 'North Korea', operator: 'NADA', status: 'active', launches: 'Low' },
];

export const CRITICAL_MINERALS: CriticalMineralProject[] = [
  // Rare Earths - Japan supply security (China dependency ~60%)
  { id: 'bayan_obo', name: 'Bayan Obo', lat: 41.76, lon: 109.95, mineral: 'Rare Earths', country: 'China', operator: 'China Northern Rare Earth', status: 'producing', significance: 'World largest REE mine (45% global). Japan critical dependency risk.' },
  { id: 'mount_weld', name: 'Mount Weld', lat: -28.86, lon: 122.17, mineral: 'Rare Earths', country: 'Australia', operator: 'Lynas (JOGMEC partnership)', status: 'producing', significance: 'Key non-Chinese REE source. Lynas-JOGMEC strategic partnership.' },
  { id: 'lynas_malaysia', name: 'Lynas Malaysia Plant', lat: 3.97, lon: 103.42, mineral: 'Rare Earths', country: 'Malaysia', operator: 'Lynas', status: 'producing', significance: 'Processes Lynas REE for Japan offtake agreements.' },
  { id: 'minamitorishima', name: 'Minamitorishima REE', lat: 24.29, lon: 153.98, mineral: 'Rare Earths', country: 'Japan', operator: 'JOGMEC/JAMSTEC', status: 'exploration', significance: 'Deep-sea REE mud deposits in Japan EEZ. Strategic reserve potential.' },
  // Lithium - EV battery supply chain
  { id: 'atacama', name: 'Salar de Atacama', lat: -23.50, lon: -68.33, mineral: 'Lithium', country: 'Chile', operator: 'SQM/Albemarle', status: 'producing', significance: 'Japan trading houses (Mitsubishi, Mitsui) invest for EV supply chain.' },
  { id: 'greenbushes', name: 'Greenbushes', lat: -33.86, lon: 116.01, mineral: 'Lithium', country: 'Australia', operator: 'Talison Lithium', status: 'producing', significance: 'Largest hard-rock lithium. Japan battery makers source material.' },
  // Cobalt - Battery cathodes
  { id: 'tenke', name: 'Tenke Fungurume', lat: -10.61, lon: 26.16, mineral: 'Cobalt', country: 'DRC', operator: 'CMOC (China)', status: 'producing', significance: 'Major cobalt source. Japan competes with China for supply access.' },
  // Nickel - Stainless steel & batteries
  { id: 'wedabay', name: 'Weda Bay', lat: 0.47, lon: 127.94, mineral: 'Nickel', country: 'Indonesia', operator: 'Eramet/Tsingshan', status: 'producing', significance: 'Japan smelters source Indonesian nickel for EV batteries.' },
  // Copper - Electronics manufacturing
  { id: 'chuquicamata', name: 'Chuquicamata', lat: -22.31, lon: -68.90, mineral: 'Copper', country: 'Chile', operator: 'Codelco', status: 'producing', significance: 'Japan is world\'s 2nd largest refined copper importer.' },
  // LNG - Critical energy supply (Japan is world's largest LNG importer)
  { id: 'ichthys', name: 'Ichthys LNG', lat: -12.65, lon: 124.05, mineral: 'LNG', country: 'Australia', operator: 'INPEX (Japan)', status: 'producing', significance: 'Japan-operated flagship LNG project. Critical energy supply.' },
  { id: 'sakhalin2', name: 'Sakhalin-2 LNG', lat: 52.71, lon: 143.37, mineral: 'LNG', country: 'Russia', operator: 'Gazprom/Mitsui/Mitsubishi', status: 'producing', significance: 'Japan equity stake at risk. Supply disruption from sanctions.' },
  { id: 'qatargas', name: 'Ras Laffan LNG', lat: 25.91, lon: 51.53, mineral: 'LNG', country: 'Qatar', operator: 'QatarEnergy', status: 'producing', significance: 'Major LNG supplier to Japan. Long-term contract renewals.' },
];
