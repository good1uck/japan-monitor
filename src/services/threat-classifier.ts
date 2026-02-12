export type ThreatLevel = 'critical' | 'high' | 'medium' | 'low' | 'info';

export type EventCategory =
  | 'conflict' | 'protest' | 'disaster' | 'diplomatic' | 'economic'
  | 'terrorism' | 'cyber' | 'health' | 'environmental' | 'military'
  | 'crime' | 'infrastructure' | 'tech' | 'general';

export interface ThreatClassification {
  level: ThreatLevel;
  category: EventCategory;
  confidence: number;
  source: 'keyword' | 'ml' | 'llm';
}

export const THREAT_COLORS: Record<ThreatLevel, string> = {
  critical: '#ef4444',
  high: '#f97316',
  medium: '#eab308',
  low: '#22c55e',
  info: '#3b82f6',
};

export const THREAT_PRIORITY: Record<ThreatLevel, number> = {
  critical: 5,
  high: 4,
  medium: 3,
  low: 2,
  info: 1,
};

export const THREAT_LABELS: Record<ThreatLevel, string> = {
  critical: 'CRIT',
  high: 'HIGH',
  medium: 'MED',
  low: 'LOW',
  info: 'INFO',
};

type KeywordMap = Record<string, EventCategory>;

const CRITICAL_KEYWORDS: KeywordMap = {
  'nuclear strike': 'military',
  'nuclear attack': 'military',
  'nuclear war': 'military',
  'invasion': 'conflict',
  'declaration of war': 'conflict',
  'martial law': 'military',
  'coup': 'military',
  'coup attempt': 'military',
  'genocide': 'conflict',
  'ethnic cleansing': 'conflict',
  'chemical attack': 'terrorism',
  'biological attack': 'terrorism',
  'dirty bomb': 'terrorism',
  'mass casualty': 'conflict',
  'pandemic declared': 'health',
  'health emergency': 'health',
  'nato article 5': 'military',
  'evacuation order': 'disaster',
  'meltdown': 'disaster',
  'nuclear meltdown': 'disaster',
  // Japanese
  '核攻撃': 'military',
  '核戦争': 'military',
  '侵攻': 'conflict',
  '宣戦布告': 'conflict',
  '戒厳令': 'military',
  'クーデター': 'military',
  '大虐殺': 'conflict',
  '化学兵器': 'terrorism',
  '大量破壊': 'military',
  'パンデミック': 'health',
  '避難命令': 'disaster',
  'メルトダウン': 'disaster',
};

const HIGH_KEYWORDS: KeywordMap = {
  'war': 'conflict',
  'armed conflict': 'conflict',
  'airstrike': 'conflict',
  'air strike': 'conflict',
  'drone strike': 'conflict',
  'missile': 'military',
  'missile launch': 'military',
  'troops deployed': 'military',
  'military escalation': 'military',
  'bombing': 'conflict',
  'casualties': 'conflict',
  'hostage': 'terrorism',
  'terrorist': 'terrorism',
  'terror attack': 'terrorism',
  'assassination': 'crime',
  'cyber attack': 'cyber',
  'ransomware': 'cyber',
  'data breach': 'cyber',
  'sanctions': 'economic',
  'embargo': 'economic',
  'earthquake': 'disaster',
  'tsunami': 'disaster',
  'hurricane': 'disaster',
  'typhoon': 'disaster',
  // Japanese
  '戦争': 'conflict',
  '武力衝突': 'conflict',
  '空爆': 'conflict',
  'ミサイル': 'military',
  'ミサイル発射': 'military',
  '弾道ミサイル': 'military',
  '軍事': 'military',
  '爆撃': 'conflict',
  '死者': 'conflict',
  '犠牲者': 'conflict',
  '人質': 'terrorism',
  'テロ': 'terrorism',
  '暗殺': 'crime',
  'サイバー攻撃': 'cyber',
  '制裁': 'economic',
  '地震': 'disaster',
  '津波': 'disaster',
  '台風': 'disaster',
  '震度': 'disaster',
};

