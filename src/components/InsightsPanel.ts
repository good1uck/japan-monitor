import { Panel } from './Panel';
import { t } from '@/i18n';
import { mlWorker } from '@/services/ml-worker';
import { generateSummary } from '@/services/summarization';
import { parallelAnalysis, type AnalyzedHeadline } from '@/services/parallel-analysis';
import { signalAggregator, logSignalSummary, type RegionalConvergence } from '@/services/signal-aggregator';
import { focalPointDetector } from '@/services/focal-point-detector';
import { ingestNewsForCII } from '@/services/country-instability';
import { getTheaterPostureSummaries } from '@/services/military-surge';
import { isMobileDevice } from '@/utils';
import { escapeHtml, sanitizeUrl } from '@/utils/sanitize';
import { SITE_VARIANT } from '@/config';
import type { ClusteredEvent, FocalPoint, MilitaryFlight } from '@/types';

export class InsightsPanel extends Panel {
  private isHidden = false;
  private lastBriefUpdate = 0;
  private cachedBrief: string | null = null;
  private lastMissedStories: AnalyzedHeadline[] = [];
  private lastConvergenceZones: RegionalConvergence[] = [];
  private lastFocalPoints: FocalPoint[] = [];
  private lastMilitaryFlights: MilitaryFlight[] = [];
  private static readonly BRIEF_COOLDOWN_MS = 120000; // 2 min cooldown (API has limits)

  constructor() {
    super({
      id: 'insights',
      title: t('panelAiInsights'),
      showCount: false,
      infoTooltip: `
        <strong>AI-Powered Analysis</strong><br>
        • <strong>World Brief</strong>: AI summary (Groq/OpenRouter)<br>
        • <strong>Sentiment</strong>: News tone analysis<br>
        • <strong>Velocity</strong>: Fast-moving stories<br>
        • <strong>Focal Points</strong>: Correlates news entities with map signals (military, protests, outages)<br>
        <em>Desktop only • Powered by Llama 3.3 + Focal Point Detection</em>
      `,
    });

    if (isMobileDevice()) {
      this.hide();
      this.isHidden = true;
    }
  }

  public setMilitaryFlights(flights: MilitaryFlight[]): void {
    this.lastMilitaryFlights = flights;
  }

  private getTheaterPostureContext(): string {
    if (this.lastMilitaryFlights.length === 0) {
      return '';
    }

    const postures = getTheaterPostureSummaries(this.lastMilitaryFlights);
    const significant = postures.filter(
      (p) => p.postureLevel === 'critical' || p.postureLevel === 'elevated' || p.strikeCapable
    );

    if (significant.length === 0) {
      return '';
    }

    const lines = significant.map((p) => {
      const parts: string[] = [];
      parts.push(`${p.theaterName}: ${p.totalAircraft} aircraft`);
      parts.push(`(${p.postureLevel.toUpperCase()})`);
      if (p.strikeCapable) parts.push('STRIKE CAPABLE');
      parts.push(`- ${p.summary}`);
      if (p.targetNation) parts.push(`Focus: ${p.targetNation}`);
      return parts.join(' ');
    });

    return `\n\nCRITICAL MILITARY POSTURE:\n${lines.join('\n')}`;
  }

  // High-priority military/conflict keywords (huge boost)
  private static readonly MILITARY_KEYWORDS = [
    'war', 'armada', 'invasion', 'airstrike', 'strike', 'missile', 'troops',
    'deployed', 'offensive', 'artillery', 'bomb', 'combat', 'fleet', 'warship',
    'carrier', 'navy', 'airforce', 'deployment', 'mobilization', 'attack',
    // Japanese
    '戦争', 'ミサイル', '攻撃', '軍事', '自衛隊', '空爆', '砲撃', '艦隊', '部隊',
    '展開', '派遣', '防衛', '爆撃', '戦闘', '侵攻', '日米同盟', '安全保障',
  ];

  // Violence/casualty keywords (huge boost - human cost stories)
  private static readonly VIOLENCE_KEYWORDS = [
    'killed', 'dead', 'death', 'shot', 'blood', 'massacre', 'slaughter',
    'fatalities', 'casualties', 'wounded', 'injured', 'murdered', 'execution',
    'crackdown', 'violent', 'clashes', 'gunfire', 'shooting',
    // Japanese
    '死亡', '死者', '殺害', '負傷', '犠牲', '虐殺', '衝突', '銃撃', '発砲',
    '遺体', '行方不明', '被害', '惨事',
  ];

