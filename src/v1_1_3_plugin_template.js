//@name __PLUGIN_NAME__
//@display-name __PLUGIN_DISPLAY_NAME__
//@api 3.0
//@version __VERSION__
//@update-url __UPDATE_URL__
//@link https://github.com/MiroseVenner/MiroseV-BriarStudy MiroseV GitHub
//@link https://github.com/MiroseVenner/ MiroseV
//@description __PLUGIN_DESC__
// Author: MiroseV (Mirose Venner, The Gardener of the Poisoned Labyrinth)

(async () => {
  'use strict';

  const API = typeof Risuai !== 'undefined' ? Risuai : (typeof risuai !== 'undefined' ? risuai : null);
  if (!API) {
    console.error('[Theme] RisuAI Plugin API v3.0 not found.');
    return;
  }

  const PRESET = __THEME_PRESET__;
  const VERSION = __VERSION_JSON__;
  const MENU_ID = PRESET.menuId;
  const BTN_HAMBURGER_ID = `${MENU_ID}-bm-hamburger`;
  const BTN_CHAT_ID = `${MENU_ID}-bm-chat`;
  const STORAGE_CFG = PRESET.storageCfg;
  const STORAGE_BACKUP = PRESET.storageBackup;
  const STORAGE_BM = PRESET.storageBm;
  const MARKER_TITLE = PRESET.markerTitle || PRESET.titleKo;
  const CSS_BEGIN = `/* ${MARKER_TITLE} v${VERSION} by MiroseV | ${PRESET.markerPrefix}-THEME-BEGIN v${VERSION} */`;
  const CSS_END = `/* ${PRESET.markerPrefix}-THEME-END v${VERSION} | ${MARKER_TITLE} v${VERSION} by MiroseV */`;
  const OWN_BEGIN_PAT = `\\/\\*[^\\n*]*${PRESET.markerPrefix}-THEME-BEGIN(?:\\s+v[\\d.]+)?[^\\n*]*\\*\\/`;
  const OWN_END_PAT = `\\/\\*[^\\n*]*${PRESET.markerPrefix}-THEME-END(?:\\s+v[\\d.]+)?[^\\n*]*\\*\\/`;
  const BEGIN_RE = new RegExp(OWN_BEGIN_PAT, 'g');
  const END_RE = new RegExp(OWN_END_PAT, 'g');
  const OWN_PAIR_RE = new RegExp(`${OWN_BEGIN_PAT}[\\s\\S]*?${OWN_END_PAT}`, 'g');
  const FOREIGN_CSS_BLOCK_RE = /(?:\/\*[^\n*]*ICUI12-MANAGED-BEGIN[^\n*]*\*\/[\s\S]*?\/\*[^\n*]*ICUI12-MANAGED-END[^\n*]*\*\/|\/\*[^\n*]*ICUI-FONT-BEGIN[^\n*]*\*\/[\s\S]*?\/\*[^\n*]*ICUI-FONT-END[^\n*]*\*\/)/g;
  const SIBLING_BEGIN_PAT = `\\/\\*[^\\n*]*${PRESET.siblingMarkerPrefix}-THEME-BEGIN(?:\\s+v[\\d.]+)?[^\\n*]*\\*\\/`;
  const SIBLING_END_PAT = `\\/\\*[^\\n*]*${PRESET.siblingMarkerPrefix}-THEME-END(?:\\s+v[\\d.]+)?[^\\n*]*\\*\\/`;
  const SIBLING_BEGIN_RE = new RegExp(SIBLING_BEGIN_PAT, 'g');
  const SIBLING_END_RE = new RegExp(SIBLING_END_PAT, 'g');
  const SIBLING_PAIR_RE = new RegExp(`${SIBLING_BEGIN_PAT}[\\s\\S]*?${SIBLING_END_PAT}`, 'g');
  const SIBLING_TITLE = PRESET.siblingTitleKo || PRESET.siblingMarkerPrefix;
  const SIBLING_ANCHOR = PRESET.siblingAnchorKey || '';
  const FOREIGN_HTML_BLOCK_RE = /<!--[^>\n]*(?:CNUI|ICUI12)-HTML-BEGIN[^>\n]*-->[\s\S]*?<!--[^>\n]*(?:CNUI|ICUI12)-HTML-END[^>\n]*-->/g;

  const FOLD_MIN = 2;
  const FOLD_MAX = 20;
  const PORTRAIT_MODES = ['auto', 'full', 'portrait', 'split', 'none'];
  const BODY_FONTS = ['ridi', 'pretendard', 'gyeonggi'];
  const HEADING_FONTS = ['same', 'gyeonggi', 'ridi', 'pretendard'];
  const FONT_STACK_RIDI = '"RIDIBatang","리디바탕","AppleMyungjo","Apple 명조","HCR Batang","Batang","바탕","Noto Serif CJK KR","Noto Serif KR","NanumMyeongjo","PCMyungjo",serif';
  const FONT_STACK_GYEONGGI = '"GyeonggiMillenniumTitle","RIDIBatang","AppleMyungjo","HCR Batang","Noto Serif KR",serif';
  const FONT_STACK_PRETENDARD = 'var(--font-ui)';
  const BM_COLORS = ['red', 'gray', 'navy'];
  const BM_JUMP_COLORS = { red: '#f3a8b0', gray: '#d8dfe6', navy: '#a4c2f4' };

  const FONT_IMPORT = __FONT_IMPORT__;
  const FONT_FACE_CSS = __FONT_FACE_CSS__;
  const GYEONGGI_FONT_FACE_CSS = __GYEONGGI_FONT_FACE_CSS__;
  const THEME_VARS_CSS = __THEME_VARS_CSS__;
  const CORE_CSS = __CORE_CSS__;
  const SVG_VARS_CSS = __SVG_VARS_CSS__;
  const PNG_VARS_CSS = __PNG_VARS_CSS__;
  const BM_SVG_VARS_CSS = __BM_SVG_VARS_CSS__;
  const BM_PNG_VARS_CSS = __BM_PNG_VARS_CSS__;
  const NONE_ORNAMENT_CSS = __NONE_ORNAMENT_CSS__;
  const WORD_BREAK_NORMAL_CSS = __WORD_BREAK_NORMAL_CSS__;
  const LITE_EFFECTS_CSS = __LITE_EFFECTS_CSS__;
  const LITE_HEADER_CSS = __LITE_HEADER_CSS__;
  const LITE_FONT_CSS = __LITE_FONT_CSS__;
  const BUNDLED_HTML = __BUNDLED_HTML__;
  const BUNDLED_COLOR_SCHEME = __BUNDLED_COLOR_SCHEME__;
  const MENU_ICON_DATA_URI = __MENU_ICON_DATA_URI__;
  const BRAND_LOGO_DATA_URI = __BRAND_LOGO_DATA_URI__;
  const BRAND_BANNER_DATA_URI = __BRAND_BANNER_DATA_URI__;
  const REPO_URL = 'https://github.com/MiroseVenner/MiroseV-BriarStudy';
  const PROFILE_URL = 'https://github.com/MiroseVenner/';

  const DB_KEYS = ['customCSS', 'guiHTML', 'theme', 'colorScheme', 'colorSchemeName'];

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
    ornamentStyle: c.ornamentStyle,
    wordBreak: c.wordBreak === 'normal' ? 'normal' : 'keep-all',
    bodyFont: BODY_FONTS.includes(c.bodyFont) ? c.bodyFont : 'ridi',
    headingFont: HEADING_FONTS.includes(c.headingFont) ? c.headingFont : 'same',
    portraitMode: c.portraitMode,
    showTurns: !!c.showTurns,
    fixDivMarkdown: !!c.fixDivMarkdown,
    chatFoldEnabled: !!c.chatFoldEnabled,
    chatFoldCount: clampFoldCount(c.chatFoldCount),
    lite: {
      reduceEffects: !!c.lite?.reduceEffects,
      compactHeader: !!c.lite?.compactHeader,
      systemFont: !!c.lite?.systemFont,
    },
  });

  const cfgEqual = (a, b) => JSON.stringify(cloneCfg(a)) === JSON.stringify(cloneCfg(b));
  const cssOptsEqual = (a, b) =>
    a.ornamentStyle === b.ornamentStyle &&
    a.wordBreak === b.wordBreak &&
    a.bodyFont === b.bodyFont &&
    a.headingFont === b.headingFont &&
    !!a.lite?.reduceEffects === !!b.lite?.reduceEffects &&
    !!a.lite?.compactHeader === !!b.lite?.compactHeader &&
    !!a.lite?.systemFont === !!b.lite?.systemFont;

  let config = {
    hostMode: 'auto',
    navMode: 'floating',
    floatPos: 'right',
    floatCollapsed: false,
    ornamentStyle: 'svg',
    wordBreak: 'keep-all',
    bodyFont: 'ridi',
    headingFont: 'same',
    portraitMode: 'auto',
    showTurns: true,
    fixDivMarkdown: true,
    chatFoldEnabled: false,
    chatFoldCount: 6,
    lite: {
      reduceEffects: false,
      compactHeader: false,
      systemFont: false,
    },
  };

  try {
    const saved = await API.pluginStorage.getItem(STORAGE_CFG);
    if (saved && typeof saved === 'object') {
      if (['auto', 'risuai', 'pocketrisu'].includes(saved.hostMode)) config.hostMode = saved.hostMode;
      if (['floating', 'card', 'off'].includes(saved.navMode)) {
        config.navMode = saved.navMode;
      } else if (typeof saved.navEnabled === 'boolean') {
        config.navMode = saved.navEnabled ? 'card' : 'off';
      }
      if (['right', 'left', 'bottom'].includes(saved.floatPos)) config.floatPos = saved.floatPos;
      if (typeof saved.floatCollapsed === 'boolean') config.floatCollapsed = saved.floatCollapsed;
      if (['svg', 'png', 'none'].includes(saved.ornamentStyle)) config.ornamentStyle = saved.ornamentStyle;
      if (['keep-all', 'normal'].includes(saved.wordBreak)) config.wordBreak = saved.wordBreak;
      if (BODY_FONTS.includes(saved.bodyFont)) config.bodyFont = saved.bodyFont;
      if (HEADING_FONTS.includes(saved.headingFont)) config.headingFont = saved.headingFont;
      if (PORTRAIT_MODES.includes(saved.portraitMode)) config.portraitMode = saved.portraitMode;
      if (typeof saved.showTurns === 'boolean') config.showTurns = saved.showTurns;
      if (typeof saved.fixDivMarkdown === 'boolean') config.fixDivMarkdown = saved.fixDivMarkdown;
      if (typeof saved.chatFoldEnabled === 'boolean') config.chatFoldEnabled = saved.chatFoldEnabled;
      if (saved.chatFoldCount !== undefined) config.chatFoldCount = clampFoldCount(saved.chatFoldCount);
      if (saved.lite && typeof saved.lite === 'object') {
        config.lite.reduceEffects = !!saved.lite.reduceEffects;
        config.lite.compactHeader = !!saved.lite.compactHeader;
        config.lite.systemFont = !!saved.lite.systemFont;
      }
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

  let hostDetection = {
    kind: 'unknown',
    label: '표준 V3 호스트 (자동)',
    hasColorSchemeApi: false,
    hasTextThemeApi: false,
    detectedOnce: false,
  };

  const refreshHostDetection = async () => {
    let info = null;
    let hasColorSchemeApi = false;
    let hasTextThemeApi = false;
    try { if (typeof API.getRuntimeInfo === 'function') info = await API.getRuntimeInfo(); } catch {}
    try {
      if (typeof API.getColorScheme === 'function') {
        const cs = await API.getColorScheme();
        if (cs && typeof cs === 'object') hasColorSchemeApi = true;
      }
    } catch {}
    try {
      if (typeof API.getTextTheme === 'function') {
        const tt = await API.getTextTheme();
        if (tt && typeof tt === 'object') hasTextThemeApi = true;
      }
    } catch {}

    const platform = String(info?.platform || '').toLowerCase();
    const save = String(info?.saveMethod || '').toLowerCase();
    const joined = `${platform} ${save}`;
    let kind = 'unknown';
    let label = '표준 V3 호스트 (자동)';
    if (/pocketrisu|pocket-risu|pocket_risu/.test(joined) || /^(server-sqlite|sqlite-server|pocket-sqlite)$/.test(save)) {
      kind = 'pocketrisu';
      label = 'PocketRisu (자동 감지)';
    } else if (/^(electron|tauri)$/.test(platform) || (/^(indexeddb|opfs)$/.test(save) && platform !== 'node')) {
      kind = 'risuai';
      label = 'RisuAI (자동 감지)';
    } else if (platform === 'node' && hasColorSchemeApi && hasTextThemeApi) {
      kind = 'pocketrisu-like';
      label = 'PocketRisu / Node V3 (자동 감지)';
    }

    hostDetection = { kind, label, hasColorSchemeApi, hasTextThemeApi, detectedOnce: true };
    return hostDetection;
  };

  const getEffectiveHostLabel = (cfg = config) => {
    if (cfg.hostMode === 'pocketrisu') return 'PocketRisu (수동 지정)';
    if (cfg.hostMode === 'risuai') return 'RisuAI (수동 지정)';
    return hostDetection.label;
  };

  /* ============================================================================
   * 1. ChangNaem(CNUI) Firewall, Self-Repair CSS/HTML Composition & DB Sync
   * ============================================================================ */

  const normEol = (s) => String(s || '').replace(/\r\n?/g, '\n');

  const shieldForeignCss = (css) => {
    const blocks = [];
    const masked = normEol(css).replace(FOREIGN_CSS_BLOCK_RE, (m) => {
      const idx = blocks.length;
      blocks.push(m);
      return `__BS_FOREIGN_CSS_${idx}__`;
    });
    return { masked, blocks };
  };

  const restoreForeignCss = (masked, blocks) => {
    let out = String(masked || '');
    for (let i = 0; i < blocks.length; i++) {
      out = out.replace(`__BS_FOREIGN_CSS_${i}__`, () => blocks[i]);
    }
    return out;
  };

  const findMarkerSpan = (css) => {
    const { masked } = shieldForeignCss(css);
    const begins = [...masked.matchAll(BEGIN_RE)];
    const ends = [...masked.matchAll(END_RE)];
    if (begins.length === 0 && ends.length === 0) return { state: 'none' };
    if (begins.length === 1 && ends.length === 1 && begins[0].index < ends[0].index) {
      const inside = masked.slice(begins[0].index, ends[0].index + ends[0][0].length);
      if (/__BS_FOREIGN_CSS_\d+__/.test(inside)) return { state: 'broken' };
      return {
        state: 'ok',
        ownMasked: inside,
        beginTag: begins[0][0],
        endTag: ends[0][0],
      };
    }
    return { state: 'broken' };
  };

  // Segment-wise brick-wall removal: orphaned BEGIN can NEVER swallow ChangNaem blocks
  const stripOwnCssBlocks = (maskedCss) => {
    const parts = String(maskedCss || '').split(/(__BS_FOREIGN_CSS_\d+__)/g);
    const cleaned = parts.map((seg) => {
      if (/^__BS_FOREIGN_CSS_\d+__$/.test(seg)) return seg;
      let s = seg.replace(OWN_PAIR_RE, '');
      // Safely cut any orphaned BEGIN up to the next blank-line comment or end of this segment
      const orphanBeginRe = new RegExp(`${OWN_BEGIN_PAT}[\\s\\S]*?(?=\\n\\n\\/\\*|$)`, 'g');
      s = s.replace(orphanBeginRe, '');
      s = s.replace(END_RE, '');
      return s;
    });
    return cleaned.join('');
  };

  const hasSiblingCss = (css) => {
    const { masked } = shieldForeignCss(css);
    SIBLING_BEGIN_RE.lastIndex = 0;
    SIBLING_END_RE.lastIndex = 0;
    return SIBLING_BEGIN_RE.test(masked) || SIBLING_END_RE.test(masked);
  };

  const stripSiblingCssBlocks = (maskedCss) => {
    const parts = String(maskedCss || '').split(/(__BS_FOREIGN_CSS_\d+__)/g);
    const cleaned = parts.map((seg) => {
      if (/^__BS_FOREIGN_CSS_\d+__$/.test(seg)) return seg;
      let s = seg.replace(SIBLING_PAIR_RE, '');
      const orphanSibRe = new RegExp(`${SIBLING_BEGIN_PAT}[\\s\\S]*?(?=\\n\\n\\/\\*|$)`, 'g');
      s = s.replace(orphanSibRe, '');
      s = s.replace(SIBLING_END_RE, '');
      return s;
    });
    return cleaned.join('');
  };

  const composeCssBlock = (cfg = config) => {
    const parts = [];
    parts.push(THEME_VARS_CSS);
    parts.push(cfg.ornamentStyle === 'png' ? PNG_VARS_CSS : SVG_VARS_CSS);
    parts.push(cfg.ornamentStyle === 'png' ? BM_PNG_VARS_CSS : BM_SVG_VARS_CSS);
    const useSystemFont = !!cfg.lite?.systemFont;
    const bFont = BODY_FONTS.includes(cfg.bodyFont) ? cfg.bodyFont : 'ridi';
    const hFont = HEADING_FONTS.includes(cfg.headingFont) ? cfg.headingFont : 'same';
    if (!useSystemFont) {
      if (bFont === 'ridi' || hFont === 'ridi') parts.push(FONT_FACE_CSS);
      if (bFont === 'gyeonggi' || hFont === 'gyeonggi') parts.push(GYEONGGI_FONT_FACE_CSS);
    }
    parts.push(CORE_CSS);
    if (!useSystemFont) {
      const fontVars = [];
      if (bFont === 'pretendard') fontVars.push(`--font-main:${FONT_STACK_PRETENDARD}`);
      else if (bFont === 'gyeonggi') fontVars.push(`--font-main:${FONT_STACK_GYEONGGI}`);
      if (hFont === 'gyeonggi') fontVars.push(`--font-heading:${FONT_STACK_GYEONGGI}`);
      else if (hFont === 'ridi') fontVars.push(`--font-heading:${FONT_STACK_RIDI}`);
      else if (hFont === 'pretendard') fontVars.push(`--font-heading:${FONT_STACK_PRETENDARD}`);
      if (fontVars.length) parts.push(`:root{${fontVars.join(';')}}`);
    }
    if (cfg.ornamentStyle === 'none') parts.push(NONE_ORNAMENT_CSS);
    if (cfg.wordBreak === 'normal') parts.push(WORD_BREAK_NORMAL_CSS);
    if (cfg.lite?.reduceEffects) parts.push(LITE_EFFECTS_CSS);
    if (cfg.lite?.compactHeader) parts.push(LITE_HEADER_CSS);
    if (useSystemFont) parts.push(LITE_FONT_CSS);
    return `${CSS_BEGIN}\n${parts.join('')}\n${CSS_END}`;
  };

  const buildInstalledCss = (currentCss, cfg = config) => {
    const { masked, blocks } = shieldForeignCss(currentCss);
    let other = stripSiblingCssBlocks(stripOwnCssBlocks(masked));
    if (cfg.lite?.systemFont) {
      other = other.replace(FONT_IMPORT, '');
    }
    const imports = [];
    const seen = new Set();
    const addImport = (line) => {
      const clean = line.trim();
      if (clean && !seen.has(clean)) {
        seen.add(clean);
        imports.push(clean);
      }
    };
    if (!cfg.lite?.systemFont) addImport(FONT_IMPORT);
    other = other.replace(/^[ \t]*@import\s+[^;]+;\s*/gm, (m) => {
      addImport(m);
      return '';
    });
    const rest = restoreForeignCss(other, blocks).replace(/^\s*\n+/, '').replace(/\n{3,}/g, '\n\n').trim();
    const block = composeCssBlock(cfg);
    const head = imports.length ? `${imports.join('\n')}\n\n` : '';
    return `${head}${block}${rest ? '\n\n' + rest : ''}`;
  };

  const buildRemovedCss = (currentCss) => {
    const { masked, blocks } = shieldForeignCss(currentCss);
    let other = stripOwnCssBlocks(masked).replace(FONT_IMPORT, '');
    return restoreForeignCss(other, blocks).replace(/^\s*\n+/, '').replace(/\n{3,}/g, '\n\n').trim();
  };

  const extractForeignHtmlBlocks = (html) => {
    const blocks = [];
    const stripped = normEol(html).replace(FOREIGN_HTML_BLOCK_RE, (m) => {
      blocks.push(m.trim());
      return '';
    });
    return { stripped: stripped.trim(), blocks };
  };

  const inspectGuiHtml = (html) => {
    const { stripped, blocks } = extractForeignHtmlBlocks(html);
    const target = normEol(BUNDLED_HTML).trim();
    const exact = stripped === target;
    const structural =
      exact ||
      (stripped.includes('class="briar-study') &&
        stripped.includes('class="study-card"') &&
        stripped.includes('<risutextbox></risutextbox>'));
    return { installed: structural, exact, hasForeignHtml: blocks.length > 0 };
  };

  const buildInstalledGuiHtml = (currentHtml) => {
    const { blocks } = extractForeignHtmlBlocks(currentHtml);
    const base = normEol(BUNDLED_HTML).trim();
    return blocks.length ? `${base}\n\n${blocks.join('\n\n')}` : base;
  };

  const buildRemovedGuiHtml = (currentHtml, backupHtml = '') => {
    const { blocks } = extractForeignHtmlBlocks(currentHtml);
    const base = normEol(backupHtml).trim();
    if (!blocks.length) return base;
    if (!base) return blocks.join('\n\n');
    const missing = blocks.filter((b) => !base.includes(b));
    return missing.length ? `${base}\n\n${missing.join('\n\n')}` : base;
  };

  const inspectState = (db, cfg = config) => {
    const css = String(db?.customCSS || '');
    const html = String(db?.guiHTML || '');
    const theme = String(db?.theme || '');
    const span = findMarkerSpan(css);
    const cssBroken = span.state === 'broken';
    const cssInstalled = span.state === 'ok';
    const cssOwn = cssInstalled ? span.ownMasked : '';
    const expectedBlock = composeCssBlock(cfg);
    const hasFontImport = css.includes(FONT_IMPORT);
    const importMatches = cfg.lite?.systemFont ? !hasFontImport : hasFontImport;
    const isLatestMarker = cssInstalled && span.beginTag === CSS_BEGIN && span.endTag === CSS_END;
    const cssLatest = isLatestMarker && cssOwn === expectedBlock && importMatches;
    const htmlInfo = inspectGuiHtml(html);
    const htmlInstalled = htmlInfo.installed;
    const themeActive = theme === 'customHTML';
    const fullyInstalled = cssInstalled && htmlInstalled && themeActive;
    const hasChangNaem = /ICUI12-MANAGED-BEGIN|ICUI-FONT-BEGIN/.test(css) || htmlInfo.hasForeignHtml;
    const siblingCssInstalled = hasSiblingCss(css);

    let statusKey = 'needed';
    if (dualPluginDetected || (siblingCssInstalled && cssInstalled)) statusKey = 'conflict';
    else if (cssBroken) statusKey = 'repair';
    else if (fullyInstalled && cssLatest) statusKey = 'installed';
    else if (cssInstalled || htmlInstalled) statusKey = fullyInstalled ? 'update' : 'partial';
    if (!cssInstalled && siblingCssInstalled && statusKey !== 'conflict') statusKey = 'needed';

    return {
      css,
      cssOwn,
      html,
      theme,
      cssInstalled,
      isLatestMarker,
      cssLatest,
      cssBroken,
      htmlInstalled,
      themeActive,
      fullyInstalled,
      anyInstalled: cssInstalled || cssBroken || (htmlInstalled && !siblingCssInstalled),
      hasChangNaem,
      siblingCssInstalled,
      siblingTitle: SIBLING_TITLE,
      statusKey,
    };
  };

  let lastDbSnapshot = null;
  let dualPluginDetected = false;
  let isConflictPaused = false;
  let conflictReason = '';

  const readCurrentColorScheme = async (db) => {
    try {
      if (typeof API.getColorScheme === 'function') {
        const cs = await API.getColorScheme();
        if (cs && cs.scheme) return { name: cs.name || 'custom', scheme: cs.scheme };
      }
    } catch {}
    return { name: db?.colorSchemeName ?? 'default', scheme: db?.colorScheme ?? null };
  };

  const applyColorSchemeViaApi = async (scheme) => {
    try {
      if (typeof API.setColorScheme === 'function') {
        await API.setColorScheme(scheme);
        return true;
      }
    } catch {}
    try {
      if (typeof API.changeColorScheme === 'function') {
        await API.changeColorScheme('custom', scheme);
        return true;
      }
    } catch {}
    return false;
  };

  const restoreColorSchemeViaApi = async (backup) => {
    if (!backup || typeof backup !== 'object') return false;
    if (backup.colorSchemeName && backup.colorSchemeName !== 'custom') {
      try {
        if (typeof API.changeColorScheme === 'function') {
          await API.changeColorScheme(backup.colorSchemeName);
          return true;
        }
      } catch {}
    }
    if (backup.colorScheme) return await applyColorSchemeViaApi(backup.colorScheme);
    return false;
  };

  const flushCustomCssLive = async () => {
    try {
      if (typeof API.getTextTheme !== 'function') return false;
      const tt = await API.getTextTheme();
      const name = typeof tt === 'string' ? tt : tt?.name;
      if (name === 'custom' && tt?.customTheme && typeof API.setCustomTextTheme === 'function') {
        await API.setCustomTextTheme(tt.customTheme);
        return true;
      }
      if ((name === 'standard' || name === 'highcontrast') && typeof API.changeTextTheme === 'function') {
        await API.changeTextTheme(name);
        return true;
      }
    } catch {}
    return false;
  };

  const grantedPerms = new Set();

  const withContainerHiddenForPermission = async (fn) => {
    const shouldToggle = isSettingsModalOpen && typeof API.hideContainer === 'function' && typeof API.showContainer === 'function';
    if (shouldToggle) {
      try { await API.hideContainer(); } catch {}
    }
    try {
      return await fn();
    } finally {
      if (shouldToggle && isSettingsModalOpen && !unloaded) {
        try { await API.showContainer('fullscreen'); } catch {}
      }
    }
  };

  const ensureDbWritePermission = async (purpose, { forceHide = false } = {}) => {
    if (typeof API.requestPluginPermission === 'function') {
      const needHide = isSettingsModalOpen && (forceHide || !grantedPerms.has('dbWrite'));
      let ok = false;
      try {
        ok = !!(needHide
          ? await withContainerHiddenForPermission(() => API.requestPluginPermission('dbWrite'))
          : await API.requestPluginPermission('dbWrite'));
      } catch (err) {
        throw new Error(`${purpose} 중단: dbWrite 권한 확인 오류 (${err?.message || String(err)})`);
      }
      if (ok) {
        grantedPerms.add('dbWrite');
        return true;
      }
      grantedPerms.delete('dbWrite');
      // Never bypass explicit dbWrite denial
      throw new Error(`${purpose} 중단: 데이터베이스 쓰기(dbWrite) 권한이 거부되었습니다.`);
    }
    const isPocket =
      config.hostMode === 'pocketrisu' ||
      hostDetection.kind === 'pocketrisu' ||
      hostDetection.kind === 'pocketrisu-like';
    if (isPocket && typeof API.setDatabaseLite === 'function') return true;
    throw new Error(`${purpose} 중단: requestPluginPermission("dbWrite") API를 사용할 수 없습니다.`);
  };

  const requestAllFourPermissions = async (purpose, { requireDbWrite = true, forceHide = false } = {}) => {
    const res = {
      supported: typeof API.requestPluginPermission === 'function',
      dbRead: false,
      dbWrite: false,
      mainDom: false,
      replacer: false,
      optionalDenied: [],
    };
    const run = async () => {
      try {
        const db = await API.getDatabase(DB_KEYS);
        if (db) { lastDbSnapshot = db; res.dbRead = true; }
      } catch {}
      try {
        const doc = await ensureRootDoc();
        if (doc) res.mainDom = true;
      } catch {}
      try {
        await ensureDisplayMarkdownFix();
        res.replacer = !!displayFixRegistered;
      } catch {}
      if (!res.mainDom) res.optionalDenied.push('화면(DOM) 제어');
      if (!res.replacer) res.optionalDenied.push('대사 보정 훅');

      if (typeof API.requestPluginPermission === 'function') {
        let ok = false;
        try {
          ok = !!(await API.requestPluginPermission('dbWrite'));
        } catch (err) {
          if (requireDbWrite) throw new Error(`${purpose} 중단: dbWrite 권한 확인 오류 (${err?.message || String(err)})`);
        }
        if (ok) {
          grantedPerms.add('dbWrite');
          res.dbWrite = true;
        } else {
          grantedPerms.delete('dbWrite');
          res.dbWrite = false;
          if (requireDbWrite) {
            throw new Error(`${purpose} 중단: 데이터베이스 쓰기(dbWrite) 권한이 거부되었습니다.`);
          }
        }
      } else {
        const isPocket =
          config.hostMode === 'pocketrisu' ||
          hostDetection.kind === 'pocketrisu' ||
          hostDetection.kind === 'pocketrisu-like';
        if (isPocket && typeof API.setDatabaseLite === 'function') {
          res.dbWrite = true;
        } else if (requireDbWrite) {
          throw new Error(`${purpose} 중단: requestPluginPermission("dbWrite") API를 사용할 수 없습니다.`);
        }
      }
    };
    const needHide = isSettingsModalOpen && (forceHide || !grantedPerms.has('dbWrite'));
    if (needHide) await withContainerHiddenForPermission(run);
    else await run();
    return res;
  };

  const writeDatabaseWithRetry = async (purpose, buildPlanFn, failMsg) => {
    await ensureDbWritePermission(purpose);
    let freshDb = await API.getDatabase(DB_KEYS);
    if (!freshDb) throw new Error('데이터베이스 읽기 권한이 필요합니다.');
    let plan = await buildPlanFn(freshDb);
    if (!plan || plan.noop) {
      lastDbSnapshot = freshDb;
      return { after: freshDb, flushedLive: false, noop: true };
    }
    try {
      await API.setDatabaseLite(plan.patch);
    } catch (err) {
      const msg = String(err?.message || '');
      if (msg.includes('dbWrite permission was just granted')) {
        freshDb = await API.getDatabase(DB_KEYS);
        if (!freshDb) throw new Error('권한 승인 후 데이터베이스 재조회 실패');
        plan = await buildPlanFn(freshDb);
        if (!plan || plan.noop) {
          lastDbSnapshot = freshDb;
          return { after: freshDb, flushedLive: false, noop: true };
        }
        await API.setDatabaseLite(plan.patch);
      } else {
        throw err;
      }
    }
    const after = await API.getDatabase(plan.verifyKeys || DB_KEYS);
    if (!after || !plan.verify(after)) {
      throw new Error(failMsg || '저장 후 검증에 실패했습니다.');
    }
    lastDbSnapshot = { ...(lastDbSnapshot || {}), ...after };
    const flushedLive = Object.hasOwn(plan.patch, 'customCSS') ? await flushCustomCssLive() : false;
    return { after, flushedLive, noop: false };
  };

  const applyCssOptionsOnly = async () => {
    await ensureDbWritePermission('CSS 옵션 일괄 적용');
    const check = await API.getDatabase(DB_KEYS);
    if (!check) return { updated: false, flushedLive: false };
    lastDbSnapshot = check;
    const state = inspectState(check, config);
    if (!state.cssInstalled && !state.cssBroken) return { updated: false, flushedLive: false };

    const res = await writeDatabaseWithRetry(
      'CSS 옵션 일괄 적용',
      async (freshDb) => {
        const nextCss = buildInstalledCss(freshDb.customCSS || '', config);
        if (nextCss === String(freshDb.customCSS || '')) return { noop: true };
        return {
          noop: false,
          patch: { customCSS: nextCss },
          verifyKeys: ['customCSS'],
          verify: (after) => String(after.customCSS || '') === nextCss,
        };
      },
      'CSS 옵션 반영 후 저장 검증에 실패했습니다.'
    );
    return { updated: true, flushedLive: res.flushedLive };
  };

  const installTheme = async () => {
    if (!hostDetection.detectedOnce) await refreshHostDetection();
    const permRes = await requestAllFourPermissions(`${PRESET.titleKo} 테마 설치`, { requireDbWrite: true });
    let backupSaved = false;
    let csApplied = false;
    const res = await writeDatabaseWithRetry(
      `${PRESET.titleKo} 테마 설치`,
      async (freshDb) => {
        const s = inspectState(freshDb, config);
        if (!backupSaved) {
          const existingBackup = await API.pluginStorage.getItem(STORAGE_BACKUP);
          if (!existingBackup && !s.fullyInstalled) {
            if (s.siblingCssInstalled || s.htmlInstalled) {
              // Switching from sibling theme: never store sibling customHTML/ColorScheme as neutral backup
              await API.pluginStorage.setItem(STORAGE_BACKUP, {
                theme: 'standard',
                guiHTML: '',
                colorScheme: null,
                colorSchemeName: 'default',
                cssHashBefore: hash(freshDb.customCSS || ''),
                switchedFromSibling: PRESET.siblingMarkerPrefix,
                at: new Date().toISOString(),
              });
            } else {
              const curCs = await readCurrentColorScheme(freshDb);
              await API.pluginStorage.setItem(STORAGE_BACKUP, {
                theme: freshDb.theme ?? 'standard',
                guiHTML: freshDb.guiHTML ?? '',
                colorScheme: curCs.scheme ?? null,
                colorSchemeName: curCs.name ?? 'default',
                cssHashBefore: hash(freshDb.customCSS || ''),
                at: new Date().toISOString(),
              });
            }
          }
          backupSaved = true;
        }
        if (!csApplied) csApplied = await applyColorSchemeViaApi(BUNDLED_COLOR_SCHEME);
        const nextCss = buildInstalledCss(freshDb.customCSS || '', config);
        const nextHtml = buildInstalledGuiHtml(freshDb.guiHTML || '');
        const patch = {
          customCSS: nextCss,
          guiHTML: nextHtml,
          theme: 'customHTML',
          colorSchemeName: 'custom',
        };
        if (!csApplied) patch.colorScheme = BUNDLED_COLOR_SCHEME;
        return {
          noop: false,
          patch,
          verifyKeys: DB_KEYS,
          verify: (after) =>
            String(after.customCSS || '') === nextCss &&
            String(after.guiHTML || '') === nextHtml,
        };
      },
      '테마 저장 후 검증에 실패했습니다.'
    );
    return { ...res, optionalDenied: permRes.optionalDenied || [] };
  };

  const uninstallTheme = async () => {
    const backup = await API.pluginStorage.getItem(STORAGE_BACKUP);
    let csRestored = false;
    const res = await writeDatabaseWithRetry(
      `${PRESET.titleKo} 테마 제거`,
      async (freshDb) => {
        const s = inspectState(freshDb, config);
        if (s.siblingCssInstalled && !s.cssInstalled && !s.cssBroken) {
          throw new Error(`현재 ${SIBLING_TITLE} 테마가 활성화되어 있습니다. ${SIBLING_TITLE} 설정에서 제거하거나, 이 플러그인을 비활성화해 주세요.`);
        }
        if (!csRestored && backup) csRestored = await restoreColorSchemeViaApi(backup);
        const nextCss = buildRemovedCss(freshDb.customCSS || '');
        const patch = { customCSS: nextCss };
        if (backup && typeof backup === 'object') {
          patch.theme = backup.theme ?? 'standard';
          patch.guiHTML = buildRemovedGuiHtml(freshDb.guiHTML || '', backup.guiHTML || '');
          if (backup.colorSchemeName) patch.colorSchemeName = backup.colorSchemeName;
          if (!csRestored && backup.colorScheme) patch.colorScheme = backup.colorScheme;
        } else if (s.htmlInstalled) {
          patch.guiHTML = buildRemovedGuiHtml(freshDb.guiHTML || '', '');
          if (freshDb.theme === 'customHTML') patch.theme = 'standard';
        }
        return {
          noop: false,
          patch,
          verifyKeys: DB_KEYS,
          verify: (after) => String(after.customCSS || '') === nextCss,
        };
      },
      '테마 제거 후 저장 검증에 실패했습니다.'
    );
    try { await API.pluginStorage.removeItem(STORAGE_BACKUP); } catch {}
    await stopRuntime();
    return res;
  };

  /* ============================================================================
   * 2. Post-HTML-Block Markdown Auto-Fixer (CommonMark Type-6 <div> & Media Guard)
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

  const hoistLargeDataUris = (text) => {
    if (!text.includes('data:')) return { text, slots: null };
    const slots = [];
    const masked = text.replace(MD_LARGE_DATA_URI_RE, (whole) => {
      const idx = slots.length;
      slots.push(whole);
      return `\x06BS_DATA_${idx}\x07`;
    });
    return { text: masked, slots: slots.length ? slots : null };
  };

  const restoreLargeDataUris = (text, slots) => {
    if (!slots || !slots.length) return text;
    return text.replace(/\x06BS_DATA_(\d+)\x07/g, (_, idx) => slots[Number(idx)] ?? '');
  };

  const separateStandaloneMediaLines = (text) => {
    const lines = text.split('\n');
    if (lines.length < 2) return text;
    const closedTags = collectClosedTags(text);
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

      const isCbsClose = MD_CBS_CLOSE_END_RE.test(rawLine);
      const isMediaLine = rawLine.length <= 1200 && MD_STANDALONE_MEDIA_LINE_RE.test(rawLine);
      if (!isMediaLine && !isCbsClose) continue;
      if (trimmed.startsWith('[') && ((trimmed.includes('|') && trimmed.includes(':')) || trimmed.endsWith(':]'))) continue;

      let j = i + 1;
      while (j < lines.length) {
        const rj = lines[j].endsWith('\r') ? lines[j].slice(0, -1) : lines[j];
        if (rj.trim() !== '') break;
        j += 1;
      }
      if (j >= lines.length) continue;
      const nextRaw = lines[j].endsWith('\r') ? lines[j].slice(0, -1) : lines[j];
      const nextTrim = nextRaw.trim();
      if (
        nextTrim.startsWith('<') ||
        nextTrim.startsWith('[') ||
        nextTrim.startsWith('{{') ||
        nextTrim.startsWith('![') ||
        /^(`{3,}|~{3,})/.test(nextTrim)
      ) continue;
      if (MD_QUOTE_OR_PROSE_START_RE.test(nextTrim)) {
        // Non-whitespace HTML comment barrier with blank lines on BOTH sides:
        // stops downstream bot editdisplay regexes (\s* / \n+) from eating the blank line,
        // terminates CommonMark Type-6/7 HTML blocks cleanly without <br> or empty <p>,
        // and DOMPurify strips <!--bs--> invisibly.
        out.push('');
        out.push('<!--bs-->');
        out.push('');
        i = j - 1;
      }
    }
    return out.join('\n');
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
    const hoisted = hoistLargeDataUris(content);
    const work = hoisted.text;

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
        if (!isClose && !isSelfClose && !isUnclosedCustom) {
          blockDepth += 1;
          continue;
        }
        if (isClose && blockDepth > 0) blockDepth -= 1;
        const isMediaVoid = isSelfClose || (isUnclosedCustom && (MD_CUSTOM_MEDIA_TAGS.has(tag) || MD_MEDIA_ATTR_RE.test(tok)));
        if (!isClose && !isMediaVoid) continue;

        const rest = work.slice(cursor);
        const nlMatch = rest.match(/^([ \t]*(?:<br\s*\/?>[ \t]*)*)(\r?\n)(?![ \t]*\r?\n)/i);
        if (nlMatch) {
          const afterNl = rest.slice(nlMatch[0].length);
          const trimmedNext = afterNl.replace(/^[ \t]+/, '');
          const isTopClose = blockDepth === 0;
          const isUnbalancedQuoteRecovery = isClose && tag === 'div' && blockDepth > 0 && MD_QUOTE_START_RE.test(trimmedNext);
          if ((isTopClose || isUnbalancedQuoteRecovery) && trimmedNext && !trimmedNext.startsWith('<') && !/^(`{3,}|~{3,})/.test(trimmedNext)) {
            out += nlMatch[1] + nlMatch[2] + '\n';
            cursor += nlMatch[0].length;
            MD_TOKEN_RE.lastIndex = cursor;
            if (isUnbalancedQuoteRecovery) blockDepth = 0;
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

    const pass1b = pass1.replace(MD_INLINE_MEDIA_SAME_LINE_RE, '$1\n\n');
    const pass2 = separateStandaloneMediaLines(pass1b);
    const finalOut = restoreLargeDataUris(pass2, hoisted.slots);
    if (cacheable) {
      if (mdFixCache.size >= MD_FIX_CACHE_MAX) {
        const oldest = mdFixCache.keys().next().value;
        if (oldest !== undefined) mdFixCache.delete(oldest);
      }
      mdFixCache.set(content, finalOut);
    }
    return finalOut;
  };

  let displayFixRegistered = false;
  const handleDisplayMarkdownFix = async (content) => {
    if (unloaded || isConflictPaused || !config.fixDivMarkdown) return content;
    try { return fixPostBlockMarkdown(content); } catch { return content; }
  };

  const ensureDisplayMarkdownFix = async () => {
    if (displayFixRegistered || typeof API.addRisuScriptHandler !== 'function') return;
    try {
      await API.addRisuScriptHandler('display', handleDisplayMarkdownFix);
      displayFixRegistered = true;
    } catch {}
  };

  /* ============================================================================
   * 3. Menu 1-Line Label & Native Gray-Bordered Status Pill Badge (Zero-Lag)
   * ============================================================================ */

  const MENU_STATUS_PRESETS = {
    installed: { key: 'installed', text: '설치됨',    border: 'rgba(156,163,175,0.58)', bg: 'rgba(156,163,175,0.13)', color: '#d4d8de' },
    update:    { key: 'update',    text: '업뎃 필요', border: 'rgba(174,168,154,0.64)', bg: 'rgba(174,168,154,0.14)', color: '#e2dcd0' },
    partial:   { key: 'partial',   text: '일부 설치', border: 'rgba(160,164,170,0.56)', bg: 'rgba(160,164,170,0.10)', color: '#c8cdd4' },
    repair:    { key: 'repair',    text: '복구 필요', border: 'rgba(186,158,158,0.66)', bg: 'rgba(186,158,158,0.14)', color: '#e8d4d4' },
    conflict:  { key: 'conflict',  text: '충돌 경고', border: 'rgba(201,115,124,0.72)', bg: 'rgba(166,43,58,0.22)',   color: '#f3c6cb' },
    needed:    { key: 'needed',    text: '설치 필요', border: 'rgba(148,154,164,0.54)', bg: 'rgba(148,154,164,0.09)', color: '#bcc2cc' },
  };

  let unloaded = false;
  let isSettingsModalOpen = false;
  let rootDoc = null;

  const unwrap = async (safeArr) => {
    if (!safeArr) return [];
    if (Array.isArray(safeArr)) return safeArr;
    if (typeof API.unwarpSafeArray === 'function') return (await API.unwarpSafeArray(safeArr)) || [];
    if (typeof API.unwrapSafeArray === 'function') return (await API.unwrapSafeArray(safeArr)) || [];
    return [];
  };

  const ensureRootDoc = async () => {
    if (!rootDoc) {
      try { rootDoc = await API.getRootDocument(); } catch { rootDoc = null; }
    }
    return rootDoc;
  };

  const setElStyle = async (el, css) => {
    if (!el) return;
    if (typeof el.setStyleAttribute === 'function') await el.setStyleAttribute(css);
    else if (typeof el.setStyle === 'function') await el.setStyle(css);
  };

  const menuIconHtml = () => {
    const k = PRESET.anchorKey;
    return `<img src="${MENU_ICON_DATA_URI}" width="18" height="18" class="${k}" data-menu-anchor="${k}" aria-label="${k}" style="width:18px;height:18px;object-fit:contain;display:inline-block;vertical-align:middle;flex-shrink:0;" />`;
  };

  let lastMenuSig = '';
  let currentMenuStatus = MENU_STATUS_PRESETS.needed;
  let menuBadgeSyncing = false;
  let menuBadgeTimer = null;

  const menuBadgeStyle = (st) =>
    `display:inline-flex;align-items:center;justify-content:center;margin-left:5px;padding:1px 5px;` +
    `border:1px solid ${st.border};border-radius:5px;background:${st.bg};color:${st.color};` +
    `font-family:var(--font-ui,-apple-system,BlinkMacSystemFont,"Pretendard","Noto Sans KR",sans-serif);` +
    `font-size:10px;font-weight:600;line-height:1.35;letter-spacing:-0.01em;` +
    `white-space:nowrap;flex-shrink:0;pointer-events:none;vertical-align:middle;`;

  const syncMenuStatusBadge = async () => {
    if (unloaded || menuBadgeSyncing) return;
    menuBadgeSyncing = true;
    try {
      const doc = await ensureRootDoc();
      if (!doc) return;
      const k = PRESET.anchorKey;
      const anchorSel = `[data-menu-anchor="${k}"], [class*="${k}"], [aria-label="${k}"]`;
      // Step 0 Zero-Lag Guard: 1 IPC check — exit immediately if settings/menu is not open
      const host = await doc.querySelector(`.rs-setting-cont, [role="menu"], ${anchorSel}`);
      if (!host) return;

      const btns = [];
      const seen = new Set();
      const pushBtn = (el) => { if (el && !seen.has(el)) { seen.add(el); btns.push(el); } };
      try {
        const viaHas = await unwrap(await doc.querySelectorAll(
          `button:has([data-menu-anchor="${k}"]), button:has([class*="${k}"]), button:has([aria-label="${k}"])`
        ));
        for (const b of viaHas) pushBtn(b);
      } catch {}
      if (!btns.length) {
        try {
          const anchors = await unwrap(await doc.querySelectorAll(anchorSel));
          for (const a of anchors) {
            let cur = a;
            for (let depth = 0; depth < 4 && cur; depth++) {
              cur = typeof cur.getParent === 'function' ? await cur.getParent() : null;
              if (!cur) break;
              let tag = '';
              try {
                if (typeof cur.getNodeName === 'function') tag = String(await cur.getNodeName() || '').toUpperCase();
                else if (typeof cur.nodeName === 'string') tag = cur.nodeName.toUpperCase();
              } catch {}
              if (tag === 'BUTTON' || tag === 'A') { pushBtn(cur); break; }
            }
          }
        } catch {}
      }
      if (!btns.length) return;

      // Lightweight dual-plugin check while settings menu is already open (1 IPC only when menu visible)
      if (SIBLING_ANCHOR) {
        try {
          const sibAnchor = await doc.querySelector(`[data-menu-anchor="${SIBLING_ANCHOR}"], [class*="${SIBLING_ANCHOR}"], [aria-label="${SIBLING_ANCHOR}"]`);
          if (sibAnchor && !dualPluginDetected) {
            dualPluginDetected = true;
            currentMenuStatus = MENU_STATUS_PRESETS.conflict;
          }
        } catch {}
      }

      const st = currentMenuStatus || MENU_STATUS_PRESETS.needed;
      const sig = `${st.key}|${st.text}`;
      for (const btn of btns) {
        let badge = null;
        try { badge = await btn.querySelector(`[${PRESET.badgeAttr}="1"]`); } catch {}
        if (!badge) {
          badge = await doc.createElement('span');
          await badge.setAttribute(PRESET.badgeAttr, '1');
          await btn.appendChild(badge);
        }
        const prev = await badge.getAttribute(PRESET.badgeStateAttr);
        if (prev !== sig) {
          await badge.setAttribute(PRESET.badgeStateAttr, sig);
          await setElStyle(badge, menuBadgeStyle(st));
          await badge.setTextContent(st.text);
        }
      }
    } catch {} finally {
      menuBadgeSyncing = false;
    }
  };

  const scheduleMenuBadgeSync = () => {
    if (unloaded) return;
    if (menuBadgeTimer) clearTimeout(menuBadgeTimer);
    menuBadgeTimer = setTimeout(() => {
      menuBadgeTimer = null;
      syncMenuStatusBadge().catch(() => {});
    }, 180);
  };

  const refreshMenuLabel = async (dbOverride = null) => {
    try {
      let db = dbOverride;
      if (!db) {
        try { db = await API.getDatabase(DB_KEYS); lastDbSnapshot = db; } catch {}
      }
      const state = db ? inspectState(db, config) : { statusKey: 'needed' };
      currentMenuStatus = MENU_STATUS_PRESETS[state.statusKey] || MENU_STATUS_PRESETS.needed;
      const iconHtml = menuIconHtml();
      const sig = `${PRESET.menuLabel}|${iconHtml}`;
      if (sig !== lastMenuSig) {
        await API.registerSetting(PRESET.menuLabel, () => showSettings('theme'), iconHtml, 'html', MENU_ID);
        lastMenuSig = sig;
      }
      await syncMenuStatusBadge();
      scheduleMenuBadgeSync();
    } catch (e) {
      console.warn(`[${PRESET.logTag}] Menu registration failed:`, e);
    }
  };

  let shortcutBtnIds = [];
  const unregisterShortcutButtons = async () => {
    if (!shortcutBtnIds.length) return;
    const ids = shortcutBtnIds.slice();
    shortcutBtnIds = [];
    if (typeof API.unregisterUIPart === 'function') {
      for (const id of ids) {
        try { await API.unregisterUIPart(id); } catch {}
      }
    }
  };

  const syncShortcutButtons = async () => {
    if (unloaded || typeof API.registerButton !== 'function') return;
    if (isConflictPaused) {
      await unregisterShortcutButtons();
      return;
    }
    const nextIds = [];
    const label = `${PRESET.menuLabel} 책갈피`;
    for (const [loc, id] of [['hamburger', BTN_HAMBURGER_ID], ['chat', BTN_CHAT_ID]]) {
      try {
        const res = await API.registerButton(
          { name: label, icon: MENU_ICON_DATA_URI, iconType: 'img', location: loc, id },
          () => { showSettings('bookmarks'); }
        );
        nextIds.push(res?.id || id);
      } catch {}
    }
    if (nextIds.length) shortcutBtnIds = nextIds;
  };

  /* ============================================================================
   * 4. Zero-Lag Unified Runtime (Navigator, Fold, Turns/Bookmarks, Portrait Frame)
   *    - Shallow childList observers only (no deep subtree observation)
   *    - Zero character-DB polling during streaming or idle
   *    - NO temp DOM measurement in document.body
   *    - NO < 1000ms background setInterval
   * ============================================================================ */

  const ATTR_ID = 'x-bs-nav-id';
  const ATTR_DONE = 'x-bs-nav-done';
  // Ownership-scoped selectors (legacy un-tagged widgets are treated as own for clean upgrade)
  const OWN_FLOAT_SEL = `[x-bs-float-nav][x-bs-owner="${PRESET.markerPrefix}"], [x-bs-float-nav]:not([x-bs-owner])`;
  const OWN_CARD_NAV_SEL = `[x-bs-nav-owner][x-bs-owner="${PRESET.markerPrefix}"], [x-bs-nav-owner]:not([x-bs-owner])`;
  const SIBLING_FLOAT_SEL = `[x-bs-float-nav][x-bs-owner="${PRESET.siblingMarkerPrefix}"]`;
  const NAV_CLASS = 'bs-nav-bar';
  const NAV_BUTTONS = [
    { action: 'first', icon: '⤒', label: '처음', cls: 'bs-nav-btn bs-nav-first' },
    { action: 'prev',  icon: '↑', label: '이전', cls: 'bs-nav-btn bs-nav-prev' },
    { action: 'next',  icon: '↓', label: '다음', cls: 'bs-nav-btn bs-nav-next' },
    { action: 'last',  icon: '⤓', label: '끝',   cls: 'bs-nav-btn bs-nav-last' },
  ];

  let uidSeq = 0;
  let bodyShallowObserver = null;
  let chatScreenObserver = null;
  let chatShallowObserver = null;
  let composerAttrObserver = null;
  let runtimePollTimer = null;
  let runtimeDebounceTimer = null;
  let runtimeQueue = Promise.resolve();
  let lastRuntimeSig = '';
  let lastChatCoord = '';
  let lastPrefoldAttr = null;
  let pendingBookmarkJump = null;
  let preserveFoldOnNextCoord = false;
  let pendingSettingsCloseObs = null;
  let cachedReversed = null;
  let cachedRoomKey = 'default';
  let cachedRoomMeta = { charId: '', charName: '', sessionId: '', sessionName: '', charIdx: -1, chatIdx: -1 };
  let foldExtraShown = 0;
  let foldShowAll = false;
  let tightExpandOverride = false;
  let lastFloatAutoCompact = false;
  let lastFloatSig = '';
  const portraitAspectCache = new Map();

  const enqueueRuntime = (fn) => {
    const p = runtimeQueue.then(fn, fn);
    runtimeQueue = p.catch(() => {});
    return p;
  };

  const isPocketRisuHost = async (doc) => {
    if (config.hostMode === 'pocketrisu') return true;
    if (config.hostMode === 'risuai') return false;
    if (hostDetection.kind === 'pocketrisu' || hostDetection.kind === 'pocketrisu-like') return true;
    if (!doc) return false;
    try {
      if (await doc.querySelector('.default-chat-screen .plugin-compat-items-stretch')) return true;
      if ((await doc.querySelector('.isolate.grow.h-full')) && (await doc.querySelector('.absolute.right-3.bottom-16.z-40'))) return true;
    } catch {}
    return false;
  };

  const getSortedCards = async () => {
    const doc = await ensureRootDoc();
    if (!doc) return [];
    const cards = await unwrap(await doc.querySelectorAll('.briar-study'));
    if (!cards.length) return [];
    const measured = await Promise.all(
      cards.map(async (el) => {
        try {
          const [rect, uid, f1, f2] = await Promise.all([
            el.getBoundingClientRect(),
            el.getAttribute(ATTR_ID),
            el.getAttribute('x-bs-folded'),
            el.getAttribute('x-bs-card-folded'),
          ]);
          if (f1 === '1' || f2 === '1' || !rect || rect.height <= 0) return null;
          return { el, top: rect.top, bottom: rect.bottom, height: rect.height, uid };
        } catch { return null; }
      })
    );
    return measured.filter(Boolean).sort((a, b) => a.top - b.top);
  };

  const getViewRect = async () => {
    const doc = await ensureRootDoc();
    if (!doc) return { top: 0, bottom: 800 };
    try {
      const scr = await doc.querySelector('.default-chat-screen');
      if (scr) {
        const rect = await scr.getBoundingClientRect();
        if (rect && typeof rect.top === 'number' && rect.height > 0) {
          return { top: Math.max(0, rect.top), bottom: rect.bottom };
        }
      }
    } catch {}
    return { top: 0, bottom: 800 };
  };

  const navigateCard = async (currentUid, pos, action) => {
    const items = await getSortedCards();
    if (!items.length) return;
    const myIdx = items.findIndex((item) => item.uid === currentUid);
    const curIdx = myIdx >= 0 ? myIdx : 0;
    let target = null;
    let block = 'start';
    if (action === 'first') { target = items[0].el; block = 'start'; }
    else if (action === 'last') { target = items[items.length - 1].el; block = 'end'; }
    else if (pos === 'top') {
      if (action === 'prev') { target = items[curIdx > 0 ? curIdx - 1 : 0].el; block = 'start'; }
      else { target = items[curIdx].el; block = 'end'; }
    } else {
      if (action === 'prev') { target = items[curIdx].el; block = 'start'; }
      else { target = items[curIdx < items.length - 1 ? curIdx + 1 : items.length - 1].el; block = 'end'; }
    }
    if (target) await target.scrollIntoView({ behavior: 'smooth', block });
  };

  // Matches PocketRisu DefaultChatScreen.svelte navigateMessage/scrollToLoadedTop/Bottom (skipping folded cards)
  const navigateFloating = async (action) => {
    const items = await getSortedCards();
    if (!items.length) return;
    const view = await getViewRect();
    const threshold = 30;
    let activeIdx = items.findIndex((item) => item.bottom > view.top + threshold);
    if (activeIdx < 0) activeIdx = items.length - 1;
    let target = null;
    let block = 'start';
    if (action === 'first') {
      target = items[0].el;
      block = 'start';
    } else if (action === 'last') {
      target = items[items.length - 1].el;
      block = 'end';
    } else if (action === 'prev') {
      const topVisible = items[activeIdx].top >= view.top - threshold;
      target = !topVisible
        ? items[activeIdx].el
        : items[activeIdx > 0 ? activeIdx - 1 : 0].el;
      block = 'start';
    } else if (action === 'next') {
      const bottomVisible = items[activeIdx].bottom <= view.bottom + threshold;
      if (!bottomVisible) {
        target = items[activeIdx].el;
        block = 'end';
      } else if (activeIdx < items.length - 1) {
        target = items[activeIdx + 1].el;
        block = 'start';
      } else {
        target = items[items.length - 1].el;
        block = 'end';
      }
    }
    if (target) await target.scrollIntoView({ behavior: 'smooth', block });
  };

  const scrollToTurnCard = async (doc, targetTurn, behavior = 'smooth') => {
    const tNum = Number(targetTurn);
    if (!doc || !Number.isFinite(tNum) || tNum < 1) return false;
    const findCard = async () => {
      let el = await doc.querySelector(`.briar-study[x-bs-turn-n="${tNum}"]`);
      if (el) return el;
      const all = await unwrap(await doc.querySelectorAll('.briar-study'));
      if (!all.length || tNum > all.length) return null;
      const rev = cachedReversed === true;
      return rev ? all[all.length - tNum] : all[tNum - 1];
    };
    let target = await findCard();
    if (!target) return false;
    const [f1, f2] = await Promise.all([
      target.getAttribute('x-bs-folded'),
      target.getAttribute('x-bs-card-folded'),
    ]);
    if (f1 === '1' || f2 === '1') {
      foldShowAll = true;
      await runUnifiedSync(true);
      target = (await findCard()) || target;
    }
    try { await target.scrollIntoView({ behavior, block: 'start' }); return true; } catch { return false; }
  };

  const jumpToBookmark = async (color) => {
    const roomBm = bookmarksStore[cachedRoomKey];
    const targetTurn = roomBm && Number(roomBm[color]);
    if (!targetTurn || targetTurn < 1) return;
    const doc = await ensureRootDoc();
    if (!doc) return;
    await scrollToTurnCard(doc, targetTurn);
  };

  const createNavBar = async (doc, uid, pos) => {
    const nav = await doc.createElement('div');
    await nav.setClassName(`${NAV_CLASS} bs-nav-${pos}`);
    await nav.setAttribute('x-bs-nav-owner', uid);
    await nav.setAttribute('x-bs-owner', PRESET.markerPrefix);
    await nav.setAttribute('x-bs-nav-pos', pos);
    for (const def of NAV_BUTTONS) {
      const btn = await doc.createElement('button');
      await btn.setClassName(def.cls);
      await btn.setAttribute('x-bs-action', def.action);
      const ico = await doc.createElement('span');
      await ico.setClassName('bs-nav-ico');
      await ico.setAttribute('x-bs-nav-part', 'ico');
      await ico.setTextContent(def.icon);
      const txt = await doc.createElement('span');
      await txt.setClassName('bs-nav-txt');
      await txt.setAttribute('x-bs-nav-part', 'txt');
      await txt.setTextContent(def.label);
      await btn.appendChild(ico);
      await btn.appendChild(txt);
      await btn.addEventListener('click', async () => { await navigateCard(uid, pos, def.action); });
      await nav.appendChild(btn);
    }
    return nav;
  };

  const mountCardNavIfNeeded = async (doc, card) => {
    try {
      if ((await card.getAttribute(ATTR_DONE)) === '1') return;
      let uid = await card.getAttribute(ATTR_ID);
      if (!uid) {
        uid = 'bs-' + (++uidSeq);
        await card.setAttribute(ATTR_ID, uid);
      }
      if (!(await card.querySelector('[x-bs-nav-pos="top"]'))) {
        await card.prepend(await createNavBar(doc, uid, 'top'));
      }
      if (!(await card.querySelector('[x-bs-nav-pos="bottom"]'))) {
        await card.appendChild(await createNavBar(doc, uid, 'bottom'));
      }
      // O(1) CSS attribute markers (replaces 14 slow :has() selectors!)
      await card.setAttribute('x-bs-has-nav-top', '1');
      await card.setAttribute('x-bs-has-nav-bot', '1');
      await card.setAttribute(ATTR_DONE, '1');
    } catch {}
  };

  const removeAllCardNavBars = async (doc) => {
    try {
      const navs = await unwrap(await doc.querySelectorAll(OWN_CARD_NAV_SEL));
      for (const nav of navs) await nav.remove();
      const cards = await unwrap(await doc.querySelectorAll(`.briar-study[${ATTR_DONE}="1"]`));
      for (const card of cards) {
        await card.setAttribute(ATTR_DONE, '0');
        await card.setAttribute('x-bs-has-nav-top', '0');
        await card.setAttribute('x-bs-has-nav-bot', '0');
      }
    } catch {}
  };

  // --- Adaptive Portrait Framing (Zero temp-DOM, memory-cached by src!) ---
  const extractUrlFromBg = (bg) => {
    const m = String(bg || '').match(/url\((["']?)(.+?)\1\)/i);
    return m ? m[2] : '';
  };

  const portraitInflight = new Map();
  const cachePortraitAspect = (src, val) => {
    if (portraitAspectCache.size >= 256 && !portraitAspectCache.has(src)) {
      const oldest = portraitAspectCache.keys().next().value;
      if (oldest !== undefined) portraitAspectCache.delete(oldest);
    }
    portraitAspectCache.set(src, val);
  };

  const probeAspectInMemory = (src) => {
    if (!src || typeof Image === 'undefined') return Promise.resolve(null);
    if (portraitAspectCache.has(src)) return Promise.resolve(portraitAspectCache.get(src));
    // Relative host paths (e.g. /api/asset/...) cannot load inside about:srcdoc (null origin); skip in 0ms
    if (src.startsWith('/')) {
      cachePortraitAspect(src, null);
      return Promise.resolve(null);
    }
    if (portraitInflight.has(src)) return portraitInflight.get(src);
    const p = new Promise((resolve) => {
      let settled = false;
      const done = (val) => {
        if (settled) return;
        settled = true;
        portraitInflight.delete(src);
        cachePortraitAspect(src, val);
        resolve(val);
      };
      const timer = setTimeout(() => done(null), 400);
      try {
        const img = new Image();
        img.onload = () => {
          clearTimeout(timer);
          const w = img.naturalWidth || 0;
          const h = img.naturalHeight || 0;
          done(w > 0 && h > 0 ? w / h : null);
        };
        img.onerror = () => { clearTimeout(timer); done(null); };
        img.src = src;
      } catch {
        clearTimeout(timer);
        done(null);
      }
    });
    portraitInflight.set(src, p);
    return p;
  };

  const syncPortraitFrameOnCard = async (card) => {
    const mode = config.portraitMode || 'auto';
    try {
      if ((await card.getAttribute('x-bs-pf-sig')) === mode) return;
      if (mode !== 'auto') {
        await card.setAttribute('x-bs-pframe', mode);
        await card.setAttribute('x-bs-pf-sig', mode);
        return;
      }
      // Auto mode: find avatar src once, use memory cache or pure in-memory Image probe (0 temp DOM!)
      let src = '';
      let attrW = 0;
      let attrH = 0;
      const imgEl = await card.querySelector('.full-image-frame img');
      if (imgEl) {
        src = String((await imgEl.getAttribute('src')) || '');
        attrW = Number((await imgEl.getAttribute('width')) || 0);
        attrH = Number((await imgEl.getAttribute('height')) || 0);
      } else {
        const bgDiv = await card.querySelector('.full-image-frame div[style*="background"]');
        if (bgDiv) {
          const st = String((await bgDiv.getAttribute('style')) || '');
          src = extractUrlFromBg(st);
        }
      }
      let ratio = null;
      if (attrW > 0 && attrH > 0) {
        ratio = attrW / attrH;
      } else if (src) {
        ratio = await probeAspectInMemory(src);
      }
      const chosen = ratio !== null ? (ratio >= 1.15 ? 'full' : 'portrait') : 'portrait';
      await card.setAttribute('x-bs-pframe', chosen);
      await card.setAttribute('x-bs-pf-sig', mode);
    } catch {}
  };

  // --- Turn Counter (n / m) & 3-Color Wax Ribbon Bookmarks (DOM-only, zero DB polling) ---
  const closeAllBookmarkPopovers = async (doc) => {
    try {
      const pops = await unwrap(await doc.querySelectorAll('[x-bs-bm-pop]'));
      for (const p of pops) await p.remove();
    } catch {}
  };

  const applyBookmarkVisualOnCard = async (doc, card, turnN) => {
    const roomBm = bookmarksStore[cachedRoomKey] || {};
    let activeColor = '';
    for (const c of BM_COLORS) {
      if (Number(roomBm[c]) === turnN) { activeColor = c; break; }
    }
    const badge = await card.querySelector('[x-bs-turn-badge="1"]');
    if (badge) await badge.setAttribute('x-bs-bm-color', activeColor || 'none');

    let ribbon = await card.querySelector('[x-bs-bm-ribbon]');
    if (activeColor) {
      if (!ribbon) {
        ribbon = await doc.createElement('div');
        await ribbon.setAttribute('x-bs-bm-ribbon', activeColor);
        await card.appendChild(ribbon);
      } else if ((await ribbon.getAttribute('x-bs-bm-ribbon')) !== activeColor) {
        await ribbon.setAttribute('x-bs-bm-ribbon', activeColor);
      }
    } else if (ribbon) {
      await ribbon.remove();
    }
  };

  const cleanMetaText = (raw, maxLen = 80) =>
    String(raw || '').replace(/\s+/g, ' ').trim().slice(0, maxLen);

  // RisuAI/PocketRisu SafeElement exposes textContent()/innerText() (NOT getTextContent())
  const readSafeText = async (el) => {
    if (!el) return '';
    try {
      if (typeof el.textContent === 'function') return String((await el.textContent()) || '');
      if (typeof el.innerText === 'function') return String((await el.innerText()) || '');
      if (typeof el.getTextContent === 'function') return String((await el.getTextContent()) || '');
    } catch {}
    return '';
  };

  // Lightweight O(1) integer IPC (0 chat-log serialization); getCurrentChatIndex() is ONLY safe when charIdx >= 0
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

  const hasAnyBookmarkEntry = (entry) =>
    !!(entry && typeof entry === 'object' && BM_COLORS.some((c) => Number(entry[c]) >= 1));

  const makeSessionKey = (meta) => {
    const cid = String(meta?.charId || '').trim();
    const cname = cleanMetaText(meta?.charName || '', 64);
    const cIdx = Number.isFinite(Number(meta?.charIdx)) && Number(meta.charIdx) >= 0 ? `ci${Number(meta.charIdx)}` : '';
    const cTok = cid || cname || cIdx || 'char';

    const sid = String(meta?.sessionId || '').trim();
    const sname = cleanMetaText(meta?.sessionName || '', 80);
    const sIdx = Number.isFinite(Number(meta?.chatIdx)) && Number(meta.chatIdx) >= 0 ? `pi${Number(meta.chatIdx)}` : '';
    const sTok = sid || (sname ? (sIdx ? `${sname}#${sIdx}` : sname) : sIdx) || 'default';
    return `bm_${hash(`${cTok}||${sTok}`)}`;
  };

  const resolveDomRoomContext = async (doc, firstChronoCard, charIdx = -1, chatIdx = -1) => {
    let charName = '';
    try {
      let nameEl = await doc.querySelector('.briar-study.role-char .profile-name');
      if (!nameEl && firstChronoCard) nameEl = await firstChronoCard.querySelector('.profile-name');
      if (nameEl) charName = cleanMetaText(await readSafeText(nameEl), 64);
    } catch {}

    let domSessionIdx = '';
    let domSessionName = '';
    try {
      const selChat = await doc.querySelector('.setting-area [data-risu-chat-idx].bg-selected');
      if (selChat) {
        domSessionIdx = String((await selChat.getAttribute('data-risu-chat-idx')) || '').trim();
        domSessionName = cleanMetaText(await readSafeText(selChat), 80);
      }
    } catch {}

    const effChatIdx = chatIdx >= 0
      ? chatIdx
      : (domSessionIdx !== '' && Number.isFinite(Number(domSessionIdx)) ? Number(domSessionIdx) : -1);

    // Only reuse cached charName if we are confirmed to be on the SAME character index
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
      if (charIdx >= 0 && Number.isFinite(Number(e.charIdx)) && Number(e.charIdx) >= 0) {
        return Number(e.charIdx) === charIdx;
      }
      return false;
    };

    let matchedKey = '';
    if (effChatIdx >= 0 || domSessionName) {
      // Pass 1: exact chatIdx match (guarding against renamed/reordered session name mismatch)
      if (effChatIdx >= 0) {
        for (const [k, e] of entries) {
          if (!isSameChar(e)) continue;
          const eIdx = Number.isFinite(Number(e.chatIdx)) && Number(e.chatIdx) >= 0 ? Number(e.chatIdx) : -1;
          if (eIdx === effChatIdx) {
            if (domSessionName && e.sessionName && cleanMetaText(e.sessionName, 80) !== domSessionName) continue;
            matchedKey = k;
            break;
          }
        }
      }
      // Pass 2: exact sessionName match within the SAME character
      if (!matchedKey && domSessionName) {
        for (const [k, e] of entries) {
          if (!isSameChar(e)) continue;
          if (e.sessionName && cleanMetaText(e.sessionName, 80) === domSessionName) {
            matchedKey = k;
            break;
          }
        }
      }
      if (!matchedKey) {
        const fallbackName = domSessionName || (effChatIdx >= 0 ? `채팅 #${effChatIdx + 1}` : '');
        matchedKey = makeSessionKey({ charName, charIdx, sessionName: fallbackName, chatIdx: effChatIdx });
      }
      const existing = bookmarksStore[matchedKey] || {};
      const sameCachedChar = (charName && cachedRoomMeta.charName === charName) || (charIdx >= 0 && cachedRoomMeta.charIdx === charIdx);
      cachedRoomKey = matchedKey;
      cachedRoomMeta = {
        charId: existing.charId || (sameCachedChar ? cachedRoomMeta.charId : ''),
        charName: charName || existing.charName || '',
        sessionId: existing.sessionId || '',
        sessionName: domSessionName || existing.sessionName || (effChatIdx >= 0 ? `채팅 #${effChatIdx + 1}` : ''),
        charIdx,
        chatIdx: effChatIdx,
      };
      return;
    }

    // Fallback when neither chatIdx nor sidebar session is available
    let bestKey = '';
    let bestTs = -1;
    for (const [k, e] of entries) {
      if (!hasAnyBookmarkEntry(e) || !isSameChar(e)) continue;
      const ts = Number(e.updatedAt || 0);
      if (ts >= bestTs) { bestTs = ts; bestKey = k; }
    }
    if (!bestKey) bestKey = makeSessionKey({ charName, charIdx, chatIdx: -1 });
    const existing = bookmarksStore[bestKey] || {};
    cachedRoomKey = bestKey;
    cachedRoomMeta = {
      charId: existing.charId || '',
      charName: charName || existing.charName || '',
      sessionId: existing.sessionId || '',
      sessionName: existing.sessionName || '',
      charIdx,
      chatIdx: -1,
    };
  };

  // Explicit Track-B metadata lookup: called ONLY when the user clicks a bookmark button (0 calls during streaming/idle!)
  const captureAuthoritativeRoomMeta = async () => {
    const { charIdx, chatIdx } = await readActiveIndices();
    const sameCachedChar = charIdx < 0 || cachedRoomMeta.charIdx === charIdx;
    let charId = sameCachedChar ? (cachedRoomMeta.charId || '') : '';
    let charName = sameCachedChar ? (cachedRoomMeta.charName || '') : '';
    let sessionId = '';
    let sessionName = '';
    let pageIdx = chatIdx >= 0 ? chatIdx : 0;
    try {
      if (typeof API.getCharacter === 'function') {
        const ch = await API.getCharacter();
        if (ch && typeof ch === 'object') {
          if (ch.name) charName = cleanMetaText(ch.name, 64);
          if (ch.chaId || ch.id) charId = String(ch.chaId || ch.id).trim();
          if (Number.isFinite(Number(ch.chatPage)) && Number(ch.chatPage) >= 0) {
            pageIdx = Number(ch.chatPage);
          }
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

  const toggleBookmarkForTurn = async (doc, turnN, color) => {
    const meta = await captureAuthoritativeRoomMeta();
    const targetKey = makeSessionKey(meta);
    const base = (bookmarksStore[targetKey] && typeof bookmarksStore[targetKey] === 'object')
      ? { ...bookmarksStore[targetKey] }
      : {};

    const roomBm = { ...base, ...meta, updatedAt: Date.now() };
    if (color === 'clear') {
      for (const c of BM_COLORS) {
        if (Number(roomBm[c]) === turnN) delete roomBm[c];
      }
    } else {
      const prev = Number(roomBm[color]) === turnN;
      for (const c of BM_COLORS) {
        if (Number(roomBm[c]) === turnN) delete roomBm[c];
      }
      if (!prev) roomBm[color] = turnN;
    }

    if (hasAnyBookmarkEntry(roomBm)) {
      bookmarksStore[targetKey] = roomBm;
    } else {
      delete bookmarksStore[targetKey];
    }
    cachedRoomKey = targetKey;
    cachedRoomMeta = meta;
    await saveBookmarksStore();
    await closeAllBookmarkPopovers(doc);
    await runUnifiedSync(true);
  };

  // --- Cross-Session & Cross-Character Bookmark Jump (Track-B explicit click) ---
  const OWN_JUMP_BANNER_SEL = `[x-bs-jump-banner="1"][x-bs-owner="${PRESET.markerPrefix}"]`;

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
        if (unloaded || isSettingsModalOpen || !pendingBookmarkJump) return;
        setTimeout(() => { tryFulfillPendingBookmarkJump().catch(() => {}); }, 30);
      });
      await pendingSettingsCloseObs.observe(rsParent, { childList: true });
    } catch {}
  };

  const removeJumpBanner = async (doc) => {
    await disconnectPendingSettingsObs();
    if (!doc) return;
    try {
      const els = await unwrap(await doc.querySelectorAll(OWN_JUMP_BANNER_SEL));
      for (const el of els) await el.remove();
    } catch {}
  };

  const mountJumpBanner = async (doc, jump, mode = 'wait-char') => {
    if (!doc || !jump) return;
    try {
      const els = await unwrap(await doc.querySelectorAll(OWN_JUMP_BANNER_SEL));
      for (const el of els) await el.remove();
    } catch {}
    const body = await doc.querySelector('body');
    if (!body) return;
    const bar = await doc.createElement('div');
    await bar.setAttribute('x-bs-jump-banner', '1');
    await bar.setAttribute('x-bs-owner', PRESET.markerPrefix);
    await bar.setAttribute('x-bs-jump-mode', mode);
    const reduceEffects = !!config.lite?.reduceEffects;
    const shadowCss = reduceEffects ? '' : 'box-shadow:0 4px 10px rgba(0,0,0,0.42);';
    await setElStyle(
      bar,
      `position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:10px;max-width:min(92vw,560px);padding:9px 12px 9px 14px;border-radius:12px;background:${PRESET.navBg};border:1.5px solid ${PRESET.navBorder};color:${PRESET.navText};${shadowCss}font-family:-apple-system,BlinkMacSystemFont,"Pretendard","Noto Sans KR",sans-serif;font-size:12.5px;line-height:1.45;`
    );
    const msg = await doc.createElement('span');
    await msg.setAttribute('x-bs-jump-msg', '1');
    await setElStyle(msg, 'flex:1;min-width:0;word-break:keep-all;');
    const text = mode === 'wait-close'
      ? `✦ [${jump.sessionName}] ${jump.turn}턴으로 이동 준비 완료 — RisuAI 설정창(← / ✕)을 닫으면 바로 이동해 있습니다.`
      : `✦ 좌측 캐릭터 목록에서 [${jump.charName}]을(를) 클릭하면 [${jump.sessionName}] ${jump.turn}턴으로 바로 이동합니다.`;
    await msg.setTextContent(text);
    await bar.appendChild(msg);

    const cancelBtn = await doc.createElement('button');
    await cancelBtn.setAttribute('x-bs-jump-cancel', '1');
    await setElStyle(
      cancelBtn,
      `flex:none;padding:4px 9px;border-radius:7px;border:1px solid ${PRESET.navBorder};background:transparent;color:${PRESET.navAccent};font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;touch-action:manipulation;`
    );
    await cancelBtn.setTextContent('취소');
    await cancelBtn.addEventListener('click', async () => {
      pendingBookmarkJump = null;
      await removeJumpBanner(doc);
    });
    await bar.appendChild(cancelBtn);
    await body.appendChild(bar);
  };

  const isEntryMatchingChar = (ch, charIdx, entry) => {
    if (!ch || !entry) return false;
    const chId = String(ch.chaId || ch.id || '').trim();
    if (entry.charId && chId) return chId === String(entry.charId).trim();
    const chName = cleanMetaText(ch.name || '', 64);
    if (entry.charName && chName) return chName === cleanMetaText(entry.charName, 64);
    if (Number.isFinite(Number(entry.charIdx)) && Number(entry.charIdx) >= 0 && charIdx >= 0) {
      return Number(entry.charIdx) === charIdx;
    }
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
    if (eIdx >= 0 && eIdx < chats.length) return eIdx;
    return -1;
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

  const navigateToSavedBookmark = async (sessionKey, color, closeModalFn) => {
    const entry = bookmarksStore?.[sessionKey];
    const targetTurn = Number(entry?.[color]);
    if (!entry || !Number.isFinite(targetTurn) || targetTurn < 1) {
      return { ok: false, msg: '책갈피 정보를 찾을 수 없습니다.' };
    }
    // 1. Force-close plugin container immediately (0 blocking IPC before hideContainer!)
    if (typeof closeModalFn === 'function') await closeModalFn();

    const jump = {
      sessionKey,
      color,
      turn: targetTurn,
      charId: String(entry.charId || '').trim(),
      charName: cleanMetaText(entry.charName || '캐릭터', 64),
      charIdx: Number.isFinite(Number(entry.charIdx)) ? Number(entry.charIdx) : -1,
      sessionId: String(entry.sessionId || '').trim(),
      sessionName: cleanMetaText(entry.sessionName || '채팅 세션', 80),
      chatIdx: Number.isFinite(Number(entry.chatIdx)) ? Number(entry.chatIdx) : -1,
      expiresAt: Date.now() + 120000,
    };
    pendingBookmarkJump = jump;

    const doc = await ensureRootDoc();
    const { charIdx } = await readActiveIndices();
    let ch = null;
    if (charIdx >= 0 && typeof API.getCharacter === 'function') {
      try { ch = await API.getCharacter(); } catch {}
    }
    const sameChar = !!(ch && isEntryMatchingChar(ch, charIdx, jump));
    if (sameChar) {
      const targetPage = findTargetChatIndex(ch, jump);
      if (config.chatFoldEnabled) {
        foldShowAll = true;
        preserveFoldOnNextCoord = true;
      }
      // Switch chat session in the background right away
      await switchChatPageInBg(ch, targetPage);
      const rsOpen = !!(doc && (await doc.querySelector('.rs-setting-cont')));
      if (!rsOpen) {
        await tryFulfillPendingBookmarkJump();
        return { ok: true, mode: 'direct' };
      }
      await mountJumpBanner(doc, jump, 'wait-close');
      await watchHostSettingsClose(doc);
      return { ok: true, mode: 'background-ready' };
    }

    // Different character (or home screen): RisuAI API v3.0 cannot switch selectedCharID programmatically.
    await mountJumpBanner(doc, jump, 'wait-char');
    await watchHostSettingsClose(doc);
    return { ok: true, mode: 'pending-char' };
  };

  let fulfillingPendingJump = false;
  const tryFulfillPendingBookmarkJump = async () => {
    if (!pendingBookmarkJump || fulfillingPendingJump || unloaded || isSettingsModalOpen) return;
    const doc = await ensureRootDoc();
    if (!doc) return;
    if (Date.now() > pendingBookmarkJump.expiresAt) {
      pendingBookmarkJump = null;
      await removeJumpBanner(doc);
      return;
    }
    // Wait until RisuAI host settings (.rs-setting-cont) is closed and chat screen is visible
    if (await doc.querySelector('.rs-setting-cont')) return;
    await disconnectPendingSettingsObs();
    attachShallowWatchers().catch(() => {});

    const { charIdx } = await readActiveIndices();
    if (charIdx < 0 || typeof API.getCharacter !== 'function') return;
    fulfillingPendingJump = true;
    try {
      const ch = await API.getCharacter();
      if (!pendingBookmarkJump || !isEntryMatchingChar(ch, charIdx, pendingBookmarkJump)) {
        return;
      }
      const jump = pendingBookmarkJump;
      pendingBookmarkJump = null;
      await removeJumpBanner(doc);

      const targetPage = findTargetChatIndex(ch, jump);
      if (config.chatFoldEnabled) {
        foldShowAll = true;
        preserveFoldOnNextCoord = true;
      }
      await switchChatPageInBg(ch, targetPage);

      // Wait briefly for Svelte to mount .briar-study cards after settings close or chatPage change
      for (let i = 0; i < 20; i++) {
        if (await doc.querySelector('.briar-study')) break;
        await new Promise((r) => setTimeout(r, 60));
      }
      lastRuntimeSig = '';
      await runUnifiedSync(true);
      await scrollToTurnCard(doc, jump.turn, 'auto');
      // One settle re-align after image headers/portrait frames finish layout
      await new Promise((r) => setTimeout(r, 160));
      await runUnifiedSync(false);
      await scrollToTurnCard(doc, jump.turn, 'auto');
    } catch {} finally {
      fulfillingPendingJump = false;
    }
  };

  const openBookmarkPopover = async (doc, card, turnN) => {
    const existing = await card.querySelector('[x-bs-bm-pop="1"]');
    await closeAllBookmarkPopovers(doc);
    if (existing) return;

    const roomBm = bookmarksStore[cachedRoomKey] || {};
    const activeColor = BM_COLORS.find((c) => Number(roomBm[c]) === turnN) || '';
    const pop = await doc.createElement('div');
    await pop.setAttribute('x-bs-bm-pop', '1');
    for (const c of BM_COLORS) {
      const btn = await doc.createElement('button');
      await btn.setAttribute('x-bs-bm-pick', c);
      if (activeColor === c) await btn.setAttribute('x-bs-bm-active', '1');
      const ico = await doc.createElement('span');
      await ico.setAttribute('x-bs-bm-ico', c);
      await setElStyle(ico, `display:inline-block;width:18px;height:26px;flex:none;background-image:var(--bs-bm-${c});background-position:center;background-size:contain;background-repeat:no-repeat;pointer-events:none;`);
      await btn.appendChild(ico);
      await btn.addEventListener('click', async () => { await toggleBookmarkForTurn(doc, turnN, c); });
      await pop.appendChild(btn);
    }
    const clr = await doc.createElement('button');
    await clr.setAttribute('x-bs-bm-pick', 'clear');
    await clr.setTextContent('✕');
    await clr.addEventListener('click', async () => { await toggleBookmarkForTurn(doc, turnN, 'clear'); });
    await pop.appendChild(clr);
    await card.appendChild(pop);
  };

  const removeAllTurnsAndBookmarks = async (doc) => {
    try {
      const els = await unwrap(await doc.querySelectorAll('[x-bs-turn-badge],[x-bs-bm-pop],[x-bs-bm-ribbon]'));
      for (const el of els) await el.remove();
    } catch {}
  };

  // --- Chat History Fold (Keep Recent N Messages 2..20) + 0ms CSS Pre-Fold ---
  const syncBodyPrefoldAttr = async (doc, clear = false) => {
    if (!doc) return;
    const want = (!clear && !isConflictPaused && config.chatFoldEnabled)
      ? String(clampFoldCount(config.chatFoldCount))
      : '0';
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
          if (p2 && typeof p2.matches === 'function' && (await p2.matches('.chat-message-container'))) {
            return p2;
          }
        }
        if (!(await p1.matches('.flex-col-reverse'))) {
          const innerCards = await unwrap(await p1.querySelectorAll('.briar-study'));
          if (innerCards.length <= 1) return p1;
        }
      }
    } catch {}
    return card;
  };

  // Restored from proven v1.1.1: 8-level .flex-col-reverse check + bounding-rect top comparison fallback
  const isChatListReversed = async (cards) => {
    if (!cards || !cards.length) return null;
    try {
      let cur = cards[0];
      for (let i = 0; i < 8 && cur && typeof cur.getParent === 'function'; i++) {
        cur = await cur.getParent();
        if (!cur) break;
        if (typeof cur.matches === 'function' && (await cur.matches('.flex-col-reverse'))) {
          return true;
        }
      }
    } catch {}
    try {
      const vis = [];
      for (const c of cards) {
        const [f1, f2] = await Promise.all([
          c.getAttribute('x-bs-folded'),
          c.getAttribute('x-bs-card-folded'),
        ]);
        if (f1 === '1' || f2 === '1') continue;
        const r = await c.getBoundingClientRect();
        if (r && r.height > 0) vis.push(r.top);
        if (vis.length >= 6) break;
      }
      if (vis.length >= 2) return vis[0] > vis[vis.length - 1];
    } catch {}
    return cards.length >= 2 ? false : null;
  };

  const setFoldState = async (target, card, folded) => {
    const want = folded ? '1' : '0';
    if ((await target.getAttribute('x-bs-folded')) !== want) {
      await target.setAttribute('x-bs-folded', want);
      if (typeof target.setStyle === 'function') await target.setStyle('display', folded ? 'none' : '');
    }
    if (card && card !== target && (await card.getAttribute('x-bs-card-folded')) !== want) {
      await card.setAttribute('x-bs-card-folded', want);
    }
  };

  const removeFoldBanners = async (doc) => {
    try {
      const banners = await unwrap(await doc.querySelectorAll('[x-bs-fold-banner]'));
      for (const b of banners) await b.remove();
      const marked = await unwrap(await doc.querySelectorAll('.briar-study[x-bs-has-fold="1"]'));
      for (const c of marked) await c.setAttribute('x-bs-has-fold', '0');
    } catch {}
  };

  const unfoldAllCards = async (doc) => {
    await syncChatBodyFoldManaged(doc, false);
    try {
      const foldedEls = await unwrap(await doc.querySelectorAll('[x-bs-folded="1"]'));
      for (const el of foldedEls) {
        await el.setAttribute('x-bs-folded', '0');
        if (typeof el.setStyle === 'function') await el.setStyle('display', '');
      }
      const foldedCards = await unwrap(await doc.querySelectorAll('[x-bs-card-folded="1"]'));
      for (const el of foldedCards) await el.setAttribute('x-bs-card-folded', '0');
    } catch {}
    await removeFoldBanners(doc);
  };

  const buildFoldBanner = async (doc, hiddenCount, totalCount, limit) => {
    const reduceEffects = !!config.lite?.reduceEffects;
    const shadowCss = reduceEffects ? '' : 'box-shadow:0 4px 10px rgba(0,0,0,0.32);';
    const banner = await doc.createElement('div');
    await banner.setAttribute('x-bs-fold-banner', '1');
    await banner.setAttribute('x-bs-fold-state', hiddenCount > 0 ? 'folded' : 'expanded');
    await setElStyle(
      banner,
      `position:relative;z-index:5;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;width:min(520px,100%);min-height:38px;margin:0 auto 10px;padding:5px 12px;background:${PRESET.navBg};border:1px solid ${PRESET.navBorder};border-radius:12px;${shadowCss}color:${PRESET.navAccent};font-family:-apple-system,BlinkMacSystemFont,"Pretendard","Noto Sans KR",sans-serif;font-size:12.5px;line-height:1.3;`
    );
    const label = await doc.createElement('span');
    await label.setAttribute('x-bs-fold-label', '1');
    await setElStyle(label, `font-weight:600;color:${PRESET.navAccent};`);
    await label.setTextContent(hiddenCount > 0 ? `✦ 이전 채팅 ${hiddenCount}개 가려짐` : `✦ 전체 ${totalCount}개 표시 중`);
    await banner.appendChild(label);

    const actions = await doc.createElement('div');
    await actions.setAttribute('x-bs-fold-actions', '1');
    await setElStyle(actions, 'display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;');

    const makeBtn = async (act, text) => {
      const btn = await doc.createElement('button');
      await btn.setAttribute('x-bs-fold-act', act);
      await setElStyle(
        btn,
        `min-height:28px;padding:4px 10px;border:1px solid ${PRESET.navSep};border-radius:8px;background:${PRESET.navSurface};color:${PRESET.navText};font-family:inherit;font-size:12px;font-weight:600;line-height:1.1;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;`
      );
      await btn.setTextContent(text);
      await btn.addEventListener('click', async () => {
        if (act === 'more') foldExtraShown += 5;
        else if (act === 'all') foldShowAll = true;
        else if (act === 'refold') { foldShowAll = false; foldExtraShown = 0; }
        await runUnifiedSync(true);
      });
      return btn;
    };
    if (hiddenCount > 0) {
      await actions.appendChild(await makeBtn('more', '+5개 보기'));
      await actions.appendChild(await makeBtn('all', '전체 보기'));
    } else {
      await actions.appendChild(await makeBtn('refold', `최근 ${limit}개만 보기`));
    }
    await banner.appendChild(actions);
    return banner;
  };

  // --- Floating Navigator & PocketRisu Native Nav (GPU-safe, blur-free) ---
  const findPocketRisuNativeNav = async (doc) => {
    try {
      return (
        (await doc.querySelector('[x-bs-pr-nav="1"]')) ||
        (await doc.querySelector('[x-bs-pr-nav="off"]')) ||
        (await doc.querySelector('[x-bs-pr-nav="suppressed"]')) ||
        (await doc.querySelector('.absolute.right-3.bottom-16.z-40'))
      );
    } catch { return null; }
  };

  const removeFloatingNav = async (doc) => {
    try {
      const floats = await unwrap(await doc.querySelectorAll(OWN_FLOAT_SEL));
      for (const el of floats) await el.remove();
    } catch {}
  };

  const restorePocketRisuNativeNav = async (doc) => {
    try {
      const navs = await unwrap(await doc.querySelectorAll('[x-bs-pr-nav]'));
      for (const nav of navs) {
        const extras = await unwrap(await nav.querySelectorAll('[x-bs-float-toggle],[x-bs-bm-jump]'));
        for (const t of extras) await t.remove();
        const btns = await unwrap(await nav.querySelectorAll('button'));
        for (const b of btns) await setElStyle(b, '');
        const divs = await unwrap(await nav.querySelectorAll('div'));
        for (const d of divs) await setElStyle(d, '');
        await setElStyle(nav, '');
        await nav.setAttribute('x-bs-pr-nav', '0');
        await nav.setAttribute('x-bs-pr-hidden', '0');
        await nav.setAttribute('x-bs-pr-auto-compact', '0');
        await nav.setAttribute('x-bs-pr-horiz', '0');
        await nav.setAttribute('x-bs-float-collapsed', '0');
      }
    } catch {}
  };

  const suppressPocketRisuNativeNav = async (doc, reason = 'suppressed') => {
    if (!(await isPocketRisuHost(doc))) return;
    try {
      const nativeNav = await findPocketRisuNativeNav(doc);
      if (!nativeNav) return;
      const extras = await unwrap(await nativeNav.querySelectorAll('[x-bs-float-toggle],[x-bs-bm-jump]'));
      for (const t of extras) await t.remove();
      await nativeNav.setAttribute('x-bs-pr-nav', reason);
      await nativeNav.setAttribute('x-bs-pr-hidden', '1');
      await setElStyle(nativeNav, 'display:none;');
    } catch {}
  };

  const measureComposerTopAbs = async (doc, hostRect) => {
    if (!doc || !hostRect || hostRect.height <= 0) return null;
    const sels = [
      '.default-chat-screen > .sticky',
      '#risu-input-bar',
      '.default-chat-screen .plugin-compat-items-stretch',
      '.default-chat-screen textarea.text-input-area',
    ];
    let minTop = null;
    for (const sel of sels) {
      try {
        const el = await doc.querySelector(sel);
        if (!el) continue;
        const r = await el.getBoundingClientRect();
        if (!r || r.height <= 0 || r.bottom < hostRect.bottom - 140 || r.top < hostRect.top - 20) continue;
        if (minTop === null || r.top < minTop) minTop = r.top;
      } catch {}
    }
    return minTop;
  };

  const resolveFloatHost = async (doc) => {
    try {
      let cur = await doc.querySelector('.default-chat-screen');
      if (cur && typeof cur.getParent === 'function') {
        cur = await cur.getParent();
        const fallback = cur;
        for (let i = 0; i < 6 && cur; i++) {
          if (typeof cur.matches === 'function' && ((await cur.matches('.grow.h-full.relative')) || (await cur.matches('.grow.relative')))) {
            const r = await cur.getBoundingClientRect().catch(() => null);
            if (r?.height > 100) return { host: cur, posMode: 'absolute', width: r.width || 900 };
          }
          cur = await cur.getParent();
        }
        if (fallback && (typeof fallback.matches !== 'function' || !(await fallback.matches('body')))) {
          const r = await fallback.getBoundingClientRect().catch(() => null);
          if (r?.height > 100) return { host: fallback, posMode: 'absolute', width: r.width || 900 };
        }
      }
    } catch {}
    const body = await doc.querySelector('body');
    const r = body ? await body.getBoundingClientRect().catch(() => null) : null;
    return { host: body, posMode: 'fixed', width: r?.width || 900 };
  };

  const computeFloatLayout = async (doc, host, pos, isMobile, userCollapsed, itemCount, skipNativeAvoidance, tightExpand) => {
    const fallbackBottom = isMobile ? 66 : 68;
    const defaultRes = {
      hidden: false, orientation: pos === 'bottom' ? 'row' : 'column',
      autoCompact: false, effectiveCollapsed: !!userCollapsed,
      bottomPx: pos === 'bottom' ? fallbackBottom : null, topPx: null,
    };
    const hostRect = host ? await host.getBoundingClientRect().catch(() => null) : null;
    if (!hostRect || hostRect.height <= 0) return defaultRes;

    const composerTopAbs = await measureComposerTopAbs(doc, hostRect);
    const topPad = isMobile ? 8 : 12;
    const bottomGap = pos === 'bottom' ? (isMobile ? 4 : 6) : (isMobile ? 8 : 10);
    const safeTopAbs = hostRect.top + topPad;
    let safeBottomAbs = composerTopAbs !== null
      ? Math.min(hostRect.bottom - bottomGap, composerTopAbs - bottomGap)
      : hostRect.bottom - (isMobile ? 68 : 72);

    if (!skipNativeAvoidance && pos === 'right') {
      try {
        const scrollBtns = await doc.querySelector('.absolute.right-3.bottom-16.z-40');
        if (scrollBtns) {
          const sr = await scrollBtns.getBoundingClientRect();
          if (sr && sr.height > 0 && sr.top > hostRect.top + 80) {
            safeBottomAbs = Math.min(safeBottomAbs, sr.top - 10);
          }
        }
      } catch {}
    }

    const availableH = safeBottomAbs - safeTopAbs;
    const btnH = isMobile ? 44 : 40;
    const compactH = btnH + 4;
    const horizH = btnH + 4;
    const verticalExpandedH = btnH + Math.max(1, itemCount) * btnH + 8;

    if (pos === 'bottom') {
      if (availableH < horizH) return { hidden: true, orientation: 'row', autoCompact: false, effectiveCollapsed: !!userCollapsed, bottomPx: null, topPx: null };
      const rawBottom = composerTopAbs !== null
        ? Math.max(48, Math.round(hostRect.bottom - composerTopAbs) + bottomGap)
        : fallbackBottom;
      const maxBottom = Math.max(0, Math.round(hostRect.height - topPad - horizH));
      return { hidden: false, orientation: 'row', autoCompact: false, effectiveCollapsed: !!userCollapsed, bottomPx: Math.min(rawBottom, maxBottom), topPx: null };
    }

    if (availableH < compactH) return { hidden: true, orientation: 'column', autoCompact: true, effectiveCollapsed: true, bottomPx: null, topPx: null };
    const needsTight = !userCollapsed && availableH < verticalExpandedH;
    let orientation = 'column';
    let autoCompact = false;
    let effectiveCollapsed = !!userCollapsed;
    let navH = userCollapsed ? compactH : verticalExpandedH;
    if (needsTight) {
      if (tightExpand && availableH >= horizH) {
        orientation = 'row'; autoCompact = false; effectiveCollapsed = false; navH = horizH;
      } else {
        orientation = 'column'; autoCompact = true; effectiveCollapsed = true; navH = compactH;
      }
    }
    const defaultTopAbs = hostRect.top + (hostRect.height - navH) / 2;
    let chosenAbs = null;
    if (defaultTopAbs + navH > safeBottomAbs) chosenAbs = Math.max(safeTopAbs, safeBottomAbs - navH);
    if (chosenAbs !== null && chosenAbs < safeTopAbs) chosenAbs = safeTopAbs;
    const topPx = chosenAbs !== null ? Math.max(topPad, Math.round(chosenAbs - hostRect.top)) : null;
    return { hidden: false, orientation, autoCompact, effectiveCollapsed, bottomPx: null, topPx };
  };

  const buildNavPosCss = (pos, isMobile, layout) => {
    const dirCss = layout.orientation === 'row' ? 'flex-direction:row;' : 'flex-direction:column;';
    if (pos === 'right' || pos === 'left') {
      const side = pos === 'right' ? (isMobile ? 'left:auto;right:8px;' : 'left:auto;right:12px;') : (isMobile ? 'right:auto;left:8px;' : 'right:auto;left:12px;');
      const yCss = typeof layout.topPx === 'number' ? `top:${layout.topPx}px;bottom:auto;transform:none;` : 'top:50%;bottom:auto;transform:translateY(-50%);';
      const maxW = layout.orientation === 'row' ? `max-width:calc(100% - ${isMobile ? 16 : 24}px);width:fit-content;` : '';
      return `${side}${yCss}${dirCss}${maxW}`;
    }
    const b = typeof layout.bottomPx === 'number' ? layout.bottomPx : (isMobile ? 66 : 68);
    return isMobile
      ? `top:auto;right:auto;left:12px;bottom:${b}px;transform:none;flex-direction:row;width:fit-content;max-width:calc(100% - 24px);`
      : `top:auto;right:auto;left:50%;bottom:${b}px;transform:translateX(-50%);flex-direction:row;width:fit-content;max-width:calc(100% - 120px);`;
  };

  const syncFloatingNavImpl = async (doc, settingsOpen, hasCards, force) => {
    const activeRoomBm = config.showTurns ? (bookmarksStore[cachedRoomKey] || {}) : {};
    const bmActiveList = BM_COLORS.filter((c) => Number(activeRoomBm[c]) >= 1);

    if (config.navMode !== 'floating') {
      await removeFloatingNav(doc);
      if (config.navMode === 'card') await suppressPocketRisuNativeNav(doc, 'suppressed');
      else if (config.navMode === 'off') await suppressPocketRisuNativeNav(doc, 'off');
      lastFloatSig = '';
      return;
    }

    const isPocket = await isPocketRisuHost(doc);
    if (isPocket) {
      // Cleanly hide PocketRisu's Svelte-managed native nav without mutating its children,
      // then render our unified floating widget matching PocketRisu's 4-button order & smart scroll.
      await suppressPocketRisuNativeNav(doc, 'suppressed');
    }

    // Unified custom floating widget (RisuAI + PocketRisu)
    if (settingsOpen || !hasCards) {
      const existing = await doc.querySelector(OWN_FLOAT_SEL);
      if (existing) {
        await existing.setAttribute('x-bs-float-hidden', '1');
        await setElStyle(existing, 'display:none;pointer-events:none;');
      }
      lastFloatSig = 'custom|hidden';
      return;
    }

    const { host, posMode, width } = await resolveFloatHost(doc);
    if (!host) return;
    const isMobile = width <= 699;
    const reduceEffects = !!config.lite?.reduceEffects;
    const layout = await computeFloatLayout(doc, host, config.floatPos, isMobile, config.floatCollapsed, NAV_BUTTONS.length + bmActiveList.length, isPocket, tightExpandOverride);
    lastFloatAutoCompact = !!layout.autoCompact;
    if (!layout.autoCompact && layout.orientation !== 'row' && tightExpandOverride) {
      tightExpandOverride = false;
    }
    const bmSig = bmActiveList.map((c) => `${c}:${activeRoomBm[c]}`).join(',');
    const sig = `custom|${isPocket ? 'pr' : 'rs'}|${posMode}|${isMobile}|${config.floatPos}|${layout.effectiveCollapsed}|${layout.orientation}|${layout.hidden}|${layout.topPx}|${layout.bottomPx}|${reduceEffects}|${config.ornamentStyle}|${bmSig}`;
    const existing = await doc.querySelector(OWN_FLOAT_SEL);
    if (!force && existing && sig === lastFloatSig) return;

    await removeFloatingNav(doc);
    const wrap = await doc.createElement('div');
    await wrap.setAttribute('x-bs-float-nav', '1');
    await wrap.setAttribute('x-bs-owner', PRESET.markerPrefix);
    await wrap.setAttribute('x-bs-float-pos', config.floatPos);
    await wrap.setAttribute('x-bs-float-collapsed', layout.effectiveCollapsed ? '1' : '0');
    await wrap.setAttribute('x-bs-float-auto-compact', layout.autoCompact ? '1' : '0');
    await wrap.setAttribute('x-bs-float-horiz', layout.orientation === 'row' ? '1' : '0');
    await wrap.setAttribute('x-bs-float-hidden', layout.hidden ? '1' : '0');
    const shadowCss = reduceEffects ? '' : 'box-shadow:0 4px 10px rgba(0,0,0,0.38);';
    await setElStyle(
      wrap,
      layout.hidden
        ? `position:${posMode};display:none;pointer-events:none;`
        : `position:${posMode};z-index:90;display:flex;align-items:stretch;gap:0;padding:0;background:${PRESET.navBg};border:1px solid ${PRESET.navBorder};border-radius:14px;${shadowCss}overflow:clip;font-family:-apple-system,BlinkMacSystemFont,"Pretendard","Noto Sans KR",sans-serif;${buildNavPosCss(config.floatPos, isMobile, layout)}`
    );

    const makeFloatBtn = async (isToggle, icon, label, actionAttr, onClick) => {
      const btn = await doc.createElement('button');
      if (isToggle) await btn.setAttribute('x-bs-float-toggle', '1');
      else await btn.setAttribute('x-bs-float-act', actionAttr);
      const sizeCss = isMobile ? 'min-width:44px;min-height:44px;' : 'min-width:42px;min-height:40px;';
      const borderCss = isToggle || layout.effectiveCollapsed ? 'border:0;' : (layout.orientation === 'row' ? `border:0;border-left:1px solid ${PRESET.navSep};` : `border:0;border-top:1px solid ${PRESET.navSep};`);
      const colorCss = isToggle ? `color:${PRESET.navToggle};background:rgba(158,139,105,0.08);` : `color:${PRESET.navText};background:transparent;`;
      await setElStyle(btn, !isToggle && layout.effectiveCollapsed ? 'display:none;' : `display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;${sizeCss}margin:0;padding:5px 6px;${borderCss}border-radius:0;${colorCss}font-family:inherit;font-size:11px;font-weight:500;line-height:1.05;cursor:pointer;user-select:none;touch-action:manipulation;`);
      const ico = await doc.createElement('span');
      await ico.setAttribute('x-bs-float-part', 'ico');
      await setElStyle(ico, `font-size:13px;line-height:1;color:${isToggle ? PRESET.navToggle : PRESET.navAccent};`);
      await ico.setTextContent(icon);
      await btn.appendChild(ico);
      if (label) {
        const txt = await doc.createElement('span');
        await txt.setAttribute('x-bs-float-part', 'txt');
        await setElStyle(txt, `font-size:10px;line-height:1;white-space:nowrap;color:${PRESET.navMuted};`);
        await txt.setTextContent(label);
        await btn.appendChild(txt);
      }
      await btn.addEventListener('click', onClick);
      return btn;
    };

    await wrap.appendChild(
      await makeFloatBtn(true, layout.effectiveCollapsed ? '✦' : '◆', '', 'toggle', async () => {
        if (lastFloatAutoCompact || tightExpandOverride) tightExpandOverride = !tightExpandOverride;
        else { config.floatCollapsed = !config.floatCollapsed; await saveConfig(); }
        await runUnifiedSync(true);
      })
    );
    for (const def of NAV_BUTTONS) {
      await wrap.appendChild(await makeFloatBtn(false, def.icon, def.label, def.action, async () => { await navigateFloating(def.action); }));
    }
    if (!layout.effectiveCollapsed) {
      const bmSizeCss = isMobile ? 'min-width:44px;min-height:44px;' : 'min-width:42px;min-height:40px;';
      const bmBorderCss = layout.orientation === 'row' ? `border:0;border-left:1px solid ${PRESET.navSep};` : `border:0;border-top:1px solid ${PRESET.navSep};`;
      for (const c of bmActiveList) {
        const turnNum = activeRoomBm[c];
        const jb = await doc.createElement('button');
        await jb.setAttribute('x-bs-bm-jump', c);
        await setElStyle(jb, `display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;${bmSizeCss}margin:0;padding:4px 5px;${bmBorderCss}border-radius:0;background:transparent;color:${BM_JUMP_COLORS[c] || PRESET.navText};font-family:inherit;font-size:9.5px;font-weight:700;line-height:1;cursor:pointer;user-select:none;touch-action:manipulation;`);
        const ico = await doc.createElement('span');
        await ico.setAttribute('x-bs-bm-ico', c);
        await setElStyle(ico, `display:inline-block;width:16px;height:22px;flex:none;background-image:var(--bs-bm-${c});background-position:center;background-size:contain;background-repeat:no-repeat;pointer-events:none;`);
        await jb.appendChild(ico);
        const num = await doc.createElement('span');
        await num.setAttribute('x-bs-bm-num', '1');
        await setElStyle(num, `font-size:9.5px;font-weight:700;line-height:1;white-space:nowrap;color:${BM_JUMP_COLORS[c] || PRESET.navText};`);
        await num.setTextContent(String(turnNum));
        await jb.appendChild(num);
        await jb.addEventListener('click', async () => { await jumpToBookmark(c); });
        await wrap.appendChild(jb);
      }
    }
    await host.appendChild(wrap);
    lastFloatSig = sig;
  };

  // --- Unified Zero-Lag Sync Coordinator ---
  const syncUnifiedImpl = async (force = false) => {
    if (unloaded || isSettingsModalOpen || isConflictPaused) return;
    const doc = await ensureRootDoc();
    if (!doc) return;

    const settingsOpen = !!(await doc.querySelector('.rs-setting-cont, .fixed.inset-0.z-50 textarea, [x-omni-vn]'));
    if (settingsOpen) {
      await syncFloatingNavImpl(doc, true, false, false);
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
      if (preserveFoldOnNextCoord) {
        preserveFoldOnNextCoord = false;
      } else {
        foldExtraShown = 0;
        foldShowAll = false;
      }
      force = true;
    }

    const cards = await unwrap(await doc.querySelectorAll('.briar-study'));
    const count = cards.length;
    if (!count) {
      await syncChatBodyFoldManaged(doc, false);
      await syncFloatingNavImpl(doc, false, false, false);
      lastRuntimeSig = `${chatCoord}|empty`;
      if (pendingBookmarkJump) {
        if (Date.now() > pendingBookmarkJump.expiresAt) {
          pendingBookmarkJump = null;
          await removeJumpBanner(doc);
        } else if (charIdx >= 0) {
          setTimeout(() => { tryFulfillPendingBookmarkJump().catch(() => {}); }, 20);
        }
      }
      return;
    }

    // Fast O(1) early-exit signature check (zero extra IPC during streaming or idle!)
    const firstCard = cards[0];
    const lastCard = cards[count - 1];
    const [firstUid, lastUid, firstPf, lastPf] = await Promise.all([
      firstCard.getAttribute(ATTR_ID),
      lastCard.getAttribute(ATTR_ID),
      firstCard.getAttribute('x-bs-pf-sig'),
      lastCard.getAttribute('x-bs-pf-sig'),
    ]);
    const cfgSig = `${config.navMode}|${config.floatPos}|${config.floatCollapsed}|${config.portraitMode}|${config.showTurns}|${config.chatFoldEnabled}|${config.chatFoldCount}|${foldExtraShown}|${foldShowAll}|${config.lite?.reduceEffects}`;
    const quickSig = `${chatCoord}|${count}|${firstUid || ''}|${lastUid || ''}|${firstPf || ''}|${lastPf || ''}|${cfgSig}`;
    if (!force && quickSig === lastRuntimeSig) {
      if (pendingBookmarkJump) {
        setTimeout(() => { tryFulfillPendingBookmarkJump().catch(() => {}); }, 20);
      }
      return;
    }

    // Detect reversed flex order reliably (v1.1.1 8-level walk + bounding-rect fallback)
    if (cachedReversed === null || force) {
      const detected = await isChatListReversed(cards);
      if (detected !== null) cachedReversed = detected;
    }
    const isReversed = cachedReversed === true;

    // 1. Chat history fold FIRST — folded cards stay display:none and skip all per-card DOM/IPC below!
    const foldedFlags = new Array(count).fill(false);
    if (config.chatFoldEnabled) {
      const limit = clampFoldCount(config.chatFoldCount);
      const effectiveLimit = limit + foldExtraShown;
      await syncChatBodyFoldManaged(doc, foldShowAll || foldExtraShown > 0);
      let hiddenCount = 0;
      let anchorCard = null;
      if (foldShowAll || count <= effectiveLimit) {
        hiddenCount = 0;
        if (foldShowAll && count > limit) anchorCard = isReversed ? cards[count - 1] : cards[0];
      } else if (isReversed) {
        hiddenCount = count - effectiveLimit;
        anchorCard = cards[effectiveLimit - 1];
      } else {
        hiddenCount = count - effectiveLimit;
        anchorCard = cards[count - effectiveLimit];
      }
      for (let i = 0; i < count; i++) {
        if (!foldShowAll && count > effectiveLimit) {
          foldedFlags[i] = isReversed ? i >= effectiveLimit : i < count - effectiveLimit;
        }
      }
      if (!(await runChunked(count, 8, async (i) => {
        const card = cards[i];
        const target = await resolveFoldTarget(card);
        await setFoldState(target, card, foldedFlags[i]);
      }))) return;
      await removeFoldBanners(doc);
      if ((hiddenCount > 0 || (foldShowAll && count > limit)) && anchorCard) {
        const banner = await buildFoldBanner(doc, hiddenCount, count, limit);
        await anchorCard.prepend(banner);
        await anchorCard.setAttribute('x-bs-has-fold', '1');
      }
    } else if (force) {
      await unfoldAllCards(doc);
    }

    const visIndices = [];
    for (let i = 0; i < count; i++) {
      if (!foldedFlags[i]) visIndices.push(i);
    }

    // Compute stable lightweight room/session key from DOM + integer indices (0 API.getCharacter() calls during polling/streaming!)
    const firstVisCard = visIndices.length ? cards[visIndices[0]] : (isReversed ? lastCard : firstCard);
    await resolveDomRoomContext(doc, firstVisCard, charIdx, chatIdx);

    // 2. Card nav bars on visible cards only (only if navMode === 'card', else clean once)
    if (config.navMode === 'card') {
      if (!(await runChunked(visIndices.length, 8, async (k) => {
        await mountCardNavIfNeeded(doc, cards[visIndices[k]]);
      }))) return;
    } else if (force) {
      await removeAllCardNavBars(doc);
    }

    // 3. Portrait framing on visible cards only
    if (!(await runChunked(visIndices.length, 8, async (k) => {
      await syncPortraitFrameOnCard(cards[visIndices[k]]);
    }))) return;

    // 4. Turn counter (n / m) & 3-color bookmarks on visible cards only
    if (config.showTurns) {
      if (!(await runChunked(visIndices.length, 8, async (k) => {
        const i = visIndices[k];
        const card = cards[i];
        const turnN = isReversed ? (count - i) : (i + 1);
        const turnTxt = `${turnN} / ${count}`;
        if ((await card.getAttribute('x-bs-turn-n')) !== String(turnN)) {
          await card.setAttribute('x-bs-turn-n', String(turnN));
        }
        let badge = await card.querySelector('[x-bs-turn-badge="1"]');
        if (!badge) {
          badge = await doc.createElement('button');
          await badge.setAttribute('x-bs-turn-badge', '1');
          await badge.addEventListener('click', async () => {
            const curN = Number((await card.getAttribute('x-bs-turn-n')) || turnN);
            await openBookmarkPopover(doc, card, curN);
          });
          await card.appendChild(badge);
        }
        if ((await badge.getAttribute('x-bs-turn-txt')) !== turnTxt) {
          await badge.setAttribute('x-bs-turn-txt', turnTxt);
          await badge.setTextContent(turnTxt);
        }
        await applyBookmarkVisualOnCard(doc, card, turnN);
      }))) return;
    } else if (force) {
      await removeAllTurnsAndBookmarks(doc);
    }

    // 5. Floating nav / PocketRisu native nav
    await syncFloatingNavImpl(doc, false, true, force);

    // Ensure card UIDs & signature align with folded/unfolded endpoints for O(1) early-exit next tick
    let fUid = firstUid;
    if (!fUid) { fUid = 'bs-' + (++uidSeq); await firstCard.setAttribute(ATTR_ID, fUid); }
    let lUid = lastUid;
    if (!lUid) { lUid = 'bs-' + (++uidSeq); await lastCard.setAttribute(ATTR_ID, lUid); }
    const expFirstPf = foldedFlags[0] ? (firstPf || '') : config.portraitMode;
    const expLastPf = foldedFlags[count - 1] ? (lastPf || '') : config.portraitMode;
    lastRuntimeSig = `${chatCoord}|${count}|${fUid}|${lUid}|${expFirstPf}|${expLastPf}|${cfgSig}`;
    if (pendingBookmarkJump) {
      setTimeout(() => { tryFulfillPendingBookmarkJump().catch(() => {}); }, 20);
    }
  };

  const runUnifiedSync = (force = false) => enqueueRuntime(() => syncUnifiedImpl(force));

  const scheduleRuntimeSync = (delayMs = 160) => {
    if (unloaded || isSettingsModalOpen) return;
    if (runtimeDebounceTimer) clearTimeout(runtimeDebounceTimer);
    runtimeDebounceTimer = setTimeout(() => {
      runtimeDebounceTimer = null;
      runUnifiedSync(false).catch(() => {});
    }, delayMs);
  };

  const attachShallowWatchers = async () => {
    const doc = await ensureRootDoc();
    if (!doc || typeof API.createMutationObserver !== 'function') return;

    // 1. Shallow childList ONLY on body for route/modal transitions & menu badge
    if (!bodyShallowObserver) {
      try {
        const body = await doc.querySelector('body');
        if (body) {
          bodyShallowObserver = await API.createMutationObserver(() => {
            if (!unloaded) {
              scheduleMenuBadgeSync();
              if (!isSettingsModalOpen) scheduleRuntimeSync(200);
            }
          });
          await bodyShallowObserver.observe(body, { childList: true });
        }
      } catch {}
    }

    // 2. Shallow childList ONLY on .default-chat-screen and Chats.svelte chatBody (0 firing on streaming tokens!)
    try {
      const chatScreen = await doc.querySelector('.default-chat-screen');
      if (chatScreen && (await chatScreen.getAttribute('x-bs-scr-obs')) !== '1') {
        if (chatScreenObserver) { try { await chatScreenObserver.disconnect(); } catch {} chatScreenObserver = null; }
        await chatScreen.setAttribute('x-bs-scr-obs', '1');
        chatScreenObserver = await API.createMutationObserver(() => {
          if (!unloaded && !isSettingsModalOpen) scheduleRuntimeSync(65);
        });
        await chatScreenObserver.observe(chatScreen, { childList: true });
      }
      let chatBody = await doc.querySelector('.default-chat-screen > .flex-col-reverse');
      if (!chatBody) {
        const mc = await doc.querySelector('.default-chat-screen .chat-message-container');
        if (mc && typeof mc.getParent === 'function') chatBody = await mc.getParent();
      }
      if (chatBody && (await chatBody.getAttribute('x-bs-chat-obs')) !== '1') {
        if (chatShallowObserver) { try { await chatShallowObserver.disconnect(); } catch {} chatShallowObserver = null; }
        await chatBody.setAttribute('x-bs-chat-obs', '1');
        chatShallowObserver = await API.createMutationObserver(() => {
          if (!unloaded && !isSettingsModalOpen) scheduleRuntimeSync(65);
        });
        await chatShallowObserver.observe(chatBody, { childList: true });
      }
    } catch {}

    // 3. Shallow attributes ONLY on textarea.text-input-area for mobile input-height avoidance
    if (config.navMode === 'floating') {
      try {
        const ta = await doc.querySelector('.default-chat-screen textarea.text-input-area');
        if (ta && (await ta.getAttribute('x-bs-ta-obs')) !== '1') {
          if (composerAttrObserver) { try { await composerAttrObserver.disconnect(); } catch {} composerAttrObserver = null; }
          await ta.setAttribute('x-bs-ta-obs', '1');
          composerAttrObserver = await API.createMutationObserver(() => {
            if (!unloaded && !isSettingsModalOpen) scheduleRuntimeSync(120);
          });
          await composerAttrObserver.observe(ta, { attributes: true, attributeFilter: ['style'] });
        }
      } catch {}
    }
  };

  // --- Sibling Theme (BriarStudy <-> LilyGarden) Mutual-Exclusion Layer 2 ---
  // Runs only at boot / settings open / after install. No extra observers or timers.
  const evaluateConflictState = async (db = lastDbSnapshot) => {
    const css = String(db?.customCSS || '');
    const siblingInCss = db ? hasSiblingCss(css) : false;
    const ownInCss = db ? findMarkerSpan(css).state !== 'none' : false;
    let siblingDom = null;
    try {
      const doc = await ensureRootDoc();
      if (doc) {
        const sels = [SIBLING_FLOAT_SEL];
        if (SIBLING_ANCHOR) sels.push(`[data-menu-anchor="${SIBLING_ANCHOR}"]`);
        siblingDom = await doc.querySelector(sels.join(', '));
      }
    } catch {}
    if (siblingDom) dualPluginDetected = true;

    if (siblingInCss && !ownInCss) {
      isConflictPaused = true;
      conflictReason = 'sibling-css-active';
    } else if (siblingInCss && ownInCss) {
      dualPluginDetected = true;
      isConflictPaused = true;
      conflictReason = 'dual-active';
    } else if (dualPluginDetected && ownInCss) {
      isConflictPaused = false;
      conflictReason = 'dual-plugin-loaded';
    } else {
      isConflictPaused = false;
      conflictReason = dualPluginDetected ? 'dual-plugin-loaded' : '';
    }
    return { isConflictPaused, conflictReason, dualPluginDetected, siblingInCss, ownInCss };
  };

  const pauseRuntimeForConflict = async () => {
    if (runtimeDebounceTimer) { clearTimeout(runtimeDebounceTimer); runtimeDebounceTimer = null; }
    if (runtimePollTimer) { clearInterval(runtimePollTimer); runtimePollTimer = null; }
    for (const obs of [chatScreenObserver, chatShallowObserver, composerAttrObserver]) {
      if (obs) { try { await obs.disconnect(); } catch {} }
    }
    chatScreenObserver = null;
    chatShallowObserver = null;
    composerAttrObserver = null;
    lastRuntimeSig = '';
    lastFloatSig = '';
    lastPrefoldAttr = null;
    pendingBookmarkJump = null;
    await unregisterShortcutButtons();
    const doc = await ensureRootDoc();
    if (doc) {
      await removeJumpBanner(doc);
      // Remove ONLY widgets owned by this plugin; sibling's DOM stays untouched
      try {
        const own = await unwrap(await doc.querySelectorAll(`[x-bs-float-nav][x-bs-owner="${PRESET.markerPrefix}"], [x-bs-nav-owner][x-bs-owner="${PRESET.markerPrefix}"]`));
        for (const el of own) await el.remove();
      } catch {}
      // Keep body shallow observer only for menu badge (cheap: runtime sync early-returns while paused)
      if (!bodyShallowObserver && typeof API.createMutationObserver === 'function') {
        try {
          const body = await doc.querySelector('body');
          if (body) {
            bodyShallowObserver = await API.createMutationObserver(() => { if (!unloaded) scheduleMenuBadgeSync(); });
            await bodyShallowObserver.observe(body, { childList: true });
          }
        } catch {}
      }
    }
  };

  const startRuntime = async () => {
    if (unloaded) return;
    if (isConflictPaused) { await pauseRuntimeForConflict(); return; }
    lastRuntimeSig = '';
    lastFloatSig = '';
    cachedReversed = null;
    await ensureDisplayMarkdownFix();
    await runUnifiedSync(true);
    await attachShallowWatchers();
    if (!runtimePollTimer) {
      // Gentle 2000ms fallback poll (>= 1500ms guardrail, O(1) early exit when idle/streaming, paused in modal)
      runtimePollTimer = setInterval(() => {
        if (unloaded || isSettingsModalOpen) return;
        attachShallowWatchers().catch(() => {});
        runUnifiedSync(false).catch(() => {});
      }, 2000);
    }
  };

  const stopRuntime = async () => {
    if (runtimeDebounceTimer) { clearTimeout(runtimeDebounceTimer); runtimeDebounceTimer = null; }
    if (runtimePollTimer) { clearInterval(runtimePollTimer); runtimePollTimer = null; }
    if (menuBadgeTimer) { clearTimeout(menuBadgeTimer); menuBadgeTimer = null; }
    for (const obs of [bodyShallowObserver, chatScreenObserver, chatShallowObserver, composerAttrObserver]) {
      if (obs) { try { await obs.disconnect(); } catch {} }
    }
    bodyShallowObserver = null;
    chatScreenObserver = null;
    chatShallowObserver = null;
    composerAttrObserver = null;
    lastRuntimeSig = '';
    lastFloatSig = '';
    lastPrefoldAttr = null;
    pendingBookmarkJump = null;
    await unregisterShortcutButtons();
    const doc = await ensureRootDoc();
    if (doc && isConflictPaused) {
      // Inactive sibling owner: remove ONLY own widgets, never touch the active sibling theme's shared card DOM
      await removeJumpBanner(doc);
      await removeAllCardNavBars(doc);
      await removeFloatingNav(doc);
      try {
        const badges = await unwrap(await doc.querySelectorAll(`[${PRESET.badgeAttr}="1"]`));
        for (const b of badges) await b.remove();
      } catch {}
      return;
    }
    if (doc) {
      await syncBodyPrefoldAttr(doc, true);
      await removeJumpBanner(doc);
      await removeAllCardNavBars(doc);
      await removeFloatingNav(doc);
      await restorePocketRisuNativeNav(doc);
      await removeAllTurnsAndBookmarks(doc);
      await unfoldAllCards(doc);
      try {
        const badges = await unwrap(await doc.querySelectorAll(`[${PRESET.badgeAttr}="1"]`));
        for (const b of badges) await b.remove();
      } catch {}
    }
  };

  /* ============================================================================
   * 5. ZERO-LAG 2-Track UI (Compact Sticky Header + 4 Tabs + DiffChecker + 2-Step Wizard + Live Preview)
   * ============================================================================ */

  const copyTextSync = (text, existingEl = null) => {
    const doc = typeof document !== 'undefined' ? document : null;
    if (!doc || typeof doc.execCommand !== 'function') return false;
    try {
      if (existingEl && typeof existingEl.select === 'function') {
        existingEl.focus && existingEl.focus();
        existingEl.select();
        if (typeof existingEl.setSelectionRange === 'function') {
          existingEl.setSelectionRange(0, String(existingEl.value || '').length);
        }
        if (doc.execCommand('copy')) return true;
      }
      if (doc.body && typeof doc.createElement === 'function') {
        const ta = doc.createElement('textarea');
        ta.value = String(text);
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.left = '-9999px';
        doc.body.appendChild(ta);
        ta.focus && ta.focus();
        ta.select && ta.select();
        const ok = Boolean(doc.execCommand('copy'));
        if (ta.parentNode) ta.parentNode.removeChild(ta);
        return ok;
      }
    } catch {}
    return false;
  };

  const copyTextReliable = async (text, existingEl = null) => {
    const str = String(text ?? '');
    if (copyTextSync(str, existingEl)) return true;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(str);
        return true;
      }
    } catch {}
    return false;
  };

  const openExternalWithFallback = async (url, { selectEl = null, label = '페이지' } = {}) => {
    const targetUrl = String(url || '').trim();
    if (!targetUrl) return { opened: false, copied: false, message: '열 수 있는 주소가 아직 준비되지 않았습니다.' };
    let opened = false;
    if (typeof API.openURL === 'function') {
      try {
        const res = await API.openURL(targetUrl);
        if (res !== false) opened = true;
      } catch {}
    }
    if (!opened && typeof window !== 'undefined' && typeof window.open === 'function') {
      try {
        const win = window.open(targetUrl, '_blank', 'noopener,noreferrer');
        if (win && !win.closed) opened = true;
      } catch {}
    }
    if (opened) {
      return {
        opened: true,
        copied: false,
        message: `${label}을(를) 새 창에서 열었습니다. 창이 보이지 않으면 옆의 [주소 복사] 버튼을 이용해 주세요.`,
      };
    }
    const copied = await copyTextReliable(targetUrl, selectEl);
    if (copied) {
      return {
        opened: false,
        copied: true,
        message: `RisuAI 보안 정책상 새 창을 직접 열 수 없어 ${label} 주소를 클립보드에 자동 복사했습니다. 브라우저 주소창에 붙여넣어(Ctrl+V) 열어 주세요.`,
      };
    }
    return {
      opened: false,
      copied: false,
      message: `새 창 열기와 자동 복사가 제한된 환경입니다. 아래 주소 칸을 길게 눌러 직접 복사한 뒤 브라우저에서 열어 주세요.`,
    };
  };

  const escapeHtml = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const LABEL_ORNAMENT = { svg: '기본 SVG 벡터', png: '고화질 PNG', none: '장식 끄기' };
  const LABEL_WORDBREAK = { 'keep-all': '어절 줄바꿈 (권장)', normal: '글자 줄바꿈' };
  const LABEL_BODYFONT = { ridi: '리디바탕 (기본)', pretendard: 'Pretendard', gyeonggi: '경기천년제목' };
  const LABEL_HEADFONT = { same: '기본 유지', gyeonggi: '경기천년제목', ridi: '리디바탕', pretendard: 'Pretendard' };
  const LABEL_PORTRAIT = { auto: '자동 인식', full: '풀와이드', portrait: '초상화 액자', split: '스플릿', none: '숨기기' };
  const LABEL_NAVMODE = { floating: '상시 플로팅 (권장)', card: '카드 상·하단 바', off: '사용 안 함' };
  const LABEL_FLOATPOS = { right: '우측 중앙', left: '좌측 중앙', bottom: '하단 (입력창 위)' };
  const LABEL_HOSTMODE = { auto: '자동 감지', risuai: 'RisuAI', pocketrisu: 'PocketRisu' };

  const modalStyles = () => `<style>
    :root { color-scheme: dark; }
    * { box-sizing: border-box; }
    html, body {
      margin: 0; min-height: 100%; background: ${PRESET.uiBg}; color: ${PRESET.uiText};
      font-family: -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", system-ui, sans-serif;
    }
    .bs-app { min-height: 100vh; padding: 0 clamp(10px, 2.6vw, 24px) 24px; display: flex; flex-direction: column; align-items: center; }
    .bs-shell { width: min(100%, 780px); display: flex; flex-direction: column; gap: 10px; padding-bottom: 84px; }

    /* Compact Sticky Header (scroll-following, low vertical height, zero backdrop-filter) */
    .bs-sticky-head {
      position: sticky; top: 0; z-index: 25;
      background: ${PRESET.uiBg};
      padding: 8px 0 6px;
      display: flex; flex-direction: column; gap: 6px;
    }
    .bs-top-card {
      background: ${PRESET.uiCard}; border: 1px solid ${PRESET.uiBorder}; border-radius: 13px;
      padding: 9px 12px; display: flex; flex-direction: column; gap: 7px;
    }
    .bs-top-r1 { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .bs-brand { display: flex; align-items: center; gap: 8px; min-width: 0; flex-wrap: wrap; }
    .bs-crest {
      width: 30px; height: 30px; border-radius: 9px; display: grid; place-items: center; flex: none;
      background: ${PRESET.uiCrestBg}; border: 1px solid ${PRESET.uiBorder};
    }
    .bs-crest img { width: 18px; height: 18px; object-fit: contain; }
    .bs-brand h1 { margin: 0; font-size: 15.5px; font-weight: 800; color: ${PRESET.uiTitle}; letter-spacing: -0.02em; white-space: nowrap; }
    .bs-brand h1 span { font-size: 11.5px; font-weight: 600; color: ${PRESET.uiMuted}; margin-left: 4px; }
    .bs-by-chip {
      display: inline-flex; align-items: center; gap: 5px; padding: 2px 8px 2px 4px;
      border-radius: 999px; background: ${PRESET.uiSurface}; border: 1px solid ${PRESET.uiSep};
      font-size: 11px; font-weight: 700; color: ${PRESET.uiMuted}; white-space: nowrap;
    }
    .bs-by-chip img { width: 16px; height: 16px; border-radius: 50%; object-fit: cover; border: 1px solid ${PRESET.uiBorder}; }
    .bs-top-r2 {
      display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
      padding-top: 7px; border-top: 1px solid ${PRESET.uiSep};
    }
    .bs-stat-strip { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; min-width: 0; }
    .bs-stat-pill {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 3px 8px; border-radius: 999px; font-size: 11.5px; font-weight: 600;
      background: ${PRESET.uiSurface}; border: 1px solid ${PRESET.uiSep}; color: ${PRESET.uiText};
      white-space: nowrap;
    }
    .bs-stat-pill b { font-weight: 700; color: ${PRESET.uiMuted}; }
    .bs-dot { width: 7px; height: 7px; border-radius: 50%; background: ${PRESET.uiMuted}; flex: none; }
    .bs-stat-pill[data-st="ok"] .bs-dot { background: #759c7e; }
    .bs-stat-pill[data-st="warn"] .bs-dot { background: #cfa058; }
    .bs-stat-pill[data-st="bad"] .bs-dot { background: #c95d66; }
    .bs-top-acts { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }

    .bs-tabs {
      display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px;
      padding: 4px; background: ${PRESET.uiCard}; border: 1px solid ${PRESET.uiBorder}; border-radius: 12px;
    }
    .bs-tabs[hidden] { display: none !important; }
    .bs-tab {
      min-height: 35px; padding: 0 4px; border: 0; border-radius: 9px; background: transparent; color: ${PRESET.uiMuted};
      font-size: 12.5px; font-weight: 700; cursor: pointer; white-space: nowrap; touch-action: manipulation;
    }
    .bs-tab[data-on="1"] { background: ${PRESET.uiPrimary}; color: #fffaf5; }
    @media (max-width: 460px) { .bs-tab { font-size: 11.5px; padding: 0 2px; } }
    .bs-panel[hidden], .bs-view[hidden] { display: none !important; }

    .bs-toast {
      padding: 8px 12px; border-radius: 10px; background: ${PRESET.uiSurface};
      border: 1px solid ${PRESET.uiBorder}; font-size: 12px; color: ${PRESET.uiTitle};
      display: flex; align-items: center; justify-content: space-between; gap: 8px; line-height: 1.45;
    }
    .bs-toast[hidden] { display: none !important; }
    .bs-toast-x {
      border: 0; background: transparent; color: ${PRESET.uiMuted}; font-size: 14px;
      cursor: pointer; padding: 2px 6px; flex: none;
    }

    .bs-card {
      background: ${PRESET.uiCard}; border: 1px solid ${PRESET.uiBorder}; border-radius: 14px; padding: 16px 18px;
      margin-bottom: 12px;
    }
    .bs-card-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-bottom: 6px; }
    .bs-card h2 { margin: 0 0 5px; font-size: 15.5px; font-weight: 800; letter-spacing: -0.02em; color: ${PRESET.uiTitle}; }
    .bs-card-head h2 { margin: 0; }
    .bs-sub { margin: 0 0 12px; font-size: 12.5px; color: ${PRESET.uiMuted}; line-height: 1.55; word-break: keep-all; }
    .bs-actions { display: flex; flex-wrap: wrap; gap: 7px; align-items: center; }
    .bs-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 5px;
      min-height: 40px; padding: 8px 16px; border-radius: 9999px; font-size: 12.5px; font-weight: 700;
      border: 1px solid ${PRESET.uiBorder}; background: ${PRESET.uiSurface}; color: ${PRESET.uiTitle};
      cursor: pointer; touch-action: manipulation; white-space: nowrap; transition: background 0.14s, border-color 0.14s;
    }
    .bs-btn:hover:not(:disabled) { background: ${PRESET.uiSelected}; border-color: ${PRESET.uiAccent}; }
    .bs-btn:focus-visible, .bs-tab:focus-visible, .bs-seg-btn:focus-visible, .bs-url-input:focus {
      outline: 2px solid ${PRESET.uiAccent}; outline-offset: 1px;
    }
    .bs-btn-sm { min-height: 36px; padding: 6px 13px; font-size: 12px; }
    .bs-btn-xs { min-height: 32px; padding: 4px 11px; font-size: 11.5px; }
    .bs-btn:disabled { opacity: 0.45; cursor: not-allowed; }
    .bs-btn-primary { background: ${PRESET.uiPrimary}; border-color: rgba(241,219,204,0.34); color: #fffaf5; }
    .bs-btn-primary:hover:not(:disabled) { background: ${PRESET.uiPrimaryHover || PRESET.uiPrimary}; border-color: ${PRESET.uiAccent}; }
    .bs-btn-danger { background: rgba(166,43,58,0.18); border-color: rgba(201,93,102,0.55); color: #f5b8bf; }
    .bs-btn-danger:hover:not(:disabled) { background: rgba(166,43,58,0.32); border-color: #e07b84; }

    /* MiroseV Unified Brand & External Link Footer Card (iframe only, Zero-Lag, §2.6 3-way fallback) */
    .bs-brand-foot {
      background: ${PRESET.uiCard}; border: 1px solid ${PRESET.uiBorder}; border-radius: 14px;
      overflow: hidden; margin-top: 2px;
    }
    .bs-brand-hero {
      position: relative; height: 92px; overflow: hidden;
      border-bottom: 1px solid ${PRESET.uiSep}; background: ${PRESET.uiSurface};
    }
    .bs-brand-hero-img {
      width: 100%; height: 100%; object-fit: cover; object-position: center 35%; display: block; opacity: 0.42;
    }
    .bs-brand-hero-scrim {
      position: absolute; inset: 0;
      background: linear-gradient(90deg, ${PRESET.uiCard} 8%, rgba(15,21,18,0.55) 60%, rgba(15,21,18,0.35) 100%);
    }
    .bs-brand-hero-inner {
      position: absolute; inset: 0; padding: 12px 16px; display: flex; align-items: center; gap: 12px;
    }
    .bs-brand-avatar {
      width: 46px; height: 46px; border-radius: 50%; object-fit: cover; flex: none;
      border: 1.5px solid ${PRESET.uiAccent}; background: ${PRESET.uiBg};
    }
    .bs-brand-meta { min-width: 0; flex: 1; }
    .bs-brand-title {
      display: flex; align-items: center; gap: 7px; flex-wrap: wrap;
      font-size: 14.5px; font-weight: 800; color: ${PRESET.uiTitle}; letter-spacing: -0.02em;
    }
    .bs-brand-pill {
      display: inline-flex; align-items: center; padding: 1px 8px; border-radius: 999px;
      font-size: 10.5px; font-weight: 700; background: ${PRESET.uiSelected};
      border: 1px solid ${PRESET.uiBorder}; color: ${PRESET.uiAccent};
    }
    .bs-brand-sub {
      margin-top: 3px; font-size: 11.5px; color: ${PRESET.uiMuted}; line-height: 1.4;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    .bs-brand-links { padding: 12px 16px 14px; display: flex; flex-direction: column; gap: 10px; }
    .bs-link-group { display: flex; flex-direction: column; gap: 5px; }
    .bs-link-label { font-size: 11.5px; font-weight: 700; color: ${PRESET.uiTitle}; }
    .bs-link-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .bs-url-input {
      flex: 1 1 220px; min-width: 0; min-height: 36px; padding: 6px 11px; border-radius: 9px;
      border: 1px solid ${PRESET.uiSep}; background: ${PRESET.uiBg}; color: ${PRESET.uiMuted};
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11.5px;
    }
    .bs-brand-note {
      font-size: 11px; color: ${PRESET.uiMuted}; line-height: 1.45; padding-top: 4px;
      border-top: 1px solid ${PRESET.uiSep}; word-break: keep-all;
    }
    .bs-wiz-brand-cap {
      display: flex; align-items: center; gap: 8px; margin-top: 10px; padding: 8px 11px;
      border-radius: 10px; background: ${PRESET.uiSurface}; border: 1px solid ${PRESET.uiSep};
      font-size: 11.5px; color: ${PRESET.uiMuted};
    }
    .bs-wiz-brand-cap img { width: 22px; height: 22px; border-radius: 50%; object-fit: cover; border: 1px solid ${PRESET.uiBorder}; flex: none; }

    .bs-seg { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; }
    .bs-seg-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; }
    .bs-seg-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
    .bs-seg-5 { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
    .bs-sub-label { margin: 10px 0 6px; font-size: 12px; font-weight: 700; color: ${PRESET.uiTitle}; }
    .bs-note-inline { margin-top: 9px; padding: 7px 10px; border-radius: 9px; background: ${PRESET.uiSurface}; border: 1px dashed ${PRESET.uiBorder}; font-size: 11.5px; color: ${PRESET.uiMuted}; line-height: 1.5; }
    .bs-note-inline[hidden] { display: none !important; }
    .bs-seg-btn {
      display: flex; flex-direction: column; align-items: flex-start; gap: 2px; text-align: left;
      min-height: 48px; padding: 8px 10px; border-radius: 10px; cursor: pointer;
      border: 1px solid ${PRESET.uiSep}; background: ${PRESET.uiSurface}; color: ${PRESET.uiText};
      touch-action: manipulation;
    }
    .bs-seg-btn[data-on="1"] { border-color: ${PRESET.uiAccent}; background: ${PRESET.uiSelected}; }
    .bs-seg-btn b { font-size: 12.5px; color: ${PRESET.uiTitle}; }
    .bs-seg-btn span { font-size: 11px; color: ${PRESET.uiMuted}; line-height: 1.3; }
    .bs-row {
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 10px 0; border-top: 1px solid ${PRESET.uiSep};
    }
    .bs-row:first-of-type { border-top: 0; padding-top: 2px; }
    .bs-row strong { display: block; font-size: 13px; color: ${PRESET.uiTitle}; margin-bottom: 2px; }
    .bs-row small { display: block; font-size: 11.5px; color: ${PRESET.uiMuted}; line-height: 1.45; }
    .bs-switch { position: relative; width: 44px; height: 24px; flex: none; cursor: pointer; }
    .bs-switch input { opacity: 0; width: 0; height: 0; }
    .bs-slider {
      position: absolute; inset: 0; border-radius: 999px; background: #26312b;
      border: 1px solid ${PRESET.uiBorder}; transition: background 0.14s;
    }
    .bs-slider::before {
      content: ""; position: absolute; left: 3px; top: 2px; width: 18px; height: 18px;
      border-radius: 50%; background: #c3b0a0; transition: transform 0.14s;
    }
    .bs-switch input:checked + .bs-slider { background: ${PRESET.uiPrimary}; }
    .bs-switch input:checked + .bs-slider::before { transform: translateX(19px); background: #fffaf5; }
    .bs-numctl { display: inline-flex; align-items: center; gap: 6px; }
    .bs-step-btn {
      width: 34px; height: 34px; border-radius: 9px; border: 1px solid ${PRESET.uiBorder};
      background: ${PRESET.uiSurface}; color: ${PRESET.uiTitle}; font-size: 16px; font-weight: 700; cursor: pointer;
    }
    .bs-numinput {
      width: 56px; height: 34px; text-align: center; border-radius: 9px;
      border: 1px solid ${PRESET.uiBorder}; background: ${PRESET.uiBg}; color: ${PRESET.uiTitle}; font-size: 14px; font-weight: 700;
    }
    .bs-select {
      min-height: 36px; padding: 6px 10px; border-radius: 9px; border: 1px solid ${PRESET.uiBorder};
      background: ${PRESET.uiSurface}; color: ${PRESET.uiTitle}; font-size: 12.5px; font-weight: 600;
    }
    .bs-log {
      margin-top: 10px; padding: 10px 12px; border-radius: 10px; background: ${PRESET.uiBg};
      border: 1px solid ${PRESET.uiSep}; font-size: 12px; color: ${PRESET.uiMuted}; line-height: 1.55; white-space: pre-line;
    }

    /* Zero-Lag Local Mini-Card Preview (reuses embedded SVG/PNG Data URIs, 0 IPC, GPU-safe) */
    ${SVG_VARS_CSS.replace(':root', '.bs-pv-card[data-orn="svg"]')}
    ${PNG_VARS_CSS.replace(':root', '.bs-pv-card[data-orn="png"]')}
    ${BM_SVG_VARS_CSS.replace(':root', '.bs-pv-card[data-orn="svg"],.bs-pv-card[data-orn="none"],.bs-bm-swatches[data-orn="svg"],.bs-bm-swatches[data-orn="none"],.bs-bm-overview[data-orn="svg"],.bs-bm-overview[data-orn="none"]')}
    ${BM_PNG_VARS_CSS.replace(':root', '.bs-pv-card[data-orn="png"],.bs-bm-swatches[data-orn="png"],.bs-bm-overview[data-orn="png"]')}
    .bs-pv-wrap { display: flex; flex-direction: column; gap: 7px; }
    .bs-pv-card {
      position: relative; overflow: hidden; border-radius: 13px;
      background: ${PRESET.pvBg}; border: 1px solid ${PRESET.pvBorder}; color: ${PRESET.pvText};
      box-shadow: 0 4px 10px rgba(0,0,0,0.28);
    }
    .bs-pv-card[data-lite-fx="1"] { box-shadow: none; }
    .bs-pv-head {
      position: relative; padding: 12px 16px; display: flex; align-items: flex-end; gap: 10px;
      min-height: 66px; background: ${PRESET.pvHeaderBg}; border-bottom: 1px solid ${PRESET.pvBorder};
    }
    .bs-pv-card[data-lite-hdr="1"] .bs-pv-head { min-height: 46px; padding: 8px 14px; }
    .bs-pv-card[data-portrait="portrait"] .bs-pv-head { flex-direction: column; align-items: center; text-align: center; min-height: 82px; }
    .bs-pv-card[data-portrait="split"] .bs-pv-head { align-items: center; min-height: 54px; }
    .bs-pv-card[data-portrait="none"] .bs-pv-head { min-height: 38px; padding: 7px 14px; }
    .bs-pv-avatar {
      width: 34px; height: 34px; border-radius: 9px; flex: none;
      background: rgba(255,255,255,0.12); border: 1px solid ${PRESET.pvBorder};
      display: grid; place-items: center; font-size: 13px; color: ${PRESET.pvName};
    }
    .bs-pv-card[data-portrait="portrait"] .bs-pv-avatar { width: 42px; height: 48px; border-radius: 10px; }
    .bs-pv-card[data-portrait="none"] .bs-pv-avatar { display: none; }
    .bs-pv-turn {
      position: absolute; left: 10px; top: 8px; padding: 1px 6px; border-radius: 999px;
      font-size: 10px; font-weight: 700; background: rgba(15,21,18,0.68);
      border: 1px solid ${PRESET.pvBorder}; color: ${PRESET.pvName};
    }
    .bs-pv-card[data-turns="0"] .bs-pv-turn,.bs-pv-card[data-turns="0"] .bs-pv-bm { display: none; }
    .bs-pv-bm {
      position: absolute; top: 0; right: 58px; width: 20px; height: 30px; z-index: 3;
      pointer-events: none; background-image: var(--bs-bm-red);
      background-position: center top; background-size: contain; background-repeat: no-repeat;
    }
    .bs-bm-swatches { display: inline-flex; align-items: center; gap: 5px; margin-left: 6px; vertical-align: middle; }
    .bs-bm-sw {
      display: inline-block; width: 15px; height: 22px;
      background-position: center; background-size: contain; background-repeat: no-repeat;
    }
    .bs-bm-sw-red { background-image: var(--bs-bm-red); }
    .bs-bm-sw-gray { background-image: var(--bs-bm-gray); }
    .bs-bm-sw-navy { background-image: var(--bs-bm-navy); }

    /* Integrated Bookmarks Overview Tab (Character Bot -> Chat Session 2-Level Grouping) */
    .bs-bm-toolbar { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 8px; }
    .bs-bm-search {
      flex: 1 1 180px; min-width: 0; min-height: 34px; padding: 6px 11px; border-radius: 9px;
      border: 1px solid ${PRESET.uiBorder}; background: ${PRESET.uiBg}; color: ${PRESET.uiText};
      font-size: 12.5px; outline: none;
    }
    .bs-bm-search:focus { border-color: ${PRESET.uiAccent}; }
    .bs-bm-summary { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 9px; }
    .bs-bm-stat {
      display: inline-flex; align-items: center; gap: 4px; padding: 3px 9px; border-radius: 999px;
      background: ${PRESET.uiSurface}; border: 1px solid ${PRESET.uiSep}; font-size: 11.5px; color: ${PRESET.uiText};
    }
    .bs-bm-stat b { color: ${PRESET.uiTitle}; }
    .bs-bm-groups { display: flex; flex-direction: column; gap: 10px; margin-top: 12px; }
    .bs-bm-char {
      border: 1px solid ${PRESET.uiBorder}; border-radius: 12px; background: ${PRESET.uiBg}; overflow: hidden;
    }
    .bs-bm-char > summary {
      list-style: none; cursor: pointer; padding: 10px 13px; background: ${PRESET.uiSurface};
      display: flex; align-items: center; justify-content: space-between; gap: 8px; user-select: none;
    }
    .bs-bm-char > summary::-webkit-details-marker { display: none; }
    .bs-bm-char-title {
      display: inline-flex; align-items: center; gap: 7px; min-width: 0;
      font-size: 13.5px; font-weight: 700; color: ${PRESET.uiTitle};
    }
    .bs-bm-char-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .bs-bm-char-meta { flex: none; font-size: 11px; color: ${PRESET.uiMuted}; white-space: nowrap; }
    .bs-bm-sess-list { display: flex; flex-direction: column; gap: 8px; padding: 10px 12px 12px; }
    .bs-bm-sess {
      padding: 9px 11px; border-radius: 10px; background: ${PRESET.uiCard}; border: 1px solid ${PRESET.uiSep};
    }
    .bs-bm-sess-head {
      display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
      margin-bottom: 7px;
    }
    .bs-bm-sess-title {
      display: inline-flex; align-items: center; gap: 6px; min-width: 0;
      font-size: 12.5px; font-weight: 600; color: ${PRESET.uiText};
    }
    .bs-bm-now {
      font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 999px;
      background: ${PRESET.uiSelected}; border: 1px solid ${PRESET.uiAccent}; color: ${PRESET.uiTitle};
    }
    .bs-bm-sess-right { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; color: ${PRESET.uiMuted}; }
    .bs-bm-chips { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
    .bs-bm-chip {
      display: inline-flex; align-items: center; gap: 4px; padding: 3px 6px 3px 7px; border-radius: 9px;
      background: ${PRESET.uiSurface}; border: 1px solid ${PRESET.uiBorder}; font-size: 12px; color: ${PRESET.uiTitle};
      transition: background 0.12s ease, border-color 0.12s ease;
    }
    .bs-bm-chip:hover { background: ${PRESET.uiSelected}; }
    .bs-bm-chip[data-c="red"] { border-color: rgba(201,93,102,0.55); }
    .bs-bm-chip[data-c="gray"] { border-color: rgba(164,174,184,0.55); }
    .bs-bm-chip[data-c="navy"] { border-color: rgba(107,139,196,0.55); }
    .bs-bm-chip-go {
      display: inline-flex; align-items: center; gap: 6px; padding: 1px 2px; border: 0; background: transparent;
      color: inherit; font: inherit; cursor: pointer; line-height: 1.1;
    }
    .bs-bm-chip .bs-bm-sw { width: 16px; height: 24px; }
    .bs-bm-chip strong { font-size: 12.5px; font-weight: 700; }
    .bs-bm-chip-go-hint { font-size: 10.5px; color: ${PRESET.uiMuted}; }
    .bs-bm-chip-x {
      border: 0; background: transparent; color: ${PRESET.uiMuted}; font-size: 12px; font-weight: 700;
      cursor: pointer; padding: 2px 4px; line-height: 1; border-radius: 5px;
    }
    .bs-bm-chip-x:hover { color: ${PRESET.uiTitle}; background: rgba(255,255,255,0.08); }
    .bs-bm-empty {
      padding: 22px 14px; text-align: center; border-radius: 11px;
      background: ${PRESET.uiBg}; border: 1px dashed ${PRESET.uiBorder}; color: ${PRESET.uiMuted}; font-size: 12.5px; line-height: 1.6;
    }
    .bs-bm-empty-icons { display: inline-flex; align-items: center; gap: 8px; margin-bottom: 8px; }
    .bs-bm-empty-icons .bs-bm-sw { width: 22px; height: 32px; }
    .bs-pv-name {
      font-size: 15px; font-weight: 700; color: ${PRESET.pvName}; letter-spacing: -0.01em;
      font-family: var(--pv-font-head, var(--pv-font-body, inherit));
    }
    .bs-pv-body {
      position: relative; z-index: 1; padding: 13px 16px 15px; font-size: 13.5px; line-height: 1.72;
      font-family: var(--pv-font-body, inherit);
      word-break: var(--pv-wb, keep-all); overflow-wrap: break-word;
    }
    .bs-pv-body p { margin: 0 0 8px; }
    .bs-pv-body p:last-child { margin-bottom: 0; }
    .bs-pv-q2 {
      display: block; padding: 7px 11px; border-radius: 8px;
      background: ${PRESET.pvQ2Bg}; border-left: 3px solid ${PRESET.pvQ2Border}; color: ${PRESET.pvQ2Text};
    }
    .bs-pv-q1 {
      display: block; padding: 3px 0 3px 10px;
      border-left: 2px dotted ${PRESET.pvQ1Border}; color: ${PRESET.pvQ1Text}; font-size: 12.5px;
    }
    .bs-pv-orn {
      position: absolute; pointer-events: none; background-repeat: no-repeat; background-size: contain; opacity: 0.9;
    }
    .bs-pv-card[data-orn="none"] .bs-pv-orn { display: none; }
    .bs-pv-orn-tr { top: 2px; right: 2px; width: 54px; height: 54px; background-image: var(--bs-img-rose); background-position: top right; z-index: 2; }
    .bs-pv-orn-bl { bottom: 3px; left: 4px; width: 32px; height: 36px; background-image: var(--bs-img-seal); background-position: bottom left; z-index: 2; }
    .bs-pv-orn-br { bottom: 2px; right: 3px; width: 42px; height: 42px; background-image: var(--bs-img-vine-br); background-position: bottom right; z-index: 2; }
    .bs-pv-cap { font-size: 11.5px; color: ${PRESET.uiMuted}; display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; }

    /* Dedicated Front Modal Overlay for 2-Step Quick Install Wizard (z-index 50, zero backdrop-filter) */
    .bs-wiz-backdrop {
      position: fixed; inset: 0; z-index: 50; display: flex; align-items: center; justify-content: center;
      padding: 14px; background: rgba(6, 10, 8, 0.86);
    }
    .bs-wiz-backdrop[hidden] { display: none !important; }
    .bs-wiz-dialog {
      width: min(100%, 740px); max-height: calc(100vh - 28px); display: flex; flex-direction: column;
      background: ${PRESET.uiBg}; border: 1.5px solid ${PRESET.uiAccent}; border-radius: 16px;
      overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,0.52);
    }
    .bs-wiz-top {
      flex: none; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
      padding: 12px 16px; background: ${PRESET.uiCard}; border-bottom: 1px solid ${PRESET.uiBorder};
    }
    .bs-wiz-title { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .bs-wiz-title strong { font-size: 14.5px; color: ${PRESET.uiTitle}; }
    .bs-wiz-steps { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .bs-wiz-step {
      display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 999px;
      font-size: 11.5px; font-weight: 700; background: ${PRESET.uiSurface}; border: 1px solid ${PRESET.uiSep}; color: ${PRESET.uiMuted};
    }
    .bs-wiz-step[data-on="1"] { background: ${PRESET.uiPrimary}; border-color: rgba(241,219,204,0.34); color: #fffaf5; }
    .bs-wiz-body { flex: 1; overflow-y: auto; padding: 14px 16px; }
    .bs-wiz-foot-bar {
      flex: none; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
      padding: 11px 16px; background: ${PRESET.uiCard}; border-top: 1px solid ${PRESET.uiBorder};
    }
    .bs-wiz-foot-group { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; flex-wrap: wrap; }
    .bs-wiz-foot-group[hidden] { display: none !important; }
    .bs-wiz-summary { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin: 10px 0 12px; }
    .bs-wiz-sum-item { padding: 10px 12px; border-radius: 10px; background: ${PRESET.uiSurface}; border: 1px solid ${PRESET.uiSep}; }
    .bs-wiz-sum-item span { display: block; font-size: 11px; color: ${PRESET.uiMuted}; margin-bottom: 3px; }
    .bs-wiz-sum-item strong { display: block; font-size: 13px; color: ${PRESET.uiTitle}; }

    /* DiffChecker (Tab 3) */
    .bs-diff-pill {
      display: inline-flex; align-items: center; padding: 2px 9px; border-radius: 999px; font-size: 11.5px; font-weight: 700;
      background: ${PRESET.uiSurface}; border: 1px solid ${PRESET.uiBorder}; color: ${PRESET.uiTitle};
    }
    .bs-diff-pill[data-st="changed"] { border-color: ${PRESET.uiAccent}; color: ${PRESET.uiAccent}; }
    .bs-diff-tbl { width: 100%; border-collapse: collapse; font-size: 12px; margin-top: 8px; }
    .bs-diff-tbl th, .bs-diff-tbl td {
      padding: 7px 8px; text-align: left; border-top: 1px solid ${PRESET.uiSep}; vertical-align: middle;
    }
    .bs-diff-tbl th { font-size: 11px; color: ${PRESET.uiMuted}; border-top: 0; padding-top: 2px; }
    .bs-diff-tbl tr[data-changed="1"] { background: rgba(207,160,88,0.10); }
    .bs-diff-tbl tr[data-changed="1"] td:last-child { color: ${PRESET.uiAccent}; font-weight: 700; }
    .bs-diff-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 8px; }
    .bs-diff-box { padding: 10px 12px; border-radius: 10px; background: ${PRESET.uiSurface}; border: 1px solid ${PRESET.uiSep}; }
    .bs-diff-box .k { font-size: 11px; color: ${PRESET.uiMuted}; margin-bottom: 4px; }
    .bs-diff-box .v { font-size: 12.5px; font-weight: 700; color: ${PRESET.uiTitle}; line-height: 1.45; }
    .bs-chips { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 6px; }
    .bs-chip {
      padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 600;
      background: ${PRESET.uiBg}; border: 1px solid ${PRESET.uiSep}; color: ${PRESET.uiText};
    }
    .bs-chip[data-kind="add"] { border-color: #759c7e; color: #b5e0be; }
    .bs-chip[data-kind="rem"] { border-color: #c95d66; color: #f5b8bf; text-decoration: line-through; }
    .bs-diff-details {
      margin-top: 10px; padding: 9px 11px; border-radius: 10px; background: ${PRESET.uiBg}; border: 1px solid ${PRESET.uiSep};
    }
    .bs-diff-details summary { cursor: pointer; font-size: 12px; font-weight: 700; color: ${PRESET.uiTitle}; }
    .bs-diff-pre {
      margin: 8px 0 0; padding: 8px 10px; border-radius: 8px; background: rgba(0,0,0,0.22);
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px;
      color: ${PRESET.uiMuted}; white-space: pre-wrap; word-break: break-word; line-height: 1.5; max-height: 220px; overflow: auto;
    }

    .bs-dirty-bar {
      position: fixed; left: 50%; bottom: 12px; transform: translateX(-50%); width: min(calc(100% - 20px), 760px);
      display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
      padding: 10px 14px; border-radius: 13px; background: ${PRESET.uiCard};
      border: 1.5px solid ${PRESET.uiAccent}; box-shadow: 0 6px 14px rgba(0,0,0,0.42); z-index: 30;
    }
    .bs-dirty-bar[hidden] { display: none !important; }
    .bs-dirty-bar strong { display: block; font-size: 12.5px; color: ${PRESET.uiTitle}; }
    .bs-dirty-bar span { display: block; font-size: 11.5px; color: ${PRESET.uiMuted}; }
    .bs-conflict {
      padding: 12px 14px; border-radius: 12px;
      background: rgba(166,43,58,0.18); border: 1.5px solid rgba(201,93,102,0.55); color: #f3d6d9;
      font-size: 12px; line-height: 1.55;
    }
    .bs-conflict[hidden] { display: none !important; }
    .bs-conflict strong { display: block; font-size: 13px; color: #f8dfe2; margin-bottom: 3px; }
    .bs-conflict p { margin: 4px 0 0; }
    .bs-modal-backdrop {
      position: fixed; inset: 0; z-index: 70; display: grid; place-items: center; padding: 18px;
      background: rgba(8, 12, 10, 0.78);
    }
    .bs-modal-backdrop[hidden] { display: none !important; }
    .bs-modal-card {
      width: min(100%, 420px); padding: 18px 20px; border-radius: 15px;
      background: ${PRESET.uiCard}; border: 1.5px solid ${PRESET.uiAccent};
      box-shadow: 0 8px 18px rgba(0,0,0,0.44);
    }
    .bs-modal-card h3 { margin: 0 0 8px; font-size: 15.5px; color: ${PRESET.uiTitle}; }
    .bs-modal-card p { margin: 0; font-size: 13px; color: ${PRESET.uiText}; line-height: 1.6; }
    .bs-modal-note {
      margin-top: 10px; padding: 9px 11px; border-radius: 10px; background: ${PRESET.uiSurface};
      border: 1px solid ${PRESET.uiSep}; font-size: 12px; color: ${PRESET.uiMuted}; line-height: 1.5; white-space: pre-line;
    }
    .bs-modal-note[hidden] { display: none !important; }
    .bs-modal-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 15px; justify-content: flex-end; }
    @media (max-width: 640px) {
      .bs-sticky-head { padding: 6px 0 5px; gap: 5px; }
      .bs-top-card { padding: 8px 10px; gap: 6px; }
      .bs-seg, .bs-seg-2, .bs-diff-grid, .bs-wiz-summary { grid-template-columns: 1fr; }
      .bs-seg-4, .bs-seg-5 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
  </style>`;

  const buildPreviewCardHtml = (idPrefix) => `
    <div class="bs-pv-wrap">
      <div class="bs-pv-card" id="${idPrefix}-card" data-orn="svg" data-wb="keep-all" data-portrait="auto" data-lite-fx="0" data-lite-hdr="0" data-turns="1">
        <span class="bs-pv-orn bs-pv-orn-tr" aria-hidden="true"></span>
        <span class="bs-pv-orn bs-pv-orn-bl" aria-hidden="true"></span>
        <span class="bs-pv-orn bs-pv-orn-br" aria-hidden="true"></span>
        <span class="bs-pv-bm" aria-hidden="true"></span>
        <div class="bs-pv-head">
          <span class="bs-pv-turn">12 / 24</span>
          <div class="bs-pv-avatar" aria-hidden="true">✦</div>
          <div class="bs-pv-name">${PRESET.pvSampleName}</div>
        </div>
        <div class="bs-pv-body">
          <p>오래된 창가 너머로 잔잔한 빗소리가 번져 들었다. 문장을 천천히 따라 읽다 보면 서체와 어절 줄바꿈의 차이를 한눈에 느낄 수 있다.</p>
          <p><span class="bs-pv-q2">“선택하신 서체와 장식, 줄바꿈이 실제 채팅 카드에 이렇게 반영됩니다.”</span></p>
          <p><span class="bs-pv-q1">‘마음에 드는 조합을 고른 뒤 설치 또는 일괄 적용을 눌러 보세요.’</span></p>
        </div>
      </div>
      <div class="bs-pv-cap">
        <span id="${idPrefix}-cap">미리보기 준비 중...</span>
        <span>※ 실제 채팅 로그를 읽지 않는 초경량 로컬 미리보기</span>
      </div>
    </div>
  `;

  const buildSharedThreeOptionsHtml = (scope) => `
    <section class="bs-card">
      <h2>카드 장식 스타일</h2>
      <p class="bs-sub">모서리 보태니컬 장식 방식을 고릅니다. (고화질 PNG는 1회 GPU 텍스처 디코딩으로 모바일에서 매우 가볍습니다)</p>
      <div class="bs-seg" data-seg="ornament">
        <button type="button" class="bs-seg-btn" data-bind="ornament" data-val="svg"><b>기본 SVG 벡터</b><span>초경량 벡터 일러스트</span></button>
        <button type="button" class="bs-seg-btn" data-bind="ornament" data-val="png"><b>고화질 PNG</b><span>회화풍 보태니컬 아트워크</span></button>
        <button type="button" class="bs-seg-btn" data-bind="ornament" data-val="none"><b>장식 끄기</b><span>극한 경량화 · 텍스트 집중</span></button>
      </div>
    </section>

    <section class="bs-card">
      <h2>한글 줄바꿈 방식</h2>
      <p class="bs-sub">장문 서술·대사의 줄바꿈 기준을 고릅니다. 상태창·표·편집창에는 영향을 주지 않습니다.</p>
      <div class="bs-seg-2" data-seg="wordbreak">
        <button type="button" class="bs-seg-btn" data-bind="wordbreak" data-val="keep-all"><b>어절 줄바꿈 (권장)</b><span>단어 단위로 자연스럽게 줄바꿈</span></button>
        <button type="button" class="bs-seg-btn" data-bind="wordbreak" data-val="normal"><b>글자 줄바꿈</b><span>글자 단위로 촘촘하게 채움</span></button>
      </div>
    </section>

    <section class="bs-card">
      <h2>서체 조합</h2>
      <p class="bs-sub">본문과 제목·이름표 서체를 고릅니다. 선택한 서체만 조건부로 불러오므로 미선택 폰트는 다운로드하지 않습니다.</p>
      <div class="bs-sub-label">본문 서체</div>
      <div class="bs-seg" data-seg="bodyfont">
        <button type="button" class="bs-seg-btn" data-bind="bodyfont" data-val="ridi"><b>리디바탕 (기본)</b><span>장문 소설에 편안한 명조</span></button>
        <button type="button" class="bs-seg-btn" data-bind="bodyfont" data-val="pretendard"><b>Pretendard</b><span>또렷하고 깔끔한 고딕</span></button>
        <button type="button" class="bs-seg-btn" data-bind="bodyfont" data-val="gyeonggi"><b>경기천년제목</b><span>고전·단아한 서체</span></button>
      </div>
      <div class="bs-sub-label">제목 · 이름표 서체</div>
      <div class="bs-seg-4" data-seg="headingfont">
        <button type="button" class="bs-seg-btn" data-bind="headingfont" data-val="same"><b>기본 유지</b><span>본문·UI 따름</span></button>
        <button type="button" class="bs-seg-btn" data-bind="headingfont" data-val="gyeonggi"><b>경기천년제목</b><span>고풍 제목 강조</span></button>
        <button type="button" class="bs-seg-btn" data-bind="headingfont" data-val="ridi"><b>리디바탕</b><span>명조 제목</span></button>
        <button type="button" class="bs-seg-btn" data-bind="headingfont" data-val="pretendard"><b>Pretendard</b><span>고딕 제목</span></button>
      </div>
      ${scope === 'settings' ? '<div class="bs-note-inline" id="bs-font-sys-note" hidden>※ [성능 설정]의 시스템 폰트 우선 모드가 켜져 있어 적용 시 모든 외부 웹폰트가 생략됩니다.</div>' : ''}
    </section>
  `;

  async function showSettings(initialTab = 'theme') {
    isSettingsModalOpen = true;
    const openBookmarksDirect = initialTab === 'bookmarks';
    // Track A in-memory draft (0 DB writes / 0 host IPC while browsing & selecting options!)
    let draft = cloneCfg(config);
    let activeTab = ['theme', 'perf', 'bookmarks', 'diff'].includes(initialTab) ? initialTab : 'theme';
    let uiMode = 'settings'; // 'settings' | 'wizard'
    let wizStep = 1; // 1 | 2
    let diffOnlyChanged = false;
    let bmSearchQuery = '';
    let bmClearConfirm = false;
    let bmClearTimer = null;
    let userTouchedUi = false;
    let userDismissedWizard = openBookmarksDirect;
    const loadedPreviewFonts = new Set();

    // If cached snapshot already shows completely fresh uninstalled state, start directly in 2-step Wizard (unless opened via Bookmarks shortcut)
    if (!openBookmarksDirect && lastDbSnapshot) {
      const initS = inspectState(lastDbSnapshot, config);
      if (!initS.fullyInstalled && !initS.cssInstalled && !initS.siblingCssInstalled) {
        uiMode = 'wizard';
      }
    }

    document.body.innerHTML = `${modalStyles()}
      <div class="bs-app">
        <div class="bs-shell">
          <!-- Compact Sticky Top Bar (always visible while scrolling) -->
          <div class="bs-sticky-head">
            <div class="bs-top-card">
              <div class="bs-top-r1">
                <div class="bs-brand">
                  <div class="bs-crest"><img src="${MENU_ICON_DATA_URI}" alt="" /></div>
                  <h1>${PRESET.titleKo}<span>v${VERSION}</span></h1>
                  <span class="bs-by-chip"><img src="${BRAND_LOGO_DATA_URI}" alt="" />by MiroseV</span>
                </div>
                <div class="bs-actions">
                  <button type="button" class="bs-btn bs-btn-xs" id="bs-refresh">상태 다시 확인</button>
                  <button type="button" class="bs-btn bs-btn-xs" id="bs-open-wizard">✦ 간편 마법사</button>
                  <button type="button" class="bs-btn bs-btn-xs" id="bs-close">닫기</button>
                </div>
              </div>
              <div class="bs-top-r2">
                <div class="bs-stat-strip">
                  <span class="bs-stat-pill" id="st-css" data-st="warn"><span class="bs-dot"></span><b>CSS</b><span id="st-css-txt">확인 중</span></span>
                  <span class="bs-stat-pill" id="st-html" data-st="warn"><span class="bs-dot"></span><b>HTML</b><span id="st-html-txt">확인 중</span></span>
                  <span class="bs-stat-pill" id="st-theme" data-st="warn"><span class="bs-dot"></span><b>환경</b><span id="st-theme-txt">${getEffectiveHostLabel(draft)}</span></span>
                </div>
                <div class="bs-top-acts">
                  <button type="button" class="bs-btn bs-btn-xs bs-btn-primary" id="bs-install">✦ 설치 / 업데이트</button>
                  <button type="button" class="bs-btn bs-btn-xs" id="bs-preauth">권한 확인</button>
                  <button type="button" class="bs-btn bs-btn-xs bs-btn-danger" id="bs-uninstall">제거</button>
                </div>
              </div>
            </div>

            <nav class="bs-tabs" id="bs-tabs-bar" role="tablist">
              <button type="button" class="bs-tab" data-tab="theme" data-on="1">테마 설정</button>
              <button type="button" class="bs-tab" data-tab="perf" data-on="0">성능 설정</button>
              <button type="button" class="bs-tab" data-tab="bookmarks" data-on="0">책갈피 확인</button>
              <button type="button" class="bs-tab" data-tab="diff" data-on="0">적용 확인</button>
            </nav>
          </div>

          <div class="bs-toast" id="bs-toast" hidden>
            <span id="bs-toast-txt"></span>
            <button type="button" class="bs-toast-x" id="bs-toast-x" aria-label="알림 닫기">✕</button>
          </div>

          <div class="bs-conflict" id="bs-conflict-banner" role="alert" hidden>
            <strong>⚠ 호환 불가 — 장미서재(BriarStudy)와 백합 정원(LilyGarden)은 함께 쓸 수 없습니다</strong>
            <p id="bs-conflict-css" hidden>현재 <b>${SIBLING_TITLE}</b> 테마 CSS가 설치되어 있습니다. 상단 [전환 설치]를 누르면 ${SIBLING_TITLE} CSS를 안전하게 제거하고 ${PRESET.titleKo}(으)로 교체합니다. (창냄 CNUI 등 다른 CSS는 보존)</p>
            <p id="bs-conflict-dual" hidden>두 테마 플러그인이 동시에 켜져 있습니다. RisuAI 플러그인 메뉴에서 사용하지 않을 쪽을 끄거나 삭제해 주세요. 비활성 테마의 런타임은 렉·중복 방지를 위해 자동 일시정지됩니다.</p>
            <p id="bs-conflict-paused" hidden>이 플러그인(${PRESET.titleKo})의 런타임은 현재 <b>일시정지</b> 상태입니다.</p>
          </div>

          <!-- ==================== 4-TAB FULL SETTINGS VIEW ==================== -->
          <div class="bs-view" id="bs-settings-view">
            <!-- TAB: 테마 설정 -->
            <div class="bs-panel" id="panel-theme">
              <section class="bs-card">
                <h2>실시간 카드 미리보기</h2>
                <p class="bs-sub">선택한 장식·줄바꿈·서체·액자 구도가 즉시 반영됩니다. (탐색 중 DB/화면 통신 0회)</p>
                ${buildPreviewCardHtml('pv-theme')}
              </section>

              ${buildSharedThreeOptionsHtml('settings')}

              <section class="bs-card">
                <h2>프로필 이미지 자동 비율 액자 (5종 모드)</h2>
                <p class="bs-sub">정사각형·세로 캐릭터 일러스트가 잘리지 않도록 비율을 1회만 감지(세션 캐시)해 알맞게 표시합니다.</p>
                <div class="bs-seg-5" id="seg-portrait">
                  <button type="button" class="bs-seg-btn" data-val="auto"><b>자동 인식</b><span>비율 자동 판별</span></button>
                  <button type="button" class="bs-seg-btn" data-val="full"><b>풀와이드</b><span>기본 배너형</span></button>
                  <button type="button" class="bs-seg-btn" data-val="portrait"><b>초상화 액자</b><span>중앙 액자형</span></button>
                  <button type="button" class="bs-seg-btn" data-val="split"><b>스플릿</b><span>좌우 컴팩트</span></button>
                  <button type="button" class="bs-seg-btn" data-val="none"><b>숨기기</b><span>이름표만 표시</span></button>
                </div>
              </section>

              <section class="bs-card">
                <h2>독서 편의 · 마크다운 자동 보정</h2>
                <div class="bs-row">
                  <div>
                    <strong>턴 표기 (n / m) 및 3색 꽃 책갈피
                      <span class="bs-bm-swatches" id="bs-bm-swatches" data-orn="svg" aria-hidden="true">
                        <span class="bs-bm-sw bs-bm-sw-red"></span>
                        <span class="bs-bm-sw bs-bm-sw-gray"></span>
                        <span class="bs-bm-sw bs-bm-sw-navy"></span>
                      </span>
                    </strong>
                    <small>카드 좌상단 턴 배지를 눌러 최대 3개의 꽃 책갈피를 꽂고, 플로팅 내비게이터에서 바로 이동합니다.</small>
                  </div>
                  <label class="bs-switch"><input type="checkbox" id="bs-show-turns"><span class="bs-slider"></span></label>
                </div>
                <div class="bs-row">
                  <div>
                    <strong>상태창·삽화(&lt;div&gt;/&lt;img&gt;) 뒤 대사 마크다운 자동 보정</strong>
                    <small>상태창이나 삽화 직후 빈 줄이 사라져 따옴표 대사·생각 말풍선이 풀리는 현상을 자동 보정합니다. (DB 쓰기 0회)</small>
                  </div>
                  <label class="bs-switch"><input type="checkbox" id="bs-fix-div-md"><span class="bs-slider"></span></label>
                </div>
              </section>
            </div>

            <!-- TAB 2: 성능 설정 -->
            <div class="bs-panel" id="panel-perf" hidden>
              <section class="bs-card">
                <div class="bs-card-head">
                  <h2>모바일 경량화 옵션 (Lite Mode)</h2>
                  <button type="button" class="bs-btn bs-btn-sm" id="bs-lite-preset">구형 모바일 추천 프리셋</button>
                </div>
                <p class="bs-sub">구형 아이폰·아이패드 및 초장문 채팅 환경에서 GPU·네트워크 부하를 줄입니다.</p>
                <div class="bs-row">
                  <div><strong>그림자 · 애니메이션 경량화</strong><small>카드·모달 그림자와 전환 애니메이션을 끄고 GPU 부하를 줄입니다.</small></div>
                  <label class="bs-switch"><input type="checkbox" id="bs-lite-effects"><span class="bs-slider"></span></label>
                </div>
                <div class="bs-row">
                  <div><strong>컴팩트 프로필 헤더</strong><small>이미지 헤더 높이를 줄여 모바일에서 한 화면에 더 많은 글을 봅니다.</small></div>
                  <label class="bs-switch"><input type="checkbox" id="bs-lite-header"><span class="bs-slider"></span></label>
                </div>
                <div class="bs-row">
                  <div><strong>시스템 폰트 우선 모드 (웹폰트 생략)</strong><small>외부 웹폰트 다운로드 없이 기기 기본 명조·고딕으로 즉시 렌더링합니다.</small></div>
                  <label class="bs-switch"><input type="checkbox" id="bs-lite-font"><span class="bs-slider"></span></label>
                </div>
              </section>

              <section class="bs-card">
                <h2>장기 채팅 가리기 (모바일 발열·렉 방지)</h2>
                <p class="bs-sub">최근 지정한 개수만 화면에 남기고 오래된 채팅을 접습니다. LLM 기억에는 영향이 없으며 책갈피 점프 시 자동 해제됩니다.</p>
                <div class="bs-row">
                  <div><strong>과거 채팅 가리기 사용</strong><small>상단에 [이전 채팅 펼치기] 배너가 생기고 최근 N개만 표시합니다.</small></div>
                  <label class="bs-switch"><input type="checkbox" id="bs-fold-enabled"><span class="bs-slider"></span></label>
                </div>
                <div class="bs-row" id="row-fold-count">
                  <div><strong>표시할 최근 채팅 수 (2~20)</strong><small>접힌 메시지는 언제든 +5개 / 전체 보기로 펼칠 수 있습니다.</small></div>
                  <div class="bs-numctl">
                    <button type="button" class="bs-step-btn" id="bs-fold-dec">−</button>
                    <input type="number" class="bs-numinput" id="bs-fold-count" min="${FOLD_MIN}" max="${FOLD_MAX}" step="1" inputmode="numeric">
                    <button type="button" class="bs-step-btn" id="bs-fold-inc">+</button>
                  </div>
                </div>
              </section>

              <section class="bs-card">
                <h2>응답 이동 내비게이터 (DOM 경량화)</h2>
                <p class="bs-sub">상시 플로팅은 단일 위젯 1개만 사용해 카드별 삽입보다 DOM 부하가 훨씬 적습니다. (PocketRisu 내장 버튼 자동 대체)</p>
                <div class="bs-seg" id="seg-navmode">
                  <button type="button" class="bs-seg-btn" data-val="floating"><b>상시 플로팅 (권장)</b><span>단일 위젯 1개 · 책갈피 점프</span></button>
                  <button type="button" class="bs-seg-btn" data-val="card"><b>카드 상·하단 바</b><span>각 카드 위아래 4분할 바</span></button>
                  <button type="button" class="bs-seg-btn" data-val="off"><b>사용 안 함</b><span>내비게이터 숨김</span></button>
                </div>
                <div id="row-float-pos" style="margin-top:10px;">
                  <div class="bs-seg" id="seg-floatpos">
                    <button type="button" class="bs-seg-btn" data-val="right"><b>우측 중앙</b><span>오른손 엄지 최적화</span></button>
                    <button type="button" class="bs-seg-btn" data-val="left"><b>좌측 중앙</b><span>왼손 엄지 최적화</span></button>
                    <button type="button" class="bs-seg-btn" data-val="bottom"><b>하단 (입력창 위)</b><span>입력창 확장 자동 회피</span></button>
                  </div>
                </div>
              </section>
            </div>

            <!-- TAB: 책갈피 확인 (캐릭터 봇 · 채팅 세션 2단 그룹 통합 뷰, Zero-Lag 온디맨드) -->
            <div class="bs-panel" id="panel-bookmarks" hidden>
              <section class="bs-card bs-bm-overview" id="bs-bm-overview" data-orn="svg">
                <div class="bs-card-head">
                  <h2>저장된 책갈피 통합 확인</h2>
                  <div class="bs-actions">
                    <button type="button" class="bs-btn bs-btn-xs" id="bs-bm-reload">목록 새로고침</button>
                    <button type="button" class="bs-btn bs-btn-xs bs-btn-danger" id="bs-bm-clear-all">전체 삭제</button>
                  </div>
                </div>
                <p class="bs-sub">어느 캐릭터 봇의 어떤 채팅 세션에 몇 번 턴 책갈피가 꽂혀 있는지 모아 보고, 책갈피를 누르면 해당 턴으로 바로 이동합니다. (다른 캐릭터의 책갈피는 좌측 목록에서 해당 캐릭터를 누르면 자동 이동)</p>
                <div class="bs-bm-toolbar">
                  <input type="search" class="bs-bm-search" id="bs-bm-search" placeholder="캐릭터 봇 또는 채팅 세션 이름으로 검색..." autocomplete="off">
                </div>
                <div class="bs-bm-summary" id="bs-bm-summary"></div>
                <div class="bs-bm-groups" id="bs-bm-list"></div>
              </section>
            </div>

            <!-- TAB: 적용 확인 (Zero-Lag On-Demand DiffChecker + 환경 · 로그) -->
            <div class="bs-panel" id="panel-diff" hidden>
              <section class="bs-card">
                <div class="bs-card-head">
                  <h2>변경 전·후 설정 비교 (DiffChecker)</h2>
                  <div class="bs-actions">
                    <span class="bs-diff-pill" id="bs-diff-badge">확인 중</span>
                    <button type="button" class="bs-btn bs-btn-xs" id="bs-diff-only-changed">변경 항목만 보기</button>
                  </div>
                </div>
                <p class="bs-sub">이 탭을 열었을 때만 메모리 스냅샷으로 비교합니다(추가 DB 읽기 0회). 최신 DB를 다시 읽으려면 상단 [상태 다시 확인]을 눌러 주세요.</p>
                <table class="bs-diff-tbl">
                  <thead><tr><th>설정 항목</th><th>현재 적용됨</th><th>변경 예정</th></tr></thead>
                  <tbody id="bs-diff-tbody"></tbody>
                </table>
              </section>

              <section class="bs-card">
                <h2>DB 반영 예상 Diff · 창냄(CNUI) 방화벽 확인</h2>
                <div class="bs-diff-grid" id="bs-diff-db-grid"></div>
                <div class="bs-sub-label" style="margin-top:11px;">CSS 포함 모듈 변화</div>
                <div class="bs-chips" id="bs-diff-chips"></div>
                <details class="bs-diff-details" id="bs-diff-details">
                  <summary>마커 경계 · @import · 예상 CSS 요약 보기</summary>
                  <pre class="bs-diff-pre" id="bs-diff-pre"></pre>
                </details>
              </section>

              <section class="bs-card">
                <h2>실행 환경 지정 · 최근 작업 기록</h2>
                <div class="bs-row">
                  <div>
                    <strong>실행 환경 지정</strong>
                    <small>PocketRisu 내장 버튼 제어 및 DB 쓰기 방식을 자동 감지하거나 수동 지정합니다.</small>
                  </div>
                  <select class="bs-select" id="bs-host-mode">
                    <option value="auto">자동 감지</option>
                    <option value="risuai">RisuAI</option>
                    <option value="pocketrisu">PocketRisu</option>
                  </select>
                </div>
                <div class="bs-log" id="bs-log">옵션을 자유롭게 고른 뒤 하단 [변경 설정 일괄 적용] 또는 상단 [설치 / 업데이트]를 눌러 주세요.</div>
              </section>
            </div>
          </div>

          <!-- Unified MiroseV Brand & GitHub Footer Card (3-way fallback external links) -->
          <footer class="bs-brand-foot" aria-label="MiroseV 브랜드 및 프로젝트 링크">
            <div class="bs-brand-hero">
              <img class="bs-brand-hero-img" src="${BRAND_BANNER_DATA_URI}" alt="" />
              <div class="bs-brand-hero-scrim" aria-hidden="true"></div>
              <div class="bs-brand-hero-inner">
                <img class="bs-brand-avatar" src="${BRAND_LOGO_DATA_URI}" alt="MiroseV" />
                <div class="bs-brand-meta">
                  <div class="bs-brand-title">
                    <span>MiroseV</span>
                    <span class="bs-brand-pill">v${VERSION} · 자동 업데이트 지원</span>
                  </div>
                  <div class="bs-brand-sub">Mirose Venner, The Gardener of the Poisoned Labyrinth · GNU AGPL-3.0</div>
                </div>
              </div>
            </div>
            <div class="bs-brand-links">
              <div class="bs-link-group">
                <span class="bs-link-label">프로젝트 저장소 (GitHub · 자동 업데이트 · 문서)</span>
                <div class="bs-link-row">
                  <button type="button" class="bs-btn bs-btn-xs bs-btn-primary" id="bs-open-repo">저장소 열기</button>
                  <input type="text" class="bs-url-input" id="bs-url-repo" readonly value="${REPO_URL}" aria-label="프로젝트 GitHub 주소" />
                  <button type="button" class="bs-btn bs-btn-xs" id="bs-copy-repo">주소 복사</button>
                </div>
              </div>
              <div class="bs-link-group">
                <span class="bs-link-label">제작자 프로필 (MiroseV GitHub)</span>
                <div class="bs-link-row">
                  <button type="button" class="bs-btn bs-btn-xs" id="bs-open-profile">프로필 열기</button>
                  <input type="text" class="bs-url-input" id="bs-url-profile" readonly value="${PROFILE_URL}" aria-label="MiroseV GitHub 프로필 주소" />
                  <button type="button" class="bs-btn bs-btn-xs" id="bs-copy-profile">주소 복사</button>
                </div>
              </div>
              <div class="bs-brand-note">
                ※ RisuAI · PocketRisu 공식 환경 전용 · 네이티브 자동 업데이트(//@update-url) 지원 · 새 창 열기가 차단되면 주소가 자동으로 복사됩니다.
              </div>
            </div>
          </footer>
        </div>

        <!-- Dedicated Front Modal Overlay: 2-Step Quick Install Wizard -->
        <div class="bs-wiz-backdrop" id="bs-wizard-view" role="dialog" aria-modal="true" hidden>
          <div class="bs-wiz-dialog">
            <div class="bs-wiz-top">
              <div class="bs-wiz-title">
                <strong>✦ ${PRESET.titleKo} 간편 설치 마법사</strong>
                <div class="bs-wiz-steps">
                  <span class="bs-wiz-step" id="wiz-ind-1" data-on="1">1. 취향 고르기</span>
                  <span class="bs-wiz-step" id="wiz-ind-2" data-on="0">2. 확인 및 설치</span>
                </div>
              </div>
              <button type="button" class="bs-btn bs-btn-xs" id="bs-wiz-to-full">✕ 전체 설정으로</button>
            </div>

            <div class="bs-wiz-body" id="bs-wiz-body">
              <!-- Wizard Step 1 -->
              <div id="wiz-step-1">
                <section class="bs-card">
                  <h2>실시간 카드 미리보기</h2>
                  <p class="bs-sub">아래 3가지 취향을 고르면 카드 모양이 즉시 바뀝니다. 나머지 기능은 최적 기본값으로 자동 적용됩니다.</p>
                  ${buildPreviewCardHtml('pv-wiz')}
                </section>
                ${buildSharedThreeOptionsHtml('wizard')}
                <div class="bs-note-inline">
                  ※ 나머지 옵션(플로팅 내비게이터 · 프로필 자동 액자 · 턴/책갈피 · 삽화 뒤 대사 보정)은 최적 기본값으로 자동 적용되며, 창냄(CNUI)과 기존 커스텀 CSS는 방화벽으로 안전하게 보존됩니다.
                </div>
              </div>

              <!-- Wizard Step 2 -->
              <div id="wiz-step-2" hidden>
                <section class="bs-card">
                  <h2>선택한 취향으로 바로 설치합니다</h2>
                  <p class="bs-sub">아래 설정으로 ${PRESET.titleKo} v${VERSION}을(를) 설치합니다. 설치 후에도 [테마 설정]·[성능 설정] 탭에서 언제든 자유롭게 바꿀 수 있습니다.</p>
                  <div class="bs-wiz-summary">
                    <div class="bs-wiz-sum-item"><span>카드 장식 스타일</span><strong id="wiz-sum-orn">-</strong></div>
                    <div class="bs-wiz-sum-item"><span>한글 줄바꿈 방식</span><strong id="wiz-sum-wb">-</strong></div>
                    <div class="bs-wiz-sum-item"><span>서체 조합</span><strong id="wiz-sum-font">-</strong></div>
                  </div>
                  <div class="bs-note-inline">
                    기본 적용 항목: 상시 플로팅 내비게이터 · 프로필 자동 액자 · 턴 표기/3색 책갈피 · 삽화 뒤 대사 보정 · 창냄(CNUI) 보존
                  </div>
                  <div class="bs-wiz-brand-cap">
                    <img src="${BRAND_LOGO_DATA_URI}" alt="" />
                    <span>Designed by <b style="color:${PRESET.uiTitle};">MiroseV</b> (Mirose Venner) · RisuAI / PocketRisu 네이티브 자동 업데이트 지원</span>
                  </div>
                </section>
              </div>
            </div>

            <div class="bs-wiz-foot-bar">
              <div class="bs-wiz-foot-group" id="wiz-foot-1">
                <button type="button" class="bs-btn bs-btn-sm" id="bs-wiz-to-full-b">전체 설정으로 전환</button>
                <button type="button" class="bs-btn bs-btn-primary" id="bs-wiz-next">다음: 설치 확인 →</button>
              </div>
              <div class="bs-wiz-foot-group" id="wiz-foot-2" hidden>
                <button type="button" class="bs-btn bs-btn-sm" id="bs-wiz-prev">← 이전 단계</button>
                <button type="button" class="bs-btn bs-btn-primary" id="bs-wiz-install">✦ 설치 / 업데이트</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Track B Commit Bar -->
        <div class="bs-dirty-bar" id="bs-dirty-bar" hidden>
          <div>
            <strong>변경 대기 중인 설정이 있습니다</strong>
            <span id="bs-dirty-desc">고르기를 마친 뒤 [변경 설정 일괄 적용]을 누르면 1회만 반영됩니다.</span>
          </div>
          <div class="bs-actions">
            <button type="button" class="bs-btn bs-btn-sm" id="bs-revert">되돌리기</button>
            <button type="button" class="bs-btn bs-btn-sm bs-btn-primary" id="bs-apply-all">✦ 변경 설정 일괄 적용</button>
          </div>
        </div>

        <!-- Post-Apply F5 Guidance Modal (zero backdrop-filter, no broken auto-reload button) -->
        <div class="bs-modal-backdrop" id="bs-reload-modal" role="dialog" aria-modal="true" hidden>
          <div class="bs-modal-card">
            <h3 id="bs-rm-title">✦ 적용이 완료되었습니다</h3>
            <p id="bs-rm-desc">변경된 테마와 스타일을 화면에 완전히 반영하려면 키보드 F5 또는 브라우저 새로고침 버튼을 눌러 주세요.</p>
            <div class="bs-modal-note" id="bs-rm-note" hidden></div>
            <div class="bs-modal-actions">
              <button type="button" class="bs-btn bs-btn-primary" id="bs-rm-later">확인</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const $ = (id) => document.getElementById(id);
    const setLog = (txt, showToast = false) => {
      if ($('bs-log')) $('bs-log').textContent = txt;
      if (showToast && $('bs-toast') && $('bs-toast-txt')) {
        $('bs-toast-txt').textContent = String(txt || '').split('\n')[0];
        $('bs-toast').hidden = false;
      }
    };
    const openReloadModal = (title, desc, note = '') => {
      $('bs-rm-title').textContent = title;
      $('bs-rm-desc').textContent = desc;
      $('bs-rm-note').textContent = note;
      $('bs-rm-note').hidden = !note;
      $('bs-reload-modal').hidden = false;
    };

    // On-demand single-injection webfont loader for preview ONLY (never downloads unselected fonts)
    const ensurePreviewFont = (fontKey) => {
      if (draft.lite.systemFont || !fontKey || fontKey === 'same' || loadedPreviewFonts.has(fontKey)) return;
      let cssText = '';
      if (fontKey === 'ridi') cssText = FONT_FACE_CSS;
      else if (fontKey === 'gyeonggi') cssText = GYEONGGI_FONT_FACE_CSS;
      else if (fontKey === 'pretendard') cssText = FONT_IMPORT;
      if (!cssText) return;
      loadedPreviewFonts.add(fontKey);
      const st = document.createElement('style');
      st.setAttribute('data-pv-font', fontKey);
      st.textContent = cssText;
      document.head.appendChild(st);
    };

    const resolvePreviewFontStack = (key, fallbackStack) => {
      if (draft.lite.systemFont) {
        return '"AppleMyungjo","Apple 명조","HCR Batang","Batang","Noto Serif KR",serif';
      }
      if (key === 'ridi') return FONT_STACK_RIDI;
      if (key === 'gyeonggi') return FONT_STACK_GYEONGGI;
      if (key === 'pretendard') return '"Pretendard",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
      return fallbackStack;
    };

    const syncVisiblePreview = () => {
      let idPrefix = '';
      if (uiMode === 'wizard' && wizStep === 1) idPrefix = 'pv-wiz';
      else if (uiMode === 'settings' && activeTab === 'theme') idPrefix = 'pv-theme';
      if (!idPrefix) return;

      const card = $(`${idPrefix}-card`);
      const cap = $(`${idPrefix}-cap`);
      if (!card) return;

      ensurePreviewFont(draft.bodyFont);
      ensurePreviewFont(draft.headingFont);

      const bodyStack = resolvePreviewFontStack(draft.bodyFont, FONT_STACK_RIDI);
      const headStack = draft.headingFont === 'same' ? bodyStack : resolvePreviewFontStack(draft.headingFont, bodyStack);

      card.dataset.orn = draft.ornamentStyle;
      card.dataset.wb = draft.wordBreak;
      card.dataset.portrait = uiMode === 'wizard' ? 'auto' : draft.portraitMode;
      card.dataset.liteFx = draft.lite.reduceEffects ? '1' : '0';
      card.dataset.liteHdr = draft.lite.compactHeader ? '1' : '0';
      card.dataset.turns = draft.showTurns ? '1' : '0';
      card.style.setProperty('--pv-wb', draft.wordBreak);
      card.style.setProperty('--pv-font-body', bodyStack);
      card.style.setProperty('--pv-font-head', headStack);

      if (cap) {
        const fontLabel = draft.lite.systemFont
          ? '시스템 기본 폰트'
          : `${LABEL_BODYFONT[draft.bodyFont]} / 제목: ${LABEL_HEADFONT[draft.headingFont]}`;
        cap.textContent = `${LABEL_ORNAMENT[draft.ornamentStyle]} · ${draft.wordBreak === 'normal' ? '글자 줄바꿈' : '어절 줄바꿈'} · ${fontLabel}`;
      }
    };

    const describeCssModules = (cfg) => {
      const mods = ['공통 골격'];
      mods.push(cfg.ornamentStyle === 'png' ? '고화질 PNG 장식' : cfg.ornamentStyle === 'none' ? '장식 숨김' : '기본 SVG 장식');
      if (cfg.lite?.systemFont) {
        mods.push('시스템 폰트 (웹폰트 생략)');
      } else {
        mods.push(`본문:${LABEL_BODYFONT[cfg.bodyFont]}`);
        if (cfg.headingFont !== 'same') mods.push(`제목:${LABEL_HEADFONT[cfg.headingFont]}`);
      }
      mods.push(cfg.wordBreak === 'normal' ? '글자 줄바꿈' : '어절 줄바꿈');
      if (cfg.lite?.reduceEffects) mods.push('Lite 그림자·애니 생략');
      if (cfg.lite?.compactHeader) mods.push('Lite 컴팩트 헤더');
      return mods;
    };

    // On-demand DiffChecker (ONLY runs when activeTab === 'diff', 0 extra DB calls!)
    const renderDiffPanel = () => {
      if (uiMode !== 'settings' || activeTab !== 'diff') return;
      const rows = [
        ['카드 장식 스타일', LABEL_ORNAMENT[config.ornamentStyle], LABEL_ORNAMENT[draft.ornamentStyle]],
        ['한글 줄바꿈 방식', LABEL_WORDBREAK[config.wordBreak], LABEL_WORDBREAK[draft.wordBreak]],
        ['본문 서체', LABEL_BODYFONT[config.bodyFont], LABEL_BODYFONT[draft.bodyFont]],
        ['제목 · 이름표 서체', LABEL_HEADFONT[config.headingFont], LABEL_HEADFONT[draft.headingFont]],
        ['프로필 자동 액자', LABEL_PORTRAIT[config.portraitMode], LABEL_PORTRAIT[draft.portraitMode]],
        ['턴 표기 · 3색 책갈피', config.showTurns ? '켜짐' : '꺼짐', draft.showTurns ? '켜짐' : '꺼짐'],
        ['삽화 뒤 대사 보정', config.fixDivMarkdown ? '켜짐' : '꺼짐', draft.fixDivMarkdown ? '켜짐' : '꺼짐'],
        ['Lite 그림자·애니 경량화', config.lite.reduceEffects ? '켜짐' : '꺼짐', draft.lite.reduceEffects ? '켜짐' : '꺼짐'],
        ['Lite 컴팩트 헤더', config.lite.compactHeader ? '켜짐' : '꺼짐', draft.lite.compactHeader ? '켜짐' : '꺼짐'],
        ['Lite 시스템 폰트 우선', config.lite.systemFont ? '켜짐' : '꺼짐', draft.lite.systemFont ? '켜짐' : '꺼짐'],
        ['장기 채팅 가리기', config.chatFoldEnabled ? `켜짐 (최근 ${config.chatFoldCount}개)` : '꺼짐', draft.chatFoldEnabled ? `켜짐 (최근 ${draft.chatFoldCount}개)` : '꺼짐'],
        ['내비게이터', config.navMode === 'floating' ? `${LABEL_NAVMODE.floating} (${LABEL_FLOATPOS[config.floatPos]})` : LABEL_NAVMODE[config.navMode], draft.navMode === 'floating' ? `${LABEL_NAVMODE.floating} (${LABEL_FLOATPOS[draft.floatPos]})` : LABEL_NAVMODE[draft.navMode]],
        ['실행 환경 지정', LABEL_HOSTMODE[config.hostMode], LABEL_HOSTMODE[draft.hostMode]],
      ];

      let changedCount = 0;
      const trHtml = [];
      for (const [k, curV, nextV] of rows) {
        const ch = curV !== nextV;
        if (ch) changedCount += 1;
        if (diffOnlyChanged && !ch) continue;
        trHtml.push(`<tr data-changed="${ch ? '1' : '0'}"><td>${escapeHtml(k)}</td><td>${escapeHtml(curV)}</td><td>${ch ? '→ ' : ''}${escapeHtml(nextV)}</td></tr>`);
      }
      if (!trHtml.length) {
        trHtml.push('<tr><td colspan="3" style="text-align:center;color:var(--muted,#a8a092);">변경 대기 중인 설정이 없습니다.</td></tr>');
      }
      $('bs-diff-tbody').innerHTML = trHtml.join('');
      const badge = $('bs-diff-badge');
      badge.textContent = changedCount > 0 ? `변경 ${changedCount}건 대기` : '현재 적용과 동일';
      badge.dataset.st = changedCount > 0 ? 'changed' : 'same';
      $('bs-diff-only-changed').textContent = diffOnlyChanged ? '전체 항목 보기' : '변경 항목만 보기';

      // DB Diff & ChangNaem Firewall summary from in-memory lastDbSnapshot (0 DB reads)
      const curCss = String(lastDbSnapshot?.customCSS || '');
      const curHtml = String(lastDbSnapshot?.guiHTML || '');
      const stCur = lastDbSnapshot ? inspectState(lastDbSnapshot, config) : null;
      const nextCss = buildInstalledCss(curCss, draft);
      const nextHtml = buildInstalledGuiHtml(curHtml);
      const curKb = (curCss.length / 1024).toFixed(1);
      const nextKb = (nextCss.length / 1024).toFixed(1);
      const deltaKb = ((nextCss.length - curCss.length) / 1024).toFixed(1);
      const deltaStr = Number(deltaKb) > 0 ? `+${deltaKb} KB` : `${deltaKb} KB`;

      const { masked, blocks } = shieldForeignCss(curCss);
      const otherUserLen = stripSiblingCssBlocks(stripOwnCssBlocks(masked)).replace(/__BS_FOREIGN_CSS_\d+__/g, '').trim().length;
      const cssStatusTxt = !stCur
        ? 'DB 스냅샷 확인 중'
        : stCur.siblingCssInstalled
          ? `${SIBLING_TITLE} 교체 예정`
          : stCur.cssBroken
            ? '마커 손상 → 자동 복구 예정'
            : !stCur.cssInstalled
              ? '신규 설치 예정'
              : curCss === nextCss
                ? '변경 없음 (최신 일치)'
                : 'CSS 옵션 업데이트 예정';
      const htmlStatusTxt = !stCur
        ? '확인 중'
        : curHtml.trim() === nextHtml.trim() && stCur.themeActive
          ? '적용됨 (변경 없음)'
          : '커스텀 HTML · 테마 활성화 예정';

      $('bs-diff-db-grid').innerHTML = `
        <div class="bs-diff-box"><div class="k">customCSS 예상 크기</div><div class="v">${curKb} KB → ${nextKb} KB (${deltaStr})</div></div>
        <div class="bs-diff-box"><div class="k">CSS 마커 · 적용 상태</div><div class="v">${escapeHtml(cssStatusTxt)}</div></div>
        <div class="bs-diff-box"><div class="k">guiHTML · 테마 상태</div><div class="v">${escapeHtml(htmlStatusTxt)}</div></div>
        <div class="bs-diff-box"><div class="k">창냄(CNUI) · 외부 CSS 방화벽</div><div class="v">창냄 블록 ${blocks.length}개 · 외부 CSS ${otherUserLen.toLocaleString()}자 100% 보존</div></div>
      `;

      // Module chips diff
      const curMods = new Set(describeCssModules(config));
      const nextMods = describeCssModules(draft);
      const chipHtml = [];
      for (const m of nextMods) {
        const isAdd = !curMods.has(m);
        chipHtml.push(`<span class="bs-chip"${isAdd ? ' data-kind="add"' : ''}>${isAdd ? '+ ' : ''}${escapeHtml(m)}</span>`);
      }
      for (const m of curMods) {
        if (!nextMods.includes(m)) {
          chipHtml.push(`<span class="bs-chip" data-kind="rem">- ${escapeHtml(m)}</span>`);
        }
      }
      $('bs-diff-chips').innerHTML = chipHtml.join('');

      // Compact summary snippet inside <details> (never dumps 250KB raw text!)
      const nextImports = nextCss.match(/^[ \t]*@import\s+[^;]+;/gm) || [];
      const curImports = curCss.match(/^[ \t]*@import\s+[^;]+;/gm) || [];
      const markerLine = CSS_BEGIN;
      const summaryLines = [
        `[마커 시작] ${markerLine}`,
        `[마커 종료] ${CSS_END}`,
        `[@import 변화] 현재 ${curImports.length}개 → 예정 ${nextImports.length}개`,
        ...(nextImports.length ? nextImports.map((l) => `  • ${l.trim()}`) : ['  • (외부 @import 없음 — 시스템 폰트 모드)']),
        `[창냄 방화벽] 보호 블록 ${blocks.length}개 / 외부 CSS ${otherUserLen.toLocaleString()}자 무손실`,
        `[예상 customCSS] ${nextCss.length.toLocaleString()} bytes (${nextKb} KB) / guiHTML ${nextHtml.length.toLocaleString()} bytes`,
      ];
      $('bs-diff-pre').textContent = summaryLines.join('\n');
    };

    const formatBmTime = (ts) => {
      const n = Number(ts);
      if (!Number.isFinite(n) || n <= 0) return '';
      const d = new Date(n);
      const pad = (v) => String(v).padStart(2, '0');
      return `${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    };

    // Zero-Lag On-Demand Bookmarks Overview (renders ONLY when 'bookmarks' tab is active, 0 host IPC!)
    const renderBookmarksPanel = () => {
      if (uiMode !== 'settings' || activeTab !== 'bookmarks') return;
      const ov = $('bs-bm-overview');
      if (ov) ov.dataset.orn = draft.ornamentStyle;
      const listEl = $('bs-bm-list');
      const sumEl = $('bs-bm-summary');
      const clearBtn = $('bs-bm-clear-all');
      if (!listEl || !sumEl) return;

      const q = String(bmSearchQuery || '').trim().toLowerCase();
      const charMap = new Map();
      let totalChars = 0;
      let totalSessions = 0;
      let totalBookmarks = 0;
      let allSavedCount = 0;

      for (const [key, entry] of Object.entries(bookmarksStore || {})) {
        if (!entry || typeof entry !== 'object') continue;
        const slots = BM_COLORS
          .map((c) => ({ color: c, turn: Number(entry[c]) }))
          .filter((s) => Number.isFinite(s.turn) && s.turn >= 1);
        if (!slots.length) continue;
        allSavedCount += slots.length;

        const charName = String(entry.charName || '').trim() || '이름 없는 캐릭터';
        const sessionName = String(entry.sessionName || '').trim() || '기본 채팅 세션';
        if (q && !charName.toLowerCase().includes(q) && !sessionName.toLowerCase().includes(q)) {
          continue;
        }

        const charGroupKey = String(entry.charId || charName);
        if (!charMap.has(charGroupKey)) {
          charMap.set(charGroupKey, { charName, maxTs: 0, bmCount: 0, sessions: [] });
        }
        const grp = charMap.get(charGroupKey);
        const ts = Number(entry.updatedAt || 0);
        if (ts > grp.maxTs) grp.maxTs = ts;
        grp.bmCount += slots.length;
        grp.sessions.push({
          key,
          sessionName,
          isCurrent: key === cachedRoomKey,
          ts,
          slots,
        });
        totalSessions += 1;
        totalBookmarks += slots.length;
      }

      totalChars = charMap.size;
      if (clearBtn) {
        clearBtn.disabled = allSavedCount === 0;
        clearBtn.textContent = bmClearConfirm ? '정말 전체 삭제?' : '전체 삭제';
      }

      sumEl.innerHTML =
        `<span class="bs-bm-stat">캐릭터 봇 <b>${totalChars}</b></span>` +
        `<span class="bs-bm-stat">채팅 세션 <b>${totalSessions}</b></span>` +
        `<span class="bs-bm-stat">저장 책갈피 <b>${totalBookmarks}</b></span>`;

      if (!totalSessions) {
        listEl.innerHTML = q
          ? `<div class="bs-bm-empty"><b>“${escapeHtml(bmSearchQuery)}”</b>에 일치하는 캐릭터 또는 채팅 세션이 없습니다.</div>`
          : `<div class="bs-bm-empty">` +
            `<div class="bs-bm-empty-icons" aria-hidden="true">` +
            `<span class="bs-bm-sw bs-bm-sw-red"></span>` +
            `<span class="bs-bm-sw bs-bm-sw-gray"></span>` +
            `<span class="bs-bm-sw bs-bm-sw-navy"></span>` +
            `</div>` +
            `<div>아직 저장된 책갈피가 없습니다.<br>채팅 카드 좌상단 턴 배지(<b>n / m</b>)를 눌러 3색 꽃 책갈피를 꽂으면 캐릭터·세션별로 자동 정리됩니다.</div>` +
            `</div>`;
        return;
      }

      const sortedChars = Array.from(charMap.values()).sort((a, b) => {
        if (b.maxTs !== a.maxTs) return b.maxTs - a.maxTs;
        return a.charName.localeCompare(b.charName, 'ko');
      });

      const htmlParts = [];
      for (const cg of sortedChars) {
        cg.sessions.sort((a, b) => {
          if (a.isCurrent !== b.isCurrent) return a.isCurrent ? -1 : 1;
          if (b.ts !== a.ts) return b.ts - a.ts;
          return a.sessionName.localeCompare(b.sessionName, 'ko');
        });
        const sessHtml = cg.sessions.map((s) => {
          const timeStr = formatBmTime(s.ts);
          const chipsHtml = s.slots.map((sl) =>
            `<span class="bs-bm-chip" data-c="${sl.color}">` +
            `<button type="button" class="bs-bm-chip-go" data-bm-go-key="${escapeHtml(s.key)}" data-bm-go-color="${sl.color}" title="이 책갈피로 이동">` +
            `<span class="bs-bm-sw bs-bm-sw-${sl.color}" aria-hidden="true"></span>` +
            `<strong>${sl.turn}턴</strong>` +
            `<span class="bs-bm-chip-go-hint" aria-hidden="true">↗</span>` +
            `</button>` +
            `<button type="button" class="bs-bm-chip-x" data-bm-del-key="${escapeHtml(s.key)}" data-bm-del-color="${sl.color}" aria-label="책갈피 삭제">✕</button>` +
            `</span>`
          ).join('');
          return (
            `<div class="bs-bm-sess">` +
              `<div class="bs-bm-sess-head">` +
                `<span class="bs-bm-sess-title">` +
                  `<span>${escapeHtml(s.sessionName)}</span>` +
                  `${s.isCurrent ? '<span class="bs-bm-now">현재 열림</span>' : ''}` +
                `</span>` +
                `<span class="bs-bm-sess-right">` +
                  `${timeStr ? `<span>${timeStr}</span>` : ''}` +
                  `<button type="button" class="bs-btn bs-btn-xs" data-bm-del-sess="${escapeHtml(s.key)}">세션 비우기</button>` +
                `</span>` +
              `</div>` +
              `<div class="bs-bm-chips">${chipsHtml}</div>` +
            `</div>`
          );
        }).join('');

        htmlParts.push(
          `<details class="bs-bm-char" open>` +
            `<summary>` +
              `<span class="bs-bm-char-title"><span>✦</span><span class="bs-bm-char-name">${escapeHtml(cg.charName)}</span></span>` +
              `<span class="bs-bm-char-meta">세션 ${cg.sessions.length} · 책갈피 ${cg.bmCount}</span>` +
            `</summary>` +
            `<div class="bs-bm-sess-list">${sessHtml}</div>` +
          `</details>`
        );
      }
      listEl.innerHTML = htmlParts.join('');
    };

    // Track A pure memory UI sync (0 DB / 0 host IPC!)
    const syncDraftUI = () => {
      const isWiz = uiMode === 'wizard';
      $('bs-wizard-view').hidden = !isWiz;
      document.body.style.overflow = isWiz ? 'hidden' : '';

      if (isWiz) {
        $('wiz-ind-1').dataset.on = wizStep === 1 ? '1' : '0';
        $('wiz-ind-2').dataset.on = wizStep === 2 ? '1' : '0';
        $('wiz-step-1').hidden = wizStep !== 1;
        $('wiz-step-2').hidden = wizStep !== 2;
        $('wiz-foot-1').hidden = wizStep !== 1;
        $('wiz-foot-2').hidden = wizStep !== 2;
        if (wizStep === 2) {
          $('wiz-sum-orn').textContent = LABEL_ORNAMENT[draft.ornamentStyle];
          $('wiz-sum-wb').textContent = LABEL_WORDBREAK[draft.wordBreak];
          $('wiz-sum-font').textContent = `${LABEL_BODYFONT[draft.bodyFont]} / 제목: ${LABEL_HEADFONT[draft.headingFont]}`;
        }
      }
      document.querySelectorAll('.bs-tab').forEach((t) => {
        t.dataset.on = t.dataset.tab === activeTab ? '1' : '0';
      });
      ['theme', 'perf', 'bookmarks', 'diff'].forEach((id) => {
        const p = $('panel-' + id);
        if (p) p.hidden = id !== activeTab;
      });

      // Sync shared 3 option groups across BOTH Wizard & Settings identically
      document.querySelectorAll('[data-bind="ornament"]').forEach((b) => { b.dataset.on = b.dataset.val === draft.ornamentStyle ? '1' : '0'; });
      document.querySelectorAll('[data-bind="wordbreak"]').forEach((b) => { b.dataset.on = b.dataset.val === draft.wordBreak ? '1' : '0'; });
      document.querySelectorAll('[data-bind="bodyfont"]').forEach((b) => { b.dataset.on = b.dataset.val === draft.bodyFont ? '1' : '0'; });
      document.querySelectorAll('[data-bind="headingfont"]').forEach((b) => { b.dataset.on = b.dataset.val === draft.headingFont ? '1' : '0'; });

      if ($('bs-font-sys-note')) $('bs-font-sys-note').hidden = !draft.lite.systemFont;
      document.querySelectorAll('#seg-portrait .bs-seg-btn').forEach((b) => { b.dataset.on = b.dataset.val === draft.portraitMode ? '1' : '0'; });
      document.querySelectorAll('#seg-navmode .bs-seg-btn').forEach((b) => { b.dataset.on = b.dataset.val === draft.navMode ? '1' : '0'; });
      document.querySelectorAll('#seg-floatpos .bs-seg-btn').forEach((b) => { b.dataset.on = b.dataset.val === draft.floatPos ? '1' : '0'; });
      $('row-float-pos').hidden = draft.navMode !== 'floating';
      $('bs-host-mode').value = draft.hostMode;
      $('bs-show-turns').checked = !!draft.showTurns;
      if ($('bs-bm-swatches')) $('bs-bm-swatches').dataset.orn = draft.ornamentStyle;
      $('bs-fix-div-md').checked = !!draft.fixDivMarkdown;
      $('bs-fold-enabled').checked = !!draft.chatFoldEnabled;
      $('bs-fold-count').value = String(clampFoldCount(draft.chatFoldCount));
      $('bs-lite-effects').checked = !!draft.lite.reduceEffects;
      $('bs-lite-header').checked = !!draft.lite.compactHeader;
      $('bs-lite-font').checked = !!draft.lite.systemFont;
      const allLite = draft.lite.reduceEffects && draft.lite.compactHeader && draft.lite.systemFont;
      $('bs-lite-preset').textContent = allLite ? '추천 프리셋 해제' : '구형 모바일 추천 프리셋';

      // Update ONLY the visible preview card (0 work when hidden)
      syncVisiblePreview();
      // Update Bookmarks Overview ONLY when 'bookmarks' tab is active (0 host IPC)
      renderBookmarksPanel();
      // Update DiffChecker ONLY when 'diff' tab is active (0 work in other tabs)
      renderDiffPanel();

      const dirty = !cfgEqual(draft, config);
      $('bs-dirty-bar').hidden = isWiz || !dirty;
      if (!isWiz && dirty) {
        const needsCss = !cssOptsEqual(draft, config);
        $('bs-dirty-desc').textContent = needsCss
          ? 'CSS 및 화면 옵션이 변경 대기 중입니다. [변경 설정 일괄 적용] 시 1회 일괄 저장됩니다.'
          : '런타임 옵션이 변경 대기 중입니다. (DB 재쓰기 없이 즉시 반영됩니다)';
      }
    };

    const renderStatusFromDb = (db, keepLog = false) => {
      if (!db) return null;
      const s = inspectState(db, config);
      const setStat = (id, st, txt) => {
        $(id).dataset.st = st;
        $(id + '-txt').textContent = txt;
      };
      setStat(
        'st-css',
        s.cssBroken ? 'bad' : s.cssLatest ? 'ok' : 'warn',
        s.cssBroken ? '복구 필요' : s.cssLatest ? `최신 v${VERSION}` : s.cssInstalled ? '업뎃 필요' : '미설치'
      );
      setStat('st-html', s.htmlInstalled ? 'ok' : 'warn', s.htmlInstalled ? '적용됨' : '미적용');
      setStat('st-theme', s.themeActive ? 'ok' : 'warn', `${s.themeActive ? getEffectiveHostLabel(config) : (s.theme || '기본')}`);
      $('bs-uninstall').disabled = !s.anyInstalled;
      const showConflict = s.siblingCssInstalled || dualPluginDetected;
      $('bs-conflict-banner').hidden = !showConflict;
      $('bs-conflict-css').hidden = !s.siblingCssInstalled;
      $('bs-conflict-dual').hidden = !dualPluginDetected;
      $('bs-conflict-paused').hidden = !isConflictPaused;
      const installLabel = s.siblingCssInstalled
        ? '✦ 전환 설치'
        : s.cssBroken
          ? '✦ 마커 복구'
          : '✦ 설치 / 업데이트';
      $('bs-install').textContent = installLabel;
      if ($('bs-wiz-install')) $('bs-wiz-install').textContent = installLabel;
      if (!keepLog) {
        const cnNote = s.hasChangNaem ? '\n(창냄 CNUI 블록 감지됨 — 방화벽 보호 활성)' : '';
        setLog(
          s.cssBroken
            ? `CSS 마커 손상이 감지되었습니다. 상단 [마커 복구]를 누르면 창냄·사용자 CSS를 보존한 채 자동 복구됩니다.${cnNote}`
            : s.fullyInstalled && s.cssLatest
              ? `${PRESET.titleKo} v${VERSION} 테마가 최신 상태로 적용되어 있습니다.${cnNote}`
              : `아직 설치되지 않았거나 업데이트가 필요합니다. 상단 [설치 / 업데이트]를 눌러 주세요.${cnNote}`
        );
      }
      renderDiffPanel();
      return s;
    };

    // Shared Track B install executor (used by both sticky [설치 / 업데이트] and Wizard Step 2)
    const executeInstall = async (fromWizard = false) => {
      const pre = lastDbSnapshot ? inspectState(lastDbSnapshot, config) : null;
      const installMsg = pre && pre.siblingCssInstalled
        ? `현재 ${SIBLING_TITLE} 테마가 설치되어 있습니다.\n두 테마는 함께 사용할 수 없습니다.\n\n${SIBLING_TITLE} CSS를 자동으로 제거하고 ${PRESET.titleKo} v${VERSION}(으)로 교체 설치할까요?\n(창냄 CNUI 등 타 커스텀 CSS는 안전하게 보존됩니다.)`
        : '';
      if (installMsg && !window.confirm(installMsg)) return;
      if (!installMsg && !fromWizard && !window.confirm(`${PRESET.titleKo} v${VERSION} 테마의 CSS·HTML·컬러스킴을 설치(또는 복구·업데이트)할까요?`)) return;
      $('bs-install').disabled = true;
      if ($('bs-wiz-install')) $('bs-wiz-install').disabled = true;
      try {
        config = cloneCfg(draft);
        await saveConfig();
        setLog('권한 4종 확인 및 설치·저장 검증 중...', true);
        const res = await installTheme();
        await evaluateConflictState(res.after);
        await syncShortcutButtons();
        await refreshMenuLabel(res.after);
        if (fromWizard) {
          uiMode = 'settings';
          activeTab = 'theme';
          userDismissedWizard = true;
        }
        renderStatusFromDb(res.after, true);
        syncDraftUI();
        const notes = [];
        if (res.optionalDenied?.length) notes.push(`※ 선택 권한 미승인(${res.optionalDenied.join(', ')}): CSS·HTML 테마는 정상 적용되었으나 해당 보조 기능은 제한됩니다.`);
        if (dualPluginDetected) notes.push(`※ ${SIBLING_TITLE} 플러그인도 켜져 있습니다. 플러그인 메뉴에서 꺼 주세요.`);
        const extraNote = notes.join('\n');
        setLog(`설치 완료!${res.flushedLive ? ' (실시간 반영됨)' : ' 화면에 바로 보이지 않으면 새로고침(F5)을 눌러 주세요.'}${extraNote ? '\n' + extraNote : ''}`, true);
        openReloadModal(
          `✦ ${PRESET.titleKo} v${VERSION} 설치 완료`,
          '테마 CSS·HTML·컬러스킴 저장이 완료되었습니다. 새 화면을 온전히 불러오려면 키보드 F5 또는 브라우저 새로고침 버튼을 눌러 주세요.',
          extraNote
        );
      } catch (e) {
        setLog('설치 실패: ' + (e?.message || String(e)), true);
      } finally {
        $('bs-install').disabled = false;
        if ($('bs-wiz-install')) $('bs-wiz-install').disabled = false;
      }
    };

    // Track A event bindings (100% in-memory, 0 DB / 0 host IPC!)
    document.querySelectorAll('.bs-tab').forEach((t) => {
      t.onclick = () => { userTouchedUi = true; activeTab = t.dataset.tab; syncDraftUI(); };
    });
    document.querySelectorAll('[data-bind="ornament"]').forEach((b) => {
      b.onclick = () => { userTouchedUi = true; draft.ornamentStyle = b.dataset.val; syncDraftUI(); };
    });
    document.querySelectorAll('[data-bind="wordbreak"]').forEach((b) => {
      b.onclick = () => { userTouchedUi = true; draft.wordBreak = b.dataset.val; syncDraftUI(); };
    });
    document.querySelectorAll('[data-bind="bodyfont"]').forEach((b) => {
      b.onclick = () => { userTouchedUi = true; draft.bodyFont = b.dataset.val; syncDraftUI(); };
    });
    document.querySelectorAll('[data-bind="headingfont"]').forEach((b) => {
      b.onclick = () => { userTouchedUi = true; draft.headingFont = b.dataset.val; syncDraftUI(); };
    });
    document.querySelectorAll('#seg-portrait .bs-seg-btn').forEach((b) => {
      b.onclick = () => { userTouchedUi = true; draft.portraitMode = b.dataset.val; syncDraftUI(); };
    });
    document.querySelectorAll('#seg-navmode .bs-seg-btn').forEach((b) => {
      b.onclick = () => { userTouchedUi = true; draft.navMode = b.dataset.val; syncDraftUI(); };
    });
    document.querySelectorAll('#seg-floatpos .bs-seg-btn').forEach((b) => {
      b.onclick = () => { userTouchedUi = true; draft.floatPos = b.dataset.val; syncDraftUI(); };
    });
    $('bs-host-mode').onchange = (e) => { userTouchedUi = true; draft.hostMode = e.target.value; syncDraftUI(); };
    $('bs-show-turns').onchange = (e) => { userTouchedUi = true; draft.showTurns = !!e.target.checked; syncDraftUI(); };
    $('bs-fix-div-md').onchange = (e) => { userTouchedUi = true; draft.fixDivMarkdown = !!e.target.checked; syncDraftUI(); };
    $('bs-fold-enabled').onchange = (e) => { userTouchedUi = true; draft.chatFoldEnabled = !!e.target.checked; syncDraftUI(); };
    $('bs-fold-count').onchange = (e) => { userTouchedUi = true; draft.chatFoldCount = clampFoldCount(e.target.value); syncDraftUI(); };
    $('bs-fold-dec').onclick = () => { userTouchedUi = true; draft.chatFoldCount = clampFoldCount(draft.chatFoldCount - 1); syncDraftUI(); };
    $('bs-fold-inc').onclick = () => { userTouchedUi = true; draft.chatFoldCount = clampFoldCount(draft.chatFoldCount + 1); syncDraftUI(); };
    $('bs-lite-effects').onchange = (e) => { userTouchedUi = true; draft.lite.reduceEffects = !!e.target.checked; syncDraftUI(); };
    $('bs-lite-header').onchange = (e) => { userTouchedUi = true; draft.lite.compactHeader = !!e.target.checked; syncDraftUI(); };
    $('bs-lite-font').onchange = (e) => { userTouchedUi = true; draft.lite.systemFont = !!e.target.checked; syncDraftUI(); };
    $('bs-lite-preset').onclick = () => {
      userTouchedUi = true;
      const next = !(draft.lite.reduceEffects && draft.lite.compactHeader && draft.lite.systemFont);
      draft.lite.reduceEffects = next;
      draft.lite.compactHeader = next;
      draft.lite.systemFont = next;
      if (next && draft.ornamentStyle === 'svg') draft.ornamentStyle = 'png';
      syncDraftUI();
    };
    $('bs-revert').onclick = () => { draft = cloneCfg(config); syncDraftUI(); };
    $('bs-diff-only-changed').onclick = () => { diffOnlyChanged = !diffOnlyChanged; renderDiffPanel(); };

    $('bs-bm-search').oninput = (e) => {
      bmSearchQuery = String(e.target.value || '');
      renderBookmarksPanel();
    };

    $('bs-bm-reload').onclick = async () => {
      try {
        const latest = await API.pluginStorage.getItem(STORAGE_BM);
        if (latest && typeof latest === 'object') bookmarksStore = latest;
      } catch {}
      renderBookmarksPanel();
      setLog('저장된 책갈피 목록을 다시 불러왔습니다.', true);
    };

    $('bs-bm-clear-all').onclick = async () => {
      if (!bmClearConfirm) {
        bmClearConfirm = true;
        renderBookmarksPanel();
        if (bmClearTimer) clearTimeout(bmClearTimer);
        bmClearTimer = setTimeout(() => { bmClearConfirm = false; renderBookmarksPanel(); }, 4000);
        return;
      }
      if (bmClearTimer) { clearTimeout(bmClearTimer); bmClearTimer = null; }
      bmClearConfirm = false;
      bookmarksStore = {};
      lastRuntimeSig = '';
      lastFloatSig = '';
      await saveBookmarksStore();
      renderBookmarksPanel();
      setLog('저장된 모든 책갈피를 삭제했습니다.', true);
    };

    const closeSettingsModal = async () => {
      if (bmClearTimer) { clearTimeout(bmClearTimer); bmClearTimer = null; }
      isSettingsModalOpen = false;
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onWizKeyDown);
      await API.hideContainer();
      await startRuntime();
      scheduleMenuBadgeSync();
    };

    $('bs-bm-list').onclick = async (e) => {
      const target = e.target && e.target.closest ? e.target.closest('[data-bm-go-key],[data-bm-del-key],[data-bm-del-sess]') : null;
      if (!target) return;
      const goKey = target.getAttribute('data-bm-go-key');
      const goColor = target.getAttribute('data-bm-go-color');
      if (goKey && goColor) {
        const res = await navigateToSavedBookmark(goKey, goColor, closeSettingsModal);
        if (!res.ok && res.msg) setLog(res.msg, true);
        return;
      }
      const delSess = target.getAttribute('data-bm-del-sess');
      if (delSess) {
        delete bookmarksStore[delSess];
        lastRuntimeSig = '';
        lastFloatSig = '';
        await saveBookmarksStore();
        renderBookmarksPanel();
        setLog('선택한 채팅 세션의 책갈피를 비웠습니다.', true);
        return;
      }
      const delKey = target.getAttribute('data-bm-del-key');
      const delColor = target.getAttribute('data-bm-del-color');
      if (delKey && delColor && bookmarksStore[delKey]) {
        const nextEntry = { ...bookmarksStore[delKey] };
        delete nextEntry[delColor];
        if (hasAnyBookmarkEntry(nextEntry)) bookmarksStore[delKey] = nextEntry;
        else delete bookmarksStore[delKey];
        lastRuntimeSig = '';
        lastFloatSig = '';
        await saveBookmarksStore();
        renderBookmarksPanel();
        setLog('책갈피 1개를 삭제했습니다.', true);
      }
    };
    $('bs-toast-x').onclick = () => { $('bs-toast').hidden = true; };

    // Wizard navigation
    const resetWizScroll = () => { if ($('bs-wiz-body')) $('bs-wiz-body').scrollTop = 0; };
    const switchToFullSettings = () => {
      userTouchedUi = true;
      userDismissedWizard = true;
      uiMode = 'settings';
      syncDraftUI();
    };
    $('bs-open-wizard').onclick = () => {
      userTouchedUi = true;
      uiMode = 'wizard';
      wizStep = 1;
      syncDraftUI();
      resetWizScroll();
    };
    $('bs-wizard-view').onclick = (e) => {
      if (e.target === $('bs-wizard-view')) switchToFullSettings();
    };
    const onWizKeyDown = (e) => {
      if (e.key === 'Escape' && $('bs-reload-modal').hidden) {
        if (uiMode === 'wizard') switchToFullSettings();
        else closeSettingsModal();
      }
    };
    document.addEventListener('keydown', onWizKeyDown);
    $('bs-wiz-to-full').onclick = switchToFullSettings;
    $('bs-wiz-to-full-b').onclick = switchToFullSettings;
    $('bs-wiz-next').onclick = () => { userTouchedUi = true; wizStep = 2; syncDraftUI(); resetWizScroll(); };
    $('bs-wiz-prev').onclick = () => { userTouchedUi = true; wizStep = 1; syncDraftUI(); resetWizScroll(); };
    $('bs-wiz-install').onclick = () => executeInstall(true);

    // Track B explicit commit actions
    $('bs-apply-all').onclick = async () => {
      $('bs-apply-all').disabled = true;
      try {
        const cssChanged = !cssOptsEqual(draft, config);
        const pre = lastDbSnapshot ? inspectState(lastDbSnapshot, config) : null;
        if (cssChanged && pre && pre.siblingCssInstalled && !pre.cssInstalled) {
          setLog(`현재 ${SIBLING_TITLE} 테마가 설치되어 있어 CSS 옵션을 적용할 수 없습니다. 상단의 [전환 설치]를 이용해 주세요.`, true);
          return;
        }
        config = cloneCfg(draft);
        foldExtraShown = 0;
        foldShowAll = false;
        await saveConfig();
        let cssNote = '';
        let cssUpdated = false;
        let cssFlushed = false;
        if (cssChanged) {
          const res = await applyCssOptionsOnly();
          cssUpdated = !!res.updated;
          cssFlushed = !!res.flushedLive;
          cssNote = cssUpdated
            ? (cssFlushed ? ' CSS도 DB에 저장하고 즉시 반영했습니다.' : ' CSS를 DB에 1회 일괄 저장했습니다.')
            : ' (테마 설치 시 선택한 CSS 옵션이 함께 적용됩니다.)';
        }
        const db = await API.getDatabase(DB_KEYS).catch(() => lastDbSnapshot);
        if (db) { lastDbSnapshot = db; renderStatusFromDb(db, true); }
        await refreshMenuLabel(db);
        syncDraftUI();
        setLog(`모든 변경 설정을 일괄 적용했습니다.${cssNote}`, true);
        if (cssChanged && cssUpdated) {
          openReloadModal(
            '✦ CSS 설정 적용 완료',
            '변경된 스타일과 서체·줄바꿈 옵션을 화면에 완전히 반영하려면 키보드 F5 또는 브라우저 새로고침 버튼을 눌러 주세요.',
            cssFlushed ? '일부 스타일은 이미 실시간 반영되었으며, F5 새로고침 시 모든 요소가 깔끔하게 정렬됩니다.' : ''
          );
        }
      } catch (e) {
        setLog('일괄 적용 실패: ' + (e?.message || String(e)), true);
      } finally {
        $('bs-apply-all').disabled = false;
      }
    };

    $('bs-install').onclick = () => executeInstall(false);

    $('bs-uninstall').onclick = async () => {
      if (!window.confirm(`${PRESET.titleKo} 테마를 제거하고 이전 설정으로 복원할까요? (창냄 CNUI 등 타 CSS는 보존됩니다)`)) return;
      $('bs-uninstall').disabled = true;
      try {
        setLog('테마 제거 및 원상 복구 중...', true);
        const res = await uninstallTheme();
        await refreshMenuLabel(res.after);
        renderStatusFromDb(res.after, true);
        setLog('테마 제거와 원상 복구가 완료되었습니다. 이제 플러그인을 안전하게 삭제하셔도 됩니다.', true);
        openReloadModal(
          '✦ 테마 제거 및 원상 복구 완료',
          '기본 RisuAI 화면으로 돌아가려면 키보드 F5 또는 브라우저 새로고침 버튼을 눌러 주세요.',
          '창냄(CNUI) 등 다른 커스텀 CSS는 그대로 보존되었습니다.'
        );
      } catch (e) {
        setLog('제거 실패: ' + (e?.message || String(e)), true);
      } finally {
        $('bs-uninstall').disabled = false;
      }
    };

    $('bs-preauth').onclick = async () => {
      $('bs-preauth').disabled = true;
      try {
        setLog('권한 4종(DB 읽기 · 화면 제어 · 대사 보정 · DB 쓰기)을 확인합니다. 팝업 표시를 위해 설정창이 잠시 닫혔다가 자동 복귀합니다...', true);
        const res = await requestAllFourPermissions('권한 4종 사전 확인', { requireDbWrite: false, forceHide: true });
        if (lastDbSnapshot) {
          await evaluateConflictState(lastDbSnapshot);
          renderStatusFromDb(lastDbSnapshot, true);
          await refreshMenuLabel(lastDbSnapshot);
        }
        const summary = [
          `DB 읽기: ${res.dbRead ? '허용' : '미확인'}`,
          `DB 쓰기: ${res.dbWrite ? '허용' : '거부/미승인'}`,
          `화면 제어: ${res.mainDom ? '허용' : '미승인'}`,
          `대사 보정: ${res.replacer ? '허용' : '미승인'}`,
        ].join(' · ');
        if (!res.supported) {
          setLog(`현재 환경(PocketRisu)은 별도 권한 팝업 없이 바로 사용할 수 있습니다.\n(${summary})`, true);
        } else if (!res.dbWrite) {
          setLog(`DB 쓰기(dbWrite) 권한이 아직 승인되지 않았습니다. 테마 설치·저장을 위해 허용해 주세요.\n(${summary})`, true);
        } else {
          setLog(`권한 확인 완료! 이제 설치·적용이 한 번에 동작합니다.\n(${summary})`, true);
        }
      } catch (e) {
        setLog('권한 확인 중단: ' + (e?.message || String(e)), true);
      } finally {
        $('bs-preauth').disabled = false;
      }
    };

    $('bs-rm-later').onclick = () => { $('bs-reload-modal').hidden = true; };

    $('bs-refresh').onclick = async () => {
      $('bs-refresh').disabled = true;
      try {
        await refreshHostDetection();
        const db = await API.getDatabase(DB_KEYS).catch(() => null);
        if (db) {
          lastDbSnapshot = db;
          await evaluateConflictState(db);
          renderStatusFromDb(db, false);
          await refreshMenuLabel(db);
          setLog('최신 DB 상태를 다시 확인했습니다.', true);
        }
      } finally {
        $('bs-refresh').disabled = false;
      }
    };

    $('bs-close').onclick = closeSettingsModal;

    $('bs-open-repo').onclick = async () => {
      const r = await openExternalWithFallback(REPO_URL, { selectEl: $('bs-url-repo'), label: 'MiroseV-BriarStudy 저장소' });
      setLog(r.message, true);
    };
    $('bs-copy-repo').onclick = async () => {
      const ok = await copyTextReliable(REPO_URL, $('bs-url-repo'));
      setLog(ok ? '프로젝트 저장소 주소를 클립보드에 복사했습니다.' : '복사에 실패했습니다. 주소 칸을 길게 눌러 직접 복사해 주세요.', true);
    };
    $('bs-open-profile').onclick = async () => {
      const r = await openExternalWithFallback(PROFILE_URL, { selectEl: $('bs-url-profile'), label: 'MiroseV GitHub 프로필' });
      setLog(r.message, true);
    };
    $('bs-copy-profile').onclick = async () => {
      const ok = await copyTextReliable(PROFILE_URL, $('bs-url-profile'));
      setLog(ok ? 'MiroseV 프로필 주소를 클립보드에 복사했습니다.' : '복사에 실패했습니다. 주소 칸을 길게 눌러 직접 복사해 주세요.', true);
    };

    // Instant open (ZERO blocking IPC before showContainer!)
    syncDraftUI();
    if (lastDbSnapshot) renderStatusFromDb(lastDbSnapshot, false);
    await API.showContainer('fullscreen');

    // Non-blocking post-open status read (skipped on Bookmarks shortcut when snapshot is already cached)
    if (!openBookmarksDirect || !lastDbSnapshot) {
      try {
        const db = await API.getDatabase(DB_KEYS);
        if (db) {
          lastDbSnapshot = db;
          await evaluateConflictState(db);
          const st = renderStatusFromDb(db, false);
          if (!openBookmarksDirect && st && !st.fullyInstalled && !st.cssInstalled && !st.siblingCssInstalled && !userTouchedUi && !userDismissedWizard && uiMode !== 'wizard') {
            uiMode = 'wizard';
            wizStep = 1;
            syncDraftUI();
            resetWizScroll();
          }
        }
      } catch {}
    }
  }

  /* ============================================================================
   * 6. Plugin Bootstrap & Clean Unload
   * ============================================================================ */

  try {
    await refreshHostDetection();
    await refreshMenuLabel();
    if (typeof API.requestPluginPermission === 'function') {
      try {
        if (await API.requestPluginPermission('dbWrite')) grantedPerms.add('dbWrite');
      } catch {}
    }
    await evaluateConflictState(lastDbSnapshot);
    await syncShortcutButtons();
    if (isConflictPaused || dualPluginDetected) {
      await refreshMenuLabel(lastDbSnapshot);
      console.warn(`[${PRESET.logTag}] Sibling theme conflict (${conflictReason}) — ${isConflictPaused ? 'own runtime paused' : 'warning only'}.`);
    }
    await startRuntime();
    if (typeof API.onUnload === 'function') {
      await API.onUnload(async () => {
        unloaded = true;
        isSettingsModalOpen = false;
        await stopRuntime();
      });
    }
    console.log(`[${PRESET.logTag}] Theme Plugin v${VERSION} loaded.`);
  } catch (e) {
    console.error(`[${PRESET.logTag}] Startup failed:`, e);
  }
})();
