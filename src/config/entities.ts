export type EntityType = 'company' | 'index' | 'commodity' | 'crypto' | 'sector' | 'country';

export interface EntityEntry {
  id: string;
  type: EntityType;
  name: string;
  aliases: string[];
  keywords: string[];
  sector?: string;
  related?: string[];
}

export const ENTITY_REGISTRY: EntityEntry[] = [
  // ============================================================================
  // INDICES (Japan + key global)
  // ============================================================================
  {
    id: '^N225',
    type: 'index',
    name: 'Nikkei 225',
    aliases: ['nikkei', 'nikkei 225', 'n225', 'nikkei index'],
    keywords: ['japanese stocks', 'tokyo market', 'equities', 'tse'],
    related: ['^TOPX', '^GSPC'],
  },
  {
    id: '^TOPX',
    type: 'index',
    name: 'TOPIX',
    aliases: ['topix', 'tokyo stock price index'],
    keywords: ['japanese stocks', 'broad market', 'tse'],
    related: ['^N225'],
  },
  {
    id: '^GSPC',
    type: 'index',
    name: 'S&P 500',
    aliases: ['s&p', 's&p 500', 'sp500', 'spx', 'spy'],
    keywords: ['market', 'stocks', 'wall street'],
    related: ['^N225', '^IXIC'],
  },
  {
    id: '^IXIC',
    type: 'index',
    name: 'NASDAQ',
    aliases: ['nasdaq', 'nasdaq composite', 'qqq'],
    keywords: ['tech stocks', 'growth', 'technology'],
    related: ['^GSPC'],
  },
  {
    id: '^KS11',
    type: 'index',
    name: 'KOSPI',
    aliases: ['kospi', 'korea index'],
    keywords: ['korean stocks', 'seoul market'],
    related: ['^N225'],
  },
  {
    id: '000001.SS',
    type: 'index',
    name: 'Shanghai Composite',
    aliases: ['shanghai', 'sse composite', 'china index'],
    keywords: ['chinese stocks', 'mainland china'],
    related: ['^N225'],
  },

  // ============================================================================
  // JAPANESE COMPANIES - AUTOMOTIVE
  // ============================================================================
  {
    id: '7203.T',
    type: 'company',
    name: 'Toyota Motor',
    aliases: ['toyota', 'toyota motor', 'tmc', 'akio toyoda', 'koji sato'],
    keywords: ['auto', 'ev', 'hybrid', 'hydrogen', 'lexus', 'manufacturing', 'woven city'],
    sector: 'Automotive',
    related: ['7267.T', '7269.T', '7201.T'],
  },
  {
    id: '7267.T',
    type: 'company',
    name: 'Honda Motor',
    aliases: ['honda', 'honda motor', 'acura'],
    keywords: ['auto', 'motorcycle', 'ev', 'asimo', 'jet'],
    sector: 'Automotive',
    related: ['7203.T', '7269.T'],
  },
  {
    id: '7269.T',
    type: 'company',
    name: 'Suzuki Motor',
    aliases: ['suzuki', 'suzuki motor'],
    keywords: ['auto', 'motorcycle', 'india market', 'compact car'],
    sector: 'Automotive',
    related: ['7203.T', '7267.T'],
  },
  {
    id: '7201.T',
    type: 'company',
    name: 'Nissan Motor',
    aliases: ['nissan', 'nissan motor', 'infiniti'],
    keywords: ['auto', 'ev', 'leaf', 'alliance', 'renault'],
    sector: 'Automotive',
    related: ['7203.T', '7267.T'],
  },

  // ============================================================================
  // JAPANESE COMPANIES - TECHNOLOGY & ELECTRONICS
  // ============================================================================
  {
    id: '6758.T',
    type: 'company',
    name: 'Sony Group',
    aliases: ['sony', 'sony group', 'playstation', 'ps5'],
    keywords: ['gaming', 'entertainment', 'sensor', 'music', 'pictures', 'semiconductor'],
    sector: 'Technology',
    related: ['6861.T', '6501.T'],
  },
  {
    id: '6861.T',
    type: 'company',
    name: 'Keyence',
    aliases: ['keyence'],
    keywords: ['sensor', 'automation', 'factory', 'machine vision', 'industrial'],
    sector: 'Technology',
    related: ['6954.T', '6758.T'],
  },
  {
    id: '6954.T',
    type: 'company',
    name: 'Fanuc',
    aliases: ['fanuc'],
    keywords: ['robot', 'robotics', 'cnc', 'automation', 'factory'],
    sector: 'Technology',
    related: ['6861.T', '6506.T'],
  },
  {
    id: '9984.T',
    type: 'company',
    name: 'SoftBank Group',
    aliases: ['softbank', 'softbank group', 'masayoshi son', 'masa son', 'vision fund'],
    keywords: ['investment', 'telecom', 'ai', 'arm', 'startup', 'fund'],
    sector: 'Technology',
    related: ['ARM', '4755.T'],
  },
  {
    id: '4755.T',
    type: 'company',
    name: 'Rakuten Group',
    aliases: ['rakuten', 'mikitani'],
    keywords: ['ecommerce', 'fintech', 'mobile', 'telecom', 'internet'],
    sector: 'Technology',
    related: ['9984.T'],
  },

  // ============================================================================
  // JAPANESE COMPANIES - SEMICONDUCTORS & EQUIPMENT
  // ============================================================================
  {
    id: '8035.T',
    type: 'company',
    name: 'Tokyo Electron',
    aliases: ['tokyo electron', 'tel'],
    keywords: ['chip equipment', 'semiconductor', 'lithography', 'wafer fab'],
    sector: 'Technology',
    related: ['ASML', '6723.T', '6146.T'],
  },
  {
    id: '6723.T',
    type: 'company',
    name: 'Renesas Electronics',
    aliases: ['renesas', 'renesas electronics'],
    keywords: ['mcu', 'chip', 'automotive chip', 'semiconductor', 'iot'],
    sector: 'Technology',
    related: ['8035.T', 'NVDA'],
  },
  {
    id: '6146.T',
    type: 'company',
    name: 'DISCO Corporation',
    aliases: ['disco', 'disco corp'],
    keywords: ['grinder', 'dicer', 'semiconductor equipment', 'precision'],
    sector: 'Technology',
    related: ['8035.T'],
  },
  {
    id: 'RAPIDUS',
    type: 'company',
    name: 'Rapidus',
    aliases: ['rapidus', 'rapidus corporation'],
    keywords: ['foundry', '2nm', 'chip', 'hokkaido', 'ibm', 'semiconductor fab'],
    sector: 'Technology',
    related: ['8035.T', 'TSM'],
  },

  // ============================================================================
  // KEY US/GLOBAL TECH (relevant to Japan supply chain)
  // ============================================================================
  {
    id: 'NVDA',
    type: 'company',
    name: 'NVIDIA Corporation',
    aliases: ['nvidia', 'nvda', 'jensen huang'],
    keywords: ['gpu', 'ai chip', 'datacenter', 'h100', 'blackwell'],
    sector: 'Technology',
    related: ['8035.T', 'TSM', 'AMD'],
  },
  {
    id: 'TSM',
    type: 'company',
    name: 'TSMC',
    aliases: ['tsmc', 'taiwan semiconductor', 'taiwan semi'],
    keywords: ['foundry', 'chip', 'wafer', 'node', 'semiconductor'],
    sector: 'Technology',
    related: ['NVDA', '8035.T', 'RAPIDUS'],
  },
  {
    id: 'ASML',
    type: 'company',
    name: 'ASML Holding',
    aliases: ['asml'],
    keywords: ['lithography', 'euv', 'chip equipment'],
    sector: 'Technology',
    related: ['8035.T', 'TSM'],
  },

  // ============================================================================
  // JAPANESE COMPANIES - DEFENSE & HEAVY INDUSTRY
  // ============================================================================
  {
    id: '7011.T',
    type: 'company',
    name: 'Mitsubishi Heavy Industries',
    aliases: ['mhi', 'mitsubishi heavy', 'mitsubishi heavy industries'],
    keywords: ['defense', 'jet', 'missile', 'shipbuilding', 'nuclear', 'space', 'h3 rocket'],
    sector: 'Defense',
    related: ['7012.T', '7013.T'],
  },
  {
    id: '7012.T',
    type: 'company',
    name: 'Kawasaki Heavy Industries',
    aliases: ['kawasaki heavy', 'khi', 'kawasaki'],
    keywords: ['defense', 'submarine', 'helicopter', 'motorcycle', 'robot', 'hydrogen'],
    sector: 'Defense',
    related: ['7011.T', '7013.T'],
  },
  {
    id: '7013.T',
    type: 'company',
    name: 'IHI Corporation',
    aliases: ['ihi', 'ishikawajima'],
    keywords: ['jet engine', 'defense', 'turbocharger', 'bridge', 'infrastructure'],
    sector: 'Defense',
    related: ['7011.T', '7012.T'],
  },
  {
    id: 'LMT',
    type: 'company',
    name: 'Lockheed Martin',
    aliases: ['lockheed', 'lockheed martin', 'lmt'],
    keywords: ['f-35', 'defense', 'missile', 'aegis', 'jsf'],
    sector: 'Defense',
    related: ['RTX', '7011.T'],
  },
  {
    id: 'RTX',
    type: 'company',
    name: 'RTX Corp',
    aliases: ['raytheon', 'rtx', 'patriot'],
    keywords: ['missile defense', 'patriot', 'radar', 'sm-3'],
    sector: 'Defense',
    related: ['LMT', '7011.T'],
  },

  // ============================================================================
  // JAPANESE COMPANIES - FINANCIAL
  // ============================================================================
  {
    id: '8306.T',
    type: 'company',
    name: 'Mitsubishi UFJ Financial',
    aliases: ['mufg', 'mitsubishi ufj', 'bank of tokyo'],
    keywords: ['bank', 'megabank', 'finance', 'lending', 'boj rate'],
    sector: 'Finance',
    related: ['8316.T', '8411.T'],
  },
  {
    id: '8316.T',
    type: 'company',
    name: 'Sumitomo Mitsui Financial',
    aliases: ['smfg', 'sumitomo mitsui', 'smbc'],
    keywords: ['bank', 'megabank', 'finance', 'lending'],
    sector: 'Finance',
    related: ['8306.T', '8411.T'],
  },
  {
    id: '8411.T',
    type: 'company',
    name: 'Mizuho Financial Group',
    aliases: ['mizuho', 'mizuho financial'],
    keywords: ['bank', 'megabank', 'finance', 'lending'],
    sector: 'Finance',
    related: ['8306.T', '8316.T'],
  },
  {
    id: '8750.T',
    type: 'company',
    name: 'Dai-ichi Life Holdings',
    aliases: ['dai-ichi life', 'dai-ichi'],
    keywords: ['insurance', 'life insurance', 'asset management'],
    sector: 'Finance',
    related: ['8766.T'],
  },

  // ============================================================================
  // JAPANESE COMPANIES - TRADING HOUSES (Sogo Shosha)
  // ============================================================================
  {
    id: '8058.T',
    type: 'company',
    name: 'Mitsubishi Corporation',
    aliases: ['mitsubishi corp', 'mitsubishi trading'],
    keywords: ['trading house', 'sogo shosha', 'commodity', 'buffett', 'energy', 'metal'],
    sector: 'Trading',
    related: ['8031.T', '8001.T', '8002.T', '8053.T'],
  },
  {
    id: '8031.T',
    type: 'company',
    name: 'Mitsui & Co.',
    aliases: ['mitsui', 'mitsui bussan'],
    keywords: ['trading house', 'sogo shosha', 'lng', 'metal', 'buffett'],
    sector: 'Trading',
    related: ['8058.T', '8001.T'],
  },
  {
    id: '8001.T',
    type: 'company',
    name: 'Itochu Corporation',
    aliases: ['itochu'],
    keywords: ['trading house', 'sogo shosha', 'textile', 'food', 'buffett'],
    sector: 'Trading',
    related: ['8058.T', '8031.T'],
  },

  // ============================================================================
  // JAPANESE COMPANIES - PHARMA & HEALTHCARE
  // ============================================================================
  {
    id: '4568.T',
    type: 'company',
    name: 'Daiichi Sankyo',
    aliases: ['daiichi sankyo'],
    keywords: ['pharma', 'oncology', 'adc', 'drug', 'enhertu', 'astrazeneca'],
    sector: 'Healthcare',
    related: ['4502.T', '4519.T'],
  },
  {
    id: '4502.T',
    type: 'company',
    name: 'Takeda Pharmaceutical',
    aliases: ['takeda', 'takeda pharma'],
    keywords: ['pharma', 'drug', 'gastroenterology', 'oncology', 'rare disease'],
    sector: 'Healthcare',
    related: ['4568.T', '4519.T'],
  },
  {
    id: '4519.T',
    type: 'company',
    name: 'Chugai Pharmaceutical',
    aliases: ['chugai', 'chugai pharma', 'roche japan'],
    keywords: ['pharma', 'biotech', 'antibody', 'roche'],
    sector: 'Healthcare',
    related: ['4568.T', '4502.T'],
  },

  // ============================================================================
  // JAPANESE COMPANIES - ENERGY & UTILITIES
  // ============================================================================
  {
    id: '9501.T',
    type: 'company',
    name: 'Tokyo Electric Power (TEPCO)',
    aliases: ['tepco', 'tokyo electric', 'tokyo denryoku'],
    keywords: ['nuclear', 'fukushima', 'energy', 'utility', 'restart', 'decommission'],
    sector: 'Energy',
    related: ['9502.T', '1605.T'],
  },
  {
    id: '1605.T',
    type: 'company',
    name: 'INPEX',
    aliases: ['inpex', 'inpex corporation'],
    keywords: ['oil', 'gas', 'lng', 'ichthys', 'exploration', 'energy security'],
    sector: 'Energy',
    related: ['9501.T'],
  },

  // ============================================================================
  // COMMODITIES (Japan-relevant)
  // ============================================================================
  {
    id: 'GC=F',
    type: 'commodity',
    name: 'Gold Futures',
    aliases: ['gold', 'xau', 'bullion'],
    keywords: ['precious metal', 'safe haven', 'inflation hedge'],
    related: ['SI=F'],
  },
  {
    id: 'CL=F',
    type: 'commodity',
    name: 'Crude Oil WTI',
    aliases: ['oil', 'crude', 'wti', 'crude oil', 'petroleum'],
    keywords: ['opec', 'barrel', 'energy', 'import', 'japan energy security'],
    related: ['NG=F', '1605.T'],
  },
  {
    id: 'NG=F',
    type: 'commodity',
    name: 'Natural Gas Futures',
    aliases: ['natural gas', 'natgas', 'lng'],
    keywords: ['lng', 'pipeline', 'heating', 'japan import', 'energy'],
    related: ['CL=F'],
  },
  {
    id: '^VIX',
    type: 'commodity',
    name: 'VIX Volatility Index',
    aliases: ['vix', 'fear index', 'volatility'],
    keywords: ['volatility', 'fear', 'uncertainty'],
    related: ['^GSPC'],
  },
  {
    id: 'JPY=X',
    type: 'commodity',
    name: 'USD/JPY',
    aliases: ['yen', 'dollar yen', 'usdjpy', 'jpy', 'japanese yen'],
    keywords: ['forex', 'currency', 'exchange rate', 'boj intervention', 'carry trade'],
    related: ['^N225', '8306.T'],
  },

  // ============================================================================
  // CRYPTO
  // ============================================================================
  {
    id: 'bitcoin',
    type: 'crypto',
    name: 'Bitcoin',
    aliases: ['bitcoin', 'btc', 'satoshi'],
    keywords: ['cryptocurrency', 'blockchain', 'digital currency'],
    related: ['ethereum'],
  },
  {
    id: 'ethereum',
    type: 'crypto',
    name: 'Ethereum',
    aliases: ['ethereum', 'eth', 'ether'],
    keywords: ['smart contract', 'defi', 'blockchain'],
    related: ['bitcoin'],
  },

  // ============================================================================
  // KEY COUNTRIES (for geopolitical correlation)
  // ============================================================================
  {
    id: 'JP',
    type: 'country',
    name: 'Japan',
    aliases: ['japan', 'japanese', 'tokyo', 'nippon', 'nihon'],
    keywords: ['boj', 'yen', 'jsdf', 'diet', 'prime minister', 'kishida', 'constitution', 'article 9', 'self-defense'],
    related: ['US', 'CN', 'KR', '^N225'],
  },
  {
    id: 'US',
    type: 'country',
    name: 'United States',
    aliases: ['usa', 'us', 'united states', 'america', 'american', 'washington'],
    keywords: ['alliance', 'security treaty', 'sofa', 'trade', 'usfj', 'indo-pacific'],
    related: ['JP', 'CN', 'KR'],
  },
  {
    id: 'CN',
    type: 'country',
    name: 'China',
    aliases: ['china', 'chinese', 'beijing', 'prc', 'xi jinping'],
    keywords: ['senkaku', 'trade war', 'tariff', 'pla', 'taiwan strait', 'south china sea', 'rare earth'],
    related: ['JP', 'TW', 'KR'],
  },
  {
    id: 'KR',
    type: 'country',
    name: 'South Korea',
    aliases: ['south korea', 'korean', 'seoul', 'rok'],
    keywords: ['comfort women', 'forced labor', 'chip war', 'samsung', 'k-pop', 'trade dispute'],
    related: ['JP', 'KP', 'CN'],
  },
  {
    id: 'KP',
    type: 'country',
    name: 'North Korea',
    aliases: ['north korea', 'dprk', 'pyongyang', 'kim jong un'],
    keywords: ['missile', 'icbm', 'nuclear test', 'abductee', 'sanctions', 'provocation'],
    related: ['JP', 'KR', 'CN', 'RU'],
  },
  {
    id: 'RU',
    type: 'country',
    name: 'Russia',
    aliases: ['russia', 'russian', 'moscow', 'kremlin', 'putin'],
    keywords: ['kuril', 'northern territories', 'sanctions', 'sakhalin', 'gas', 'oil'],
    related: ['JP', 'CN', 'KP'],
  },
  {
    id: 'TW',
    type: 'country',
    name: 'Taiwan',
    aliases: ['taiwan', 'taiwanese', 'taipei', 'roc'],
    keywords: ['strait', 'semiconductor', 'chip', 'invasion', 'blockade', 'tsmc'],
    related: ['CN', 'JP', 'US'],
  },
];

export function getEntityById(id: string): EntityEntry | undefined {
  return ENTITY_REGISTRY.find(e => e.id === id);
}

