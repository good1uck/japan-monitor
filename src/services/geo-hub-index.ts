// Geopolitical Hub Index - aggregates news by strategic locations

export interface GeoHubLocation {
  id: string;
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  type: 'capital' | 'conflict' | 'strategic' | 'organization';
  tier: 'critical' | 'major' | 'notable';
  keywords: string[];
}

interface GeoHubIndex {
  hubs: Map<string, GeoHubLocation>;
  byKeyword: Map<string, string[]>;
}

let cachedIndex: GeoHubIndex | null = null;

// Strategic geopolitical locations relevant to Japan
const GEO_HUBS: GeoHubLocation[] = [
  // Critical - Japan
  { id: 'tokyo', name: 'Tokyo', region: 'Japan', country: 'Japan', lat: 35.6762, lon: 139.6503, type: 'capital', tier: 'critical', keywords: ['tokyo', 'japan', 'japanese', 'kantei', 'diet', 'prime minister', 'kishida', 'nagatacho', 'kasumigaseki', 'boj', 'bank of japan'] },
  { id: 'osaka', name: 'Osaka', region: 'Japan', country: 'Japan', lat: 34.6937, lon: 135.5023, type: 'capital', tier: 'major', keywords: ['osaka', 'kansai', 'expo 2025'] },
  { id: 'nagoya', name: 'Nagoya', region: 'Japan', country: 'Japan', lat: 35.1815, lon: 136.9066, type: 'capital', tier: 'notable', keywords: ['nagoya', 'chubu', 'aichi', 'toyota city'] },
  { id: 'fukuoka', name: 'Fukuoka', region: 'Japan', country: 'Japan', lat: 33.5904, lon: 130.4017, type: 'capital', tier: 'notable', keywords: ['fukuoka', 'kyushu', 'hakata'] },
  { id: 'sapporo', name: 'Sapporo', region: 'Japan', country: 'Japan', lat: 43.0618, lon: 141.3545, type: 'capital', tier: 'notable', keywords: ['sapporo', 'hokkaido'] },
  { id: 'naha', name: 'Naha / Okinawa', region: 'Japan', country: 'Japan', lat: 26.2124, lon: 127.6809, type: 'strategic', tier: 'major', keywords: ['naha', 'okinawa', 'ryukyu', 'kadena', 'futenma', 'henoko'] },
  { id: 'hiroshima', name: 'Hiroshima', region: 'Japan', country: 'Japan', lat: 34.3853, lon: 132.4553, type: 'capital', tier: 'notable', keywords: ['hiroshima', 'chugoku'] },
  { id: 'yokohama', name: 'Yokohama', region: 'Japan', country: 'Japan', lat: 35.4437, lon: 139.6380, type: 'strategic', tier: 'notable', keywords: ['yokohama', 'yokosuka', 'naval base'] },

  // Critical - Key partner & rival capitals
  { id: 'washington', name: 'Washington DC', region: 'North America', country: 'USA', lat: 38.9072, lon: -77.0369, type: 'capital', tier: 'critical', keywords: ['washington', 'white house', 'pentagon', 'state department', 'congress', 'biden', 'trump'] },
  { id: 'beijing', name: 'Beijing', region: 'Asia', country: 'China', lat: 39.9042, lon: 116.4074, type: 'capital', tier: 'critical', keywords: ['beijing', 'xi jinping', 'china', 'chinese', 'ccp', 'prc'] },
  { id: 'moscow', name: 'Moscow', region: 'Europe', country: 'Russia', lat: 55.7558, lon: 37.6173, type: 'capital', tier: 'major', keywords: ['moscow', 'kremlin', 'putin', 'russia', 'russian'] },
  { id: 'seoul', name: 'Seoul', region: 'Asia', country: 'South Korea', lat: 37.5665, lon: 126.9780, type: 'capital', tier: 'critical', keywords: ['seoul', 'south korea', 'korean', 'blue house', 'yoon'] },
  { id: 'pyongyang', name: 'Pyongyang', region: 'Asia', country: 'North Korea', lat: 39.0392, lon: 125.7625, type: 'capital', tier: 'critical', keywords: ['pyongyang', 'north korea', 'dprk', 'kim jong un', 'juche'] },
  { id: 'taipei', name: 'Taipei', region: 'Asia', country: 'Taiwan', lat: 25.0330, lon: 121.5654, type: 'capital', tier: 'major', keywords: ['taipei', 'taiwan', 'taiwanese', 'tsmc'] },

  // Japan-peripheral conflict / strategic zones
  { id: 'taiwan-strait', name: 'Taiwan Strait', region: 'Asia', country: 'International', lat: 24.5, lon: 119.5, type: 'conflict', tier: 'critical', keywords: ['taiwan strait', 'formosa', 'pla', 'chinese military'] },
  { id: 'senkaku', name: 'Senkaku / Diaoyu', region: 'Asia', country: 'International', lat: 25.7, lon: 123.5, type: 'conflict', tier: 'critical', keywords: ['senkaku', 'diaoyu', 'east china sea', 'uotsuri'] },
  { id: 'korean-dmz', name: 'Korean DMZ', region: 'Asia', country: 'International', lat: 38.0, lon: 127.0, type: 'conflict', tier: 'critical', keywords: ['dmz', 'demilitarized zone', 'panmunjom', '38th parallel'] },
  { id: 'southchinasea', name: 'South China Sea', region: 'Asia', country: 'International', lat: 12.0, lon: 114.0, type: 'strategic', tier: 'major', keywords: ['south china sea', 'spratlys', 'paracels', 'nine-dash line', 'scarborough'] },
  { id: 'kuril', name: 'Kuril Islands', region: 'Asia', country: 'International', lat: 46.0, lon: 150.0, type: 'conflict', tier: 'major', keywords: ['kuril', 'northern territories', 'kunashiri', 'etorofu', 'shikotan', 'habomai'] },
  { id: 'tsushima', name: 'Tsushima Strait', region: 'Asia', country: 'Japan', lat: 34.5, lon: 129.5, type: 'strategic', tier: 'notable', keywords: ['tsushima', 'korea strait', 'busan'] },

  // Regional capitals relevant to Japan
  { id: 'canberra', name: 'Canberra', region: 'Pacific', country: 'Australia', lat: -35.2820, lon: 149.1287, type: 'capital', tier: 'notable', keywords: ['canberra', 'australia', 'australian', 'aukus'] },
  { id: 'manila', name: 'Manila', region: 'Asia', country: 'Philippines', lat: 14.5995, lon: 120.9842, type: 'capital', tier: 'notable', keywords: ['manila', 'philippines', 'filipino', 'marcos'] },
  { id: 'newdelhi', name: 'New Delhi', region: 'Asia', country: 'India', lat: 28.6139, lon: 77.2090, type: 'capital', tier: 'notable', keywords: ['new delhi', 'india', 'indian', 'modi', 'quad'] },

  // International organizations relevant to Japan
  { id: 'un-nyc', name: 'United Nations', region: 'North America', country: 'USA', lat: 40.7489, lon: -73.9680, type: 'organization', tier: 'major', keywords: ['united nations', 'un', 'security council', 'general assembly', 'unsc'] },
  { id: 'iaea-vienna', name: 'IAEA', region: 'Europe', country: 'Austria', lat: 48.2352, lon: 16.4156, type: 'organization', tier: 'major', keywords: ['iaea', 'atomic energy', 'nuclear watchdog', 'fukushima water', 'alps treated water'] },
];

