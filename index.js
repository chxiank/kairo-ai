/**
 * 开罗AI · Kairo AI Office
 *
 * Host half: a read-only observer of DSH sessions. It folds session logs into a
 * small, deliberately simple office model (root agents, helpers and the
 * messages that travel between them) and serves snapshots to the Client
 * overlay through one same-origin HTTP route.
 */

export const inject = ['webServer'];

const ROUTE = '/api/kairo-ai/state';
const MAX_INTERACTIONS = 70;
const MAX_FEED = 40;
const MAX_PROJECTS = 24;

function getService(ctx, name) {
  try {
    return typeof ctx.get === 'function' ? ctx.get(name) : ctx[name];
  } catch {
    return undefined;
  }
}

function cleanText(value, max = 360) {
  if (value == null) return '';
  let text;
  if (typeof value === 'string') text = value;
  else {
    try { text = JSON.stringify(value); } catch { text = String(value); }
  }
  text = text.replace(/\s+/g, ' ').trim();
  return text.length > max ? text.slice(0, max - 1) + '…' : text;
}

function multilineText(value, max = 360) {
  if (typeof value !== 'string') return cleanText(value, max);
  const text = value.replace(/\r/g, '').trim();
  return text.length > max ? text.slice(0, max - 1) + '…' : text;
}

function extractText(content, max = 600) {
  if (typeof content === 'string') return cleanText(content, max);
  if (!Array.isArray(content)) {
    if (content && typeof content === 'object' && 'text' in content) return cleanText(content.text, max);
    return '';
  }
  const parts = [];
  for (const block of content) {
    if (!block) continue;
    if (block.type === 'text' && typeof block.text === 'string') parts.push(block.text);
    else if (typeof block === 'string') parts.push(block);
  }
  return cleanText(parts.join(' '), max);
}

function safeJson(raw) {
  if (raw && typeof raw === 'object') return raw;
  if (typeof raw !== 'string') return undefined;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : undefined;
  } catch {
    return undefined;
  }
}

function shorten(value, max) {
  const text = cleanText(value, max + 1);
  return text.length > max ? text.slice(0, max - 1) + '…' : text;
}

function baseName(path) {
  if (!path) return '';
  const text = String(path).replace(/[\\/]+$/, '');
  const piece = text.split(/[\\/]/).filter(Boolean).pop();
  return piece || '';
}

function clampInt(value, min, max) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.trunc(n))) : min;
}

// ── Model usage & cost estimate ─────────────────────────────────────────────
// Source: the official DeepSeek pricing page (CNY / million tokens), checked
// 2026-12-31. Prices are estimates for this dashboard, never an account bill.
// Peak: Mon–Fri 09:00–12:00 and 14:00–18:00, Beijing time, excluding Chinese
// statutory holidays. Weekends (including makeup workdays) and holidays are
// off-peak all day. Holiday arrangements for 2026 and 2027 are listed below.
const PRICING_AS_OF = '2026-12-31';
const PRICING_TIMEZONE = 'Asia/Shanghai';
const PEAK_HOURS = [[9, 12], [14, 18]];
const WEEKEND_VALLEY_FROM_MS = Date.UTC(2026, 7, 22, 16, 0, 0); // 2026-08-23 00:00 +08:00
const HOLIDAY_VALLEY_FROM_MS = Date.UTC(2026, 8, 18, 16, 0, 0); // 2026-09-19 00:00 +08:00

function expandDayRanges(ranges) {
  const days = [];
  for (const [from, to] of ranges) {
    let at = Date.parse(from + 'T00:00:00Z');
    const end = Date.parse(to + 'T00:00:00Z');
    while (at <= end) {
      days.push(new Date(at).toISOString().slice(0, 10));
      at += 86400000;
    }
  }
  return days;
}

const HOLIDAY_VALLEY = new Set(expandDayRanges([
  ['2026-01-01', '2026-01-03'], ['2026-02-15', '2026-02-23'], ['2026-04-04', '2026-04-06'],
  ['2026-05-01', '2026-05-05'], ['2026-06-19', '2026-06-21'], ['2026-09-25', '2026-09-27'],
  ['2026-10-01', '2026-10-07'], ['2027-01-01', '2027-01-03'], ['2027-02-05', '2027-02-13'],
  ['2027-04-03', '2027-04-05'], ['2027-05-01', '2027-05-05'], ['2027-06-09', '2027-06-09'],
  ['2027-09-15', '2027-09-15'], ['2027-10-01', '2027-10-07'],
]));

const PRICING_MODELS = Object.freeze({
  'deepseek-flash': {
    label: 'DeepSeek Flash',
    rates: {
      offPeak: { cacheHit: 0.02, cacheMiss: 1, output: 4 },
      peak: { cacheHit: 0.04, cacheMiss: 2, output: 8 },
    },
  },
  'deepseek-v4-pro': {
    label: 'DeepSeek V4 Pro',
    rates: {
      offPeak: { cacheHit: 0.15, cacheMiss: 4.5, output: 13.5 },
      peak: { cacheHit: 0.3, cacheMiss: 9, output: 27 },
    },
  },
});

const MODEL_ALIASES = Object.freeze({
  'deepseek-flash': 'deepseek-flash',
  'deepseek-v4-flash': 'deepseek-flash',
  'deepseek-v4-flash-vision-exp': 'deepseek-flash',
  'deepseek-v4-pro': 'deepseek-v4-pro',
});

const USAGE_TOKEN_KEYS = ['totalTokens', 'inputTokens', 'outputTokens', 'cacheReadTokens', 'cacheWriteTokens', 'reasoningTokens'];

function emptyUsageTokens() {
  return { totalTokens: 0, inputTokens: 0, outputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0, reasoningTokens: 0 };
}

function roundMoney(value) {
  if (!Number.isFinite(value) || Math.abs(value) < 0.0000005) return 0;
  return Number(value.toFixed(6));
}

function eventTimeMs(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n > 1e11 ? n : n * 1000;
}

function isPeakAt(value) {
  const ms = eventTimeMs(value);
  if (ms == null) return false;
  // Shift UTC by +8h so UTC getters describe the Beijing calendar clock.
  const bj = new Date(ms + 8 * 3600000);
  if (ms >= WEEKEND_VALLEY_FROM_MS) {
    const dow = bj.getUTCDay();
    if (dow === 0 || dow === 6) return false;
  }
  if (ms >= HOLIDAY_VALLEY_FROM_MS && HOLIDAY_VALLEY.has(bj.toISOString().slice(0, 10))) return false;
  const hour = bj.getUTCHours();
  return PEAK_HOURS.some(([start, end]) => hour >= start && hour < end);
}

function canonicalModelId(raw) {
  let id = String(raw || '').trim().toLowerCase();
  if (!id) return '';
  if (Object.prototype.hasOwnProperty.call(MODEL_ALIASES, id)) return MODEL_ALIASES[id];
  // Accept provider-qualified ids such as deepseek-account/deepseek-flash.
  for (const [alias, canonical] of Object.entries(MODEL_ALIASES)) {
    if (id.endsWith('/' + alias) || id.endsWith(':' + alias)) return canonical;
  }
  return '';
}

function pricingMeta() {
  return {
    asOf: PRICING_AS_OF,
    currency: 'CNY',
    unit: 'CNY per million tokens',
    timezone: PRICING_TIMEZONE,
    peakHours: PEAK_HOURS,
    weekendValley: true,
    holidayValleyThrough: '2027-12-31',
    models: Object.entries(PRICING_MODELS).map(([id, entry]) => ({
      id, label: entry.label,
      rates: {
        offPeak: { ...entry.rates.offPeak },
        peak: { ...entry.rates.peak },
      },
    })),
  };
}

function normalizeUsage(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const count = (value) => {
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? Math.round(n) : 0;
  };
  const inputTokens = count(raw.inputTokens);
  const outputTokens = count(raw.outputTokens);
  const cacheReadTokens = count(raw.cacheReadTokens);
  const cacheWriteTokens = count(raw.cacheWriteTokens);
  const reasoningTokens = count(raw.reasoningTokens);
  // DSH's TokenUsage keeps these four buckets disjoint. reasoningTokens is a
  // subset of outputTokens and must never be added to the total again.
  const totalTokens = inputTokens + outputTokens + cacheReadTokens + cacheWriteTokens;
  if (totalTokens <= 0) return null;
  return { totalTokens, inputTokens, outputTokens, cacheReadTokens, cacheWriteTokens, reasoningTokens };
}

function usageModelOfEvent(event) {
  const data = event && event.data && typeof event.data === 'object' ? event.data : {};
  const source = data.message && data.message.source;
  const candidates = [
    source && typeof source === 'object' ? source.model : '',
    data.source && typeof data.source === 'object' ? data.source.model : '',
    typeof data.model === 'string' ? data.model : '',
    data.header && typeof data.header === 'object' ? data.header.model : '',
    data.header && typeof data.header === 'object' && data.header.config && typeof data.header.config === 'object' ? data.header.config.model : '',
  ];
  for (const candidate of candidates) {
    if (typeof candidate === 'string' && candidate.trim()) return candidate.trim().slice(0, 120);
  }
  return '';
}