  // Civil unrest keywords (high boost)
  private static readonly UNREST_KEYWORDS = [
    'protest', 'protests', 'uprising', 'revolt', 'revolution', 'riot', 'riots',
    'demonstration', 'unrest', 'dissent', 'rebellion', 'insurgent', 'overthrow',
    'coup', 'martial law', 'curfew', 'shutdown', 'blackout',
    // Japanese
    '抗議', 'デモ', '暴動', '蜂起', '革命', '反乱', 'クーデター', '戒厳令',
    '停電', '騒乱', '暴力',
  ];

  // Geopolitical flashpoints (major boost)
  private static readonly FLASHPOINT_KEYWORDS = [
    'iran', 'tehran', 'russia', 'moscow', 'china', 'beijing', 'taiwan', 'ukraine', 'kyiv',
    'north korea', 'pyongyang', 'israel', 'gaza', 'west bank', 'syria', 'damascus',
    'yemen', 'hezbollah', 'hamas', 'kremlin', 'pentagon', 'nato', 'wagner',
    // Japanese
    '中国', '北朝鮮', '韓国', 'ロシア', 'ウクライナ', '台湾', 'イラン', 'イスラエル',
    '尖閣', '竹島', '沖縄', '在日米軍', '日中', '日韓', '日米', '拉致',
  ];

  // Crisis keywords (moderate boost)
  private static readonly CRISIS_KEYWORDS = [
    'crisis', 'emergency', 'catastrophe', 'disaster', 'collapse', 'humanitarian',
    'sanctions', 'ultimatum', 'threat', 'retaliation', 'escalation', 'tensions',
    'breaking', 'urgent', 'developing', 'exclusive',
    // Japanese
    '危機', '緊急', '災害', '崩壊', '制裁', '脅威', '報復', '緊張', '速報',
    '地震', '津波', '台風', '噴火', '避難', '警報', '大雨', '洪水',
    '逮捕', '事件', '事故', '火災', '爆発',
  ];

  // Business/tech context that should REDUCE score (demote business news with military words)
  private static readonly DEMOTE_KEYWORDS = [
    'ceo', 'earnings', 'stock', 'startup', 'data center', 'datacenter', 'revenue',
    'quarterly', 'profit', 'investor', 'ipo', 'funding', 'valuation',
  ];

  private getImportanceScore(cluster: ClusteredEvent): number {
    let score = 0;
    const titleLower = cluster.primaryTitle.toLowerCase();

    // Source confirmation (base signal)
    score += cluster.sourceCount * 10;

    // Violence/casualty keywords: highest priority (+100 base, +25 per match)
    // "Pools of blood" type stories should always surface
    const violenceMatches = InsightsPanel.VIOLENCE_KEYWORDS.filter(kw => titleLower.includes(kw));
    if (violenceMatches.length > 0) {
      score += 100 + (violenceMatches.length * 25);
    }

    // Military keywords: highest priority (+80 base, +20 per match)
    const militaryMatches = InsightsPanel.MILITARY_KEYWORDS.filter(kw => titleLower.includes(kw));
    if (militaryMatches.length > 0) {
      score += 80 + (militaryMatches.length * 20);
    }

    // Civil unrest: high priority (+70 base, +18 per match)
    const unrestMatches = InsightsPanel.UNREST_KEYWORDS.filter(kw => titleLower.includes(kw));
    if (unrestMatches.length > 0) {
      score += 70 + (unrestMatches.length * 18);
    }

    // Flashpoint keywords: high priority (+60 base, +15 per match)
    const flashpointMatches = InsightsPanel.FLASHPOINT_KEYWORDS.filter(kw => titleLower.includes(kw));
    if (flashpointMatches.length > 0) {
      score += 60 + (flashpointMatches.length * 15);
    }

    // COMBO BONUS: Violence/unrest + flashpoint location = critical story
    // e.g., "Iran protests" + "blood" = huge boost
    if ((violenceMatches.length > 0 || unrestMatches.length > 0) && flashpointMatches.length > 0) {
      score *= 1.5; // 50% bonus for flashpoint unrest
    }

    // Crisis keywords: moderate priority (+30 base, +10 per match)
    const crisisMatches = InsightsPanel.CRISIS_KEYWORDS.filter(kw => titleLower.includes(kw));
    if (crisisMatches.length > 0) {
      score += 30 + (crisisMatches.length * 10);
    }

    // Demote business/tech news that happens to contain military words
    const demoteMatches = InsightsPanel.DEMOTE_KEYWORDS.filter(kw => titleLower.includes(kw));
    if (demoteMatches.length > 0) {
      score *= 0.3; // Heavy penalty for business context
    }

    // Velocity multiplier
    const velMultiplier: Record<string, number> = {
      'viral': 3,
      'spike': 2.5,
      'elevated': 1.5,
      'normal': 1
    };
    score *= velMultiplier[cluster.velocity?.level ?? 'normal'] ?? 1;

    // Alert bonus
    if (cluster.isAlert) score += 50;

    // Recency bonus (decay over 12 hours)
    const ageMs = Date.now() - cluster.firstSeen.getTime();
    const ageHours = ageMs / 3600000;
    const recencyMultiplier = Math.max(0.5, 1 - (ageHours / 12));
    score *= recencyMultiplier;

    return score;
  }