function buildGeoHubIndex(): GeoHubIndex {
  if (cachedIndex) return cachedIndex;

  const hubs = new Map<string, GeoHubLocation>();
  const byKeyword = new Map<string, string[]>();

  const addKeyword = (keyword: string, hubId: string) => {
    const lower = keyword.toLowerCase();
    const existing = byKeyword.get(lower) || [];
    if (!existing.includes(hubId)) {
      existing.push(hubId);
      byKeyword.set(lower, existing);
    }
  };

  for (const hub of GEO_HUBS) {
    hubs.set(hub.id, hub);
    for (const kw of hub.keywords) {
      addKeyword(kw, hub.id);
    }
  }

  cachedIndex = { hubs, byKeyword };
  return cachedIndex;
}

export interface GeoHubMatch {
  hubId: string;
  hub: GeoHubLocation;
  confidence: number;
  matchedKeyword: string;
}

export function inferGeoHubsFromTitle(title: string): GeoHubMatch[] {
  const index = buildGeoHubIndex();
  const matches: GeoHubMatch[] = [];
  const titleLower = title.toLowerCase();
  const seenHubs = new Set<string>();

  for (const [keyword, hubIds] of index.byKeyword) {
    if (keyword.length < 2) continue;

    // Word boundary check for short keywords to avoid false positives
    const regex = keyword.length < 5
      ? new RegExp(`\\b${keyword}\\b`, 'i')
      : null;

    const found = regex
      ? regex.test(titleLower)
      : titleLower.includes(keyword);

    if (found) {
      for (const hubId of hubIds) {
        if (seenHubs.has(hubId)) continue;
        seenHubs.add(hubId);

        const hub = index.hubs.get(hubId);
        if (!hub) continue;

        let confidence = 0.5;
        if (keyword.length >= 10) confidence = 0.9;
        else if (keyword.length >= 6) confidence = 0.75;
        else if (keyword.length >= 4) confidence = 0.6;

        // Boost for conflict/strategic zones (more newsworthy)
        if (hub.type === 'conflict' || hub.type === 'strategic') {
          confidence = Math.min(1, confidence + 0.1);
        }

        // Boost for critical tier
        if (hub.tier === 'critical') {
          confidence = Math.min(1, confidence + 0.1);
        }

        matches.push({ hubId, hub, confidence, matchedKeyword: keyword });
      }
    }
  }

  matches.sort((a, b) => b.confidence - a.confidence);
  return matches;
}

export function getGeoHubById(hubId: string): GeoHubLocation | undefined {
  const index = buildGeoHubIndex();
  return index.hubs.get(hubId);
}

export function getAllGeoHubs(): GeoHubLocation[] {
  const index = buildGeoHubIndex();
  return Array.from(index.hubs.values());
}
