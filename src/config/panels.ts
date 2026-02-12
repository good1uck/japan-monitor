import type { PanelConfig, MapLayers } from '@/types';

const SITE_VARIANT = import.meta.env.VITE_VARIANT || 'full';

// ============================================
// FULL VARIANT (Geopolitical)
// ============================================
// Panel order matters! First panels appear at top of grid.
// Desired order: live-news, AI Insights, AI Strategic Posture, cii, strategic-risk, then rest
const FULL_PANELS: Record<string, PanelConfig> = {
  map: { name: 'Japan Map', nameKey: 'panelMap', enabled: true, priority: 1 },
  'live-news': { name: 'Live News', nameKey: 'panelLiveNews', enabled: true, priority: 1 },
  insights: { name: 'AI Insights', nameKey: 'panelAiInsights', enabled: true, priority: 1 },
  'strategic-posture': { name: 'Japan Strategic Posture', nameKey: 'panelStrategicPosture', enabled: true, priority: 1 },
  cii: { name: 'Stability Index', nameKey: 'panelCii', enabled: true, priority: 1 },
  'strategic-risk': { name: 'Strategic Risk', nameKey: 'panelStrategicRisk', enabled: true, priority: 1 },
  intel: { name: 'Intel Feed', nameKey: 'panelIntelFeed', enabled: true, priority: 1 },
  'gdelt-intel': { name: 'Live Intelligence', nameKey: 'panelLiveIntel', enabled: true, priority: 1 },
  cascade: { name: 'Infrastructure Cascade', nameKey: 'panelCascade', enabled: true, priority: 1 },
  politics: { name: 'Japan News', nameKey: 'panelJapanNews', enabled: true, priority: 1 },
  security: { name: 'Security & Defense', nameKey: 'panelSecurityDefense', enabled: true, priority: 1 },
  regional_asia: { name: 'Regional Asia', nameKey: 'panelRegionalAsia', enabled: true, priority: 1 },
  disaster: { name: 'Disaster & Environment', nameKey: 'panelDisasterEnv', enabled: true, priority: 1 },
  society: { name: 'Society & Politics', nameKey: 'panelSocietyPolitics', enabled: true, priority: 1 },
  energy: { name: 'Energy & Trade', nameKey: 'panelEnergyTrade', enabled: true, priority: 1 },
  thinktanks: { name: 'Think Tanks', nameKey: 'panelThinkTanks', enabled: true, priority: 1 },
  polymarket: { name: 'Predictions', nameKey: 'panelPredictionMarkets', enabled: true, priority: 1 },
  commodities: { name: 'Commodities', nameKey: 'panelCommoditiesPanel', enabled: true, priority: 1 },
  markets: { name: 'Markets', nameKey: 'panelMarketsPanel', enabled: true, priority: 1 },
  economic: { name: 'Economic Indicators', nameKey: 'panelEconomicIndicators', enabled: true, priority: 1 },
  finance: { name: 'Finance & BOJ', nameKey: 'panelFinanceBOJ', enabled: true, priority: 1 },
  tech: { name: 'Japan Tech', nameKey: 'panelJapanTech', enabled: true, priority: 2 },
  crypto: { name: 'Crypto', nameKey: 'panelCryptoPanel', enabled: true, priority: 2 },
  heatmap: { name: 'Sector Heatmap', nameKey: 'panelHeatmap', enabled: true, priority: 2 },
  monitors: { name: 'My Monitors', nameKey: 'panelMonitors', enabled: true, priority: 2 },
  'satellite-fires': { name: 'Fires', nameKey: 'panelSatelliteFires', enabled: true, priority: 2 },
  'macro-signals': { name: 'Market Radar', nameKey: 'panelMarketRadar', enabled: true, priority: 2 },
};

const FULL_MAP_LAYERS: MapLayers = {
  conflicts: true,
  bases: true,
  cables: false,
  pipelines: false,
  hotspots: true,
  ais: false,
  nuclear: true,
  irradiators: false,
  sanctions: true,
  weather: true,
  economic: true,
  waterways: true,
  outages: true,
  datacenters: false,
  protests: false,
  flights: false,
  military: true,
  natural: true,
  spaceports: false,
  minerals: false,
  fires: false,
  // Tech layers (disabled in full variant)
  startupHubs: false,
  cloudRegions: false,
  accelerators: false,
  techHQs: false,
  techEvents: false,
};

const FULL_MOBILE_MAP_LAYERS: MapLayers = {
  conflicts: true,
  bases: false,
  cables: false,
  pipelines: false,
  hotspots: true,
  ais: false,
  nuclear: false,
  irradiators: false,
  sanctions: true,
  weather: true,
  economic: false,
  waterways: false,
  outages: true,
  datacenters: false,
  protests: false,
  flights: false,
  military: false,
  natural: true,
  spaceports: false,
  minerals: false,
  fires: false,
  // Tech layers (disabled in full variant)
  startupHubs: false,
  cloudRegions: false,
  accelerators: false,
  techHQs: false,
  techEvents: false,
};