  private selectTopStories(clusters: ClusteredEvent[], maxCount: number): ClusteredEvent[] {
    // Score ALL clusters first - high-scoring stories override source requirements
    const allScored = clusters
      .map(c => ({ cluster: c, score: this.getImportanceScore(c) }));

    // Filter: require at least 2 sources OR alert OR elevated velocity OR any score
    // With Japanese news sources, many items are single-source but still important
    const candidates = allScored.filter(({ cluster: c, score }) =>
      c.sourceCount >= 2 ||
      c.isAlert ||
      (c.velocity && c.velocity.level !== 'normal') ||
      score > 0  // Any scored story can surface (Japanese feeds often single-source)
    );

    // Sort by score
    const scored = candidates.sort((a, b) => b.score - a.score);

    // Select with source diversity (max 3 from same primary source)
    const selected: ClusteredEvent[] = [];
    const sourceCount = new Map<string, number>();
    const MAX_PER_SOURCE = 3;

    for (const { cluster } of scored) {
      const source = cluster.primarySource;
      const count = sourceCount.get(source) || 0;

      if (count < MAX_PER_SOURCE) {
        selected.push(cluster);
        sourceCount.set(source, count + 1);
      }

      if (selected.length >= maxCount) break;
    }

    return selected;
  }

  private setProgress(step: number, total: number, message: string): void {
    const percent = Math.round((step / total) * 100);
    this.setContent(`
      <div class="insights-progress">
        <div class="insights-progress-bar">
          <div class="insights-progress-fill" style="width: ${percent}%"></div>
        </div>
        <div class="insights-progress-info">
          <span class="insights-progress-step">Step ${step}/${total}</span>
          <span class="insights-progress-message">${message}</span>
        </div>
      </div>
    `);
  }