const MEDIUM_KEYWORDS: KeywordMap = {
  'protest': 'protest',
  'protests': 'protest',
  'riot': 'protest',
  'riots': 'protest',
  'unrest': 'protest',
  'demonstration': 'protest',
  'strike action': 'protest',
  'military exercise': 'military',
  'naval exercise': 'military',
  'arms deal': 'military',
  'weapons sale': 'military',
  'diplomatic crisis': 'diplomatic',
  'ambassador recalled': 'diplomatic',
  'expel diplomats': 'diplomatic',
  'trade war': 'economic',
  'tariff': 'economic',
  'recession': 'economic',
  'inflation': 'economic',
  'market crash': 'economic',
  'flood': 'disaster',
  'flooding': 'disaster',
  'wildfire': 'disaster',
  'volcano': 'disaster',
  'eruption': 'disaster',
  'outbreak': 'health',
  'epidemic': 'health',
  'infection spread': 'health',
  'oil spill': 'environmental',
  'pipeline explosion': 'infrastructure',
  'blackout': 'infrastructure',
  'power outage': 'infrastructure',
  'internet outage': 'infrastructure',
  'derailment': 'infrastructure',
  // Japanese
  '抗議': 'protest',
  'デモ': 'protest',
  '暴動': 'protest',
  'ストライキ': 'protest',
  '軍事演習': 'military',
  '海上演習': 'military',
  '武器': 'military',
  '外交': 'diplomatic',
  '大使': 'diplomatic',
  '外交危機': 'diplomatic',
  '関税': 'economic',
  '景気後退': 'economic',
  'インフレ': 'economic',
  '株価暴落': 'economic',
  '貿易摩擦': 'economic',
  '洪水': 'disaster',
  '噴火': 'disaster',
  '火山': 'disaster',
  '山火事': 'disaster',
  '感染': 'health',
  '感染拡大': 'health',
  '停電': 'infrastructure',
  '脱線': 'infrastructure',
  '大雨': 'disaster',
  '豪雨': 'disaster',
  '土砂崩れ': 'disaster',
  '警報': 'disaster',
  '暴風': 'disaster',
  '竜巻': 'disaster',
  '高潮': 'disaster',
  '熱波': 'disaster',
  '原発事故': 'disaster',
  '放射能': 'environmental',
  '汚染水': 'environmental',
  '大気汚染': 'environmental',
  'ハッキング': 'cyber',
  '不正アクセス': 'cyber',
  '情報漏洩': 'cyber',
  'フィッシング': 'cyber',
  '殺人': 'crime',
  '強盗': 'crime',
  '詐欺': 'crime',
  '逮捕': 'crime',
  '犯罪': 'crime',
  '事件': 'crime',
  '通信障害': 'infrastructure',
  '断水': 'infrastructure',
  'ガス漏れ': 'infrastructure',
  '道路封鎖': 'infrastructure',
  '橋梁': 'infrastructure',
};

const LOW_KEYWORDS: KeywordMap = {
  'election': 'diplomatic',
  'vote': 'diplomatic',
  'referendum': 'diplomatic',
  'summit': 'diplomatic',
  'treaty': 'diplomatic',
  'agreement': 'diplomatic',
  'negotiation': 'diplomatic',
  'talks': 'diplomatic',
  'peacekeeping': 'diplomatic',
  'humanitarian aid': 'diplomatic',
  'ceasefire': 'diplomatic',
  'peace treaty': 'diplomatic',
  'climate change': 'environmental',
  'emissions': 'environmental',
  'pollution': 'environmental',
  'deforestation': 'environmental',
  'drought': 'environmental',
  'vaccine': 'health',
  'vaccination': 'health',
  'disease': 'health',
  'virus': 'health',
  'public health': 'health',
  'covid': 'health',
  'interest rate': 'economic',
  'gdp': 'economic',
  'unemployment': 'economic',
  'regulation': 'economic',
  // Japanese
  '選挙': 'diplomatic',
  '投票': 'diplomatic',
  'サミット': 'diplomatic',
  '条約': 'diplomatic',
  '合意': 'diplomatic',
  '交渉': 'diplomatic',
  '協議': 'diplomatic',
  '停戦': 'diplomatic',
  '首脳会談': 'diplomatic',
  '外相': 'diplomatic',
  '国連': 'diplomatic',
  '安保理': 'diplomatic',
  '気候変動': 'environmental',
  '汚染': 'environmental',
  '干ばつ': 'environmental',
  '温暖化': 'environmental',
  '排出': 'environmental',
  '環境問題': 'environmental',
  '生態系': 'environmental',
  'ワクチン': 'health',
  '接種': 'health',
  'ウイルス': 'health',
  '医療': 'health',
  '病院': 'health',
  '患者': 'health',
  '失業': 'economic',
  '金利': 'economic',
  '規制': 'economic',
  '円安': 'economic',
  '円高': 'economic',
  '株価': 'economic',
  '経済': 'economic',
  '日銀': 'economic',
  '為替': 'economic',
  '景気': 'economic',
  '物価': 'economic',
  '予算': 'economic',
  '財政': 'economic',
  '決算': 'economic',
  '利上げ': 'economic',
  '利下げ': 'economic',
  'AI': 'tech',
  '人工知能': 'tech',
  '半導体': 'tech',
  'ロボット': 'tech',
  '量子': 'tech',
  '宇宙': 'tech',
  '衛星': 'tech',
  'スタートアップ': 'tech',
  '特許': 'tech',
  'エネルギー': 'infrastructure',
  '電力': 'infrastructure',
  '原発': 'infrastructure',
  '再生可能': 'infrastructure',
  '送電': 'infrastructure',
  '水道': 'infrastructure',
  '鉄道': 'infrastructure',
  '高速道路': 'infrastructure',
  '空港': 'infrastructure',
  '港湾': 'infrastructure',
};