// ============================================
// TECH VARIANT (Tech/AI/Startups)
// ============================================
const TECH_PANELS: Record<string, PanelConfig> = {
  map: { name: 'Global Tech Map', enabled: true, priority: 1 },
  'live-news': { name: 'Tech Headlines', enabled: true, priority: 1 },
  insights: { name: 'AI Insights', enabled: true, priority: 1 },
  ai: { name: 'AI/ML News', enabled: true, priority: 1 },
  tech: { name: 'Technology', enabled: true, priority: 1 },
  startups: { name: 'Startups & VC', enabled: true, priority: 1 },
  vcblogs: { name: 'VC Insights & Essays', enabled: true, priority: 1 },
  regionalStartups: { name: 'Global Startup News', enabled: true, priority: 1 },
  unicorns: { name: 'Unicorn Tracker', enabled: true, priority: 1 },
  accelerators: { name: 'Accelerators & Demo Days', enabled: true, priority: 1 },
  security: { name: 'Cybersecurity', enabled: true, priority: 1 },
  policy: { name: 'AI Policy & Regulation', enabled: true, priority: 1 },
  regulation: { name: 'AI Regulation Dashboard', enabled: true, priority: 1 },
  layoffs: { name: 'Layoffs Tracker', enabled: true, priority: 1 },
  markets: { name: 'Tech Stocks', enabled: true, priority: 2 },
  finance: { name: 'Financial News', enabled: true, priority: 2 },
  crypto: { name: 'Crypto', enabled: true, priority: 2 },
  hardware: { name: 'Semiconductors & Hardware', enabled: true, priority: 2 },
  cloud: { name: 'Cloud & Infrastructure', enabled: true, priority: 2 },
  dev: { name: 'Developer Community', enabled: true, priority: 2 },
  github: { name: 'GitHub Trending', enabled: true, priority: 1 },
  ipo: { name: 'IPO & SPAC', enabled: true, priority: 2 },
  polymarket: { name: 'Tech Predictions', enabled: true, priority: 2 },
  funding: { name: 'Funding & VC', enabled: true, priority: 1 },
  producthunt: { name: 'Product Hunt', enabled: true, priority: 1 },
  events: { name: 'Tech Events', enabled: true, priority: 1 },
  'service-status': { name: 'Service Status', enabled: true, priority: 2 },
  economic: { name: 'Economic Indicators', enabled: true, priority: 2 },
  'tech-readiness': { name: 'Tech Readiness Index', enabled: true, priority: 1 },
  'macro-signals': { name: 'Market Radar', enabled: true, priority: 2 },
  'etf-flows': { name: 'BTC ETF Tracker', enabled: true, priority: 2 },
  stablecoins: { name: 'Stablecoins', enabled: true, priority: 2 },
  monitors: { name: 'My Monitors', enabled: true, priority: 2 },
};

const TECH_MAP_LAYERS: MapLayers = {
  conflicts: false,
  bases: false,
  cables: true,
  pipelines: false,
  hotspots: false,
  ais: false,
  nuclear: false,
  irradiators: false,
  sanctions: false,
  weather: true,
  economic: true,
  waterways: false,
  outages: true,
  datacenters: true,
  protests: false,
  flights: false,
  military: false,
  natural: true,
  spaceports: false,
  minerals: false,
  fires: false,
  // Tech layers (enabled in tech variant)
  startupHubs: true,
  cloudRegions: true,
  accelerators: false,
  techHQs: true,
  techEvents: true,
};

const TECH_MOBILE_MAP_LAYERS: MapLayers = {
  conflicts: false,
  bases: false,
  cables: false,
  pipelines: false,
  hotspots: false,
  ais: false,
  nuclear: false,
  irradiators: false,
  sanctions: false,
  weather: false,
  economic: false,
  waterways: false,
  outages: true,
  datacenters: true,
  protests: false,
  flights: false,
  military: false,
  natural: true,
  spaceports: false,
  minerals: false,
  fires: false,
  // Tech layers (limited on mobile)
  startupHubs: true,
  cloudRegions: false,
  accelerators: false,
  techHQs: false,
  techEvents: true,
};

// ============================================
// VARIANT-AWARE EXPORTS
// ============================================
export const DEFAULT_PANELS = SITE_VARIANT === 'tech' ? TECH_PANELS : FULL_PANELS;
export const DEFAULT_MAP_LAYERS = SITE_VARIANT === 'tech' ? TECH_MAP_LAYERS : FULL_MAP_LAYERS;
export const MOBILE_DEFAULT_MAP_LAYERS = SITE_VARIANT === 'tech' ? TECH_MOBILE_MAP_LAYERS : FULL_MOBILE_MAP_LAYERS;

export const MONITOR_COLORS = [
  '#44ff88',
  '#ff8844',
  '#4488ff',
  '#ff44ff',
  '#ffff44',
  '#ff4444',
  '#44ffff',
  '#88ff44',
  '#ff88ff',
  '#88ffff',
];

export const STORAGE_KEYS = {
  panels: 'japanmonitor-panels',
  monitors: 'japanmonitor-monitors',
  mapLayers: 'japanmonitor-layers',
  disabledFeeds: 'japanmonitor-disabled-feeds',
} as const;
