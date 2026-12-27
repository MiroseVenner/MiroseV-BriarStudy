//@name briar_study_navigator
//@display-name 장미서재·백합정원 내비게이터 v__VERSION__ by MiroseV
//@api 3.0
//@version __VERSION__
//@link https://github.com/MiroseVenner/MiroseV-BriarStudy MiroseV GitHub
//@link https://github.com/MiroseVenner/ MiroseV
//@description 수동 설치판용 단독 내비게이터 v__VERSION__ by MiroseV — Zero-Lag 2트랙 UI, 상시 플로팅/4분할 내비, 턴 표기(n/m)·3색 책갈피, 프로필 자동 액자 5종, 장기 채팅 가리기, 상태창·삽화 뒤 대사 마크다운 자동 보정 (올인원 플러그인과 동시 사용 금지)
// Author: MiroseV (Mirose Venner, The Gardener of the Poisoned Labyrinth)

(async () => {
  'use strict';

  const API = typeof Risuai !== 'undefined' ? Risuai : (typeof risuai !== 'undefined' ? risuai : null);
  if (!API) {
    console.error('[BriarNav] RisuAI Plugin API v3.0 not found.');
    return;
  }

  const VERSION = __VERSION_JSON__;
  const MENU_ID = 'briar-study-navigator-settings';
  const BTN_HAMBURGER_ID = `${MENU_ID}-bm-hamburger`;
  const BTN_CHAT_ID = `${MENU_ID}-bm-chat`;
  const BM_BTN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4V3z"/></svg>';
  const STORAGE_CFG = 'briarstudy.nav.config.v1';
  const STORAGE_BM = 'briarstudy.nav.bookmarks.v1';
  const FOLD_MIN = 2;
  const FOLD_MAX = 20;
  const PORTRAIT_MODES = ['auto', 'full', 'portrait', 'split', 'none'];
  const BM_COLORS = ['red', 'gray', 'navy'];
  const BM_NAV_VARS_CSS = __BM_NAV_VARS_CSS__;
  const REPO_URL = 'https://github.com/MiroseVenner/MiroseV-BriarStudy';
  const PROFILE_URL = 'https://github.com/MiroseVenner/';

  const copyTextReliable = async (text, existingEl = null) => {
    const str = String(text ?? '');
    try {
      if (typeof document !== 'undefined' && typeof document.execCommand === 'function') {
        if (existingEl && typeof existingEl.select === 'function') {
          existingEl.focus && existingEl.focus();
          existingEl.select();
          if (typeof existingEl.setSelectionRange === 'function') existingEl.setSelectionRange(0, str.length);
          if (document.execCommand('copy')) return true;
        }
        if (document.body) {
          const ta = document.createElement('textarea');
          ta.value = str;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.top = '-9999px';
          ta.style.left = '-9999px';
          document.body.appendChild(ta);
          ta.focus();
          ta.select();
          const ok = Boolean(document.execCommand('copy'));
          ta.remove();
          if (ok) return true;
        }
      }
    } catch {}
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(str);
        return true;
      }
    } catch {}
    return false;
  };

  const openExternalWithFallback = async (url, selectEl = null, label = '페이지') => {
    const targetUrl = String(url || '').trim();
    if (!targetUrl) return '열 수 있는 주소가 없습니다.';
    let opened = false;
    if (typeof API.openURL === 'function') {
      try {
        const r = await API.openURL(targetUrl);
        if (r !== false) opened = true;
      } catch {}
    }
    if (!opened && typeof window !== 'undefined' && typeof window.open === 'function') {
      try {
        const w = window.open(targetUrl, '_blank', 'noopener,noreferrer');
        if (w && !w.closed) opened = true;
      } catch {}
    }
    if (opened) return `${label}을(를) 새 창에서 열었습니다. 창이 보이지 않으면 [주소 복사]를 이용해 주세요.`;
    const copied = await copyTextReliable(targetUrl, selectEl);
    return copied
      ? `보안 정책상 새 창 열기가 차단되어 ${label} 주소를 클립보드에 자동 복사했습니다. 브라우저 주소창에 붙여넣어 열어 주세요.`
      : `새 창 열기와 자동 복사가 제한된 환경입니다. 아래 주소 칸을 길게 눌러 직접 복사해 주세요.`;
  };

  const clampFoldCount = (v) => {
    const n = Math.trunc(Number(v));
    if (!Number.isFinite(n)) return 6;
    return Math.min(FOLD_MAX, Math.max(FOLD_MIN, n));
  };

  const hash = (s) => {
    let h = 2166136261;
    const str = String(s || '');
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    return h >>> 0;
  };

  const cloneCfg = (c) => ({
    hostMode: c.hostMode,
    navMode: c.navMode,
    floatPos: c.floatPos,
    floatCollapsed: !!c.floatCollapsed,
    portraitMode: c.portraitMode,
    showTurns: !!c.showTurns,
    fixDivMarkdown: !!c.fixDivMarkdown,
    chatFoldEnabled: !!c.chatFoldEnabled,
    chatFoldCount: clampFoldCount(c.chatFoldCount),
  });

  let config = {
    hostMode: 'auto',
    navMode: 'floating',
    floatPos: 'right',
    floatCollapsed: false,
    portraitMode: 'auto',
    showTurns: true,
    fixDivMarkdown: true,
    chatFoldEnabled: false,
    chatFoldCount: 6,
  };

  try {
    const saved = await API.pluginStorage.getItem(STORAGE_CFG);
    if (saved && typeof saved === 'object') {
      if (['auto', 'risuai', 'pocketrisu'].includes(saved.hostMode)) config.hostMode = saved.hostMode;
      if (['floating', 'card', 'off'].includes(saved.navMode)) config.navMode = saved.navMode;
      if (['right', 'left', 'bottom'].includes(saved.floatPos)) config.floatPos = saved.floatPos;
      if (typeof saved.floatCollapsed === 'boolean') config.floatCollapsed = saved.floatCollapsed;
      if (PORTRAIT_MODES.includes(saved.portraitMode)) config.portraitMode = saved.portraitMode;
      if (typeof saved.showTurns === 'boolean') config.showTurns = saved.showTurns;
      if (typeof saved.fixDivMarkdown === 'boolean') config.fixDivMarkdown = saved.fixDivMarkdown;
      if (typeof saved.chatFoldEnabled === 'boolean') config.chatFoldEnabled = saved.chatFoldEnabled;
      if (saved.chatFoldCount !== undefined) config.chatFoldCount = clampFoldCount(saved.chatFoldCount);
    }
  } catch {}

  const saveConfig = async () => {
    try { await API.pluginStorage.setItem(STORAGE_CFG, config); } catch {}
  };

  let bookmarksStore = {};
  try {
    const bm = await API.pluginStorage.getItem(STORAGE_BM);
    if (bm && typeof bm === 'object') {
      for (const [k, v] of Object.entries(bm)) {
        if (k.startsWith('bm_') && v && typeof v === 'object') bookmarksStore[k] = v;
      }
    }
  } catch {}
  const saveBookmarksStore = async () => {
    try { await API.pluginStorage.setItem(STORAGE_BM, bookmarksStore); } catch {}
  };

  /* ============================================================================
   * 1. Post-HTML-Block Markdown Auto-Fixer
   * ============================================================================ */

  const MD_LARGE_DATA_URI_RE = /data:(?:image\/(?:png|jpeg|jpg|webp|gif|avif|bmp|x-icon|ico)|audio\/[a-z0-9.-]+|video\/[a-z0-9.-]+);base64,[A-Za-z0-9+/=]{128,}/gi;
  const MD_INLINE_TAGS = new Set([
    'span', 'a', 'b', 'i', 'u', 's', 'em', 'strong', 'mark', 'small', 'sub', 'sup',
    'br', 'wbr', 'code', 'q', 'font', 'ruby', 'rt', 'rp', 'abbr', 'cite', 'del',
    'ins', 'kbd', 'samp', 'var', 'time', 'label', 'input', 'button', 'select',
    'option', 'textarea', 'svg', 'path', 'g', 'circle', 'rect', 'line', 'polygon',
    'polyline', 'defs', 'lineargradient', 'radialgradient', 'stop', 'use', 'symbol',
    'clippath', 'mask',
  ]);
  const MD_VOID_MEDIA_TAGS = new Set(['img', 'hr', 'source', 'embed']);
  const MD_CUSTOM_MEDIA_TAGS = new Set([
    'nsfw', 'sfw', 'cg', 'illust', 'illustration', 'image', 'pic', 'picture',
    'bg', 'background', 'sprite', 'standing', 'scene', 'art', 'cutscene',
    'emotion', 'face', 'pose', 'place', 'audio', 'video',
  ]);
  const MD_MEDIA_ATTR_RE = /\b(?:src|img|image|file|asset|cg|url)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i;
  const MD_TOKEN_RE = /^[ \t]*(`{3,}|~{3,})[^\n]*\r?\n[\s\S]*?(?:\r?\n[ \t]*\1[ \t]*(?=\r?\n|$)|$)|<(style|script|pre|code|textarea)\b[^>]*>[\s\S]*?<\/\2\s*>|<!--[\s\S]*?-->|<(\/?)([a-zA-Z\uAC00-\uD7A3][\w:\uAC00-\uD7A3-]*)(?:"[^"]*"|'[^']*'|[^'"<>])*?(\/?)>/gim;
  const MD_STANDALONE_MEDIA_LINE_RE = /^[ \t]*(?:\{\{(?:img|inlay|inlayed|inlayeddata|asset|image|video|audio|raw)::[^}\r\n]+\}\}|!\[[^\]\r\n]*\]\([^)\r\n]+\)|⟬[^⟭\r\n]+⟭|<(?:img|nsfw|sfw|cg|illust|illustration|image|pic|picture|bg|background|sprite|standing|scene|art|cutscene|emotion|face|pose|place|audio|video)\b[^>]*\/?>|<[a-zA-Z\uAC00-\uD7A3][\w:\uAC00-\uD7A3-]*\b[^>]*\b(?:src|img|image|file|asset|cg|url)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)[^>]*\/?>|<(?:div|figure|picture|center|video|audio|place|nsfw|sfw|cg|illust|illustration|image|pic|bg|background|sprite|standing|scene|art|cutscene|status|info|card)\b[^>]*>[^\r\n]{0,800}?<\/(?:div|figure|picture|center|video|audio|place|nsfw|sfw|cg|illust|illustration|image|pic|bg|background|sprite|standing|scene|art|cutscene|status|info|card)>|\[(?:CG|IMG|이미지|일러스트|삽화|사진|배경|장면|스탠딩)[^\r\n\]]*\]|\[[^\]\r\n/:]{1,80}\]|(?:<\/(?:div|section|article|aside|details|figure|picture|center|table|form|place|status|info|card|nsfw|sfw|cg|illust|illustration|image|pic|bg|background|sprite|standing|scene|art|cutscene)>|\{\{\/(?:when|if)\}\}))[ \t]*$/i;
  const MD_INLINE_MEDIA_SAME_LINE_RE = /((?:\{\{(?:img|inlay|inlayed|inlayeddata|asset|image|video|audio|raw)::[^}\r\n]+\}\}|!\[[^\]\r\n]*\]\([^)\r\n]+\)))(?:[ \t]*)(?=["'“”‘’「」『』])/gi;
  const MD_CBS_CLOSE_END_RE = /\{\{\/(?:when|if)\}\}[ \t]*$/i;
  const MD_QUOTE_OR_PROSE_START_RE = /^["'“”‘’「」『』(\[*_~가-힣A-Za-z0-9]/;
  const MD_QUOTE_START_RE = /^["'“”‘’「」『』]/;
  const MD_FIX_CACHE_MAX = 64;
  const mdFixCache = new Map();

  const collectClosedTags = (text) => {
    const closed = new Set();
    if (!text.includes('</')) return closed;
    const re = /<\/([a-zA-Z\uAC00-\uD7A3][\w:\uAC00-\uD7A3-]*)\s*>/g;
    let m;
    while ((m = re.exec(text)) !== null) closed.add(m[1].toLowerCase());
    return closed;
  };

  const fixPostBlockMarkdown = (content) => {
    if (typeof content !== 'string' || !content) return content;
    if (
      !content.includes('<') &&
      !content.includes('{{') &&
      !content.includes('![') &&
      !content.includes('[') &&
      !content.includes('⟬')
    ) {
      return content;
    }
    const cacheable = content.length <= 180000;
    if (cacheable && mdFixCache.has(content)) {
      const hit = mdFixCache.get(content);
      mdFixCache.delete(content);
      mdFixCache.set(content, hit);
      return hit;
    }
    const slots = [];
    const work = content.includes('data:')
      ? content.replace(MD_LARGE_DATA_URI_RE, (w) => { const idx = slots.length; slots.push(w); return `\x06BS_DATA_${idx}\x07`; })
      : content;

    let pass1 = work;
    if (work.includes('<')) {
      const closedTags = collectClosedTags(work);
      let blockDepth = 0;
      let out = '';
      let cursor = 0;
      MD_TOKEN_RE.lastIndex = 0;
      let m;
      while ((m = MD_TOKEN_RE.exec(work)) !== null) {
        const idx = m.index;
        const tok = m[0];
        const end = idx + tok.length;
        if (idx > cursor) out += work.slice(cursor, idx);
        out += tok;
        cursor = end;
        const tagName = m[4];
        if (!tagName) continue;
        const tag = tagName.toLowerCase();
        if (MD_INLINE_TAGS.has(tag)) continue;
        const isClose = m[3] === '/';
        const isSelfClose = m[5] === '/' || MD_VOID_MEDIA_TAGS.has(tag);
        const isUnclosedCustom = !isClose && !isSelfClose && !closedTags.has(tag);
        if (!isClose && !isSelfClose && !isUnclosedCustom) { blockDepth += 1; continue; }
        if (isClose && blockDepth > 0) blockDepth -= 1;
        const isMediaVoid = isSelfClose || (isUnclosedCustom && (MD_CUSTOM_MEDIA_TAGS.has(tag) || MD_MEDIA_ATTR_RE.test(tok)));
        if (!isClose && !isMediaVoid) continue;
        const rest = work.slice(cursor);
        const nlMatch = rest.match(/^([ \t]*(?:<br\s*\/?>[ \t]*)*)(\r?\n)(?![ \t]*\r?\n)/i);
        if (nlMatch) {
          const trimmedNext = rest.slice(nlMatch[0].length).replace(/^[ \t]+/, '');
          const isUnbalanced = isClose && tag === 'div' && blockDepth > 0 && MD_QUOTE_START_RE.test(trimmedNext);
          if ((blockDepth === 0 || isUnbalanced) && trimmedNext && !trimmedNext.startsWith('<') && !/^(`{3,}|~{3,})/.test(trimmedNext)) {
            out += nlMatch[1] + nlMatch[2] + '\n';
            cursor += nlMatch[0].length;
            MD_TOKEN_RE.lastIndex = cursor;
            if (isUnbalanced) blockDepth = 0;
          }
        } else if (blockDepth === 0 && (isClose || isMediaVoid)) {
          const sameLine = rest.match(/^([ \t]*)([^\s<])/);
          if (sameLine && MD_QUOTE_OR_PROSE_START_RE.test(sameLine[2])) {
            out += '\n\n';
            cursor += sameLine[1].length;
            MD_TOKEN_RE.lastIndex = cursor;
          }
        }
      }
      if (cursor < work.length) out += work.slice(cursor);
      pass1 = out;
    }

    pass1 = pass1.replace(MD_INLINE_MEDIA_SAME_LINE_RE, '$1\n\n');
    const lines = pass1.split('\n');
    let pass2 = pass1;
    if (lines.length >= 2) {
      const closedTags = collectClosedTags(pass1);
      let inFence = null;
      let inCnuiPost = false;
      let blockDepth = 0;
      const out = [];
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const rawLine = line.endsWith('\r') ? line.slice(0, -1) : line;
        const trimmed = rawLine.trim();
        out.push(line);
        const fenceM = trimmed.match(/^(`{3,}|~{3,})/);
        if (fenceM) {
          if (!inFence) inFence = fenceM[1][0];
          else if (inFence === fenceM[1][0]) inFence = null;
          continue;
        }
        if (inFence) continue;
        if (/\[[^\]\r\n]*게시글\s*:/.test(trimmed)) inCnuiPost = true;
        if (/\[\/게시글\]/.test(trimmed)) { inCnuiPost = false; continue; }
        if (inCnuiPost) continue;
        const tagRe = /<(\/?)([a-zA-Z\uAC00-\uD7A3][\w:\uAC00-\uD7A3-]*)(?:"[^"]*"|'[^']*'|[^'"<>])*?(\/?)>/g;
        let tm;
        while ((tm = tagRe.exec(rawLine)) !== null) {
          const t = tm[2].toLowerCase();
          if (MD_INLINE_TAGS.has(t) || MD_VOID_MEDIA_TAGS.has(t) || tm[3] === '/') continue;
          if (tm[1] === '/') blockDepth = Math.max(0, blockDepth - 1);
          else if (closedTags.has(t)) blockDepth += 1;
        }
        if (blockDepth > 0) continue;
        const isMediaLine = rawLine.length <= 1200 && MD_STANDALONE_MEDIA_LINE_RE.test(rawLine);
        if (!isMediaLine && !MD_CBS_CLOSE_END_RE.test(rawLine)) continue;
        if (trimmed.startsWith('[') && ((trimmed.includes('|') && trimmed.includes(':')) || trimmed.endsWith(':]'))) continue;
        let j = i + 1;
        while (j < lines.length && (lines[j].endsWith('\r') ? lines[j].slice(0, -1) : lines[j]).trim() === '') j += 1;
        if (j >= lines.length) continue;
        const nextTrim = (lines[j].endsWith('\r') ? lines[j].slice(0, -1) : lines[j]).trim();
        if (nextTrim.startsWith('<') || nextTrim.startsWith('[') || nextTrim.startsWith('{{') || nextTrim.startsWith('![') || /^(`{3,}|~{3,})/.test(nextTrim)) continue;
        if (MD_QUOTE_OR_PROSE_START_RE.test(nextTrim)) {
          out.push('');
          out.push('<!--bs-->');
          out.push('');
          i = j - 1;
        }
      }
      pass2 = out.join('\n');
    }
    const finalOut = slots.length ? pass2.replace(/\x06BS_DATA_(\d+)\x07/g, (_, idx) => slots[Number(idx)] ?? '') : pass2;
    if (cacheable) {
      if (mdFixCache.size >= MD_FIX_CACHE_MAX) {
        const oldest = mdFixCache.keys().next().value;
        if (oldest !== undefined) mdFixCache.delete(oldest);
      }
      mdFixCache.set(content, finalOut);
    }
    return finalOut;
  };

  /* ============================================================================
   * 2. Zero-Lag Unified Runtime
   * ============================================================================ */

  const ATTR_ID = 'x-bs-nav-id';
  const ATTR_DONE = 'x-bs-nav-done';
  const NAV_BUTTONS = [
    { action: 'first', icon: '⤒', label: '처음', cls: 'bs-nav-btn bs-nav-first' },
    { action: 'prev',  icon: '↑', label: '이전', cls: 'bs-nav-btn bs-nav-prev' },
    { action: 'next',  icon: '↓', label: '다음', cls: 'bs-nav-btn bs-nav-next' },
    { action: 'last',  icon: '⤓', label: '끝',   cls: 'bs-nav-btn bs-nav-last' },
  ];

  let unloaded = false;
  let isSettingsModalOpen = false;
  let rootDoc = null;
  let uidSeq = 0;
  let bodyObs = null;
  let scrObs = null;
  let chatObs = null;
  let taObs = null;
  let pollTimer = null;
  let debounceTimer = null;
  let queue = Promise.resolve();
  let lastSig = '';
  let lastChatCoord = '';
  let lastPrefoldAttr = null;
  let pendingJump = null;
  let preserveFoldOnNextCoord = false;
  let pendingSettingsCloseObs = null;
  let lastFloatSig = '';
  let cachedReversed = null;
  let cachedRoomKey = 'default';
  let cachedRoomMeta = { charId: '', charName: '', sessionId: '', sessionName: '', charIdx: -1, chatIdx: -1 };
  let foldExtraShown = 0;
  let foldShowAll = false;
  const portraitCache = new Map();

  const enqueue = (fn) => { const p = queue.then(fn, fn); queue = p.catch(() => {}); return p; };
  const unwrap = async (s) => !s ? [] : Array.isArray(s) ? s : typeof API.unwarpSafeArray === 'function' ? ((await API.unwarpSafeArray(s)) || []) : typeof API.unwrapSafeArray === 'function' ? ((await API.unwrapSafeArray(s)) || []) : [];
  const ensureDoc = async () => { if (!rootDoc) { try { rootDoc = await API.getRootDocument(); } catch { rootDoc = null; } } return rootDoc; };
  const setStyle = async (el, css) => { if (!el) return; if (typeof el.setStyleAttribute === 'function') await el.setStyleAttribute(css); else if (typeof el.setStyle === 'function') await el.setStyle(css); };

  const getSortedCards = async () => {
    const doc = await ensureDoc();
    if (!doc) return [];
    const cards = await unwrap(await doc.querySelectorAll('.briar-study'));
    const res = await Promise.all(cards.map(async (el) => {
      try {
        const [r, uid, f1, f2] = await Promise.all([el.getBoundingClientRect(), el.getAttribute(ATTR_ID), el.getAttribute('x-bs-folded'), el.getAttribute('x-bs-card-folded')]);
        if (f1 === '1' || f2 === '1' || !r || r.height <= 0) return null;
        return { el, top: r.top, bottom: r.bottom, uid };
      } catch { return null; }
    }));
    return res.filter(Boolean).sort((a, b) => a.top - b.top);
  };

  const getViewRect = async () => {
    const doc = await ensureDoc();
    if (!doc) return { top: 0, bottom: 800 };
    try {
      const scr = await doc.querySelector('.default-chat-screen');
      if (scr) {
        const r = await scr.getBoundingClientRect();
        if (r && typeof r.top === 'number' && r.height > 0) return { top: Math.max(0, r.top), bottom: r.bottom };
      }
    } catch {}
    return { top: 0, bottom: 800 };
  };

  const navigateFloating = async (action) => {
    const items = await getSortedCards();
    if (!items.length) return;
    const view = await getViewRect();
    const threshold = 30;
    let activeIdx = items.findIndex((x) => x.bottom > view.top + threshold);
    if (activeIdx < 0) activeIdx = items.length - 1;
    let target = items[0].el;
    let block = 'start';
    if (action === 'last') { target = items[items.length - 1].el; block = 'end'; }
    else if (action === 'prev') {
      target = items[activeIdx].top < view.top - threshold ? items[activeIdx].el : items[Math.max(0, activeIdx - 1)].el;
    } else if (action === 'next') {
      if (items[activeIdx].bottom > view.bottom + threshold) { target = items[activeIdx].el; block = 'end'; }
      else if (activeIdx < items.length - 1) { target = items[activeIdx + 1].el; block = 'start'; }
      else { target = items[items.length - 1].el; block = 'end'; }
    }
    await target.scrollIntoView({ behavior: 'smooth', block });
  };

  const isChatListReversed = async (cards) => {
    if (!cards || !cards.length) return null;
    try {
      let cur = cards[0];
      for (let i = 0; i < 8 && cur && typeof cur.getParent === 'function'; i++) {
        cur = await cur.getParent();
        if (cur && typeof cur.matches === 'function' && (await cur.matches('.flex-col-reverse'))) return true;
      }
    } catch {}
    try {
      const vis = [];
      for (const c of cards) {
        const f1 = await c.getAttribute('x-bs-folded');
        if (f1 === '1') continue;
        const r = await c.getBoundingClientRect();
        if (r && r.height > 0) vis.push(r.top);
        if (vis.length >= 6) break;
      }
      if (vis.length >= 2) return vis[0] > vis[vis.length - 1];
    } catch {}
    return cards.length >= 2 ? false : null;
  };

  const scrollToTurnCard = async (doc, targetTurn, behavior = 'smooth') => {
    const tNum = Number(targetTurn);
    if (!doc || !Number.isFinite(tNum) || tNum < 1) return false;
    const findCard = async () => {
      let el = await doc.querySelector(`.briar-study[x-bs-turn-n="${tNum}"]`);
      if (el) return el;
      const all = await unwrap(await doc.querySelectorAll('.briar-study'));
      if (!all.length || tNum > all.length) return null;
      return cachedReversed === true ? all[all.length - tNum] : all[tNum - 1];
    };
    let target = await findCard();
    if (!target) return false;
    const [f1, f2] = await Promise.all([target.getAttribute('x-bs-folded'), target.getAttribute('x-bs-card-folded')]);
    if (f1 === '1' || f2 === '1') {
      foldShowAll = true;
      await runSync(true);
      target = (await findCard()) || target;
    }
    try { await target.scrollIntoView({ behavior, block: 'start' }); return true; } catch { return false; }
  };

  const jumpToBookmark = async (color) => {
    const turnN = bookmarksStore[cachedRoomKey] && Number(bookmarksStore[cachedRoomKey][color]);
    if (!turnN) return;
    const doc = await ensureDoc();
    if (!doc) return;
    await scrollToTurnCard(doc, turnN);
  };

  const portraitInflight = new Map();
  const cachePortrait = (src, val) => {
    if (portraitCache.size >= 256 && !portraitCache.has(src)) {
      const oldest = portraitCache.keys().next().value;
      if (oldest !== undefined) portraitCache.delete(oldest);
    }
    portraitCache.set(src, val);
  };

  const probeAspect = (src) => {
    if (!src || typeof Image === 'undefined') return Promise.resolve(null);
    if (portraitCache.has(src)) return Promise.resolve(portraitCache.get(src));
    if (src.startsWith('/')) {
      cachePortrait(src, null);
      return Promise.resolve(null);
    }
    if (portraitInflight.has(src)) return portraitInflight.get(src);
    const p = new Promise((resolve) => {
      let doneFlag = false;
      const finish = (v) => {
        if (doneFlag) return;
        doneFlag = true;
        portraitInflight.delete(src);
        cachePortrait(src, v);
        resolve(v);
      };
      const t = setTimeout(() => finish(null), 400);
      try {
        const im = new Image();
        im.onload = () => { clearTimeout(t); finish(im.naturalWidth > 0 && im.naturalHeight > 0 ? im.naturalWidth / im.naturalHeight : null); };
        im.onerror = () => { clearTimeout(t); finish(null); };
        im.src = src;
      } catch { clearTimeout(t); finish(null); }
    });
    portraitInflight.set(src, p);
    return p;
  };

  const syncPortrait = async (card) => {
    const mode = config.portraitMode || 'auto';
    if ((await card.getAttribute('x-bs-pf-sig')) === mode) return;
    if (mode !== 'auto') {
      await card.setAttribute('x-bs-pframe', mode);
      await card.setAttribute('x-bs-pf-sig', mode);
      return;
    }
    let src = '';
    const imgEl = await card.querySelector('.full-image-frame img');
    if (imgEl) src = String((await imgEl.getAttribute('src')) || '');
    const ratio = src ? await probeAspect(src) : null;
    await card.setAttribute('x-bs-pframe', ratio !== null && ratio >= 1.15 ? 'full' : 'portrait');
    await card.setAttribute('x-bs-pf-sig', mode);
  };

  const cleanMetaText = (raw, maxLen = 80) => String(raw || '').replace(/\s+/g, ' ').trim().slice(0, maxLen);
  const readSafeText = async (el) => {
    if (!el) return '';
    try {
      if (typeof el.textContent === 'function') return String((await el.textContent()) || '');
      if (typeof el.innerText === 'function') return String((await el.innerText()) || '');
      if (typeof el.getTextContent === 'function') return String((await el.getTextContent()) || '');
    } catch {}
    return '';
  };
  const readActiveIndices = async () => {
    let charIdx = -1;
    let chatIdx = -1;
    try {
      if (typeof API.getCurrentCharacterIndex === 'function') {
        const ci = Number(await API.getCurrentCharacterIndex());
        if (Number.isFinite(ci) && ci >= 0) charIdx = ci;
      }
      if (charIdx >= 0 && typeof API.getCurrentChatIndex === 'function') {
        const pi = Number(await API.getCurrentChatIndex());
        if (Number.isFinite(pi) && pi >= 0) chatIdx = pi;
      }
    } catch {}
    return { charIdx, chatIdx };
  };
  const hasAnyBm = (e) => !!(e && typeof e === 'object' && BM_COLORS.some((c) => Number(e[c]) >= 1));
  const escHtml = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const makeSessionKey = (m) => {
    const cid = String(m?.charId || '').trim();
    const cname = cleanMetaText(m?.charName || '', 64);
    const cIdx = Number.isFinite(Number(m?.charIdx)) && Number(m.charIdx) >= 0 ? `ci${Number(m.charIdx)}` : '';
    const cTok = cid || cname || cIdx || 'char';
    const sid = String(m?.sessionId || '').trim();
    const sn = cleanMetaText(m?.sessionName || '', 80);
    const sIdx = Number.isFinite(Number(m?.chatIdx)) && Number(m.chatIdx) >= 0 ? `pi${Number(m.chatIdx)}` : '';
    const sTok = sid || (sn ? (sIdx ? `${sn}#${sIdx}` : sn) : sIdx) || 'default';
    return `bm_${hash(`${cTok}||${sTok}`)}`;
  };

  const resolveDomRoom = async (doc, firstChrono, charIdx = -1, chatIdx = -1) => {
    let charName = '';
    try {
      let nm = await doc.querySelector('.briar-study.role-char .profile-name');
      if (!nm && firstChrono) nm = await firstChrono.querySelector('.profile-name');
      if (nm) charName = cleanMetaText(await readSafeText(nm), 64);
    } catch {}
    let domSessionIdx = '';
    let domSessionName = '';
    try {
      const sc = await doc.querySelector('.setting-area [data-risu-chat-idx].bg-selected');
      if (sc) {
        domSessionIdx = String((await sc.getAttribute('data-risu-chat-idx')) || '').trim();
        domSessionName = cleanMetaText(await readSafeText(sc), 80);
      }
    } catch {}
    const effChatIdx = chatIdx >= 0
      ? chatIdx
      : (domSessionIdx !== '' && Number.isFinite(Number(domSessionIdx)) ? Number(domSessionIdx) : -1);
    if (!charName && charIdx >= 0 && cachedRoomMeta.charIdx === charIdx && cachedRoomMeta.charName) {
      charName = cachedRoomMeta.charName;
    }
    if (!charName && charIdx < 0) {
      cachedRoomKey = 'default';
      cachedRoomMeta = { charId: '', charName: '', sessionId: '', sessionName: '', charIdx: -1, chatIdx: -1 };
      return;
    }
    const entries = Object.entries(bookmarksStore || {});
    const isSameChar = (e) => {
      if (!e || typeof e !== 'object') return false;
      if (charName && e.charName) return cleanMetaText(e.charName, 64) === charName;
      if (charIdx >= 0 && Number.isFinite(Number(e.charIdx)) && Number(e.charIdx) >= 0) return Number(e.charIdx) === charIdx;
      return false;
    };
    let matchedKey = '';
    if (effChatIdx >= 0 || domSessionName) {
      if (effChatIdx >= 0) {
        for (const [k, e] of entries) {
          if (!isSameChar(e)) continue;
          const eIdx = Number.isFinite(Number(e.chatIdx)) && Number(e.chatIdx) >= 0 ? Number(e.chatIdx) : -1;
          if (eIdx === effChatIdx) {
            if (domSessionName && e.sessionName && cleanMetaText(e.sessionName, 80) !== domSessionName) continue;
            matchedKey = k; break;
          }
        }
      }
      if (!matchedKey && domSessionName) {
        for (const [k, e] of entries) {
          if (!isSameChar(e)) continue;
          if (e.sessionName && cleanMetaText(e.sessionName, 80) === domSessionName) { matchedKey = k; break; }
        }
      }
      if (!matchedKey) {
        matchedKey = makeSessionKey({
          charName,
          charIdx,
          sessionName: domSessionName || (effChatIdx >= 0 ? `채팅 #${effChatIdx + 1}` : ''),
          chatIdx: effChatIdx,
        });
      }
      const ex = bookmarksStore[matchedKey] || {};
      const sameCachedChar = (charName && cachedRoomMeta.charName === charName) || (charIdx >= 0 && cachedRoomMeta.charIdx === charIdx);
      cachedRoomKey = matchedKey;
      cachedRoomMeta = {
        charId: ex.charId || (sameCachedChar ? cachedRoomMeta.charId : ''),
        charName: charName || ex.charName || '',
        sessionId: ex.sessionId || '',
        sessionName: domSessionName || ex.sessionName || (effChatIdx >= 0 ? `채팅 #${effChatIdx + 1}` : ''),
        charIdx,
        chatIdx: effChatIdx,
      };
      return;
    }
    let bestKey = '';
    let bestTs = -1;
    for (const [k, e] of entries) {
      if (!hasAnyBm(e) || !isSameChar(e)) continue;
      if (Number(e.updatedAt || 0) >= bestTs) { bestTs = Number(e.updatedAt || 0); bestKey = k; }
    }
    if (!bestKey) bestKey = makeSessionKey({ charName, charIdx, chatIdx: -1 });
    const ex = bookmarksStore[bestKey] || {};
    cachedRoomKey = bestKey;
    cachedRoomMeta = {
      charId: ex.charId || '',
      charName: charName || ex.charName || '',
      sessionId: ex.sessionId || '',
      sessionName: ex.sessionName || '',
      charIdx,
      chatIdx: -1,
    };
  };

  const captureMetaOnClick = async () => {
    const { charIdx, chatIdx } = await readActiveIndices();
    const sameCached = charIdx < 0 || cachedRoomMeta.charIdx === charIdx;
    let charId = sameCached ? (cachedRoomMeta.charId || '') : '';
    let charName = sameCached ? (cachedRoomMeta.charName || '') : '';
    let sessionId = '';
    let sessionName = '';
    let pageIdx = chatIdx >= 0 ? chatIdx : 0;
    try {
      if (typeof API.getCharacter === 'function') {
        const ch = await API.getCharacter();
        if (ch && typeof ch === 'object') {
          if (ch.name) charName = cleanMetaText(ch.name, 64);
          if (ch.chaId || ch.id) charId = String(ch.chaId || ch.id).trim();
          if (Number.isFinite(Number(ch.chatPage)) && Number(ch.chatPage) >= 0) pageIdx = Number(ch.chatPage);
          const chat = Array.isArray(ch.chats) ? ch.chats[pageIdx] : null;
          if (chat && typeof chat === 'object') {
            sessionId = String(chat.id || '').trim();
            sessionName = cleanMetaText(chat.name || `채팅 #${pageIdx + 1}`, 80);
          }
        }
      }
    } catch {}
    if (!charName) charName = '이름 없는 캐릭터';
    if (!sessionName) sessionName = `채팅 #${pageIdx + 1}`;
    return { charId, charName, sessionId, sessionName, charIdx, chatIdx: pageIdx };
  };

  const toggleBm = async (doc, turnN, color) => {
    const meta = await captureMetaOnClick();
    const targetKey = makeSessionKey(meta);
    const base = (bookmarksStore[targetKey] && typeof bookmarksStore[targetKey] === 'object')
      ? { ...bookmarksStore[targetKey] }
      : {};
    const bm = { ...base, ...meta, updatedAt: Date.now() };
    const wasSame = color !== 'clear' && Number(bm[color]) === turnN;
    for (const c of BM_COLORS) if (Number(bm[c]) === turnN) delete bm[c];
    if (color !== 'clear' && !wasSame) bm[color] = turnN;
    if (hasAnyBm(bm)) bookmarksStore[targetKey] = bm;
    else delete bookmarksStore[targetKey];
    cachedRoomKey = targetKey;
    cachedRoomMeta = meta;
    await saveBookmarksStore();
    for (const p of await unwrap(await doc.querySelectorAll('[x-bs-bm-pop]'))) await p.remove();
    await runSync(true);
  };

  const disconnectPendingSettingsObs = async () => {
    if (pendingSettingsCloseObs) {
      try { await pendingSettingsCloseObs.disconnect(); } catch {}
      pendingSettingsCloseObs = null;
    }
  };

  const watchHostSettingsClose = async (doc) => {
    await disconnectPendingSettingsObs();
    if (!doc || typeof API.createMutationObserver !== 'function') return;
    try {
      const rsEl = await doc.querySelector('.rs-setting-cont');
      if (!rsEl || typeof rsEl.getParent !== 'function') return;
      const rsParent = await rsEl.getParent();
      if (!rsParent) return;
      pendingSettingsCloseObs = await API.createMutationObserver(() => {
        if (unloaded || isSettingsModalOpen || !pendingJump) return;
        setTimeout(() => { tryFulfillPendingJump().catch(() => {}); }, 30);
      });
      await pendingSettingsCloseObs.observe(rsParent, { childList: true });
    } catch {}
  };

  const removeJumpBanner = async (doc) => {
    await disconnectPendingSettingsObs();
    if (!doc) return;
    try {
      for (const el of await unwrap(await doc.querySelectorAll('[x-bs-jump-banner="1"]'))) await el.remove();
    } catch {}
  };

  const mountJumpBanner = async (doc, jump, mode = 'wait-char') => {
    if (!doc || !jump) return;
    try {
      for (const el of await unwrap(await doc.querySelectorAll('[x-bs-jump-banner="1"]'))) await el.remove();
    } catch {}
    const body = await doc.querySelector('body');
    if (!body) return;
    const bar = await doc.createElement('div');
    await bar.setAttribute('x-bs-jump-banner', '1');
    await bar.setAttribute('x-bs-jump-mode', mode);
    await setStyle(bar, 'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:10px;max-width:min(92vw,560px);padding:9px 12px 9px 14px;border-radius:12px;background:#171e1b;border:1.5px solid rgba(158,139,105,0.65);color:#f1dbcc;box-shadow:0 4px 10px rgba(0,0,0,0.42);font-family:-apple-system,BlinkMacSystemFont,"Pretendard","Noto Sans KR",sans-serif;font-size:12.5px;line-height:1.45;');
    const msg = await doc.createElement('span');
    await msg.setAttribute('x-bs-jump-msg', '1');
    await setStyle(msg, 'flex:1;min-width:0;word-break:keep-all;');
    const txt = mode === 'wait-close'
      ? `✦ [${jump.sessionName}] ${jump.turn}턴으로 이동 준비 완료 — RisuAI 설정창(← / ✕)을 닫으면 바로 이동해 있습니다.`
      : `✦ 좌측 캐릭터 목록에서 [${jump.charName}]을(를) 클릭하면 [${jump.sessionName}] ${jump.turn}턴으로 바로 이동합니다.`;
    await msg.setTextContent(txt);
    await bar.appendChild(msg);
    const cancelBtn = await doc.createElement('button');
    await cancelBtn.setAttribute('x-bs-jump-cancel', '1');
    await setStyle(cancelBtn, 'flex:none;padding:4px 9px;border-radius:7px;border:1px solid rgba(158,139,105,0.55);background:transparent;color:#cfa058;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;touch-action:manipulation;');
    await cancelBtn.setTextContent('취소');
    await cancelBtn.addEventListener('click', async () => { pendingJump = null; await removeJumpBanner(doc); });
    await bar.appendChild(cancelBtn);
    await body.appendChild(bar);
  };

  const isEntryMatchingChar = (ch, charIdx, entry) => {
    if (!ch || !entry) return false;
    const chId = String(ch.chaId || ch.id || '').trim();
    if (entry.charId && chId) return chId === String(entry.charId).trim();
    const chName = cleanMetaText(ch.name || '', 64);
    if (entry.charName && chName) return chName === cleanMetaText(entry.charName, 64);
    if (Number.isFinite(Number(entry.charIdx)) && Number(entry.charIdx) >= 0 && charIdx >= 0) return Number(entry.charIdx) === charIdx;
    return false;
  };

  const findTargetChatIndex = (ch, entry) => {
    const chats = Array.isArray(ch?.chats) ? ch.chats : [];
    if (!chats.length || !entry) return -1;
    const eSid = String(entry.sessionId || '').trim();
    if (eSid) {
      const byId = chats.findIndex((c) => c && String(c.id || '').trim() === eSid);
      if (byId >= 0) return byId;
    }
    const eName = cleanMetaText(entry.sessionName || '', 80);
    const eIdx = Number.isFinite(Number(entry.chatIdx)) && Number(entry.chatIdx) >= 0 ? Number(entry.chatIdx) : -1;
    if (eIdx >= 0 && eIdx < chats.length) {
      const cName = cleanMetaText(chats[eIdx]?.name || '', 80);
      if (!eName || !cName || cName === eName) return eIdx;
    }
    if (eName) {
      const byName = chats.findIndex((c) => c && cleanMetaText(c.name || '', 80) === eName);
      if (byName >= 0) return byName;
    }
    return eIdx >= 0 && eIdx < chats.length ? eIdx : -1;
  };

  const switchChatPageInBg = async (ch, targetPage) => {
    const curPage = Number.isFinite(Number(ch?.chatPage)) ? Number(ch.chatPage) : -1;
    if (targetPage >= 0 && targetPage !== curPage && typeof API.setCharacter === 'function') {
      try {
        if (typeof API.requestPluginPermission === 'function') {
          try { await API.requestPluginPermission('dbWrite'); } catch {}
        }
        await API.setCharacter({ ...ch, chatPage: targetPage });
        for (let i = 0; i < 16; i++) {
          await new Promise((r) => setTimeout(r, 60));
          const { chatIdx } = await readActiveIndices();
          if (chatIdx === targetPage) break;
        }
      } catch {}
    }
  };

  const navigateToSavedBm = async (sessionKey, color, closeModalFn) => {
    const entry = bookmarksStore?.[sessionKey];
    const targetTurn = Number(entry?.[color]);
    if (!entry || !Number.isFinite(targetTurn) || targetTurn < 1) return;
    if (typeof closeModalFn === 'function') await closeModalFn();
    const jump = {
      sessionKey, color, turn: targetTurn,
      charId: String(entry.charId || '').trim(),
      charName: cleanMetaText(entry.charName || '캐릭터', 64),
      charIdx: Number.isFinite(Number(entry.charIdx)) ? Number(entry.charIdx) : -1,
      sessionId: String(entry.sessionId || '').trim(),
      sessionName: cleanMetaText(entry.sessionName || '채팅 세션', 80),
      chatIdx: Number.isFinite(Number(entry.chatIdx)) ? Number(entry.chatIdx) : -1,
      expiresAt: Date.now() + 120000,
    };
    pendingJump = jump;
    const doc = await ensureDoc();
    const { charIdx } = await readActiveIndices();
    let ch = null;
    if (charIdx >= 0 && typeof API.getCharacter === 'function') {
      try { ch = await API.getCharacter(); } catch {}
    }
    if (ch && isEntryMatchingChar(ch, charIdx, jump)) {
      const targetPage = findTargetChatIndex(ch, jump);
      if (config.chatFoldEnabled) { foldShowAll = true; preserveFoldOnNextCoord = true; }
      await switchChatPageInBg(ch, targetPage);
      const rsOpen = !!(doc && (await doc.querySelector('.rs-setting-cont')));
      if (!rsOpen) { await tryFulfillPendingJump(); return; }
      await mountJumpBanner(doc, jump, 'wait-close');
      await watchHostSettingsClose(doc);
      return;
    }
    await mountJumpBanner(doc, jump, 'wait-char');
    await watchHostSettingsClose(doc);
  };

  let fulfillingJump = false;
  const tryFulfillPendingJump = async () => {
    if (!pendingJump || fulfillingJump || unloaded || isSettingsModalOpen) return;
    const doc = await ensureDoc();
    if (!doc) return;
    if (Date.now() > pendingJump.expiresAt) {
      pendingJump = null;
      await removeJumpBanner(doc);
      return;
    }
    if (await doc.querySelector('.rs-setting-cont')) return;
    await disconnectPendingSettingsObs();
    attachWatchers().catch(() => {});
    const { charIdx } = await readActiveIndices();
    if (charIdx < 0 || typeof API.getCharacter !== 'function') return;
    fulfillingJump = true;
    try {
      const ch = await API.getCharacter();
      if (!pendingJump || !isEntryMatchingChar(ch, charIdx, pendingJump)) return;
      const jump = pendingJump;
      pendingJump = null;
      await removeJumpBanner(doc);
      const targetPage = findTargetChatIndex(ch, jump);
      if (config.chatFoldEnabled) { foldShowAll = true; preserveFoldOnNextCoord = true; }
      await switchChatPageInBg(ch, targetPage);
      for (let i = 0; i < 20; i++) {
        if (await doc.querySelector('.briar-study')) break;
        await new Promise((r) => setTimeout(r, 60));
      }
      lastSig = '';
      await runSync(true);
      await scrollToTurnCard(doc, jump.turn, 'auto');
      await new Promise((r) => setTimeout(r, 160));
      await runSync(false);
      await scrollToTurnCard(doc, jump.turn, 'auto');
    } catch {} finally { fulfillingJump = false; }
  };

  const syncBodyPrefoldAttr = async (doc, clear = false) => {
    if (!doc) return;
    const want = (!clear && config.chatFoldEnabled) ? String(clampFoldCount(config.chatFoldCount)) : '0';
    if (want === lastPrefoldAttr) return;
    try {
      const body = await doc.querySelector('body');
      if (body) {
        await body.setAttribute('x-bs-prefold', want);
        lastPrefoldAttr = want;
      }
    } catch {}
  };

  const syncChatBodyFoldManaged = async (doc, managed) => {
    if (!doc) return;
    const want = managed ? '1' : '0';
    try {
      const cb = await doc.querySelector('.default-chat-screen > .flex-col-reverse');
      if (cb && (await cb.getAttribute('x-bs-fold-managed')) !== want) {
        await cb.setAttribute('x-bs-fold-managed', want);
      }
    } catch {}
  };

  const runChunked = async (total, chunkSize, fn) => {
    for (let base = 0; base < total; base += chunkSize) {
      if (unloaded || isSettingsModalOpen) return false;
      const end = Math.min(total, base + chunkSize);
      const tasks = [];
      for (let i = base; i < end; i++) tasks.push(fn(i));
      await Promise.all(tasks);
    }
    return true;
  };

  const resolveFoldTarget = async (card) => {
    try {
      if (!card || typeof card.getParent !== 'function') return card;
      const p1 = await card.getParent();
      if (!p1 || typeof p1.matches !== 'function') return card;
      if (await p1.matches('.chat-message-container')) return p1;
      if (await p1.matches('.risu-chat')) {
        if (typeof p1.getParent === 'function') {
          const p2 = await p1.getParent();
          if (p2 && typeof p2.matches === 'function' && (await p2.matches('.chat-message-container'))) return p2;
        }
        if (!(await p1.matches('.flex-col-reverse'))) {
          const inner = await unwrap(await p1.querySelectorAll('.briar-study'));
          if (inner.length <= 1) return p1;
        }
      }
    } catch {}
    return card;
  };

  const setFoldState = async (target, card, fold) => {
    const want = fold ? '1' : '0';
    if ((await target.getAttribute('x-bs-folded')) !== want) {
      await target.setAttribute('x-bs-folded', want);
      if (typeof target.setStyle === 'function') await target.setStyle('display', fold ? 'none' : '');
    }
    if (card && card !== target && (await card.getAttribute('x-bs-card-folded')) !== want) {
      await card.setAttribute('x-bs-card-folded', want);
    }
  };

  const syncImpl = async (force = false) => {
    if (unloaded || isSettingsModalOpen) return;
    const doc = await ensureDoc();
    if (!doc) return;
    if (await doc.querySelector('.rs-setting-cont, .fixed.inset-0.z-50, .absolute.inset-0.z-40, .fixed.top-0.left-0.w-full.h-full.z-30.justify-center, [role="dialog"][aria-modal="true"], [x-omni-vn]')) {
      for (const f of await unwrap(await doc.querySelectorAll('[x-bs-float-nav]'))) {
        await f.setAttribute('x-bs-float-hidden', '1');
        await setStyle(f, 'display:none;pointer-events:none;');
      }
      return;
    }
    await syncBodyPrefoldAttr(doc, false);
    const { charIdx, chatIdx } = await readActiveIndices();
    const chatCoord = `${charIdx}:${chatIdx}`;
    if (chatCoord !== lastChatCoord) {
      lastChatCoord = chatCoord;
      cachedReversed = null;
      cachedRoomKey = 'default';
      cachedRoomMeta = { charId: '', charName: '', sessionId: '', sessionName: '', charIdx, chatIdx };
      if (preserveFoldOnNextCoord) { preserveFoldOnNextCoord = false; }
      else { foldExtraShown = 0; foldShowAll = false; }
      force = true;
    }

    const cards = await unwrap(await doc.querySelectorAll('.briar-study'));
    const count = cards.length;
    if (!count) {
      await syncChatBodyFoldManaged(doc, false);
      lastSig = `${chatCoord}|empty`;
      if (pendingJump) {
        if (Date.now() > pendingJump.expiresAt) { pendingJump = null; await removeJumpBanner(doc); }
        else if (charIdx >= 0) setTimeout(() => { tryFulfillPendingJump().catch(() => {}); }, 20);
      }
      return;
    }

    const first = cards[0];
    const last = cards[count - 1];
    const [fUid, lUid, fPf, lPf] = await Promise.all([
      first.getAttribute(ATTR_ID), last.getAttribute(ATTR_ID),
      first.getAttribute('x-bs-pf-sig'), last.getAttribute('x-bs-pf-sig'),
    ]);
    const cfgSig = `${config.navMode}|${config.floatPos}|${config.floatCollapsed}|${config.portraitMode}|${config.showTurns}|${config.chatFoldEnabled}|${config.chatFoldCount}|${foldExtraShown}|${foldShowAll}`;
    const qSig = `${chatCoord}|${count}|${fUid || ''}|${lUid || ''}|${fPf || ''}|${lPf || ''}|${cfgSig}`;
    if (!force && qSig === lastSig) {
      if (pendingJump) setTimeout(() => { tryFulfillPendingJump().catch(() => {}); }, 20);
      return;
    }

    if (cachedReversed === null || force) {
      const det = await isChatListReversed(cards);
      if (det !== null) cachedReversed = det;
    }
    const isRev = cachedReversed === true;

    // 1. Chat fold FIRST (skip all per-card work on folded cards)
    const foldedFlags = new Array(count).fill(false);
    if (config.chatFoldEnabled) {
      const lim = clampFoldCount(config.chatFoldCount);
      const eff = lim + foldExtraShown;
      await syncChatBodyFoldManaged(doc, foldShowAll || foldExtraShown > 0);
      const hidden = foldShowAll || count <= eff ? 0 : count - eff;
      const anchor = hidden > 0 ? (isRev ? cards[eff - 1] : cards[count - eff]) : (foldShowAll && count > lim ? (isRev ? cards[count - 1] : cards[0]) : null);
      for (let i = 0; i < count; i++) {
        foldedFlags[i] = !foldShowAll && count > eff && (isRev ? i >= eff : i < count - eff);
      }
      if (!(await runChunked(count, 8, async (i) => {
        const target = await resolveFoldTarget(cards[i]);
        await setFoldState(target, cards[i], foldedFlags[i]);
      }))) return;
      for (const b of await unwrap(await doc.querySelectorAll('[x-bs-fold-banner]'))) await b.remove();
      for (const c of await unwrap(await doc.querySelectorAll('.briar-study[x-bs-has-fold="1"]'))) await c.setAttribute('x-bs-has-fold', '0');
      if (anchor) {
        const ban = await doc.createElement('div');
        await ban.setAttribute('x-bs-fold-banner', '1');
        const lbl = await doc.createElement('span');
        await lbl.setAttribute('x-bs-fold-label', '1');
        await lbl.setTextContent(hidden > 0 ? `✦ 이전 채팅 ${hidden}개 가려짐` : `✦ 전체 ${count}개 표시 중`);
        await ban.appendChild(lbl);
        const acts = await doc.createElement('div');
        await acts.setAttribute('x-bs-fold-actions', '1');
        const mk = async (act, t) => {
          const b = await doc.createElement('button');
          await b.setAttribute('x-bs-fold-act', act);
          await b.setTextContent(t);
          await b.addEventListener('click', async () => {
            if (act === 'more') foldExtraShown += 5;
            else if (act === 'all') foldShowAll = true;
            else { foldShowAll = false; foldExtraShown = 0; }
            await runSync(true);
          });
          return b;
        };
        if (hidden > 0) { await acts.appendChild(await mk('more', '+5개 보기')); await acts.appendChild(await mk('all', '전체 보기')); }
        else await acts.appendChild(await mk('refold', `최근 ${lim}개만 보기`));
        await ban.appendChild(acts);
        await anchor.prepend(ban);
        await anchor.setAttribute('x-bs-has-fold', '1');
      }
    } else if (force) {
      await syncChatBodyFoldManaged(doc, false);
      for (const el of await unwrap(await doc.querySelectorAll('[x-bs-folded="1"]'))) {
        await el.setAttribute('x-bs-folded', '0');
        if (typeof el.setStyle === 'function') await el.setStyle('display', '');
      }
      for (const el of await unwrap(await doc.querySelectorAll('[x-bs-card-folded="1"]'))) await el.setAttribute('x-bs-card-folded', '0');
      for (const b of await unwrap(await doc.querySelectorAll('[x-bs-fold-banner]'))) await b.remove();
      for (const c of await unwrap(await doc.querySelectorAll('.briar-study[x-bs-has-fold="1"]'))) await c.setAttribute('x-bs-has-fold', '0');
    }

    const visIndices = [];
    for (let i = 0; i < count; i++) if (!foldedFlags[i]) visIndices.push(i);
    const firstVis = visIndices.length ? cards[visIndices[0]] : (isRev ? last : first);
    await resolveDomRoom(doc, firstVis, charIdx, chatIdx);

    // 2. Card nav bars (visible cards only)
    if (config.navMode === 'card') {
      if (!(await runChunked(visIndices.length, 8, async (k) => {
        const card = cards[visIndices[k]];
        if ((await card.getAttribute(ATTR_DONE)) === '1') return;
        let uid = await card.getAttribute(ATTR_ID);
        if (!uid) { uid = 'bs-' + (++uidSeq); await card.setAttribute(ATTR_ID, uid); }
        for (const pos of ['top', 'bottom']) {
          if (await card.querySelector(`[x-bs-nav-pos="${pos}"]`)) continue;
          const nav = await doc.createElement('div');
          await nav.setClassName(`bs-nav-bar bs-nav-${pos}`);
          await nav.setAttribute('x-bs-nav-owner', uid);
          await nav.setAttribute('x-bs-nav-pos', pos);
          for (const def of NAV_BUTTONS) {
            const btn = await doc.createElement('button');
            await btn.setClassName(def.cls);
            await btn.setAttribute('x-bs-action', def.action);
            await btn.setTextContent(`${def.icon} ${def.label}`);
            await btn.addEventListener('click', async () => { await navigateFloating(def.action); });
            await nav.appendChild(btn);
          }
          if (pos === 'top') await card.prepend(nav); else await card.appendChild(nav);
        }
        await card.setAttribute('x-bs-has-nav-top', '1');
        await card.setAttribute('x-bs-has-nav-bot', '1');
        await card.setAttribute(ATTR_DONE, '1');
      }))) return;
    } else if (force) {
      for (const n of await unwrap(await doc.querySelectorAll('[x-bs-nav-owner]'))) await n.remove();
      for (const c of await unwrap(await doc.querySelectorAll(`.briar-study[${ATTR_DONE}="1"]`))) {
        await c.setAttribute(ATTR_DONE, '0');
        await c.setAttribute('x-bs-has-nav-top', '0');
        await c.setAttribute('x-bs-has-nav-bot', '0');
      }
    }

    // 3. Portrait framing (visible cards only)
    if (!(await runChunked(visIndices.length, 8, async (k) => {
      await syncPortrait(cards[visIndices[k]]);
    }))) return;

    // 4. Turns & bookmarks (visible cards only)
    if (config.showTurns) {
      const bm = bookmarksStore[cachedRoomKey] || {};
      if (!(await runChunked(visIndices.length, 8, async (k) => {
        const i = visIndices[k];
        const card = cards[i];
        const turnN = isRev ? (count - i) : (i + 1);
        const turnTxt = `${turnN} / ${count}`;
        if ((await card.getAttribute('x-bs-turn-n')) !== String(turnN)) {
          await card.setAttribute('x-bs-turn-n', String(turnN));
        }
        let badge = await card.querySelector('[x-bs-turn-badge="1"]');
        if (!badge) {
          badge = await doc.createElement('button');
          await badge.setAttribute('x-bs-turn-badge', '1');
          await badge.addEventListener('click', async () => {
            const ex = await card.querySelector('[x-bs-bm-pop="1"]');
            for (const p of await unwrap(await doc.querySelectorAll('[x-bs-bm-pop]'))) await p.remove();
            if (ex) return;
            const pop = await doc.createElement('div');
            await pop.setAttribute('x-bs-bm-pop', '1');
            const curN = Number((await card.getAttribute('x-bs-turn-n')) || turnN);
            const curBm = bookmarksStore[cachedRoomKey] || {};
            const curActive = BM_COLORS.find((c) => Number(curBm[c]) === curN) || '';
            for (const c of BM_COLORS) {
              const b = await doc.createElement('button');
              await b.setAttribute('x-bs-bm-pick', c);
              if (curActive === c) await b.setAttribute('x-bs-bm-active', '1');
              const ico = await doc.createElement('span');
              await ico.setAttribute('x-bs-bm-ico', c);
              if (typeof ico.setStyle === 'function') await ico.setStyle('backgroundImage', `var(--bs-bm-${c})`);
              await b.appendChild(ico);
              await b.addEventListener('click', async () => { await toggleBm(doc, curN, c); });
              await pop.appendChild(b);
            }
            const clr = await doc.createElement('button');
            await clr.setAttribute('x-bs-bm-pick', 'clear');
            await clr.setTextContent('✕');
            await clr.addEventListener('click', async () => { await toggleBm(doc, curN, 'clear'); });
            await pop.appendChild(clr);
            await card.appendChild(pop);
          });
          await card.appendChild(badge);
        }
        if ((await badge.getAttribute('x-bs-turn-txt')) !== turnTxt) {
          await badge.setAttribute('x-bs-turn-txt', turnTxt);
          await badge.setTextContent(turnTxt);
        }
        const activeC = BM_COLORS.find((c) => Number(bm[c]) === turnN) || '';
        await badge.setAttribute('x-bs-bm-color', activeC || 'none');
        let rib = await card.querySelector('[x-bs-bm-ribbon]');
        if (activeC) {
          if (!rib) { rib = await doc.createElement('div'); await rib.setAttribute('x-bs-bm-ribbon', activeC); await card.appendChild(rib); }
          else if ((await rib.getAttribute('x-bs-bm-ribbon')) !== activeC) await rib.setAttribute('x-bs-bm-ribbon', activeC);
        } else if (rib) await rib.remove();
      }))) return;
    } else if (force) {
      for (const el of await unwrap(await doc.querySelectorAll('[x-bs-turn-badge],[x-bs-bm-pop],[x-bs-bm-ribbon]'))) await el.remove();
    }

    // Floating nav
    const roomBm = config.showTurns ? (bookmarksStore[cachedRoomKey] || {}) : {};
    const bmActive = config.showTurns ? BM_COLORS.filter((c) => Number(roomBm[c]) >= 1) : [];
    const bmSig = bmActive.map((c) => `${c}:${roomBm[c]}`).join(',');
    const fSig = `${config.navMode}|${config.floatPos}|${config.floatCollapsed}|${bmSig}`;
    if (config.navMode === 'floating') {
      const ex = await doc.querySelector('[x-bs-float-nav="1"]');
      if (force || !ex || fSig !== lastFloatSig) {
        for (const f of await unwrap(await doc.querySelectorAll('[x-bs-float-nav]'))) await f.remove();
        const body = await doc.querySelector('body');
        if (body) {
          const wrap = await doc.createElement('div');
          await wrap.setAttribute('x-bs-float-nav', '1');
          await wrap.setAttribute('x-bs-float-pos', config.floatPos);
          await wrap.setAttribute('x-bs-float-collapsed', config.floatCollapsed ? '1' : '0');
          const tog = await doc.createElement('button');
          await tog.setAttribute('x-bs-float-toggle', '1');
          await tog.setTextContent(config.floatCollapsed ? '✦' : '◆');
          await tog.addEventListener('click', async () => { config.floatCollapsed = !config.floatCollapsed; await saveConfig(); await runSync(true); });
          await wrap.appendChild(tog);
          for (const def of NAV_BUTTONS) {
            const b = await doc.createElement('button');
            await b.setAttribute('x-bs-float-act', def.action);
            await b.setTextContent(`${def.icon}\n${def.label}`);
            await b.addEventListener('click', async () => { await navigateFloating(def.action); });
            await wrap.appendChild(b);
          }
          if (!config.floatCollapsed) {
            for (const c of bmActive) {
              const turnNum = roomBm[c];
              const jb = await doc.createElement('button');
              await jb.setAttribute('x-bs-bm-jump', c);
              const ico = await doc.createElement('span');
              await ico.setAttribute('x-bs-bm-ico', c);
              if (typeof ico.setStyle === 'function') await ico.setStyle('backgroundImage', `var(--bs-bm-${c})`);
              await jb.appendChild(ico);
              const num = await doc.createElement('span');
              await num.setAttribute('x-bs-bm-num', '1');
              await num.setTextContent(String(turnNum));
              await jb.appendChild(num);
              await jb.addEventListener('click', async () => { await jumpToBookmark(c); });
              await wrap.appendChild(jb);
            }
          }
          await body.appendChild(wrap);
        }
        lastFloatSig = fSig;
      }
    } else if (force) {
      for (const f of await unwrap(await doc.querySelectorAll('[x-bs-float-nav]'))) await f.remove();
      lastFloatSig = '';
    }

    let nfUid = fUid;
    if (!nfUid) { nfUid = 'bs-' + (++uidSeq); await first.setAttribute(ATTR_ID, nfUid); }
    let nlUid = lUid;
    if (!nlUid) { nlUid = 'bs-' + (++uidSeq); await last.setAttribute(ATTR_ID, nlUid); }
    const expFPf = foldedFlags[0] ? (fPf || '') : config.portraitMode;
    const expLPf = foldedFlags[count - 1] ? (lPf || '') : config.portraitMode;
    lastSig = `${chatCoord}|${count}|${nfUid}|${nlUid}|${expFPf}|${expLPf}|${cfgSig}`;
    if (pendingJump) setTimeout(() => { tryFulfillPendingJump().catch(() => {}); }, 20);
  };

  const runSync = (force = false) => enqueue(() => syncImpl(force));
  const scheduleSync = (ms = 160) => {
    if (unloaded || isSettingsModalOpen) return;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => { debounceTimer = null; runSync(false).catch(() => {}); }, ms);
  };

  const attachWatchers = async () => {
    const doc = await ensureDoc();
    if (!doc || typeof API.createMutationObserver !== 'function') return;
    if (!bodyObs) {
      const body = await doc.querySelector('body');
      if (body) {
        bodyObs = await API.createMutationObserver(() => scheduleSync(200));
        await bodyObs.observe(body, { childList: true });
      }
    }
    const scr = await doc.querySelector('.default-chat-screen');
    if (scr && (await scr.getAttribute('x-bs-scr-obs')) !== '1') {
      if (scrObs) { try { await scrObs.disconnect(); } catch {} }
      await scr.setAttribute('x-bs-scr-obs', '1');
      scrObs = await API.createMutationObserver(() => scheduleSync(65));
      await scrObs.observe(scr, { childList: true });
    }
    let chat = await doc.querySelector('.default-chat-screen > .flex-col-reverse');
    if (!chat) {
      const mc = await doc.querySelector('.default-chat-screen .chat-message-container');
      if (mc && typeof mc.getParent === 'function') chat = await mc.getParent();
    }
    if (chat && (await chat.getAttribute('x-bs-chat-obs')) !== '1') {
      if (chatObs) { try { await chatObs.disconnect(); } catch {} }
      await chat.setAttribute('x-bs-chat-obs', '1');
      chatObs = await API.createMutationObserver(() => scheduleSync(65));
      await chatObs.observe(chat, { childList: true });
    }
  };

  /* ============================================================================
   * 3. Zero-Lag 2-Track Settings Modal (RisuPotify-Aligned UI/UX)
   * ============================================================================ */

  const NAV_TRACK_A_FIELDS = [
    ['내비게이터 방식', (c) => c.navMode],
    ['플로팅 위치', (c) => c.floatPos],
    ['프로필 자동 액자', (c) => c.portraitMode],
    ['턴 표기 · 책갈피', (c) => !!c.showTurns],
    ['삽화 뒤 대사 보정', (c) => !!c.fixDivMarkdown],
    ['장기 채팅 가리기', (c) => !!c.chatFoldEnabled],
    ['표시할 최근 채팅 수', (c) => clampFoldCount(c.chatFoldCount)],
  ];

  const computeNavDraftDiff = (base, draft) => {
    const labels = [];
    for (const [lbl, get] of NAV_TRACK_A_FIELDS) {
      if (get(base) !== get(draft)) labels.push(lbl);
    }
    return labels;
  };

  const navSpSwitchHtml = (id, checked, label) =>
    `<button type="button" class="bs-sp-switch${checked ? ' on' : ''}" id="${id}" role="switch" aria-checked="${checked ? 'true' : 'false'}" aria-label="${escHtml(label)}"><span class="bs-sp-switch-track"><span class="bs-sp-switch-thumb"></span></span></button>`;

  const ensureNavModalStylesheet = () => {
    const head = document.head || document.body;
    if (!head || document.getElementById('bs-nav-modal-style')) return;
    const st = document.createElement('style');
    st.id = 'bs-nav-modal-style';
    st.textContent =
      ':root{color-scheme:dark;--bs-bg:#0F1512;--bs-surface:#171E1B;--bs-surface-alt:#1F2823;--bs-surface-elev:#25302B;--bs-surface-hover:#2B3A32;--bs-inset:#1C2420;--bs-select:#25302B;--bs-select-hover:#2B3A32;--bs-border:rgba(158,139,105,0.28);--bs-outline:rgba(158,139,105,0.44);--bs-accent:#6D604B;--bs-accent-hover:#7E6F58;--bs-accent-text:#F5F1EA;--bs-accent-bright:#9E8B69;--bs-text:#D9D3C8;--bs-text-sub:#ABA090;--bs-text-muted:#968F80;--bs-sw-off:#36423B;--bs-sw-knob:#D9D3C8;--bs-sw-knob-on:#E8E1D6;--bs-ok-bg:#1B2821;--bs-ok-border:#4B6452;--bs-ok-text:#CBD3CA;--bs-warn-bg:#241F15;--bs-warn-border:#635232;--bs-warn-text:#D9D0BE;--bs-pos-bg:#131A17;--bs-pos-hover:#1F2823;--bs-pos-active:#25302B;--bs-thumb-bg:#202B25;--bs-thumb-active:#2B3A32;--bs-font:"Pretendard",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",system-ui,"Segoe UI",sans-serif}' +
      '*{box-sizing:border-box}html,body{margin:0;padding:0;min-height:100%;background:var(--bs-surface);color:var(--bs-text);font-family:var(--bs-font);font-size:14px;line-height:1.55;overflow-x:hidden;overflow-wrap:break-word}' +
      '.bs-sp-page{background:var(--bs-surface);min-height:100vh;width:100%;padding:clamp(16px,3vw,32px) clamp(14px,3vw,28px) 92px;display:flex;flex-direction:column;align-items:center}' +
      '.bs-sp-shell{width:min(100%,760px);display:flex;flex-direction:column;gap:22px}' +
      '.bs-sp-header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--bs-border)}' +
      '.bs-sp-title-wrap{display:flex;align-items:flex-start;gap:12px;min-width:0;flex:1}' +
      '.bs-crest{width:38px;height:38px;border-radius:9999px;background:var(--bs-bg);border:1px solid var(--bs-border);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--bs-accent-bright);font-size:18px}' +
      '.bs-sp-title-wrap h1{margin:0;font-size:24px;font-weight:800;letter-spacing:-.03em;line-height:1.2;color:var(--bs-text);word-break:keep-all}' +
      '.bs-sp-title-sub{font-size:13px;color:var(--bs-text-sub);margin-top:5px;line-height:1.45;word-break:keep-all}' +
      '.bs-sp-section{display:flex;flex-direction:column;gap:10px;padding-bottom:4px}' +
      '.bs-sp-sec-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0;padding-left:2px;font-size:15.5px;font-weight:800;letter-spacing:-.01em;color:var(--bs-text)}' +
      '.bs-sp-sec-head::before{content:"";width:3px;height:15px;border-radius:999px;background:var(--bs-accent-bright);flex-shrink:0}' +
      '.bs-sp-row{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:44px}' +
      '.bs-sp-row-text{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}' +
      '.bs-sp-row-title{font-size:14px;font-weight:600;color:var(--bs-text);line-height:1.4}' +
      '.bs-sp-row-desc{font-size:13px;color:var(--bs-text-sub);line-height:1.45;word-break:keep-all}' +
      '.bs-sp-row-ctrl{display:flex;align-items:center;gap:8px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end}' +
      '.bs-sp-inset{background:var(--bs-inset);border:1px solid var(--bs-border);border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:12px}' +
      '.bs-sp-group{background:var(--bs-inset);border:1px solid var(--bs-border);border-radius:12px;padding:4px 16px;display:flex;flex-direction:column}' +
      '.bs-sp-group>.bs-sp-row{padding:12px 0;border-top:1px solid var(--bs-border)}' +
      '.bs-sp-group>.bs-sp-row:first-child{border-top:0}' +
      '.bs-sp-group>.bs-sp-pos-block{padding:12px 0;border-top:1px solid var(--bs-border);display:flex;flex-direction:column;gap:12px}' +
      '.bs-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;min-width:44px;padding:10px 18px;border-radius:9999px;border:1px solid transparent;background:var(--bs-surface-elev);color:var(--bs-text);font-family:var(--bs-font);font-size:13.5px;font-weight:700;cursor:pointer;touch-action:manipulation;white-space:nowrap}' +
      '.bs-btn.primary{background:var(--bs-accent);border-color:var(--bs-accent);color:var(--bs-accent-text)}' +
      '.bs-btn.primary:hover{background:var(--bs-accent-hover)}' +
      '.bs-sp-outline-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:40px;min-width:44px;padding:8px 16px;border-radius:9999px;border:1px solid var(--bs-outline);background:transparent;color:var(--bs-text);font-family:var(--bs-font);font-size:13px;font-weight:700;cursor:pointer;touch-action:manipulation;white-space:nowrap}' +
      '.bs-sp-outline-btn:hover{border-color:var(--bs-text);background:var(--bs-surface-hover)}' +
      '.bs-sp-outline-btn.sm{min-height:34px;padding:5px 12px;font-size:12px}' +
      '.bs-sp-select{min-height:40px;width:236px;max-width:260px;padding:8px 12px;border-radius:6px;border:1px solid var(--bs-border);background:var(--bs-select);color:var(--bs-text);font-family:var(--bs-font);font-size:13px;font-weight:500;cursor:pointer;touch-action:manipulation}' +
      '.bs-sp-select:hover{background:var(--bs-select-hover)}' +
      '.bs-sp-switch{display:inline-flex;align-items:center;justify-content:center;min-width:52px;min-height:44px;padding:0;border:0;background:transparent;cursor:pointer;touch-action:manipulation;flex-shrink:0}' +
      '.bs-sp-switch-track{width:46px;height:24px;border-radius:9999px;background:var(--bs-sw-off);padding:2px;display:flex;align-items:center;justify-content:flex-start}' +
      '.bs-sp-switch.on .bs-sp-switch-track{background:var(--bs-accent);justify-content:flex-end}' +
      '.bs-sp-switch-thumb{width:20px;height:20px;border-radius:9999px;background:var(--bs-sw-knob);display:block}' +
      '.bs-sp-switch.on .bs-sp-switch-thumb{background:var(--bs-sw-knob-on)}' +
      '.bs-sp-pos-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}' +
      '.bs-sp-pos-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:92px;padding:12px 8px;border-radius:8px;border:1px solid var(--bs-border);background:var(--bs-pos-bg);color:var(--bs-text-sub);font-family:var(--bs-font);font-size:12.5px;font-weight:700;cursor:pointer;touch-action:manipulation}' +
      '.bs-sp-pos-btn:hover{background:var(--bs-pos-hover);color:var(--bs-text)}' +
      '.bs-sp-pos-btn.active{border-color:var(--bs-text);color:var(--bs-text);background:var(--bs-pos-active)}' +
      '.bs-sp-pos-thumb{width:58px;height:36px;border-radius:4px;border:1px solid var(--bs-outline);background:var(--bs-thumb-bg);position:relative;display:block}' +
      '.bs-sp-pos-btn.active .bs-sp-pos-thumb{border-color:var(--bs-accent-bright);background:var(--bs-thumb-active)}' +
      '.bs-sp-pos-dot{position:absolute;border-radius:999px;background:var(--bs-text-muted)}' +
      '.bs-sp-pos-btn.active .bs-sp-pos-dot{background:var(--bs-accent-bright)}' +
      '.bs-sp-pos-dot.lm{left:5px;top:50%;transform:translateY(-50%);width:7px;height:18px}' +
      '.bs-sp-pos-dot.rm{right:5px;top:50%;transform:translateY(-50%);width:7px;height:18px}' +
      '.bs-sp-pos-dot.bc{left:50%;bottom:5px;transform:translateX(-50%);width:22px;height:7px}' +
      '.bs-sp-radio{width:14px;height:14px;border-radius:9999px;border:2px solid var(--bs-text-muted);display:inline-block}' +
      '.bs-sp-pos-btn.active .bs-sp-radio{border-color:var(--bs-accent-bright);border-width:4px;background:var(--bs-surface)}' +
      '.bs-pending-bar{position:fixed;left:50%;transform:translateX(-50%);bottom:14px;z-index:9980;width:min(740px,calc(100vw - 24px));padding:10px 14px;border-radius:12px;background:var(--bs-surface-elev);border:1px solid var(--bs-accent-bright);color:var(--bs-text);display:none;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}' +
      '.bs-pending-bar.show{display:flex}' +
      '.bs-pending-summary{font-size:13px;font-weight:700;color:var(--bs-text);flex:1;min-width:180px;word-break:keep-all}' +
      '.bs-pending-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}' +
      '.bs-floating-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:14px;z-index:9999;width:min(560px,calc(100vw - 24px));padding:11px 14px;border-radius:12px;font-size:13px;line-height:1.45;display:none;overflow-wrap:break-word}' +
      '.bs-floating-toast.show{display:block}' +
      '.bs-floating-toast.ok{background:var(--bs-ok-bg);border:1px solid var(--bs-ok-border);color:var(--bs-ok-text)}' +
      '.bs-floating-toast.warn{background:var(--bs-warn-bg);border:1px solid var(--bs-warn-border);color:var(--bs-warn-text)}' +
      '.bs-field{display:flex;flex-direction:column;gap:6px;width:100%}.bs-field label{font-size:13px;font-weight:600;color:var(--bs-text)}' +
      '.bs-input{width:100%;min-height:44px;padding:10px 14px;border-radius:8px;border:1px solid var(--bs-border);background:var(--bs-surface-alt);color:var(--bs-text-sub);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px}' +
      '.bs-brand-link-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.bs-brand-url{flex:1;min-width:190px}' +
      '[hidden]{display:none!important}' +
      BM_NAV_VARS_CSS +
      '.bm-char{border:1px solid var(--bs-border);border-radius:10px;margin-top:8px;overflow:hidden;background:var(--bs-bg)}' +
      '.bm-char>summary{cursor:pointer;padding:10px 14px;background:var(--bs-surface-alt);font-size:13.5px;font-weight:700;color:var(--bs-text);display:flex;justify-content:space-between;list-style:none;min-height:42px;align-items:center}' +
      '.bm-char>summary::-webkit-details-marker{display:none}' +
      '.bm-sess{padding:10px 12px;border-top:1px solid var(--bs-border)}' +
      '.bm-sh{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;margin-bottom:8px;color:var(--bs-text);gap:8px;flex-wrap:wrap}' +
      '.bm-chips{display:flex;gap:7px;flex-wrap:wrap}' +
      '.bm-chip{display:inline-flex;align-items:center;gap:4px;padding:4px 7px 4px 8px;border-radius:9999px;background:var(--bs-surface-elev);border:1px solid var(--bs-border);font-size:12.5px;color:var(--bs-text)}' +
      '.bm-chip:hover{background:var(--bs-surface-hover)}' +
      '.bm-go{display:inline-flex;align-items:center;gap:5px;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;padding:2px 3px;touch-action:manipulation}' +
      '.bm-ico{display:inline-block;width:15px;height:22px;background-size:contain;background-position:center;background-repeat:no-repeat}' +
      '.bm-ico-red{background-image:var(--bs-bm-red)}.bm-ico-gray{background-image:var(--bs-bm-gray)}.bm-ico-navy{background-image:var(--bs-bm-navy)}' +
      '.bm-x{border:0;background:transparent;color:var(--bs-text-sub);cursor:pointer;font-weight:700;padding:2px 5px;border-radius:9999px}' +
      '.bm-x:hover{color:var(--bs-text);background:var(--bs-surface-alt)}' +
      '@media (max-width:560px){.bs-sp-row{flex-direction:column;align-items:stretch;gap:8px}.bs-sp-row-ctrl{justify-content:flex-start}.bs-sp-select{max-width:100%;width:100%}.bs-sp-title-wrap h1{font-size:20px}}';
    head.appendChild(st);
  };

  let navKeyDownCleanup = null;

  async function showSettings(focusBookmarks = false) {
    if (typeof navKeyDownCleanup === 'function') {
      navKeyDownCleanup();
      navKeyDownCleanup = null;
    }
    isSettingsModalOpen = true;
    let draft = cloneCfg(config);
    let toastTimer = null;
    ensureNavModalStylesheet();

    const foldOpts = Array.from({ length: FOLD_MAX - FOLD_MIN + 1 }, (_, i) => {
      const n = FOLD_MIN + i;
      return `<option value="${n}">최근 ${n}개${n === 6 ? ' (기본)' : ''}</option>`;
    }).join('');

    const bmSectionHtml = `
      <section class="bs-sp-section" id="n-bm-card">
        <h2 class="bs-sp-sec-head">책갈피 확인 (캐릭터 · 세션별)</h2>
        <div class="bs-sp-inset">
          <div id="n-bm-list" style="font-size:13px;color:var(--bs-text-sub)"></div>
        </div>
      </section>`;

    document.body.innerHTML = `
      <div class="bs-sp-page">
        <div class="bs-sp-shell">
          <header class="bs-sp-header">
            <div class="bs-sp-title-wrap">
              <div class="bs-crest" aria-hidden="true">✦</div>
              <div>
                <h1>장미서재·백합정원 단독 내비게이터</h1>
                <div class="bs-sp-title-sub">v${VERSION} by MiroseV · Zero-Lag 2트랙 설정 (올인원 플러그인과 동시 사용 금지)</div>
              </div>
            </div>
            <button type="button" class="bs-sp-outline-btn" id="n-close">닫기 ✕</button>
          </header>

          ${focusBookmarks ? bmSectionHtml : ''}

          <section class="bs-sp-section">
            <h2 class="bs-sp-sec-head">응답 이동 내비게이터</h2>
            <div class="bs-sp-group">
            <div class="bs-sp-row">
              <div class="bs-sp-row-text">
                <span class="bs-sp-row-title">내비게이터 표시 방식</span>
                <span class="bs-sp-row-desc">상시 플로팅은 단일 위젯 1개만 사용해 DOM 부하가 적습니다.</span>
              </div>
              <div class="bs-sp-row-ctrl">
                <select id="n-mode" class="bs-sp-select" aria-label="내비게이터 표시 방식">
                  <option value="floating">상시 플로팅 (권장)</option>
                  <option value="card">카드 상·하단 바</option>
                  <option value="off">사용 안 함</option>
                </select>
              </div>
            </div>
            <div class="bs-sp-pos-block" id="n-pos-wrap">
              <div class="bs-sp-row-text">
                <span class="bs-sp-row-title">플로팅 내비게이터 위치</span>
                <span class="bs-sp-row-desc">채팅 입력창이나 다른 버튼과 겹치지 않는 자리를 선택하세요.</span>
              </div>
              <div class="bs-sp-pos-grid" id="n-pos">
                <button type="button" class="bs-sp-pos-btn" data-val="left">
                  <span class="bs-sp-pos-thumb"><span class="bs-sp-pos-dot lm"></span></span>
                  <span>좌측 중앙</span>
                  <span class="bs-sp-radio"></span>
                </button>
                <button type="button" class="bs-sp-pos-btn" data-val="right">
                  <span class="bs-sp-pos-thumb"><span class="bs-sp-pos-dot rm"></span></span>
                  <span>우측 중앙 (기본)</span>
                  <span class="bs-sp-radio"></span>
                </button>
                <button type="button" class="bs-sp-pos-btn" data-val="bottom">
                  <span class="bs-sp-pos-thumb"><span class="bs-sp-pos-dot bc"></span></span>
                  <span>하단 (입력창 위)</span>
                  <span class="bs-sp-radio"></span>
                </button>
              </div>
            </div>
            </div>
          </section>

          <section class="bs-sp-section">
            <h2 class="bs-sp-sec-head">화면 · 독서 · 성능 옵션</h2>
            <div class="bs-sp-group">
            <div class="bs-sp-row">
              <div class="bs-sp-row-text">
                <span class="bs-sp-row-title">프로필 이미지 자동 비율 액자</span>
                <span class="bs-sp-row-desc">정사각형·세로 일러스트가 잘리지 않도록 알맞게 표시합니다.</span>
              </div>
              <div class="bs-sp-row-ctrl">
                <select id="n-pf" class="bs-sp-select" aria-label="프로필 자동 액자">
                  <option value="auto">자동 인식 (추천)</option>
                  <option value="full">풀와이드 (배너형)</option>
                  <option value="portrait">초상화 액자 (중앙형)</option>
                  <option value="split">스플릿 (좌우 컴팩트)</option>
                  <option value="none">숨기기 (이름표만)</option>
                </select>
              </div>
            </div>
            <div class="bs-sp-row">
              <div class="bs-sp-row-text">
                <span class="bs-sp-row-title">턴 표기 (n / m) 및 3색 꽃 책갈피</span>
                <span class="bs-sp-row-desc">카드 좌상단 턴 배지를 눌러 최대 3개의 책갈피를 꽂습니다.</span>
              </div>
              <div class="bs-sp-row-ctrl">${navSpSwitchHtml('n-turns', draft.showTurns, '턴 표기 및 3색 책갈피')}</div>
            </div>
            <div class="bs-sp-row">
              <div class="bs-sp-row-text">
                <span class="bs-sp-row-title">상태창·삽화(&lt;div&gt;) 뒤 대사 마크다운 자동 보정</span>
                <span class="bs-sp-row-desc">상태창이나 삽화 직후 대사 말풍선이 풀리는 현상을 자동 보정합니다.</span>
              </div>
              <div class="bs-sp-row-ctrl">${navSpSwitchHtml('n-md', draft.fixDivMarkdown, '대사 마크다운 자동 보정')}</div>
            </div>
            <div class="bs-sp-row">
              <div class="bs-sp-row-text">
                <span class="bs-sp-row-title">과거 채팅 가리기 사용</span>
                <span class="bs-sp-row-desc">최근 지정한 개수만 화면에 남기고 오래된 채팅을 접습니다.</span>
              </div>
              <div class="bs-sp-row-ctrl">${navSpSwitchHtml('n-fold', draft.chatFoldEnabled, '과거 채팅 가리기 사용')}</div>
            </div>
            <div class="bs-sp-row">
              <div class="bs-sp-row-text">
                <span class="bs-sp-row-title">표시할 최근 채팅 수</span>
                <span class="bs-sp-row-desc">접힌 메시지는 상단 배너에서 언제든 펼칠 수 있습니다.</span>
              </div>
              <div class="bs-sp-row-ctrl">
                <select id="n-fold-n" class="bs-sp-select" aria-label="표시할 최근 채팅 수">${foldOpts}</select>
              </div>
            </div>
            </div>
          </section>

          ${focusBookmarks ? '' : bmSectionHtml}

          <section class="bs-sp-section">
            <h2 class="bs-sp-sec-head">프로젝트 정보</h2>
            <div class="bs-sp-inset">
              <div class="bs-sp-row-text">
                <span class="bs-sp-row-title">장미서재·백합정원 단독 내비게이터 v${VERSION} by MiroseV</span>
                <span class="bs-sp-row-desc">공식 RisuAI · PocketRisu 전용 · GNU AGPL-3.0</span>
              </div>
              <div class="bs-field">
                <label for="n-url-repo">프로젝트 GitHub 저장소</label>
                <div class="bs-brand-link-row">
                  <input type="text" class="bs-input bs-brand-url" id="n-url-repo" readonly value="${REPO_URL}" />
                  <button type="button" class="bs-sp-outline-btn" id="n-open-repo">GitHub 열기 ↗</button>
                  <button type="button" class="bs-sp-outline-btn" id="n-copy-repo">주소 복사</button>
                </div>
              </div>
              <div class="bs-field">
                <label for="n-url-prof">제작자 MiroseV 프로필</label>
                <div class="bs-brand-link-row">
                  <input type="text" class="bs-input bs-brand-url" id="n-url-prof" readonly value="${PROFILE_URL}" />
                  <button type="button" class="bs-sp-outline-btn" id="n-open-prof">MiroseV 열기 ↗</button>
                  <button type="button" class="bs-sp-outline-btn" id="n-copy-prof">주소 복사</button>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div class="bs-pending-bar" id="n-bar" role="region" aria-label="변경 대기 설정">
          <span class="bs-pending-summary" id="n-bar-summary"></span>
          <div class="bs-pending-actions">
            <button type="button" class="bs-sp-outline-btn" id="n-rev">변경 취소</button>
            <button type="button" class="bs-btn primary" id="n-apply">변경 적용</button>
          </div>
        </div>
        <div class="bs-floating-toast" id="n-toast" role="status" aria-live="polite"></div>
      </div>`;

    const $ = (id) => document.getElementById(id);
    const setNavToast = (type, msg) => {
      const el = $('n-toast');
      if (!el) return;
      if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
      if (!msg) { el.className = 'bs-floating-toast'; el.textContent = ''; return; }
      el.className = `bs-floating-toast show ${type || 'ok'}`;
      el.textContent = String(msg);
      toastTimer = setTimeout(() => { toastTimer = null; el.className = 'bs-floating-toast'; }, 3600);
    };
    const setNavSw = (btn, on) => {
      if (!btn) return;
      btn.classList.toggle('on', !!on);
      btn.setAttribute('aria-checked', on ? 'true' : 'false');
    };
    const renderBmList = () => {
      const box = $('n-bm-list');
      if (!box) return;
      const cmap = new Map();
      for (const [k, e] of Object.entries(bookmarksStore || {})) {
        if (!e || typeof e !== 'object') continue;
        const slots = BM_COLORS.map((c) => ({ c, t: Number(e[c]) })).filter((s) => s.t >= 1);
        if (!slots.length) continue;
        const cn = String(e.charName || '').trim() || '이름 없는 캐릭터';
        const sn = String(e.sessionName || '').trim() || '기본 채팅 세션';
        const ck = String(e.charId || cn);
        if (!cmap.has(ck)) cmap.set(ck, { cn, sessions: [] });
        cmap.get(ck).sessions.push({ k, sn, slots });
      }
      if (!cmap.size) { box.textContent = '저장된 책갈피가 없습니다.'; return; }
      box.innerHTML = Array.from(cmap.values()).map((g) =>
        `<details class="bm-char" open><summary><span>✦ ${escHtml(g.cn)}</span><span style="font-size:11.5px;color:var(--bs-text-sub)">세션 ${g.sessions.length}</span></summary>` +
        g.sessions.map((s) =>
          `<div class="bm-sess"><div class="bm-sh"><span>${escHtml(s.sn)}</span><button type="button" class="bs-sp-outline-btn sm" data-ds="${escHtml(s.k)}">세션 비우기</button></div><div class="bm-chips">` +
          s.slots.map((sl) => `<span class="bm-chip"><button type="button" class="bm-go" data-gk="${escHtml(s.k)}" data-gc="${sl.c}" title="이 책갈피로 이동"><span class="bm-ico bm-ico-${sl.c}"></span><b>${sl.t}턴</b><span style="font-size:11px;color:var(--bs-text-sub)">↗</span></button><button type="button" class="bm-x" data-dk="${escHtml(s.k)}" data-dc="${sl.c}">✕</button></span>`).join('') +
          `</div></div>`
        ).join('') + `</details>`
      ).join('');
    };
    const closeModal = async () => {
      if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
      isSettingsModalOpen = false;
      if (typeof navKeyDownCleanup === 'function') {
        navKeyDownCleanup();
        navKeyDownCleanup = null;
      }
      await API.hideContainer();
      await runSync(true);
    };
    const onNavKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', onNavKeyDown);
    navKeyDownCleanup = () => document.removeEventListener('keydown', onNavKeyDown);

    $('n-bm-list').onclick = async (e) => {
      const el = e.target && e.target.closest ? e.target.closest('[data-gk],[data-ds],[data-dk]') : null;
      if (!el) return;
      const gk = el.getAttribute('data-gk'); const gc = el.getAttribute('data-gc');
      if (gk && gc) { await navigateToSavedBm(gk, gc, closeModal); return; }
      const ds = el.getAttribute('data-ds');
      if (ds) { delete bookmarksStore[ds]; lastSig = ''; lastFloatSig = ''; await saveBookmarksStore(); renderBmList(); setNavToast('ok', '선택한 채팅 세션의 책갈피를 비웠습니다.'); return; }
      const dk = el.getAttribute('data-dk'); const dc = el.getAttribute('data-dc');
      if (dk && dc && bookmarksStore[dk]) {
        const nx = { ...bookmarksStore[dk] }; delete nx[dc];
        if (hasAnyBm(nx)) bookmarksStore[dk] = nx; else delete bookmarksStore[dk];
        lastSig = ''; lastFloatSig = ''; await saveBookmarksStore(); renderBmList(); setNavToast('ok', '책갈피 1개를 삭제했습니다.');
      }
    };
    const syncUi = () => {
      $('n-mode').value = draft.navMode;
      document.querySelectorAll('#n-pos [data-val]').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-val') === draft.floatPos);
      });
      $('n-pos-wrap').hidden = draft.navMode !== 'floating';
      $('n-pf').value = draft.portraitMode;
      setNavSw($('n-turns'), draft.showTurns);
      setNavSw($('n-md'), draft.fixDivMarkdown);
      setNavSw($('n-fold'), draft.chatFoldEnabled);
      $('n-fold-n').value = String(clampFoldCount(draft.chatFoldCount));
      const labels = computeNavDraftDiff(config, draft);
      const bar = $('n-bar');
      if (labels.length === 0) {
        bar.className = 'bs-pending-bar';
      } else {
        const preview = labels.slice(0, 3).join(', ') + (labels.length > 3 ? ` 외 ${labels.length - 3}건` : '');
        $('n-bar-summary').textContent = `변경 대기 ${labels.length}건 (${preview})`;
        bar.className = 'bs-pending-bar show';
      }
    };
    $('n-mode').onchange = (e) => { draft.navMode = e.target.value; syncUi(); };
    document.querySelectorAll('#n-pos [data-val]').forEach((b) => {
      b.onclick = () => { draft.floatPos = b.getAttribute('data-val'); syncUi(); };
    });
    $('n-pf').onchange = (e) => { draft.portraitMode = e.target.value; syncUi(); };
    $('n-turns').onclick = () => { draft.showTurns = !draft.showTurns; syncUi(); };
    $('n-md').onclick = () => { draft.fixDivMarkdown = !draft.fixDivMarkdown; syncUi(); };
    $('n-fold').onclick = () => { draft.chatFoldEnabled = !draft.chatFoldEnabled; syncUi(); };
    $('n-fold-n').onchange = (e) => { draft.chatFoldCount = clampFoldCount(e.target.value); syncUi(); };
    $('n-rev').onclick = () => { draft = cloneCfg(config); syncUi(); setNavToast('ok', '미적용 변경 사항을 되돌렸습니다.'); };
    $('n-apply').onclick = async () => {
      const cnt = computeNavDraftDiff(config, draft).length;
      config = cloneCfg(draft);
      foldExtraShown = 0; foldShowAll = false;
      await saveConfig();
      syncUi();
      setNavToast('ok', `변경 사항 ${cnt}건을 일괄 적용했습니다.`);
    };
    $('n-close').onclick = closeModal;
    $('n-open-repo').onclick = async () => setNavToast('ok', await openExternalWithFallback(REPO_URL, $('n-url-repo'), '프로젝트 저장소'));
    $('n-copy-repo').onclick = async () => {
      const ok = await copyTextReliable(REPO_URL, $('n-url-repo'));
      setNavToast(ok ? 'ok' : 'warn', ok ? '저장소 주소를 클립보드에 복사했습니다.' : '복사에 실패했습니다. 주소 칸을 길게 눌러 복사해 주세요.');
    };
    $('n-open-prof').onclick = async () => setNavToast('ok', await openExternalWithFallback(PROFILE_URL, $('n-url-prof'), 'MiroseV GitHub 프로필'));
    $('n-copy-prof').onclick = async () => {
      const ok = await copyTextReliable(PROFILE_URL, $('n-url-prof'));
      setNavToast(ok ? 'ok' : 'warn', ok ? '프로필 주소를 클립보드에 복사했습니다.' : '복사에 실패했습니다. 주소 칸을 길게 눌러 복사해 주세요.');
    };
    syncUi();
    renderBmList();
    await API.showContainer('fullscreen');
  }

  try {
    if (typeof API.addRisuScriptHandler === 'function') {
      await API.addRisuScriptHandler('display', async (c) => (unloaded || !config.fixDivMarkdown ? c : fixPostBlockMarkdown(c)));
    }
    await API.registerSetting('테마 내비게이터', () => showSettings(false), '✦', 'text', MENU_ID);
    const navBtnIds = [];
    if (typeof API.registerButton === 'function') {
      for (const [loc, id] of [['hamburger', BTN_HAMBURGER_ID], ['chat', BTN_CHAT_ID]]) {
        try {
          const r = await API.registerButton({ name: '테마 책갈피', icon: BM_BTN_SVG, iconType: 'html', location: loc, id }, () => showSettings(true));
          navBtnIds.push(r?.id || id);
        } catch {}
      }
    }
    await runSync(true);
    await attachWatchers();
    pollTimer = setInterval(() => {
      if (unloaded || isSettingsModalOpen) return;
      attachWatchers().catch(() => {});
      runSync(false).catch(() => {});
    }, 2000);
    if (typeof API.onUnload === 'function') {
      await API.onUnload(async () => {
        unloaded = true;
        if (pollTimer) clearInterval(pollTimer);
        if (debounceTimer) clearTimeout(debounceTimer);
        if (typeof API.unregisterUIPart === 'function') {
          for (const id of navBtnIds) { try { await API.unregisterUIPart(id); } catch {} }
        }
        for (const o of [bodyObs, scrObs, chatObs, taObs, pendingSettingsCloseObs]) if (o) { try { await o.disconnect(); } catch {} }
        pendingSettingsCloseObs = null;
        pendingJump = null;
        const doc = await ensureDoc();
        if (doc) {
          await syncBodyPrefoldAttr(doc, true);
          await syncChatBodyFoldManaged(doc, false);
          for (const el of await unwrap(await doc.querySelectorAll('[x-bs-folded="1"]'))) {
            await el.setAttribute('x-bs-folded', '0');
            if (typeof el.setStyle === 'function') await el.setStyle('display', '');
          }
          for (const el of await unwrap(await doc.querySelectorAll('[x-bs-card-folded="1"]'))) await el.setAttribute('x-bs-card-folded', '0');
          for (const el of await unwrap(await doc.querySelectorAll('[x-bs-nav-owner],[x-bs-float-nav],[x-bs-turn-badge],[x-bs-bm-pop],[x-bs-bm-ribbon],[x-bs-fold-banner],[x-bs-jump-banner]'))) await el.remove();
        }
      });
    }
    console.log(`[BriarNav] Standalone Navigator v${VERSION} loaded.`);
  } catch (e) {
    console.error('[BriarNav] Startup failed:', e);
  }
})();