  public async updateInsights(clusters: ClusteredEvent[]): Promise<void> {
    if (this.isHidden) return;

    if (clusters.length === 0) {
      this.setContent(`<div class="insights-empty">${t('waitingForNews')}</div>`);
      return;
    }

    const totalSteps = 4;

    try {
      // Step 1: Filter and rank stories by composite importance score
      this.setProgress(1, totalSteps, t('rankingStories'));

      const importantClusters = this.selectTopStories(clusters, 8);

      // Run parallel multi-perspective analysis in background (logs to console)
      // This analyzes ALL clusters, not just the keyword-filtered ones
      const parallelPromise = parallelAnalysis.analyzeHeadlines(clusters).then(report => {
        this.lastMissedStories = report.missedByKeywords;
        const suggestions = parallelAnalysis.getSuggestedImprovements();
        if (suggestions.length > 0) {
          console.log('%c💡 Improvement Suggestions:', 'color: #f59e0b; font-weight: bold');
          suggestions.forEach(s => console.log(`  • ${s}`));
        }
      }).catch(err => {
        console.warn('[ParallelAnalysis] Error:', err);
      });

      // Get geographic signal correlations (geopolitical variant only)
      // Tech variant focuses on tech news, not military/protest signals
      let signalSummary: ReturnType<typeof signalAggregator.getSummary>;
      let focalSummary: ReturnType<typeof focalPointDetector.analyze>;

      if (SITE_VARIANT === 'full') {
        signalSummary = signalAggregator.getSummary();
        this.lastConvergenceZones = signalSummary.convergenceZones;
        if (signalSummary.totalSignals > 0) {
          logSignalSummary();
        }

        // Run focal point detection (correlates news entities with map signals)
        focalSummary = focalPointDetector.analyze(clusters, signalSummary);
        this.lastFocalPoints = focalSummary.focalPoints;
        if (focalSummary.focalPoints.length > 0) {
          focalPointDetector.logSummary();
          // Ingest news for CII BEFORE signaling (so CII has data when it calculates)
          ingestNewsForCII(clusters);
          // Signal CII to refresh now that focal points AND news data are available
          window.dispatchEvent(new CustomEvent('focal-points-ready'));
        }
      } else {
        // Tech variant: no geopolitical signals, just summarize tech news
        signalSummary = {
          timestamp: new Date(),
          totalSignals: 0,
          byType: {} as Record<string, number>,
          convergenceZones: [],
          topCountries: [],
          aiContext: '',
        };
        focalSummary = {
          focalPoints: [],
          aiContext: '',
          timestamp: new Date(),
          topCountries: [],
          topCompanies: [],
        };
        this.lastConvergenceZones = [];
        this.lastFocalPoints = [];
      }

      if (importantClusters.length === 0) {
        this.setContent(`<div class="insights-empty">${t('noBreakingStories')}</div>`);
        return;
      }

      const titles = importantClusters.map(c => c.primaryTitle);

      // Step 2: Analyze sentiment (browser-based, fast)
      this.setProgress(2, totalSteps, t('analyzingSentiment'));
      let sentiments: Array<{ label: string; score: number }> | null = null;

      if (mlWorker.isAvailable) {
        sentiments = await mlWorker.classifySentiment(titles).catch(() => null);
      }

      // Step 3: Generate World Brief (with cooldown)
      let worldBrief = this.cachedBrief;
      const now = Date.now();

      if (!worldBrief || now - this.lastBriefUpdate > InsightsPanel.BRIEF_COOLDOWN_MS) {
        this.setProgress(3, totalSteps, t('generatingBrief'));

        // Pass focal point context + theater posture to AI for correlation-aware summarization
        // Tech variant: no geopolitical context, just tech news summarization
        const theaterContext = SITE_VARIANT === 'full' ? this.getTheaterPostureContext() : '';
        const geoContext = SITE_VARIANT === 'full'
          ? (focalSummary.aiContext || signalSummary.aiContext) + theaterContext
          : '';
        const result = await generateSummary(titles, (_step, _total, msg) => {
          // Show sub-progress for summarization
          this.setProgress(3, totalSteps, `Generating brief: ${msg}`);
        }, geoContext);

        if (result) {
          worldBrief = result.summary;
          this.cachedBrief = worldBrief;
          this.lastBriefUpdate = now;
          console.log(`[InsightsPanel] Brief generated${result.cached ? ' (cached)' : ''}${geoContext ? ' (with geo context)' : ''}`);
        }
      } else {
        this.setProgress(3, totalSteps, t('usingCachedBrief'));
      }

      // Step 4: Wait for parallel analysis to complete
      this.setProgress(4, totalSteps, t('multiPerspective'));
      await parallelPromise;

      this.renderInsights(importantClusters, sentiments, worldBrief);
    } catch (error) {
      console.error('[InsightsPanel] Error:', error);
      this.setContent(`<div class="insights-error">${t('analysisFailed')}</div>`);
    }
  }

  private renderInsights(
    clusters: ClusteredEvent[],
    sentiments: Array<{ label: string; score: number }> | null,
    worldBrief: string | null
  ): void {
    const briefHtml = worldBrief ? this.renderWorldBrief(worldBrief) : '';
    const focalPointsHtml = this.renderFocalPoints();
    const convergenceHtml = this.renderConvergenceZones();
    const sentimentOverview = this.renderSentimentOverview(sentiments);
    const breakingHtml = this.renderBreakingStories(clusters, sentiments);
    const statsHtml = this.renderStats(clusters);
    const missedHtml = this.renderMissedStories();

    this.setContent(`
      ${briefHtml}
      ${focalPointsHtml}
      ${convergenceHtml}
      ${sentimentOverview}
      ${statsHtml}
      <div class="insights-section">
        <div class="insights-section-title">${t('breakingConfirmed')}</div>
        ${breakingHtml}
      </div>
      ${missedHtml}
    `);
  }