const TECH_HIGH_KEYWORDS: KeywordMap = {
  'major outage': 'infrastructure',
  'service down': 'infrastructure',
  'global outage': 'infrastructure',
  'zero-day': 'cyber',
  'critical vulnerability': 'cyber',
  'supply chain attack': 'cyber',
  'mass layoff': 'economic',
};

const TECH_MEDIUM_KEYWORDS: KeywordMap = {
  'outage': 'infrastructure',
  'breach': 'cyber',
  'hack': 'cyber',
  'vulnerability': 'cyber',
  'layoff': 'economic',
  'layoffs': 'economic',
  'antitrust': 'economic',
  'monopoly': 'economic',
  'ban': 'economic',
  'shutdown': 'infrastructure',
};

const TECH_LOW_KEYWORDS: KeywordMap = {
  'ipo': 'economic',
  'funding': 'economic',
  'acquisition': 'economic',
  'merger': 'economic',
  'launch': 'tech',
  'release': 'tech',
  'update': 'tech',
  'partnership': 'economic',
  'startup': 'tech',
  'ai model': 'tech',
  'open source': 'tech',
};

const EXCLUSIONS = [
  'protein', 'couples', 'relationship', 'dating', 'diet', 'fitness',
  'recipe', 'cooking', 'shopping', 'fashion', 'celebrity', 'movie',
  'tv show', 'sports', 'game', 'concert', 'festival', 'wedding',
  'vacation', 'travel tips', 'life hack', 'self-care', 'wellness',
];

const SHORT_KEYWORDS = new Set([
  'war', 'coup', 'ban', 'vote', 'riot', 'riots', 'hack', 'talks', 'ipo', 'gdp',
  'virus', 'disease', 'flood',
]);

const keywordRegexCache = new Map<string, RegExp>();