function usageFromEvent(event) {
  const type = event && event.type;
  const data = event && event.data && typeof event.data === 'object' ? event.data : {};
  if (type === 'assistant/message' && data.usage != null) {
    const direct = normalizeUsage(data.usage);
    if (direct) return direct;
  }
  if (type === 'assistant/message' || type === 'assistant/attempt') {
    const stream = Array.isArray(data.stream) ? data.stream : [];
    for (let index = stream.length - 1; index >= 0; index--) {
      const record = stream[index];
      if (record && record.type === 'chunk' && record.chunk && record.chunk.type === 'usage') {
        const streamed = normalizeUsage(record.chunk.usage);
        if (streamed) return streamed;
      }
    }
  }
  return null;
}

function createUsageState() {
  return {
    totals: emptyUsageTokens(),
    windows: {
      peak: { tokens: emptyUsageTokens(), costCny: 0, requests: 0 },
      offPeak: { tokens: emptyUsageTokens(), costCny: 0, requests: 0 },
    },
    groups: new Map(),
    requests: 0,
    costCny: 0,
    pricedTokens: 0,
    unpricedTokens: 0,
    last: null,
    lastModel: '',
    updatedAt: null,
  };
}

function addUsageTokens(target, source, sign = 1) {
  for (const key of USAGE_TOKEN_KEYS) target[key] += sign * (Number(source[key]) || 0);
}

function sameUsageBuckets(a, b) {
  return !!a && !!b && a.inputTokens === b.inputTokens && a.outputTokens === b.outputTokens
    && a.cacheReadTokens === b.cacheReadTokens && a.cacheWriteTokens === b.cacheWriteTokens;
}

function costOfUsage(tokens, rates) {
  // Cache writes are conservatively charged at the cache-miss rate. reasoning
  // tokens are already inside outputTokens, which is why they are absent here.
  const missTokens = tokens.inputTokens + tokens.cacheWriteTokens;
  return (tokens.cacheReadTokens * rates.cacheHit + missTokens * rates.cacheMiss + tokens.outputTokens * rates.output) / 1000000;
}

function accumulateUsage(state, sample, sign) {
  addUsageTokens(state.totals, sample.usage, sign);
  const windowKey = sample.peak ? 'peak' : 'offPeak';
  const window = state.windows[windowKey];
  addUsageTokens(window.tokens, sample.usage, sign);
  window.requests += sign;
  window.costCny += sign * sample.cost;
  state.requests += sign;
  state.costCny += sign * sample.cost;
  if (sample.priced) state.pricedTokens += sign * sample.usage.totalTokens;
  else state.unpricedTokens += sign * sample.usage.totalTokens;

  let group = state.groups.get(sample.groupKey);
  if (!group) {
    group = {
      id: sample.groupKey,
      label: sample.label,
      priced: sample.priced,
      requests: 0,
      totals: emptyUsageTokens(),
      costCny: 0,
      peak: { requests: 0, costCny: 0 },
      offPeak: { requests: 0, costCny: 0 },
    };
    state.groups.set(sample.groupKey, group);
  }
  addUsageTokens(group.totals, sample.usage, sign);
  group.requests += sign;
  group.costCny += sign * sample.cost;
  group[windowKey].requests += sign;
  group[windowKey].costCny += sign * sample.cost;
  if (group.requests <= 0) state.groups.delete(sample.groupKey);
}

function makeUsageSample(tokens, info) {
  const canonical = canonicalModelId(info.model || '');
  const modelRaw = String(info.model || '').trim().slice(0, 120);
  const priced = !!canonical;
  const label = canonical ? PRICING_MODELS[canonical].label : (modelRaw || 'Unknown model');
  const peak = isPeakAt(info.time);
  const cost = priced ? costOfUsage(tokens, PRICING_MODELS[canonical].rates[peak ? 'peak' : 'offPeak']) : 0;
  return {
    turn: info.turn, step: info.step, time: eventTimeMs(info.time) || Date.now(), peak,
    priced, canonical: canonical || null,
    groupKey: canonical || ('unpriced:' + (modelRaw.toLowerCase() || 'unknown')),
    label, modelRaw, usage: tokens, cost,
  };
}

// Returns true when a new or corrected usage sample was recorded. The retry
// and duplicate rules mirror DSH's own tokenUsageProjectionDefinition: retries
// clear the current (turn, step) slot, and a duplicate final usage reading for
// that slot replaces instead of adding.
function applyUsageEvent(state, event) {
  if (!state || !event || typeof event !== 'object') return false;
  const data = event.data && typeof event.data === 'object' ? event.data : {};
  const model = usageModelOfEvent(event);
  if (model) state.lastModel = model;

  if (event.type === 'llm/retry-started') {
    if (state.last && state.last.turn === data.turn && state.last.step === data.step) state.last = null;
    return false;
  }
  if (event.type !== 'assistant/message' && event.type !== 'assistant/attempt') return false;
  const tokens = usageFromEvent(event);
  if (!tokens) return false;
  const info = {
    turn: data.turn == null ? null : data.turn,
    step: data.step == null ? null : data.step,
    time: event.time,
    model: model || state.lastModel || '',
  };
  const sample = makeUsageSample(tokens, info);
  if (state.last && state.last.turn === sample.turn && state.last.step === sample.step) {
    if (sameUsageBuckets(state.last.usage, sample.usage)) return false;
    accumulateUsage(state, state.last, -1);
  }
  accumulateUsage(state, sample, 1);
  state.last = sample;
  state.updatedAt = Math.max(state.updatedAt || 0, sample.time);
  return true;
}

function serializeUsage(state) {
  const source = state || createUsageState();
  const groups = [...source.groups.values()].map((group) => ({
    id: group.id,
    label: group.label,
    priced: group.priced,
    requests: group.requests,
    totals: { ...group.totals },
    costCny: roundMoney(group.costCny),
    peak: { requests: group.peak.requests, costCny: roundMoney(group.peak.costCny) },
    offPeak: { requests: group.offPeak.requests, costCny: roundMoney(group.offPeak.costCny) },
  }));
  groups.sort((a, b) => (Number(b.priced) - Number(a.priced)) || (b.totals.totalTokens - a.totals.totalTokens));
  return {
    version: 1,
    pricingAsOf: PRICING_AS_OF,
    currency: 'CNY',
    requests: source.requests,
    totals: { ...source.totals },
    peak: { ...source.windows.peak, tokens: { ...source.windows.peak.tokens }, costCny: roundMoney(source.windows.peak.costCny) },
    offPeak: { ...source.windows.offPeak, tokens: { ...source.windows.offPeak.tokens }, costCny: roundMoney(source.windows.offPeak.costCny) },
    costCny: roundMoney(source.costCny),
    pricedTokens: source.pricedTokens,
    unpricedTokens: source.unpricedTokens,
    groups,
    lastModel: source.lastModel || '',
    updatedAt: source.updatedAt,
  };
}

function contentOfMessage(message) {
  if (!message || typeof message !== 'object') return '';
  if (Array.isArray(message.content)) return extractText(message.content);
  if (typeof message.content === 'string') return cleanText(message.content);
  if (typeof message.text === 'string') return cleanText(message.text);
  return '';
}