  private renderWorldBrief(brief: string): string {
    return `
      <div class="insights-brief">
        <div class="insights-section-title">${t('worldBrief')}</div>
        <div class="insights-brief-text">${escapeHtml(brief)}</div>
      </div>
    `;
  }

  private renderBreakingStories(
    clusters: ClusteredEvent[],
    sentiments: Array<{ label: string; score: number }> | null
  ): string {
    return clusters.map((cluster, i) => {
      const sentiment = sentiments?.[i];
      const sentimentClass = sentiment?.label === 'negative' ? 'negative' :
        sentiment?.label === 'positive' ? 'positive' : 'neutral';

      const badges: string[] = [];

      if (cluster.sourceCount >= 3) {
        badges.push(`<span class="insight-badge confirmed">${t('confirmed').replace('{n}', String(cluster.sourceCount))}</span>`);
      } else if (cluster.sourceCount >= 2) {
        badges.push(`<span class="insight-badge multi">${t('multiSource').replace('{n}', String(cluster.sourceCount))}</span>`);
      }

      if (cluster.velocity && cluster.velocity.level !== 'normal') {
        const velIcon = cluster.velocity.trend === 'rising' ? '↑' : '';
        badges.push(`<span class="insight-badge velocity ${cluster.velocity.level}">${velIcon}+${cluster.velocity.sourcesPerHour}/hr</span>`);
      }

      if (cluster.isAlert) {
        badges.push(`<span class="insight-badge alert">${t('alertBadge')}</span>`);
      }

      return `
        <div class="insight-story">
          <div class="insight-story-header">
            <span class="insight-sentiment-dot ${sentimentClass}"></span>
            <span class="insight-story-title">${escapeHtml(cluster.primaryTitle.slice(0, 100))}${cluster.primaryTitle.length > 100 ? '...' : ''}</span>
          </div>
          ${badges.length > 0 ? `<div class="insight-badges">${badges.join('')}</div>` : ''}
        </div>
      `;
    }).join('');
  }

  private renderSentimentOverview(sentiments: Array<{ label: string; score: number }> | null): string {
    if (!sentiments || sentiments.length === 0) {
      return '';
    }

    const negative = sentiments.filter(s => s.label === 'negative').length;
    const positive = sentiments.filter(s => s.label === 'positive').length;
    const neutral = sentiments.length - negative - positive;

    const total = sentiments.length;
    const negPct = Math.round((negative / total) * 100);
    const neuPct = Math.round((neutral / total) * 100);
    const posPct = 100 - negPct - neuPct;

    let toneLabel = t('sentimentMixed');
    let toneClass = 'neutral';
    if (negative > positive + neutral) {
      toneLabel = t('sentimentNegative');
      toneClass = 'negative';
    } else if (positive > negative + neutral) {
      toneLabel = t('sentimentPositive');
      toneClass = 'positive';
    }

    return `
      <div class="insights-sentiment-bar">
        <div class="sentiment-bar-track">
          <div class="sentiment-bar-negative" style="width: ${negPct}%"></div>
          <div class="sentiment-bar-neutral" style="width: ${neuPct}%"></div>
          <div class="sentiment-bar-positive" style="width: ${posPct}%"></div>
        </div>
        <div class="sentiment-bar-labels">
          <span class="sentiment-label negative">${negative}</span>
          <span class="sentiment-label neutral">${neutral}</span>
          <span class="sentiment-label positive">${positive}</span>
        </div>
        <div class="sentiment-tone ${toneClass}">${t('overallTone').replace('{tone}', toneLabel)}</div>
      </div>
    `;
  }

  private renderStats(clusters: ClusteredEvent[]): string {
    const multiSource = clusters.filter(c => c.sourceCount >= 2).length;
    const fastMoving = clusters.filter(c => c.velocity && c.velocity.level !== 'normal').length;
    const alerts = clusters.filter(c => c.isAlert).length;

    return `
      <div class="insights-stats">
        <div class="insight-stat">
          <span class="insight-stat-value">${multiSource}</span>
          <span class="insight-stat-label">${t('statMultiSource')}</span>
        </div>
        <div class="insight-stat">
          <span class="insight-stat-value">${fastMoving}</span>
          <span class="insight-stat-label">${t('statFastMoving')}</span>
        </div>
        ${alerts > 0 ? `
        <div class="insight-stat alert">
          <span class="insight-stat-value">${alerts}</span>
          <span class="insight-stat-label">${t('statAlerts')}</span>
        </div>
        ` : ''}
      </div>
    `;
  }