function getKeywordRegex(kw: string): RegExp {
  let re = keywordRegexCache.get(kw);
  if (!re) {
    re = SHORT_KEYWORDS.has(kw)
      ? new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`)
      : new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    keywordRegexCache.set(kw, re);
  }
  return re;
}

function matchKeywords(
  titleLower: string,
  keywords: KeywordMap
): { keyword: string; category: EventCategory } | null {
  for (const [kw, cat] of Object.entries(keywords)) {
    if (getKeywordRegex(kw).test(titleLower)) {
      return { keyword: kw, category: cat };
    }
  }
  return null;
}

export function classifyByKeyword(title: string, variant = 'full'): ThreatClassification {
  const lower = title.toLowerCase();

  if (EXCLUSIONS.some(ex => lower.includes(ex))) {
    return { level: 'info', category: 'general', confidence: 0.3, source: 'keyword' };
  }

  const isTech = variant === 'tech';

  // Priority cascade: critical → high → medium → low → info
  let match = matchKeywords(lower, CRITICAL_KEYWORDS);
  if (match) return { level: 'critical', category: match.category, confidence: 0.9, source: 'keyword' };

  match = matchKeywords(lower, HIGH_KEYWORDS);
  if (match) return { level: 'high', category: match.category, confidence: 0.8, source: 'keyword' };

  if (isTech) {
    match = matchKeywords(lower, TECH_HIGH_KEYWORDS);
    if (match) return { level: 'high', category: match.category, confidence: 0.75, source: 'keyword' };
  }

  match = matchKeywords(lower, MEDIUM_KEYWORDS);
  if (match) return { level: 'medium', category: match.category, confidence: 0.7, source: 'keyword' };

  if (isTech) {
    match = matchKeywords(lower, TECH_MEDIUM_KEYWORDS);
    if (match) return { level: 'medium', category: match.category, confidence: 0.65, source: 'keyword' };
  }

  match = matchKeywords(lower, LOW_KEYWORDS);
  if (match) return { level: 'low', category: match.category, confidence: 0.6, source: 'keyword' };

  if (isTech) {
    match = matchKeywords(lower, TECH_LOW_KEYWORDS);
    if (match) return { level: 'low', category: match.category, confidence: 0.55, source: 'keyword' };
  }

  return { level: 'info', category: 'general', confidence: 0.3, source: 'keyword' };
}

// Rate-limited AI classification queue
const AI_CONCURRENCY = 2;
const AI_DELAY_MS = 300; // ms between requests
let aiInFlight = 0;
let aiPaused = false; // pause on 429
const aiQueue: Array<{ title: string; variant: string; resolve: (v: ThreatClassification | null) => void }> = [];

function drainAiQueue(): void {
  if (aiPaused) return;
  while (aiInFlight < AI_CONCURRENCY && aiQueue.length > 0) {
    const job = aiQueue.shift()!;
    aiInFlight++;
    classifyWithAISingle(job.title, job.variant)
      .then(job.resolve)
      .finally(() => {
        aiInFlight--;
        setTimeout(drainAiQueue, AI_DELAY_MS);
      });
  }
}

async function classifyWithAISingle(
  title: string,
  variant: string
): Promise<ThreatClassification | null> {
  try {
    const params = new URLSearchParams({ title, variant });
    const resp = await fetch(`/api/classify-event?${params}`);
    if (resp.status === 429 || resp.status >= 500) {
      aiPaused = true;
      const delay = resp.status === 429 ? 60_000 : 30_000;
      console.warn(`[Classify] ${resp.status} — pausing AI classification for ${delay / 1000}s, flushing`, aiQueue.length, 'queued jobs');
      while (aiQueue.length > 0) aiQueue.shift()!.resolve(null);
      setTimeout(() => { aiPaused = false; drainAiQueue(); }, delay);
      return null;
    }
    if (!resp.ok) return null;
    const data = await resp.json();
    if (data.fallback) return null;
    return {
      level: data.level as ThreatLevel,
      category: data.category as EventCategory,
      confidence: data.confidence ?? 0.9,
      source: 'llm',
    };
  } catch {
    return null;
  }
}

export function classifyWithAI(
  title: string,
  variant: string
): Promise<ThreatClassification | null> {
  return new Promise((resolve) => {
    aiQueue.push({ title, variant, resolve });
    drainAiQueue();
  });
}

export function aggregateThreats(
  items: Array<{ threat?: ThreatClassification; tier?: number }>
): ThreatClassification {
  const withThreat = items.filter(i => i.threat);
  if (withThreat.length === 0) {
    return { level: 'info', category: 'general', confidence: 0.3, source: 'keyword' };
  }

  // Level = max across items
  let maxLevel: ThreatLevel = 'info';
  let maxPriority = 0;
  for (const item of withThreat) {
    const p = THREAT_PRIORITY[item.threat!.level];
    if (p > maxPriority) {
      maxPriority = p;
      maxLevel = item.threat!.level;
    }
  }

  // Category = most frequent
  const catCounts = new Map<EventCategory, number>();
  for (const item of withThreat) {
    const cat = item.threat!.category;
    catCounts.set(cat, (catCounts.get(cat) ?? 0) + 1);
  }
  let topCat: EventCategory = 'general';
  let topCount = 0;
  for (const [cat, count] of catCounts) {
    if (count > topCount) {
      topCount = count;
      topCat = cat;
    }
  }

  // Confidence = weighted avg by source tier (lower tier = higher weight)
  let weightedSum = 0;
  let weightTotal = 0;
  for (const item of withThreat) {
    const weight = item.tier ? (6 - Math.min(item.tier, 5)) : 1;
    weightedSum += item.threat!.confidence * weight;
    weightTotal += weight;
  }

  return {
    level: maxLevel,
    category: topCat,
    confidence: weightTotal > 0 ? weightedSum / weightTotal : 0.5,
    source: 'keyword',
  };
}