function describeTargetFromArgs(args) {
  if (!args || typeof args !== 'object') return '';
  for (const key of ['target', 'targetId', 'target_id', 'agent', 'recipient', 'to', 'name', 'targetName', 'target_name']) {
    const value = args[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '';
}

function describeMessageFromArgs(args) {
  if (!args || typeof args !== 'object') return '';
  for (const key of ['message', 'content', 'text', 'prompt', 'body']) {
    const value = args[key];
    if (value == null) continue;
    if (typeof value === 'string') return cleanText(value, 320);
    if (Array.isArray(value)) {
      const text = extractText(value, 320);
      if (text) return text;
    }
    if (typeof value === 'object') return extractText(value.content ?? value.text ?? value, 320);
  }
  return '';
}

function toolGroup(name) {
  const n = String(name || '').toLowerCase();
  if (n === 'send_message' || n.includes('send_message') || n.includes('send-message')) return 'message';
  if (n === 'subagent' || n === 'subagent_fork' || n.startsWith('subagent') || n.includes('delegate')) return 'spawn';
  if (n === 'workflow') return 'workflow';
  if (n === 'apply_patch' || n.includes('edit') || n.includes('write') || n.includes('create_file')) return 'edit';
  if (n.includes('web_search') || n.includes('web_fetch') || n.includes('websearch')) return 'web';
  if (n === 'pwsh' || n === 'bash' || n === 'shell' || n.includes('terminal') || n.includes('exec') || n.includes('command')) return 'shell';
  if (n === 'read' || n === 'read_file' || n === 'read_image' || n.includes('view_image')) return 'read';
  if (n === 'grep' || n === 'glob' || n === 'list' || n.includes('search_files') || n.includes('find_files')) return 'search';
  if (n === 'skill' || n.includes('skill')) return 'skill';
  if (n.includes('todo') || n.includes('plan')) return 'plan';
  if (n.includes('image') || n.includes('screenshot')) return 'image';
  return 'other';
}

function toolMeaning(name, args, group, detail) {
  const a = args && typeof args === 'object' ? args : {};
  const lower = String(name || '').toLowerCase();
  let file = baseName(a.file_path || a.filePath || a.path || a.target_file || a.filename || '');
  const meaningPatch = typeof a.patch === 'string' ? a.patch : (typeof a.input === 'string' ? a.input : '');
  if (!file && meaningPatch) {
    const touched = meaningPatch.match(/\*\*\* (?:Add|Update|Delete) File: ([^\n]+)/);
    if (touched) file = baseName(touched[1].trim());
  }
  const description = cleanText(a.description || a.title || a.label || '', 42);
  const command = cleanText(a.command || a.cmd || a.script || '', 58);
  const query = cleanText(a.queries || a.query || a.q || a.url || a.href || '', 34);
  const pattern = cleanText(a.pattern || '', 26);
  const target = cleanText(describeTargetFromArgs(a) || '', 26);
  const message = cleanText(describeMessageFromArgs(a) || '', 26);
  const prompt = cleanText(a.description || a.name || a.prompt || '', 32);
  if (group === 'read') {
    if (lower.includes('image') || /\.(png|jpe?g|webp|gif|bmp)$/i.test(file)) {
      return file ? `端详「${file}」这张图，看看画面里的小细节` : '端详一张图片，看看画面里的小细节';
    }
    return file ? `翻开「${file}」，把有用的内容记下来` : '翻开一份资料，把有用的内容记下来';
  }
  if (group === 'search') {
    if (pattern) return `在资料堆里找找「${pattern}」的线索`;
    if (/glob|list|find_files/.test(lower)) return '清点一下文件，找出需要的那几份';
    return '在资料堆里翻一翻，找找需要的东西';
  }
  if (group === 'edit') {
    const patch = typeof a.patch === 'string' ? a.patch : (typeof a.input === 'string' ? a.input : '');
    const added = (patch.match(/\*\*\* Add File:/g) || []).length;
    const deleted = (patch.match(/\*\*\* Delete File:/g) || []).length;
    if (file) {
      if (added && !patch.match(/\*\*\* (?:Update|Delete) File:/)) return `给「${file}」落笔起草，写下一份新内容`;
      if (deleted && !patch.match(/\*\*\* (?:Add|Update) File:/)) return `把「${file}」这件旧摆设轻轻收起来`;
      return `给「${file}」动个小手术，把想法落成文字`;
    }
    if (/write|create_file/.test(lower)) return '落笔写下一份新内容，给办公室添砖加瓦';
    if (/apply_patch/.test(lower)) return '展开一块小补丁，把细节修得更顺眼';
    return '给手头的东西做一处精细修改';
  }
  if (group === 'shell') {
    const c = command.toLowerCase();
    if (/\b(test|vitest|jest|pytest|playwright|node\s+--test|qa[-_.])/.test(c)) return '跑一轮小测试，看看有没有藏着的小虫子';
    if (/\bgit\b/.test(c)) return '理一理版本记录，把改动收进小账本';
    if (/\b(install|ci|add)\b|pnpm\s+i\b|npm\s+i\b/.test(c)) return '添置一些趁手的小零件，把工具台备齐';
    if (/\b(build|compile|tsc)\b/.test(c)) return '把零件组装起来，看看能不能顺利运转';
    if (/\b(lint|check|typecheck)\b/.test(c)) return '拿放大镜检查一遍，看看哪里不够整齐';
    if (description) return `动手做个小实验：${shorten(description, 34)}`;
    if (command) return `敲一敲终端，让「${shorten(command, 32)}」帮忙干活`;
    return '敲一敲终端，让小程序帮忙干活';
  }
  if (group === 'web') {
    if (query) return `出门查一查「${query}」的新鲜资料`;
    return '翻开网页资料，看看外面有什么新点子';
  }
  if (group === 'message') {
    const who = target || '小伙伴';
    if (message) return `给 ${who} 递张小纸条，悄悄说「${shorten(message, 24)}」`;
    return `给 ${who} 递张小纸条，交换一下小情报`;
  }
  if (group === 'spawn') {
    const helper = cleanText(a.name || a.label || '', 24) || '小伙伴';
    return prompt ? `把「${shorten(prompt, 34)}」托付给 ${helper}，请人搭把手` : `请 ${helper} 来搭把手，一起把事情办好`;
  }
  if (group === 'workflow') return '把几件小活排成流水线，一步步往前推进';
  if (group === 'skill') {
    const skill = cleanText(a.name || a.skill || '', 24);
    return skill ? `翻开《${skill}》秘籍，找一件趁手的办法` : '翻开秘籍，找一件趁手的办法';
  }
  if (group === 'plan') return '整理今日待办，把要做的事排成小队';
  if (group === 'image') return '端详一张图片，看看画面里的小细节';
  return detail && detail !== '…' ? `拿起趁手的小工具，处理「${shorten(detail, 36)}」` : '拿起趁手的小工具，认真琢磨一番';
}

function toolCommandText(name, args, group, detail) {
  const a = args && typeof args === 'object' ? args : {};
  const lower = String(name || '').toLowerCase();
  if (group === 'shell') return cleanText(a.command || a.cmd || a.script || detail || '', 520);
  if (group === 'edit') {
    const patch = typeof a.patch === 'string' ? a.patch : (typeof a.input === 'string' ? a.input : '');
    if (patch) {
      const files = [...patch.matchAll(/\*\*\* (?:Add|Update|Delete) File: ([^\n]+)/g)].map((m) => m[1].trim());
      return cleanText(`${name}${files.length ? ' · ' + files.join(', ') : ''}`, 520);
    }
    return cleanText(`${name} · ${detail}`, 520);
  }
  if (/web_search|web_fetch/.test(lower)) return cleanText(`${name} · ${detail}`, 520);
  if (group === 'message') {
    const target = describeTargetFromArgs(a);
    const msg = describeMessageFromArgs(a);
    return cleanText(`${name}${target ? ' → ' + target : ''}${msg ? '：' + msg : ''}`, 520);
  }
  if (group === 'read') return cleanText(`${name} · ${detail}`, 520);
  return cleanText(a.command || detail || JSON.stringify(args || {}), 520);
}

function describeToolArgs(name, rawArgs) {
  const args = safeJson(rawArgs);
  const group = toolGroup(name);
  let detail = '';
  if (args) {
    const file = args.file_path || args.filePath || args.path || args.target_file || args.filename;
    const description = args.description || args.title || args.label;
    const command = args.command || args.cmd || args.script;
    const url = args.url || args.href;
    const query = args.query || args.q;
    const queries = Array.isArray(args.queries) ? args.queries.join(' · ') : args.queries;
    const pattern = args.pattern;
    const message = describeMessageFromArgs(args);
    const prompt = typeof args.prompt === 'string' ? args.prompt : extractText(args.prompt, 260);
    const content = typeof args.content === 'string' ? args.content : extractText(args.content, 240);
    const patch = typeof args.patch === 'string' ? args.patch : '';
    const patchFiles = [...patch.matchAll(/\*\*\* (?:Add|Update|Delete) File: ([^\n]+)/g)].map((m) => m[1].trim());

    if (group === 'spawn') {
      detail = description || prompt || cleanText(rawArgs, 240);
    } else if (group === 'message') {
      const target = describeTargetFromArgs(args);
      detail = (target ? target + ' · ' : '') + (message || prompt || cleanText(rawArgs, 240));
    } else if (group === 'web') {
      detail = queries || query || url || description || '';
    } else if (group === 'shell') {
      detail = command ? (description ? description + ' — ' + command : command) : (description || cleanText(rawArgs, 240));
    } else if (group === 'edit') {
      const files = patchFiles.length ? patchFiles.join(', ') : (file || '');
      detail = files || description || cleanText(rawArgs, 240);
    } else if (group === 'search') {
      detail = pattern || query || file || description || '';
    } else if (group === 'plan') {
      const todos = Array.isArray(args.todos) ? args.todos : Array.isArray(args.items) ? args.items : [];
      const first = todos[0] && (todos[0].content || todos[0].title || todos[0].text || todos[0]);
      detail = description || (first ? cleanText(first, 160) : '');
    } else if (group === 'skill') {
      detail = args.name || args.skill || description || '';
    } else if (group === 'image') {
      detail = file || url || description || '';
    } else {
      detail = description || file || command || query || url || args.name || content || prompt || '';
    }
  }
  if (!detail) {
    const raw = cleanText(rawArgs, 260);
    if (raw && raw !== '{}' && raw !== '[]') detail = raw;
  }
  const cleanDetail = shorten(detail || '…', 260);
  const command = cleanText(toolCommandText(name, args, group, cleanDetail), 520);
  return {
    group,
    detail: cleanDetail,
    summary: shorten(cleanDetail, 76),
    meaning: shorten(toolMeaning(name, args, group, cleanDetail), 96),
    command,
  };
}

function extractPlainText(content, max = 2000) {
  if (typeof content === 'string') return multilineText(content, max);
  let value = content;
  if (!Array.isArray(value) && value && typeof value === 'object' && 'content' in value) value = value.content;
  if (Array.isArray(value)) {
    const parts = [];
    for (const block of value) {
      if (!block) continue;
      if (block.type === 'text' && typeof block.text === 'string') parts.push(block.text);
      else if (typeof block === 'string') parts.push(block);
    }
    return multilineText(parts.join('\n').trim(), max);
  }
  if (value && typeof value === 'object' && typeof value.text === 'string') return multilineText(value.text, max);
  return '';
}

function stripAgentEnvelope(text) {
  let out = String(text || '').replace(/\r/g, '').trim();
  out = out.replace(/^Agent\s+[^\n:]+?\s+sent a message:\s*/i, '');
  const cut = out.search(/\n\s*\n(?:Your final answer is delivered automatically|你的最终(?:答复|回答)会自动)/i);
  if (cut >= 0) out = out.slice(0, cut);
  return out.trim();
}

function isAgentMessageText(text) {
  return /^Agent\s+[^\n:]+?\s+sent a message:/i.test(String(text || '').trim());
}

function errorSummary(error, fallback = '') {
  if (!error) return cleanText(fallback || '', 500);
  if (typeof error === 'string') return cleanText(error || fallback, 500);
  if (typeof error === 'object') {
    const pieces = [error.name, error.code, error.reason, error.message].filter((x) => typeof x === 'string' && x.trim());
    if (pieces.length) return cleanText(pieces.join(' · '), 500);
    try { return cleanText(JSON.stringify(error), 500); } catch { return '工具报告了错误'; }
  }
  return cleanText(String(error), 500);
}

// Build a read-only, on-demand history from raw session events. In particular:
// * paired calls/results keep their real status (the `meaning` is only a label);
// * only visible text blocks are returned, never reasoning blocks;
// * report delivery is claimed only when the parent log contains the settled notice.
function buildHistory(agent, log, parentLog = null, parentInfo = null) {
  const MAX_HISTORY = 500;
  const inherited = Math.max(0, Number(log?.inheritedEventCount) || 0);
  const events = (Array.isArray(log?.events) ? log.events : [])
    .filter((event) => event && typeof event.seq === 'number' && event.seq > inherited)
    .slice()
    .sort((a, b) => a.seq - b.seq || (Number(a.time) || 0) - (Number(b.time) || 0));
  const items = [];
  const openCalls = new Map();
  const rawCalls = new Map();
  let lastOpenCallId = '';
  let inboundCount = 0;
  let delegation = agent?.delegation && typeof agent.delegation === 'object'
    ? { ...agent.delegation }
    : { state: 'none', source: 'none', parentId: agent?.parentId || null, name: '', label: '', description: '', prompt: '', at: null };

  for (const event of events) {
    const data = event.data || {};
    const time = Number(event.time) || null;
    const type = event.type;
    if (type === 'user/message') {
      const raw = extractPlainText(data.content, 2000) || extractPlainText(data.message?.content, 2000);
      if (!raw) continue;
      const source = data.source && typeof data.source === 'object' ? data.source : {};
      if (source.kind === 'subagent-settled') {
        items.push({
          kind: 'message', id: 'msg-' + event.seq, seq: event.seq, at: time,
          role: 'assistant', origin: 'subagent-settled', senderSessionId: source.senderSessionId || '',
          text: stripAgentEnvelope(raw),
        });
        continue;
      }
      const inbound = !agent?.isRoot && (source.kind === 'agent-message' || isAgentMessageText(raw));
      if (inbound) {
        inboundCount++;
        const text = stripAgentEnvelope(raw);
        if (inboundCount === 1) {
          if (!delegation || delegation.state === 'none') {
            delegation = {
              state: 'message_only', source: 'child-message', exact: false,
              parentId: agent.parentId || null, name: '', label: agent.label || '',
              description: shorten(text, 120), prompt: shorten(text, 1200), at: time,
            };
          }
          continue; // represented by the pinned delegation card, not a chat item
        }
        items.push({
          kind: 'message', id: 'msg-' + event.seq, seq: event.seq, at: time,
          role: 'user', origin: 'agent-message', senderSessionId: source.senderSessionId || '',
          text: shorten(text, 1600),
        });
        continue;
      }
      if (source.kind === 'user') {
        items.push({
          kind: 'message', id: 'msg-' + event.seq, seq: event.seq, at: time,
          role: 'user', origin: 'user', text: shorten(raw, 1600),
        });
      }
      continue;
    }
    if (type === 'assistant/message') {
      const text = extractPlainText(data.message?.content ?? data.content, 2000);
      if (text) {
        items.push({
          kind: 'message', id: 'msg-' + event.seq, seq: event.seq, at: time,
          role: 'assistant', origin: 'assistant', text: text,
        });
      }
      continue;
    }
    if (type === 'tool/call') {
      const name = String(data.name || 'tool');
      const args = safeJson(data.arguments);
      const spec = describeToolArgs(name, data.arguments);
      const callId = data.callId || ('call-' + event.seq);
      const item = {
        kind: 'tool', id: 'tool-' + event.seq, seq: event.seq, at: time,
        turn: event.turn ?? null, step: event.step ?? null, callId,
        name, group: spec.group, meaning: spec.meaning, command: spec.command,
        detail: spec.detail, status: 'pending', startedAt: time, endedAt: null,
        durationMs: null, resultText: '', errorText: '', orphan: false,
      };
      items.push(item);
      openCalls.set(callId, item);
      rawCalls.set(callId, { item, args: args || {}, spec });
      lastOpenCallId = callId;
      continue;
    }
    if (type === 'tool/result') {
      const message = data.message && typeof data.message === 'object' ? data.message : {};
      const explicitId = message.toolCallId || data.callId || message.source?.callId || '';
      const callId = explicitId || lastOpenCallId;
      let item = callId ? openCalls.get(callId) : null;
      const rawResult = extractPlainText(message.content, 1600);
      const failed = !!data.error || message.isError === true;
      if (!item) {
        items.push({
          kind: 'tool', id: 'result-' + event.seq, seq: event.seq, at: time,
          callId: explicitId || '', name: message.toolName || 'tool', group: 'other',
          meaning: '找到一张工具回执，但没找到它对应的动作', command: '', detail: '',
          status: failed ? 'error' : 'ok', startedAt: null, endedAt: time,
          durationMs: null, resultText: rawResult, errorText: errorSummary(data.error, rawResult),
          orphan: true,
        });
        continue;
      }
      openCalls.delete(item.callId);
      if (lastOpenCallId === item.callId) lastOpenCallId = '';
      item.endedAt = time;
      item.durationMs = item.startedAt != null && time != null ? Math.max(0, time - item.startedAt) : null;
      item.status = failed ? 'error' : 'ok';
      item.resultText = rawResult;
      item.errorText = failed ? errorSummary(data.error, rawResult || '工具报告了错误') : '';
      continue;
    }
  }

  for (const item of openCalls.values()) {
    const stillRunning = agent?.status === 'running' && agent?.current?.callId && agent.current.callId === item.callId;
    item.status = stillRunning ? 'pending' : 'incomplete';
  }

  // The parent log is the authority for a delivered report.
  let settled = null;
  const parentEvents = Array.isArray(parentLog?.events) ? parentLog.events : [];
  for (const event of parentEvents) {
    if (!event || event.type !== 'user/message') continue;
    const source = event.data?.source;
    if (source?.kind !== 'subagent-settled' || source.senderSessionId !== agent?.id) continue;
    settled = {
      state: 'delivered', source: 'parent-log',
      at: event.data?.source?.settledAt || Number(event.time) || null,
      stopReason: source.stopReason || source.reason || '',
      text: shorten(stripAgentEnvelope(extractPlainText(event.data?.content, 1200)), 1200),
    };
  }
  let report = settled;
  if (!report) {
    let outgoing = null;
    const parentAliases = new Set(['lead', 'main', 'root', 'manager']);
    if (parentInfo) {
      for (const alias of [parentInfo.name, parentInfo.label, parentInfo.path ? parentInfo.path.split('/').pop() : '']) {
        if (alias) parentAliases.add(String(alias).toLowerCase());
      }
    }
    for (const [callId, raw] of rawCalls) {
      if (raw.spec.group !== 'message') continue;
      const target = describeTargetFromArgs(raw.args).toLowerCase();
      if (!target || !parentAliases.has(target)) continue;
      if (raw.item.status === 'error') continue;
      outgoing = {
        state: 'outgoing', source: 'child-tool-call', at: raw.item.at,
        stopReason: '', text: shorten(describeMessageFromArgs(raw.args) || raw.spec.detail, 600),
      };
    }
    if (outgoing) report = outgoing;
    else if (agent?.status === 'running') report = { state: 'pending', source: 'none', at: null, stopReason: '', text: '' };
    else report = {
      state: 'unconfirmed', source: 'none', at: items.length ? (items[items.length - 1].endedAt || items[items.length - 1].at) : null,
      stopReason: '', text: shorten(agent?.lastAssistant || '', 500),
    };
  }

  const toolItems = items.filter((item) => item.kind === 'tool');
  const summary = {
    items: items.length,
    toolCalls: toolItems.length,
    succeeded: toolItems.filter((item) => item.status === 'ok').length,
    failed: toolItems.filter((item) => item.status === 'error').length,
    pending: toolItems.filter((item) => item.status === 'pending').length,
    incomplete: toolItems.filter((item) => item.status === 'incomplete').length,
    firstAt: items.length ? Math.min(...items.map((item) => Number(item.at) || Infinity)) : null,
    lastAt: items.length ? Math.max(...items.map((item) => Number(item.endedAt || item.at) || 0)) : null,
  };
  if (summary.firstAt === Infinity) summary.firstAt = null;
  const omitted = Math.max(0, items.length - MAX_HISTORY);
  return {
    availability: events.length ? 'available' : 'empty',
    inheritedEventCount: inherited,
    summary,
    delegation,
    report,
    items: omitted ? items.slice(-MAX_HISTORY) : items,
    omitted,
  };
}

function makeNode(rec, id, parentId, header, isRoot = false) {
  const existing = rec.nodeIds.has(id) ? null : undefined;
  if (rec.nodeIds.has(id)) return null;
  const now = Date.now();
  const node = {
    id,
    rootId: rec.id,
    parentId: parentId || null,
    isRoot,
    name: isRoot ? 'lead' : 'helper',
    label: '',
    path: '',
    mode: '',
    depth: isRoot ? 0 : (header?.delegationDepth ?? 1),
    createdAt: header?.createdAt || now,
    updatedAt: header?.createdAt || now,
    startedAt: null,
    endedAt: null,
    lastSeq: -1,
    status: 'idle',
    task: '',
    lastAssistant: '',
    current: { kind: 'idle', startedAt: null, updatedAt: header?.createdAt || now },
    calls: new Map(),
    pendingDelegate: null,
    delegation: null,
    stats: { tools: 0, edits: 0, reads: 0, searches: 0, commands: 0, spawns: 0, messages: 0, web: 0 },
    usageState: createUsageState(),
    colorIndex: rec.nodeIds.size,
  };
  rec.nodeIds.add(id);
  return node;
}

export function apply(ctx) {
  const nodes = new Map();
  const roots = new Map();
  const headers = new Map();
  let catalog = [];
  let catalogAt = 0;
  let catalogLoading = null;
  const titles = new Map();

  function logError(where, error) {
    try { console.warn('[kairo-ai] ' + where + ': ' + (error && error.stack ? error.stack : String(error))); } catch {}
  }

  function getRootRecord(id) {
    let rec = roots.get(id);
    if (!rec) {
      rec = {
        id,
        loaded: false,
        loading: null,
        nodeIds: new Set(),
        interactions: [],
        interactionIds: new Map(),
        feed: [],
        feedIds: new Set(),
        lastActiveAt: 0,
        title: '',
        projectName: '',
        cwd: '',
        createdAt: 0,
        rawLogs: new Map(),
      };
      roots.set(id, rec);
    }
    return rec;
  }

  function getOrCreateNode(rec, id, parentId, header, isRoot = id === rec.id) {
    let node = nodes.get(id);
    if (node) return node;
    node = makeNode(rec, id, parentId, header, isRoot);
    if (!node) return nodes.get(id);
    nodes.set(id, node);
    getRootRecord(rec.id).nodeIds.add(id);
    if (!rec.cwd && header?.cwd) rec.cwd = header.cwd;
    return node;
  }

  function touch(rec, node, time) {
    const t = Number(time) || Date.now();
    if (t > node.updatedAt) node.updatedAt = t;
    if (t > rec.lastActiveAt) rec.lastActiveAt = t;
    if (!rec.createdAt) rec.createdAt = node.createdAt;
  }

  function addFeed(rec, item) {
    if (!item || !item.id) return;
    if (rec.feedIds.has(item.id)) return;
    rec.feedIds.add(item.id);
    rec.feed.push(item);
    if (rec.feed.length > MAX_FEED) {
      const old = rec.feed.splice(0, rec.feed.length - MAX_FEED);
      for (const entry of old) rec.feedIds.delete(entry.id);
    }
  }

  function addInteraction(rec, interaction) {
    if (!interaction || !interaction.id || !interaction.from || !interaction.to) return;
    const existing = rec.interactionIds.get(interaction.id);
    if (existing) {
      if ((interaction.detail || '').length > (existing.detail || '').length) existing.detail = interaction.detail;
      return;
    }
    rec.interactions.push(interaction);
    rec.interactionIds.set(interaction.id, interaction);
    if (rec.interactions.length > MAX_INTERACTIONS) {
      const old = rec.interactions.splice(0, rec.interactions.length - MAX_INTERACTIONS);
      for (const entry of old) rec.interactionIds.delete(entry.id);
    }
    if (interaction.at > rec.lastActiveAt) rec.lastActiveAt = interaction.at;
  }

  function emitAssign(rec, child, detail) {
    const parentId = child.parentId || rec.id;
    const text = shorten(detail || child.task || '', 150) || '…';
    addInteraction(rec, {
      id: 'assign:' + child.id,
      kind: 'assign',
      from: parentId,
      to: child.id,
      at: child.createdAt || Date.now(),
      detail: text,
    });
    addFeed(rec, {
      id: 'fa:' + child.id,
      at: child.createdAt || Date.now(),
      kind: 'assign',
      agentId: parentId,
      targetId: child.id,
      detail: shorten(text, 90),
    });
  }

  function emitReport(rec, child, detail, at) {
    const text = shorten(detail || child.lastAssistant || '', 150);
    const parentId = child.parentId || rec.id;
    addInteraction(rec, {
      id: 'report:' + child.id,
      kind: 'report',
      from: child.id,
      to: parentId,
      at: at || child.endedAt || child.updatedAt || Date.now(),
      detail: text || '…',
    });
    addFeed(rec, {
      id: 'fr:' + child.id,
      at: at || child.endedAt || child.updatedAt || Date.now(),
      kind: 'report',
      agentId: child.id,
      targetId: parentId,
      detail: shorten(text, 90),
    });
  }

  function syncCatalog(force = false) {
    const now = Date.now();
    if (!force && now - catalogAt < 4000) return Promise.resolve();
    if (catalogLoading) return catalogLoading;
    catalogLoading = (async () => {
      const query = getService(ctx, 'sessionQuery');
      if (!query || typeof query.listSessions !== 'function') return;
      const rows = await query.listSessions();
      if (!Array.isArray(rows)) return;
      catalog = rows;
      for (const row of rows) {
        if (row && row.header && row.header.id) headers.set(row.header.id, row.header);
      }
      catalogAt = Date.now();
    })().catch((error) => logError('catalog', error)).finally(() => { catalogLoading = null; });
    return catalogLoading;
  }

  function headerOf(id) {
    return headers.get(id) || null;
  }

  function canonicalRootId(id) {
    let current = headerOf(id);
    const seen = new Set([id]);
    while (current && current.origin === 'subagent' && current.parentSession) {
      const parent = headerOf(current.parentSession);
      if (!parent) {
        const parentNode = nodes.get(current.parentSession);
        if (parentNode) return parentNode.rootId;
        return current.parentSession;
      }
      if (seen.has(parent.id)) break;
      seen.add(parent.id);
      current = parent;
    }
    return current && current.id ? current.id : id;
  }

  function childHeadersOf(rootId) {
    const byParent = new Map();
    for (const h of headers.values()) {
      if (!h.parentSession) continue;
      const list = byParent.get(h.parentSession);
      if (list) list.push(h); else byParent.set(h.parentSession, [h]);
    }
    const ids = [rootId];
    const seen = new Set(ids);
    for (let i = 0; i < ids.length; i++) {
      const list = byParent.get(ids[i]) || [];
      for (const h of list) {
        if (h.origin === 'subagent' && !seen.has(h.id)) {
          seen.add(h.id);
          ids.push(h.id);
        }
      }
    }
    return ids;
  }

  function projectCandidates() {
    const list = [];
    for (const h of headers.values()) {
      if (h.origin === 'subagent') continue;
      const rec = roots.get(h.id);
      const updatedAt = Math.max(rec?.lastActiveAt || 0, h.createdAt || 0);
      list.push({ header: h, updatedAt: rec?.lastActiveAt || h.createdAt || 0 });
    }
    list.sort((a, b) => b.updatedAt - a.updatedAt || (b.header.createdAt || 0) - (a.header.createdAt || 0));
    return list;
  }

  function chooseDefaultRoot() {
    const candidates = projectCandidates();
    if (candidates.length) return candidates[0].header.id;
    for (const rec of roots.values()) return rec.id;
    return '';
  }

  function applyEntry(rec, entry) {
    if (!entry || entry.kind === 'diagnostic' || !entry.id) return;
    const header = headerOf(entry.id) || {};
    const parentId = entry.parentId || header.parentSession || rec.id;
    const node = getOrCreateNode(rec, entry.id, parentId, header, false);
    if (entry.depth != null) node.depth = entry.depth;
    if (entry.mode) node.mode = entry.mode;
    if (entry.label) node.label = cleanText(entry.label, 80);
    if (entry.name) node.name = cleanText(entry.name, 80);
    if (entry.path) {
      node.path = cleanText(entry.path, 160);
      if (node.name === 'helper') {
        const piece = entry.path.split('/').filter(Boolean).pop();
        if (piece) node.name = piece;
      }
    }
    // `activity` on a catalog entry only means "resident session", not "busy
    // agent": idle children stay resident between turns. Trust the live
    // Agent's own status once available; otherwise keep the status derived
    // from the persisted/live log instead of painting an idle helper as busy.
    const live = getService(ctx, 'agents')?.get?.(node.id);
    if (live && live.status === 'running' && node.status !== 'error') {
      node.status = 'running';
    } else if (node.status === 'running' && node.lastSeq >= 0 && (!live || live.status === 'idle')) {
      node.status = 'idle';
    }
  }

  async function refreshEntries(rec) {
    const subagents = getService(ctx, 'subagents');
    if (!subagents || typeof subagents.listDescendants !== 'function') return;
    try {
      const entries = await subagents.listDescendants(rec.id);
      if (Array.isArray(entries)) {
        for (const entry of entries) applyEntry(rec, entry);
      }
    } catch (error) {
      logError('descendants', error);
    }
  }

  function resolveDelegation(rec, node) {
    if (!node || node.isRoot || !node.parentId) return false;
    const parentLog = rec.rawLogs.get(node.parentId);
    if (!parentLog || !Array.isArray(parentLog.events)) return false;
    const aliases = new Set([node.name, node.path ? node.path.split('/').filter(Boolean).pop() : ''].filter(Boolean));
    const description = cleanText(node.label || '', 120);
    const claims = rec.delegationClaims || (rec.delegationClaims = new Map());
    let best = null;
    let nearest = null;
    for (const event of parentLog.events) {
      if (!event || event.type !== 'tool/call' || !event.data) continue;
      const name = String(event.data.name || '');
      if (toolGroup(name) !== 'spawn') continue;
      const args = safeJson(event.data.arguments);
      if (!args) continue;
      const callId = event.data.callId || ('seq-' + event.seq);
      if (claims.has(callId) && claims.get(callId) !== node.id) continue;
      let score = 0;
      if (args.name && aliases.has(String(args.name))) score += 10;
      const desc = cleanText(args.description || args.label || '', 120);
      if (desc && (desc === description || desc === node.name || (node.task && node.task.includes(desc)))) score += 5;
      const callTime = Number(event.time) || 0;
      const distance = Math.abs(callTime - (node.createdAt || callTime));
      // Parent logs often only contain the short brief while the child's first
      // inbound message carries the expanded prompt. If no exact name/label
      // matches, the spawn call closest to the child's creation is the brief.
      if (!nearest || distance < nearest.distance) nearest = { event, args, callId, distance };
      if (!score) continue;
      if (!best || score > best.score || (score === best.score && distance < best.distance)) {
        best = { score, distance, event, args, callId };
      }
    }
    if (!best && nearest) best = nearest;
    if (!best) return false;
    const { args, event, callId } = best;
    if (callId) claims.set(callId, node.id);
    node.name = cleanText(args.name || node.name || '', 80) || node.name;
    node.delegation = {
      state: 'exact',
      exact: true,
      source: 'parent-tool-call',
      parentId: node.parentId,
      name: cleanText(args.name || node.name || '', 80),
      label: cleanText(args.label || args.title || '', 80),
      description: shorten(args.description || args.label || args.name || node.label || node.name || '', 120),
      prompt: shorten(args.prompt || args.description || node.task || '', 1200),
      at: Number(event.time) || node.createdAt || null,
      seq: Number(event.seq) || null,
      callId: event.data?.callId || null,
    };
    if (args.prompt) node.task = shorten(args.prompt, 420);
    else if (args.description && !node.task) node.task = shorten(args.description, 420);
    return true;
  }

  async function ingestLog(rec, node, log, replay = true) {
    if (!log || !Array.isArray(log.events)) return;
    if (log.session) {
      if (!headers.has(node.id)) headers.set(node.id, log.session);
      if (log.session.createdAt && (!node.createdAt || log.session.createdAt < node.createdAt)) node.createdAt = log.session.createdAt;
      if (!rec.cwd && log.session.cwd) rec.cwd = log.session.cwd;
    }
    for (const event of log.events) {
      if (!event || typeof event.seq !== 'number' || event.seq <= node.lastSeq) continue;
      try { foldEvent(rec, node, event, replay); } catch (error) { logError('fold', error); }
    }
  }

  async function hydrateNode(rec, node, { freshParent = false } = {}) {
    const query = getService(ctx, 'sessionQuery');
    if (!query || typeof query.readSession !== 'function') return;
    const log = await query.readSession(node.id);
    if (node.isRoot) rec.rawLogs.set(node.id, log);
    await ingestLog(rec, node, log, true);
    if (!node.isRoot && node.parentId && (freshParent || !rec.rawLogs.has(node.parentId))) {
      try {
        const parentLog = await query.readSession(node.parentId);
        rec.rawLogs.set(node.parentId, parentLog);
      } catch (error) {
        logError('parent-log', error);
      }
    }
    if (!node.isRoot) resolveDelegation(rec, node);
    if (node.isRoot) {
      rec.createdAt = rec.createdAt || node.createdAt;
      if (node.task && !rec.title) rec.title = shorten(node.task, 44);
    }
  }

  async function ensureRoot(rawRootId) {
    const rootId = canonicalRootId(rawRootId);
    const rec = getRootRecord(rootId);
    if (rec.loaded) return rec;
    if (rec.loading) return rec.loading;
    rec.loading = (async () => {
      await syncCatalog(true);
      const rootHeader = headerOf(rootId) || {};
      rec.createdAt = rootHeader.createdAt || rec.createdAt || Date.now();
      rec.cwd = rootHeader.cwd || rec.cwd;
      rec.projectName = baseName(rec.cwd) || 'workspace';
      const rootNode = getOrCreateNode(rec, rootId, null, rootHeader, true);
      rootNode.name = 'lead';

      const ids = childHeadersOf(rootId);
      for (const id of ids) {
        if (id === rootId) continue;
        const header = headerOf(id) || {};
        getOrCreateNode(rec, id, header.parentSession || rootId, header, false);
      }
      await refreshEntries(rec);

      // The root first: its log gives us the newest activity and real title.
      try { await hydrateNode(rec, rootNode); } catch (error) { logError('root-log', error); }
      const query = getService(ctx, 'sessionQuery');
      if (query && typeof query.readTitle === 'function') {
        try {
          const title = await query.readTitle(rootId);
          if (title && title.title) { rec.title = cleanText(title.title, 90); titles.set(rootId, rec.title); }
        } catch {}
      }
      if (!rec.title) rec.title = shorten(rootNode.task, 44) || rec.projectName;

      // Load the descendants. Sequential reads keep the event loop responsive.
      for (const id of ids) {
        if (id === rootId) continue;
        const node = nodes.get(id);
        if (!node) continue;
        try {
          await hydrateNode(rec, node);
          const parent = nodes.get(node.parentId) || rootNode;
          const detail = node.delegation?.description || node.task || parent.pendingDelegate?.description || node.label || '';
          emitAssign(rec, node, detail);
          if (node.status !== 'running' && node.status !== 'error') {
            const live = getService(ctx, 'agents')?.get?.(node.id);
            if (!live) {
              // The child finished while we were not observing. Give it the same
              // "done" face as a live subagent/end, then deliver its report.
              node.status = 'done';
              if (!node.current || node.current.kind === 'waiting' || node.current.kind === 'idle') {
                setCurrent(node, { kind: 'done', preview: 'done' }, node.endedAt || node.updatedAt || Date.now());
              }
              emitReport(rec, node, node.lastAssistant, node.endedAt || node.updatedAt);
            }
          }
        } catch (error) {
          logError('child-log', error);
        }
      }
      // Reload entries once more: names are often durably visible a moment later.
      await refreshEntries(rec);
      for (const id of rec.nodeIds) {
        const node = nodes.get(id);
        if (node && !node.isRoot) resolveDelegation(rec, node);
      }
      rec.rawLogs.clear();
      rec.loaded = true;
      if (rec.lastActiveAt === 0) rec.lastActiveAt = rec.createdAt;
    })().catch((error) => {
      logError('ensure-root', error);
    }).finally(() => { rec.loading = null; });
    return rec.loading;
  }

  function setCurrent(node, current, time) {
    node.current = { ...current, startedAt: current.startedAt ?? time, updatedAt: time };
    node.updatedAt = Math.max(node.updatedAt, time || 0);
  }

  function incrementGroup(node, group) {
    const s = node.stats;
    s.tools++;
    if (group === 'edit') s.edits++;
    if (group === 'read') s.reads++;
    if (group === 'search') s.searches++;
    if (group === 'shell') s.commands++;
    if (group === 'spawn') s.spawns++;
    if (group === 'message') s.messages++;
    if (group === 'web') s.web++;
  }

  function resolveTarget(rec, node, targetName) {
    if (!targetName) return null;
    const wanted = String(targetName).trim();
    if (!wanted) return null;
    const lower = wanted.toLowerCase();
    let best = null;
    for (const id of rec.nodeIds) {
      const candidate = nodes.get(id);
      if (!candidate) continue;
      if (id === wanted || candidate.name === wanted || candidate.path === wanted || candidate.label === wanted) return candidate;
      if (lower === 'lead' || lower === 'main' || lower === 'root' || lower === 'manager') {
        if (candidate.isRoot) return candidate;
      }
      if (candidate.path && candidate.path.split('/').pop() === wanted) best = candidate;
      if (candidate.name && candidate.name.toLowerCase() === lower) best = candidate;
    }
    return best;
  }

  function foldEvent(rec, node, event, replay = false) {
    if (!event || typeof event.seq !== 'number') return;
    if (event.seq <= node.lastSeq) return;
    node.lastSeq = event.seq;
    const type = event.type;
    const data = event.data || {};
    const time = Number(event.time) || Date.now();
    touch(rec, node, time);
    applyUsageEvent(node.usageState, event);

    if (type === 'turn/start') {
      node.status = 'running';
      node.startedAt = node.startedAt || time;
      setCurrent(node, { kind: 'thinking' }, time);
    } else if (type === 'step/start') {
      if (node.status === 'idle') node.status = 'running';
      if (!node.current || node.current.kind !== 'tool') setCurrent(node, { kind: 'thinking' }, time);
    } else if (type === 'user/message') {
      const rawText = extractPlainText(data.content, 2400) || contentOfMessage(data);
      const source = data.source && typeof data.source === 'object' ? data.source : {};
      const inbound = !node.isRoot && (source.kind === 'agent-message' || isAgentMessageText(rawText));
      const text = inbound ? stripAgentEnvelope(rawText) : rawText;
      if (text) {
        if (!node.task) node.task = shorten(text, 420);
        if (node.isRoot) {
          if (source.kind !== 'subagent-settled') {
            node.status = 'running';
            setCurrent(node, { kind: 'reading', preview: shorten(text, 130) }, time);
          }
        } else if (node.current?.kind === 'idle' || node.current?.kind === 'done' || node.current?.kind === 'error') {
          if (inbound) {
            node.status = 'running';
            if (!node.delegation && source.kind === 'agent-message') {
              node.delegation = {
                state: 'message_only', exact: false, source: 'child-message',
                parentId: node.parentId, name: '', label: node.label || '',
                description: node.label || '', prompt: shorten(text, 1200), at: time,
              };
            }
          }
          setCurrent(node, { kind: 'readingInbox', preview: shorten(text, 130) }, time);
        } else {
          if (inbound || !source.kind || source.kind === 'user') setCurrent(node, { kind: 'readingInbox', preview: shorten(text, 130) }, time);
        }
      }
    } else if (type === 'assistant/message') {
      const text = extractPlainText(data.message?.content ?? data.content, 1400) || contentOfMessage(data.message);
      if (text) node.lastAssistant = shorten(text, 420);
      if (!node.current || node.current.kind !== 'tool') setCurrent(node, { kind: 'thinking' }, time);
    } else if (type === 'tool/call') {
      handleToolCall(rec, node, data, time, event.seq);
    } else if (type === 'tool/result') {
      handleToolResult(rec, node, data, time, event.seq);
    } else if (type === 'turn/end') {
      const reason = data.reason && data.reason.kind ? data.reason.kind : 'completed';
      if (reason === 'error') {
        node.status = 'error';
        setCurrent(node, { kind: 'error', preview: shorten(data.reason?.error?.message || '', 130) }, time);
      } else if (reason === 'aborted' || reason === 'interrupted') {
        if (node.isRoot) node.status = 'idle';
        else node.status = 'idle';
        setCurrent(node, { kind: 'idle', preview: reason }, time);
      } else if (reason === 'max-tokens') {
        if (node.isRoot) node.status = 'idle';
        else node.status = 'idle';
        setCurrent(node, { kind: 'thinking', preview: 'max-tokens' }, time);
      } else {
        node.status = 'idle';
        setCurrent(node, { kind: node.isRoot ? 'idle' : 'waiting' }, time);
      }
    }
  }

  function handleToolCall(rec, node, data, time, seq) {
    const name = String(data.name || 'tool');
    const rawArgs = data.arguments;
    const spec = describeToolArgs(name, rawArgs);
    const callId = data.callId || ('call-' + seq);
    incrementGroup(node, spec.group);
    node.startedAt = node.startedAt || time;
    node.status = 'running';
    node.calls.set(callId, {
      name, startedAt: time, group: spec.group,
      meaning: spec.meaning, command: spec.command, detail: spec.detail,
    });
    if (node.calls.size > 24) {
      const oldest = node.calls.keys().next().value;
      node.calls.delete(oldest);
    }
    setCurrent(node, {
      kind: 'tool',
      tool: name,
      group: spec.group,
      detail: spec.detail,
      summary: spec.summary,
      meaning: spec.meaning,
      command: spec.command,
      callId,
    }, time);

    addFeed(rec, {
      id: 't:' + node.id + ':' + seq,
      at: time,
      kind: 'tool',
      agentId: node.id,
      tool: name,
      group: spec.group,
      detail: spec.summary,
    });

    if (spec.group === 'spawn') {
      const args = safeJson(rawArgs) || {};
      const description = args.description || args.label || args.prompt || spec.detail;
      node.pendingDelegate = { tool: name, description: cleanText(description, 320), at: time };
    }

    if (spec.group === 'message' || name.toLowerCase().includes('send_message')) {
      const args = safeJson(rawArgs) || {};
      const targetName = describeTargetFromArgs(args);
      const message = describeMessageFromArgs(args) || cleanText(rawArgs, 260);
      const target = resolveTarget(rec, node, targetName);
      if (target && target.id !== node.id) {
        const id = 'chat:' + node.id + ':' + seq;
        addInteraction(rec, {
          id,
          kind: 'chat',
          from: node.id,
          to: target.id,
          at: time,
          detail: shorten(message, 150),
        });
        addFeed(rec, {
          id: 'f' + id,
          at: time,
          kind: 'chat',
          agentId: node.id,
          targetId: target.id,
          detail: shorten(message, 90),
        });
      }
    }
  }

  function handleToolResult(rec, node, data, time, seq) {
    const callMeta = data?.message?.toolCallId ? node.calls.get(data.message.toolCallId) : null;
    const toolName = callMeta?.name || (node.current && node.current.tool) || '';
    if (data && data.error) {
      const reason = data.error.reason || data.error.code || data.error.name || '';
      const meta = data.message?.toolCallId ? node.calls.get(data.message.toolCallId) : null;
      setCurrent(node, {
        kind: 'toolError', tool: toolName, preview: shorten(reason, 130),
        group: meta?.group || node.current?.group || '', meaning: meta?.meaning || node.current?.meaning || '',
        command: meta?.command || node.current?.command || '',
      }, time);
    } else {
      const resultText = contentOfMessage(data.message);
      if (resultText && !node.lastAssistant) node.lastAssistant = shorten(resultText, 180);
      setCurrent(node, { kind: 'thinking', tool: toolName }, time);
    }
  }

  async function onSubagentStart(info) {
    try {
      if (!info || !info.id) return;
      const parentId = info.parentSessionId || info.parentId;
      const parent = nodes.get(parentId);
      if (!parent) return; // The root is inactive; ensureRoot() will fold its log later.
      const rec = roots.get(parent.rootId);
      if (!rec) return;
      let node = nodes.get(info.id);
      if (!node) {
        const header = headerOf(info.id) || { id: info.id, parentSession: parentId, origin: 'subagent', createdAt: Date.now() };
        node = getOrCreateNode(rec, info.id, parentId, header, false);
      }
      node.status = 'running';
      node.startedAt = Date.now();
      node.endedAt = null;
      if (!node.parentId) node.parentId = parentId;
      touch(rec, node, Date.now());
      await hydrateNode(rec, node, { freshParent: true }).catch((error) => logError('live-child-log', error));
      // Replaying durable history must not leave a live child looking finished.
      node.status = 'running';
      node.endedAt = null;
      if (!node.current || ['idle', 'done', 'waiting', 'error'].includes(node.current.kind)) {
        setCurrent(node, { kind: 'thinking' }, Date.now());
      }
      await refreshEntries(rec);
      resolveDelegation(rec, node);
      const detail = node.delegation?.description || node.task || parent.pendingDelegate?.description || node.label || node.name || '';
      emitAssign(rec, node, detail);
      parent.pendingDelegate = null;
      if (!node.name || node.name === 'helper') {
        node.name = node.label || (node.path ? node.path.split('/').pop() : '') || ('helper-' + (node.colorIndex + 1));
      }
    } catch (error) {
      logError('subagent-start', error);
    }
  }

  function onSubagentEnd(info) {
    try {
      if (!info || !info.id) return;
      const node = nodes.get(info.id);
      if (!node) return;
      const rec = roots.get(node.rootId);
      if (!rec) return;
      const now = Date.now();
      node.endedAt = now;
      node.status = info.stopReason === 'completed' ? 'done' : info.stopReason === 'aborted' ? 'cancelled' : 'error';
      const last = extractText(info.lastAssistantMessage || [], 420);
      if (last) node.lastAssistant = last;
      setCurrent(node, { kind: node.status === 'error' ? 'error' : 'done', preview: node.status }, now);
      emitReport(rec, node, node.lastAssistant || '', now);
      touch(rec, node, now);
      void refreshEntries(rec);
    } catch (error) {
      logError('subagent-end', error);
    }
  }

  function onAgentStatus(payload) {
    try {
      if (!payload || !payload.agent) return;
      const id = payload.agent.id;
      const node = nodes.get(id);
      if (!node) return;
      const rec = roots.get(node.rootId);
      if (!rec) return;
      const now = Date.now();
      if (payload.status === 'running') {
        node.status = 'running';
        if (node.current?.kind === 'idle' || node.current?.kind === 'done' || node.current?.kind === 'waiting') {
          setCurrent(node, { kind: 'thinking' }, now);
        }
      } else if (payload.status === 'idle') {
        if (node.status === 'running') node.status = node.isRoot ? 'idle' : 'idle';
        if (node.current?.kind === 'tool') {
          // A tool result may not have landed yet; keep the label honest and calm.
          setCurrent(node, { kind: node.isRoot ? 'idle' : 'waiting' }, now);
        }
      }
      touch(rec, node, now);
    } catch (error) {
      logError('agent-status', error);
    }
  }

  function onSessionEvent(session, event) {
    try {
      if (!session || !event || !session.id) return;
      const id = session.id;
      if (session.header && !headers.has(id)) headers.set(id, session.header);
      let node = nodes.get(id);
      if (!node) {
        const header = session.header || {};
        if (header.origin !== 'subagent') return; // Unknown root: ensureRoot folds it on demand.
        const parent = nodes.get(header.parentSession);
        if (!parent) return;
        const rec = roots.get(parent.rootId);
        if (!rec) return;
        node = getOrCreateNode(rec, id, header.parentSession, header, false);
      }
      const rec = roots.get(node.rootId);
      if (!rec) return;
      foldEvent(rec, node, event, false);
    } catch (error) {
      logError('session-event', error);
    }
  }

  async function listProjects() {
    const query = getService(ctx, 'sessionQuery');
    let candidates = projectCandidates().slice(0, MAX_PROJECTS);
    if (!candidates.length) {
      const recs = [...roots.values()];
      return recs.map((rec) => ({ id: rec.id, title: rec.title || rec.projectName || 'Project', name: rec.projectName || 'workspace', cwd: rec.cwd || '', updatedAt: rec.lastActiveAt || Date.now(), activeCount: countActive(rec), totalCount: rec.nodeIds.size }));
    }
    // Resolve titles for the newest projects that have not been opened yet.
    if (query && typeof query.readTitle === 'function') {
      await Promise.all(candidates.slice(0, 12).map(async ({ header }) => {
        if (titles.has(header.id)) return;
        const rec = roots.get(header.id);
        if (rec?.title) { titles.set(header.id, rec.title); return; }
        try {
          const result = await query.readTitle(header.id);
          titles.set(header.id, result && result.title ? cleanText(result.title, 90) : '');
        } catch { titles.set(header.id, ''); }
      }));
    }
    return candidates.map(({ header, updatedAt }) => {
      const rec = roots.get(header.id);
      const title = rec?.title || titles.get(header.id) || baseName(header.cwd) || header.id.slice(0, 8);
      return {
        id: header.id,
        title: shorten(title, 52),
        name: baseName(header.cwd) || 'workspace',
        cwd: header.cwd || '',
        updatedAt,
        activeCount: rec ? countActive(rec) : 0,
        totalCount: rec ? rec.nodeIds.size : 1,
      };
    });
  }

  function countActive(rec) {
    let n = 0;
    for (const id of rec.nodeIds) {
      const node = nodes.get(id);
      if (node && node.status === 'running') n++;
    }
    return n;
  }

  function serializeNode(node) {
    const cur = node.current || { kind: 'idle' };
    return {
      id: node.id,
      parentId: node.parentId,
      rootId: node.rootId,
      isRoot: node.isRoot,
      name: node.name,
      label: node.label,
      path: node.path,
      mode: node.mode,
      depth: node.depth,
      status: node.status,
      task: node.task,
      lastAssistant: shorten(node.lastAssistant || '', 420),
      current: {
        kind: cur.kind || 'idle',
        tool: cur.tool || '',
        group: cur.group || '',
        detail: cur.detail || '',
        summary: cur.summary || '',
        meaning: cur.meaning || '',
        command: cur.command || '',
        preview: cur.preview || '',
        startedAt: cur.startedAt || null,
        updatedAt: cur.updatedAt || node.updatedAt,
      },
      stats: node.stats,
      usage: serializeUsage(node.usageState),
      createdAt: node.createdAt,
      updatedAt: node.updatedAt,
      startedAt: node.startedAt,
      endedAt: node.endedAt,
      colorIndex: node.colorIndex,
      delegation: node.delegation ? {
        state: node.delegation.state || 'message_only',
        exact: node.delegation.exact === true,
        source: node.delegation.source || '',
        parentId: node.delegation.parentId || node.parentId || null,
        name: node.delegation.name || '',
        label: node.delegation.label || '',
        description: node.delegation.description || '',
        prompt: node.delegation.prompt || '',
        at: node.delegation.at || null,
      } : null,
    };
  }

  async function makeSnapshot(rootId) {
    const rec = roots.get(rootId);
    const rootHeader = headerOf(rootId) || {};
    if (rec && !rec.projectName) rec.projectName = baseName(rec.cwd || rootHeader.cwd) || 'workspace';
    if (rec && !rec.cwd) rec.cwd = rootHeader.cwd || '';
    const agents = [];
    if (rec) {
      for (const id of rec.nodeIds) {
        const node = nodes.get(id);
        if (node) agents.push(serializeNode(node));
      }
      agents.sort((a, b) => (a.isRoot ? -1 : b.isRoot ? 1 : 0) || a.colorIndex - b.colorIndex);
    }
    const projects = await listProjects();
    return {
      ok: true,
      version: 1,
      now: Date.now(),
      rootId,
      project: rec ? {
        id: rec.id,
        title: rec.title || rec.projectName || (rootHeader.id ? rootHeader.id.slice(0, 8) : 'Project'),
        name: rec.projectName || baseName(rec.cwd) || 'workspace',
        cwd: rec.cwd || '',
        updatedAt: rec.lastActiveAt || rec.createdAt || Date.now(),
      } : null,
      projects,
      agents,
      pricing: pricingMeta(),
      peakNow: isPeakAt(Date.now()),
      interactions: rec ? rec.interactions.slice(-50) : [],
      feed: rec ? rec.feed.slice(-28) : [],
    };
  }

  function jsonResponse(data, status = 200) {
    return new Response(JSON.stringify(data), {
      status,
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
        'x-content-type-options': 'nosniff',
      },
    });
  }

  async function handleStateRequest(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405);
    }
    try {
      const url = new URL(request.url, 'http://127.0.0.1');
      await syncCatalog(false);
      let rootId = url.searchParams.get('root') || '';
      if (!rootId) rootId = chooseDefaultRoot();
      if (!rootId) {
        return jsonResponse({ ok: true, version: 1, now: Date.now(), rootId: '', project: null, projects: [], agents: [], interactions: [], feed: [] });
      }
      rootId = canonicalRootId(rootId);
      await ensureRoot(rootId);
      const snapshot = await makeSnapshot(rootId);
      return jsonResponse(snapshot);
    } catch (error) {
      logError('state-route', error);
      return jsonResponse({ ok: false, error: 'snapshot_failed', message: cleanText(error?.message || error, 180) }, 500);
    }
  }

  async function handleHistoryRequest(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405);
    }
    try {
      const url = new URL(request.url, 'http://127.0.0.1');
      const agentId = cleanText(url.searchParams.get('agentId') || url.searchParams.get('agent') || '', 180);
      if (!agentId) return jsonResponse({ ok: false, error: 'agent_required' }, 400);
      await syncCatalog(false);
      let rootId = cleanText(url.searchParams.get('root') || '', 180) || canonicalRootId(agentId);
      rootId = canonicalRootId(rootId);
      if (!headerOf(rootId) && !roots.has(rootId)) return jsonResponse({ ok: false, error: 'not_found' }, 404);
      await ensureRoot(rootId);
      const rec = roots.get(rootId);
      const node = nodes.get(agentId);
      if (!rec || !node || node.rootId !== rootId) return jsonResponse({ ok: false, error: 'not_found' }, 404);
      const query = getService(ctx, 'sessionQuery');
      if (!query || typeof query.readSession !== 'function') {
        return jsonResponse({ ok: false, error: 'history_unavailable' }, 503);
      }
      let log;
      try {
        log = await query.readSession(node.id);
      } catch (error) {
        logError('history-read', error);
        return jsonResponse({ ok: false, error: 'history_unavailable' }, 503);
      }
      let parentLog = null;
      let parentInfo = null;
      if (!node.isRoot && node.parentId) {
        const parentNode = nodes.get(node.parentId);
        if (parentNode) parentInfo = serializeNode(parentNode);
        try { parentLog = await query.readSession(node.parentId); } catch (error) { logError('history-parent-read', error); }
      }
      const agent = serializeNode(node);
      const history = buildHistory(agent, log, parentLog, parentInfo);
      return jsonResponse({
        ok: true,
        version: 1,
        schemaVersion: 1,
        generatedAt: Date.now(),
        rootId,
        agent,
        history,
      });
    } catch (error) {
      logError('history-route', error);
      return jsonResponse({ ok: false, error: 'history_failed', message: cleanText(error?.message || error, 180) }, 500);
    }
  }

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: ROUTE,
    auth: 'required',
    resource: handleStateRequest,
  }));

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: '/api/kairo-ai/history',
    auth: 'required',
    resource: handleHistoryRequest,
  }));

  ctx.on('session/event', (session, event) => onSessionEvent(session, event));
  ctx.on('agent/status', (payload) => onAgentStatus(payload));
  ctx.on('subagent/start', (info) => { void onSubagentStart(info); });
  ctx.on('subagent/end', (info) => onSubagentEnd(info));

  // Gentle catalog warm-up. All failures remain local to the office observer.
  void syncCatalog(true).catch((error) => logError('catalog-boot', error));
}

// Export pure helpers for `node --test` style sanity checks without loading Harness.
export const __test = {
  cleanText, extractText, extractPlainText, stripAgentEnvelope, describeToolArgs, toolGroup,
  toolMeaning, buildHistory,
  normalizeUsage, usageFromEvent, usageModelOfEvent, applyUsageEvent, createUsageState, serializeUsage,
  isPeakAt, canonicalModelId, pricingMeta, PRICING_AS_OF,
};