  private renderMissedStories(): string {
    if (this.lastMissedStories.length === 0) {
      return '';
    }

    const storiesHtml = this.lastMissedStories.slice(0, 3).map(story => {
      const topPerspective = story.perspectives
        .filter(p => p.name !== 'keywords')
        .sort((a, b) => b.score - a.score)[0];

      const perspectiveName = topPerspective?.name ?? 'ml';
      const perspectiveScore = topPerspective?.score ?? 0;

      return `
        <div class="insight-story missed">
          <div class="insight-story-header">
            <span class="insight-sentiment-dot ml-flagged"></span>
            <span class="insight-story-title">${escapeHtml(story.title.slice(0, 80))}${story.title.length > 80 ? '...' : ''}</span>
          </div>
          <div class="insight-badges">
            <span class="insight-badge ml-detected">🔬 ${perspectiveName}: ${(perspectiveScore * 100).toFixed(0)}%</span>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="insights-section insights-missed">
        <div class="insights-section-title">${t('mlDetected')}</div>
        ${storiesHtml}
      </div>
    `;
  }

  private renderConvergenceZones(): string {
    if (this.lastConvergenceZones.length === 0) {
      return '';
    }

    const zonesHtml = this.lastConvergenceZones.slice(0, 3).map(zone => {
      const signalIcons: Record<string, string> = {
        internet_outage: '🌐',
        military_flight: '✈️',
        military_vessel: '🚢',
        protest: '🪧',
        ais_disruption: '⚓',
      };

      const icons = zone.signalTypes.map(st => signalIcons[st] || '📍').join('');

      return `
        <div class="convergence-zone">
          <div class="convergence-region">${icons} ${escapeHtml(zone.region)}</div>
          <div class="convergence-description">${escapeHtml(zone.description)}</div>
          <div class="convergence-stats">${t('signalTypes').replace('{n}', String(zone.signalTypes.length)).replace('{m}', String(zone.totalSignals))}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="insights-section insights-convergence">
        <div class="insights-section-title">${t('geoConvergence')}</div>
        ${zonesHtml}
      </div>
    `;
  }

  private renderFocalPoints(): string {
    // Only show focal points that have both news AND signals (true correlations)
    const correlatedFPs = this.lastFocalPoints.filter(
      fp => fp.newsMentions > 0 && fp.signalCount > 0
    ).slice(0, 5);

    if (correlatedFPs.length === 0) {
      return '';
    }

    const signalIcons: Record<string, string> = {
      internet_outage: '🌐',
      military_flight: '✈️',
      military_vessel: '⚓',
      protest: '📢',
      ais_disruption: '🚢',
    };

    const focalPointsHtml = correlatedFPs.map(fp => {
      const urgencyClass = fp.urgency;
      const icons = fp.signalTypes.map(st => signalIcons[st] || '').join(' ');
      const topHeadline = fp.topHeadlines[0];
      const headlineText = topHeadline?.title?.slice(0, 60) || '';
      const headlineUrl = sanitizeUrl(topHeadline?.url || '');

      return `
        <div class="focal-point ${urgencyClass}">
          <div class="focal-point-header">
            <span class="focal-point-name">${escapeHtml(fp.displayName)}</span>
            <span class="focal-point-urgency ${urgencyClass}">${fp.urgency.toUpperCase()}</span>
          </div>
          <div class="focal-point-signals">${icons}</div>
          <div class="focal-point-stats">
            ${t('newsMentions').replace('{n}', String(fp.newsMentions)).replace('{m}', String(fp.signalCount))}
          </div>
          ${headlineText && headlineUrl ? `<a href="${headlineUrl}" target="_blank" rel="noopener" class="focal-point-headline">"${escapeHtml(headlineText)}..."</a>` : ''}
        </div>
      `;
    }).join('');

    return `
      <div class="insights-section insights-focal">
        <div class="insights-section-title">${t('focalPoints')}</div>
        ${focalPointsHtml}
      </div>
    `;
  }
}
