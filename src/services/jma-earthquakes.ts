/**
 * JMA Earthquake Service via P2P Quake API
 * Provides faster earthquake data for Japan with shindo (震度) intensity scale
 * and domestic tsunami warnings — complements the USGS service.
 *
 * API: https://api.p2pquake.net/v2/history?codes=551
 * Data source: Japan Meteorological Agency (JMA) via P2P relay
 */
import type { Earthquake } from '@/types';
import { createCircuitBreaker } from '@/utils';

/** P2P Quake API response shape for code 551 (earthquake info from JMA) */
interface P2PQuakeEntry {
  id: string;
  code: number;
  time: string;
  issue: {
    source: string;
    type: string; // "ScalePrompt" | "Destination" | "DetailScale"
    time: string;
  };
  earthquake: {
    time: string; // "2026/02/12 13:05:00"
    hypocenter: {
      name: string;   // Japanese place name, e.g. "秋田県内陸北部"
      latitude: number;
      longitude: number;
      depth: number;         // km, -1 = unknown
      magnitude: number;     // -1 = unknown
    };
    maxScale: number;        // Shindo x10: 10=1, 20=2, ..., 45=5-, 50=5+, 55=6-, 60=6+, 70=7
    domesticTsunami: string; // "None" | "Unknown" | "Checking" | "NonEffective" | "Watch" | "Warning"
    foreignTsunami: string;
  };
  points?: Array<{
    pref: string;
    addr: string;
    scale: number;
    isArea: boolean;
  }>;
}

const P2P_QUAKE_API = 'https://api.p2pquake.net/v2/history?codes=551&limit=30';

const breaker = createCircuitBreaker<Earthquake[]>({ name: 'JMA Earthquakes' });

/**
 * Convert JMA shindo scale (x10 encoded) to human-readable label
 */
export function shindoToLabel(scale: number): string {
  switch (scale) {
    case 10: return '震度1';
    case 20: return '震度2';
    case 30: return '震度3';
    case 40: return '震度4';
    case 45: return '震度5弱';
    case 50: return '震度5強';
    case 55: return '震度6弱';
    case 60: return '震度6強';
    case 70: return '震度7';
    default: return '';
  }
}

/**
 * Convert JMA shindo scale (x10 encoded) to a short label for map display
 */
export function shindoToShortLabel(scale: number): string {
  switch (scale) {
    case 10: return '1';
    case 20: return '2';
    case 30: return '3';
    case 40: return '4';
    case 45: return '5-';
    case 50: return '5+';
    case 55: return '6-';
    case 60: return '6+';
    case 70: return '7';
    default: return '?';
  }
}

/**
 * Get RGBA color based on shindo intensity for map display
 */
export function shindoToColor(scale: number): [number, number, number, number] {
  if (scale >= 60) return [180, 0, 30, 230];    // 6+, 7: dark red
  if (scale >= 50) return [255, 30, 30, 220];    // 5+, 6-: red
  if (scale >= 40) return [255, 100, 0, 210];    // 4, 5-: orange
  if (scale >= 30) return [255, 200, 0, 200];    // 3: yellow
  if (scale >= 20) return [100, 200, 50, 190];   // 2: green
  return [100, 180, 255, 180];                    // 1: blue
}

function parseTsunamiStatus(raw: string): Earthquake['tsunamiStatus'] {
  switch (raw) {
    case 'None':
    case 'NonEffective':
      return 'none';
    case 'Checking':
      return 'checking';
    case 'Watch':
      return 'watch';
    case 'Warning':
      return 'warning';
    default:
      return 'unknown';
  }
}

function parseJMATime(timeStr: string): Date {
  // Format: "2026/02/12 13:05:00" → ISO-compatible
  return new Date(timeStr.replace(/\//g, '-').replace(' ', 'T') + '+09:00');
}

export async function fetchJMAEarthquakes(): Promise<Earthquake[]> {
  return breaker.execute(async () => {
    const response = await fetch(P2P_QUAKE_API);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const entries: P2PQuakeEntry[] = await response.json();

    // Only take detailed earthquake reports with valid hypocenter data
    return entries
      .filter(e =>
        e.earthquake &&
        e.earthquake.hypocenter &&
        e.earthquake.hypocenter.latitude !== -200 &&
        e.earthquake.hypocenter.longitude !== -200 &&
        e.earthquake.hypocenter.magnitude > 0
      )
      .map(entry => {
        const eq = entry.earthquake;
        const hypo = eq.hypocenter;
        const maxScale = eq.maxScale;

        return {
          id: `jma-${entry.id}`,
          place: hypo.name || 'Japan',
          magnitude: hypo.magnitude,
          lat: hypo.latitude,
          lon: hypo.longitude,
          depth: hypo.depth >= 0 ? hypo.depth : 0,
          time: parseJMATime(eq.time),
          url: `https://www.jma.go.jp/bosai/map.html#contents=earthquake_map`,
          maxShindo: maxScale >= 0 ? maxScale : undefined,
          shindoLabel: maxScale >= 0 ? shindoToLabel(maxScale) : undefined,
          tsunamiStatus: parseTsunamiStatus(eq.domesticTsunami),
          source: 'jma' as const,
        };
      });
  }, []);
}

export function getJMAEarthquakeStatus(): string {
  return breaker.getStatus();
}
