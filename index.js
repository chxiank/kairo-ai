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
  return { group, detail: cleanDetail, summary: shorten(cleanDetail, 76) };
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
    stats: { tools: 0, edits: 0, reads: 0, searches: 0, commands: 0, spawns: 0, messages: 0, web: 0 },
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

  async function hydrateNode(rec, node) {
    const query = getService(ctx, 'sessionQuery');
    if (!query || typeof query.readSession !== 'function') return;
    const log = await query.readSession(node.id);
    await ingestLog(rec, node, log, true);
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
          const detail = node.task || parent.pendingDelegate?.description || node.label || '';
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

    if (type === 'turn/start') {
      node.status = 'running';
      node.startedAt = node.startedAt || time;
      setCurrent(node, { kind: 'thinking' }, time);
    } else if (type === 'step/start') {
      if (node.status === 'idle') node.status = 'running';
      if (!node.current || node.current.kind !== 'tool') setCurrent(node, { kind: 'thinking' }, time);
    } else if (type === 'user/message') {
      const text = contentOfMessage(data);
      if (text) {
        if (!node.task) node.task = shorten(text, 420);
        if (node.isRoot) {
          node.status = 'running';
          setCurrent(node, { kind: 'reading', preview: shorten(text, 130) }, time);
        } else if (node.current?.kind === 'idle' || node.current?.kind === 'done' || node.current?.kind === 'error') {
          node.status = 'running';
          setCurrent(node, { kind: 'readingInbox', preview: shorten(text, 130) }, time);
        } else {
          setCurrent(node, { kind: 'readingInbox', preview: shorten(text, 130) }, time);
        }
      }
    } else if (type === 'assistant/message') {
      const text = contentOfMessage(data.message);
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
    node.calls.set(callId, { name, startedAt: time, group: spec.group });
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
      setCurrent(node, { kind: 'toolError', tool: toolName, preview: shorten(reason, 130) }, time);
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
      const detail = node.task || parent.pendingDelegate?.description || node.label || node.name || '';
      emitAssign(rec, node, detail);
      parent.pendingDelegate = null;
      touch(rec, node, Date.now());
      await hydrateNode(rec, node).catch((error) => logError('live-child-log', error));
      if (node.task) emitAssign(rec, node, node.task);
      await refreshEntries(rec);
      if (node.task) emitAssign(rec, node, node.task);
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
        preview: cur.preview || '',
        startedAt: cur.startedAt || null,
        updatedAt: cur.updatedAt || node.updatedAt,
      },
      stats: node.stats,
      createdAt: node.createdAt,
      updatedAt: node.updatedAt,
      startedAt: node.startedAt,
      endedAt: node.endedAt,
      colorIndex: node.colorIndex,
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

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: ROUTE,
    auth: 'required',
    resource: handleStateRequest,
  }));

  ctx.on('session/event', (session, event) => onSessionEvent(session, event));
  ctx.on('agent/status', (payload) => onAgentStatus(payload));
  ctx.on('subagent/start', (info) => { void onSubagentStart(info); });
  ctx.on('subagent/end', (info) => onSubagentEnd(info));

  // Gentle catalog warm-up. All failures remain local to the office observer.
  void syncCatalog(true).catch((error) => logError('catalog-boot', error));
}

// Export pure helpers for `node --test` style sanity checks without loading Harness.
export const __test = { cleanText, extractText, describeToolArgs, toolGroup };
