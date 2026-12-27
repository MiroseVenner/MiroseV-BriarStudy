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
  const STORAGE_SEEN_CHANGELOG = `${PRESET.storageCfg}.seenChangelog`;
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
  const FONT_SIZES = ['small', 'medium', 'large'];
  const FONT_WEIGHTS = ['light', 'regular', 'bold'];
  const LINE_HEIGHTS = ['compact', 'normal', 'relaxed'];
  const LETTER_SPACINGS = ['tight', 'normal', 'wide'];
  const PARA_GAPS = ['compact', 'normal', 'wide'];
  const MEASURES = ['narrow', 'normal', 'wide'];
  const CHAT_WIDTHS = ['compact', 'medium', 'wide'];
  const SIDEBAR_LAYOUTS = ['default', 'grid2', 'wide'];
  const CONTROL_BAR_POSITIONS = ['bottom', 'top'];
  const CONTROL_BAR_STYLES = ['ribbon', 'minimal'];
  const TEXT_ALIGNS = ['left', 'justify'];
  const DIALOGUE_STYLES = ['card', 'bar', 'pill', 'inline'];
  const ORNAMENT_INTENSITIES = ['subtle', 'normal', 'strong'];
  const FONT_STACK_RIDI = '"RIDIBatang","리디바탕","AppleMyungjo","Apple 명조","HCR Batang","Batang","바탕","Noto Serif CJK KR","Noto Serif KR","NanumMyeongjo","PCMyungjo",serif';
  const FONT_STACK_GYEONGGI = '"GyeonggiMillenniumTitle","RIDIBatang","AppleMyungjo","HCR Batang","Noto Serif KR",serif';
  const FONT_STACK_PRETENDARD = '"Pretendard",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",system-ui,"Segoe UI",Roboto,sans-serif';
  const BM_COLORS = ['red', 'gray', 'navy'];
  const BM_JUMP_COLORS = { red: '#f3a8b0', gray: '#d8dfe6', navy: '#a4c2f4' };

  const FONT_IMPORT = __FONT_IMPORT__;
  const FONT_FACE_CSS = __FONT_FACE_CSS__;
  const GYEONGGI_FONT_FACE_CSS = __GYEONGGI_FONT_FACE_CSS__;

  const FONT_CATALOG = {
    // --- Webfonts (PC & Mobile supported, conditional @font-face / @import) ---
    ridi: {
      key: 'ridi', label: '리디바탕 (기본)', type: 'webfont', roles: ['body', 'heading'],
      stack: FONT_STACK_RIDI, css: FONT_FACE_CSS,
    },
    pretendard: {
      key: 'pretendard', label: 'Pretendard (기본)', type: 'webfont', roles: ['ui', 'body', 'heading'],
      stack: FONT_STACK_PRETENDARD, css: FONT_IMPORT, isImport: true,
    },
    gyeonggi: {
      key: 'gyeonggi', label: '경기천년제목', type: 'webfont', roles: ['body', 'heading', 'ui'],
      stack: FONT_STACK_GYEONGGI, css: GYEONGGI_FONT_FACE_CSS,
    },
    gmarket: {
      key: 'gmarket', label: 'G마켓 산스', type: 'webfont', roles: ['ui', 'body', 'heading'],
      stack: '"GMarketSans","GmarketSansMedium",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',
      css:
        '@font-face{font-family:"GMarketSans";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansLight.woff") format("woff");font-weight:300;font-style:normal;font-display:swap}' +
        '@font-face{font-family:"GMarketSans";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansMedium.woff") format("woff");font-weight:400;font-style:normal;font-display:swap}' +
        '@font-face{font-family:"GMarketSans";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansMedium.woff") format("woff");font-weight:500;font-style:normal;font-display:swap}' +
        '@font-face{font-family:"GMarketSans";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansBold.woff") format("woff");font-weight:700;font-style:normal;font-display:swap}',
    },
    picture_diary: {
      key: 'picture_diary', label: '학교안심 그림일기', type: 'webfont', roles: ['body'],
      stack: '"HakgyoansimGeurimilgiTTF-R","RIDIBatang","Noto Serif KR",serif',
      css: '@font-face{font-family:"HakgyoansimGeurimilgiTTF-R";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/2408-5@1.0/HakgyoansimGeurimilgiTTF-R.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}',
    },
    universe: {
      key: 'universe', label: '학교안심 우주', type: 'webfont', roles: ['ui', 'body', 'heading'],
      stack: '"HakgyoansimWoojuR",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',
      css: '@font-face{font-family:"HakgyoansimWoojuR";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2307-2@1.0/HakgyoansimWoojuR.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}',
    },
    chalk: {
      key: 'chalk', label: '학교안심 분필', type: 'webfont', roles: ['body'],
      stack: '"HakgyoansimBunpilR","RIDIBatang","Noto Serif KR",serif',
      css: '@font-face{font-family:"HakgyoansimBunpilR";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2307-2@1.0/HakgyoansimBunpilR.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}',
    },
    elice: {
      key: 'elice', label: '엘리스 DX널리체', type: 'webfont', roles: ['ui', 'heading'],
      stack: '"Elice DX Neolli",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',
      css:
        '@font-face{font-family:"Elice DX Neolli";src:url("https://cdn.jsdelivr.net/gh/fonts-archive/EliceDXNeolli/EliceDXNeolli-Light.woff2") format("woff2");font-weight:300;font-style:normal;font-display:swap}' +
        '@font-face{font-family:"Elice DX Neolli";src:url("https://cdn.jsdelivr.net/gh/fonts-archive/EliceDXNeolli/EliceDXNeolli-Medium.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}' +
        '@font-face{font-family:"Elice DX Neolli";src:url("https://cdn.jsdelivr.net/gh/fonts-archive/EliceDXNeolli/EliceDXNeolli-Bold.woff2") format("woff2");font-weight:700;font-style:normal;font-display:swap}',
    },
    pyeojin: {
      key: 'pyeojin', label: '펴진고딕', type: 'webfont', roles: ['ui', 'body', 'heading'],
      stack: '"PyeojinGothic",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',
      css:
        '@font-face{font-family:"PyeojinGothic";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/2504-1@1.0/PyeojinGothic-Light.woff2") format("woff2");font-weight:300;font-style:normal;font-display:swap}' +
        '@font-face{font-family:"PyeojinGothic";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/2504-1@1.0/PyeojinGothic-Regular.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}' +
        '@font-face{font-family:"PyeojinGothic";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/2504-1@1.0/PyeojinGothic-Bold.woff2") format("woff2");font-weight:700;font-style:normal;font-display:swap}',
    },
    nanum_barun: {
      key: 'nanum_barun', label: '나눔바른고딕', type: 'webfont', roles: ['ui', 'body', 'heading'],
      stack: '"NanumBarunGothic",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',
      css: '@font-face{font-family:"NanumBarunGothic";src:url("https://cdn.jsdelivr.net/gh/Project-Noonnu/2611021659@webfont-36/webfont-36/NanumBarunGothic.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}',
    },
    hangeul_nuri: {
      key: 'hangeul_nuri', label: '한글누리체', type: 'webfont', roles: ['ui', 'heading'],
      stack: '"HangeulNuri-Bold",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',
      css: '@font-face{font-family:"HangeulNuri-Bold";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_three@1.0/HangeulNuri-Bold.woff") format("woff");font-weight:400;font-style:normal;font-display:swap}@font-face{font-family:"HangeulNuri-Bold";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_three@1.0/HangeulNuri-Bold.woff") format("woff");font-weight:700;font-style:normal;font-display:swap}',
      note: '※ 한글누리체는 라이선스상 유해매체에서의 사용이 금지되어 있습니다.',
    },
    changwon_round: {
      key: 'changwon_round', label: '창원단감둥근체', type: 'webfont', roles: ['ui', 'body', 'heading'],
      stack: '"ChangwonDangamRound-Regular",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',
      css: '@font-face{font-family:"ChangwonDangamRound-Regular";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/2511-1@1.0/ChangwonDangamRound-Regular.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}',
    },
    // --- Local-install only (PC install required, mobile unsupported — ZERO CDN/embedding) ---
    griun_gowoon: {
      key: 'griun_gowoon', label: '그리운×국한박 고운 (PC 설치)', type: 'local', roles: ['body'],
      stack: '"GriunXHangeul Gowoon","그리운X국한박 고운","그리운×국한박 고운","RIDIBatang","AppleMyungjo","Noto Serif KR",serif',
      css: '',
      dlUrl: 'https://www.griun.co.kr/fonts/hangeul-gowoon',
      note: '개작·수정·재배포 제한(OFL 미적용) — 공식 페이지에서 직접 다운로드해 PC에 설치해 주세요.',
    },
    vitro_pride: {
      key: 'vitro_pride', label: '비트로 프라이드체 (PC 설치)', type: 'local', roles: ['ui', 'heading'],
      stack: '"VITRO PRIDE","Vitro_pride","비트로 프라이드체","비트로 프라이드",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',
      css: '',
      dlUrl: 'https://noonnu.cc/font_page/478',
      note: '라이선스상 모든 형태의 웹폰트 임베딩 금지 (스포츠 업종·유해매체 금지) — PC에 직접 설치해 주세요.',
    },
    eulyoo1945: {
      key: 'eulyoo1945', label: '을유1945 (PC 설치)', type: 'local', roles: ['body'],
      stack: '"Eulyoo1945","Eulyoo1945-Regular","을유1945","RIDIBatang","AppleMyungjo","Noto Serif KR",serif',
      css: '',
      dlUrl: 'https://noonnu.cc/font_page/620',
      note: '라이선스상 웹폰트 임베딩·서버 배포 전면 금지 — 공식 페이지에서 받아 PC에 직접 설치해 주세요.',
    },
    kopub_batang: {
      key: 'kopub_batang', label: 'KoPub World 바탕 (PC 설치)', type: 'local', roles: ['body'],
      stack: '"KoPubWorldBatang","KoPubWorld바탕체","KoPubWorldBatang Medium","KoPubBatang","RIDIBatang","AppleMyungjo","Noto Serif KR",serif',
      css: '',
      dlUrl: 'https://noonnu.cc/font_page/1632',
      note: '파일 재배포 금지 및 공식 홈페이지 정보 등록 후 무료 사용 — 공식 링크에서 직접 받아 PC에 설치해 주세요.',
    },
    bookk_myungjo: {
      key: 'bookk_myungjo', label: '부크크 명조 (PC 설치)', type: 'local', roles: ['body'],
      stack: '"BookkMyungjo","Bookk Myungjo","부크크 명조","부크크명조","RIDIBatang","AppleMyungjo","Noto Serif KR",serif',
      css: '',
      dlUrl: 'https://noonnu.cc/font_page/1084',
      note: '폰트 파일 복제·재배포 금지 — 공식 페이지에서 직접 받아 PC에 설치해 주세요.',
    },
  };
  const FONT_KEYS = Object.keys(FONT_CATALOG);
  const BODY_FONTS = FONT_KEYS.filter((k) => FONT_CATALOG[k].roles.includes('body'));
  const UI_FONTS = FONT_KEYS.filter((k) => FONT_CATALOG[k].roles.includes('ui'));
  const HEADING_FONTS = ['same', ...FONT_KEYS.filter((k) => FONT_CATALOG[k].roles.includes('heading'))];
  const getFontLabel = (k) => (k === 'same' ? '기본 유지' : (FONT_CATALOG[k]?.label || String(k || '')));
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
  const WIDE_SIDEBAR_CSS = __WIDE_SIDEBAR_CSS__;
  const GRID2_SIDEBAR_VARS_CSS = __GRID2_SIDEBAR_VARS_CSS__;
  const CONTROL_BAR_TOP_CSS = __CONTROL_BAR_TOP_CSS__;
  const CONTROL_BAR_MINIMAL_CSS = __CONTROL_BAR_MINIMAL_CSS__;
  const CONTROL_BAR_TOP_MINIMAL_CSS = __CONTROL_BAR_TOP_MINIMAL_CSS__;
  const CONTROL_BAR_AUTODIM_CSS = __CONTROL_BAR_AUTODIM_CSS__;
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
    ornamentIntensity: ORNAMENT_INTENSITIES.includes(c.ornamentIntensity) ? c.ornamentIntensity : 'normal',
    dialogueStyle: DIALOGUE_STYLES.includes(c.dialogueStyle) ? c.dialogueStyle : 'card',
    wordBreak: c.wordBreak === 'normal' ? 'normal' : 'keep-all',
    bodyFont: BODY_FONTS.includes(c.bodyFont) ? c.bodyFont : 'ridi',
    headingFont: HEADING_FONTS.includes(c.headingFont) ? c.headingFont : 'same',
    uiFont: UI_FONTS.includes(c.uiFont) ? c.uiFont : 'pretendard',
    fontSize: FONT_SIZES.includes(c.fontSize) ? c.fontSize : 'medium',
    fontWeight: FONT_WEIGHTS.includes(c.fontWeight) ? c.fontWeight : 'regular',
    lineHeight: LINE_HEIGHTS.includes(c.lineHeight) ? c.lineHeight : 'normal',
    letterSpacing: LETTER_SPACINGS.includes(c.letterSpacing) ? c.letterSpacing : 'normal',
    paraGap: PARA_GAPS.includes(c.paraGap) ? c.paraGap : 'normal',
    measure: MEASURES.includes(c.measure) ? c.measure : 'normal',
    chatWidth: CHAT_WIDTHS.includes(c.chatWidth) ? c.chatWidth : 'compact',
    sidebarLayout: SIDEBAR_LAYOUTS.includes(c.sidebarLayout) ? c.sidebarLayout : 'default',
    controlBarPos: CONTROL_BAR_POSITIONS.includes(c.controlBarPos) ? c.controlBarPos : 'bottom',
    controlBarStyle: CONTROL_BAR_STYLES.includes(c.controlBarStyle) ? c.controlBarStyle : 'ribbon',
    controlBarAutoDim: !!c.controlBarAutoDim,
    textAlign: TEXT_ALIGNS.includes(c.textAlign) ? c.textAlign : 'justify',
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
    a.ornamentIntensity === b.ornamentIntensity &&
    a.dialogueStyle === b.dialogueStyle &&
    a.wordBreak === b.wordBreak &&
    a.bodyFont === b.bodyFont &&
    a.headingFont === b.headingFont &&
    a.uiFont === b.uiFont &&
    a.fontSize === b.fontSize &&
    a.fontWeight === b.fontWeight &&
    a.lineHeight === b.lineHeight &&
    a.letterSpacing === b.letterSpacing &&
    a.paraGap === b.paraGap &&
    a.measure === b.measure &&
    a.chatWidth === b.chatWidth &&
    a.sidebarLayout === b.sidebarLayout &&
    a.controlBarPos === b.controlBarPos &&
    a.controlBarStyle === b.controlBarStyle &&
    !!a.controlBarAutoDim === !!b.controlBarAutoDim &&
    a.textAlign === b.textAlign &&
    !!a.lite?.reduceEffects === !!b.lite?.reduceEffects &&
    !!a.lite?.compactHeader === !!b.lite?.compactHeader &&
    !!a.lite?.systemFont === !!b.lite?.systemFont;

  let config = {
    hostMode: 'auto',
    navMode: 'floating',
    floatPos: 'right',
    floatCollapsed: false,
    ornamentStyle: 'svg',
    ornamentIntensity: 'normal',
    dialogueStyle: 'card',
    wordBreak: 'keep-all',
    bodyFont: 'ridi',
    headingFont: 'same',
    uiFont: 'pretendard',
    fontSize: 'medium',
    fontWeight: 'regular',
    lineHeight: 'normal',
    letterSpacing: 'normal',
    paraGap: 'normal',
    measure: 'normal',
    chatWidth: 'compact',
    sidebarLayout: 'default',
    controlBarPos: 'bottom',
    controlBarStyle: 'ribbon',
    controlBarAutoDim: false,
    textAlign: 'justify',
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
      if (ORNAMENT_INTENSITIES.includes(saved.ornamentIntensity)) config.ornamentIntensity = saved.ornamentIntensity;
      if (DIALOGUE_STYLES.includes(saved.dialogueStyle)) config.dialogueStyle = saved.dialogueStyle;
      if (['keep-all', 'normal'].includes(saved.wordBreak)) config.wordBreak = saved.wordBreak;
      if (BODY_FONTS.includes(saved.bodyFont)) config.bodyFont = saved.bodyFont;
      if (HEADING_FONTS.includes(saved.headingFont)) config.headingFont = saved.headingFont;
      if (UI_FONTS.includes(saved.uiFont)) config.uiFont = saved.uiFont;
      if (FONT_SIZES.includes(saved.fontSize)) config.fontSize = saved.fontSize;
      if (FONT_WEIGHTS.includes(saved.fontWeight)) config.fontWeight = saved.fontWeight;
      if (LINE_HEIGHTS.includes(saved.lineHeight)) config.lineHeight = saved.lineHeight;
      if (LETTER_SPACINGS.includes(saved.letterSpacing)) config.letterSpacing = saved.letterSpacing;
      if (PARA_GAPS.includes(saved.paraGap)) config.paraGap = saved.paraGap;
      if (MEASURES.includes(saved.measure)) config.measure = saved.measure;
      if (CHAT_WIDTHS.includes(saved.chatWidth)) config.chatWidth = saved.chatWidth;
      if (SIDEBAR_LAYOUTS.includes(saved.sidebarLayout)) config.sidebarLayout = saved.sidebarLayout;
      if (CONTROL_BAR_POSITIONS.includes(saved.controlBarPos)) config.controlBarPos = saved.controlBarPos;
      if (CONTROL_BAR_STYLES.includes(saved.controlBarStyle)) config.controlBarStyle = saved.controlBarStyle;
      if (typeof saved.controlBarAutoDim === 'boolean') config.controlBarAutoDim = saved.controlBarAutoDim;
      if (TEXT_ALIGNS.includes(saved.textAlign)) config.textAlign = saved.textAlign;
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

  let seenChangelogVersion = '';
  try {
    const seen = await API.pluginStorage.getItem(STORAGE_SEEN_CHANGELOG);
    if (typeof seen === 'string') seenChangelogVersion = seen;
  } catch {}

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

  const getUsedFontKeys = (cfg = config) => {
    const bFont = BODY_FONTS.includes(cfg.bodyFont) ? cfg.bodyFont : 'ridi';
    const uFont = UI_FONTS.includes(cfg.uiFont) ? cfg.uiFont : 'pretendard';
    const hFont = HEADING_FONTS.includes(cfg.headingFont) ? cfg.headingFont : 'same';
    const used = [bFont, uFont];
    if (hFont !== 'same') used.push(hFont);
    return Array.from(new Set(used));
  };

  const needsPretendardImport = (cfg = config) =>
    !cfg.lite?.systemFont && getUsedFontKeys(cfg).includes('pretendard');

  const composeCssBlock = (cfg = config) => {
    const parts = [];
    parts.push(THEME_VARS_CSS);
    parts.push(cfg.ornamentStyle === 'png' ? PNG_VARS_CSS : SVG_VARS_CSS);
    parts.push(cfg.ornamentStyle === 'png' ? BM_PNG_VARS_CSS : BM_SVG_VARS_CSS);
    const useSystemFont = !!cfg.lite?.systemFont;
    const bFont = BODY_FONTS.includes(cfg.bodyFont) ? cfg.bodyFont : 'ridi';
    const uFont = UI_FONTS.includes(cfg.uiFont) ? cfg.uiFont : 'pretendard';
    const hFont = HEADING_FONTS.includes(cfg.headingFont) ? cfg.headingFont : 'same';
    if (!useSystemFont) {
      for (const fk of getUsedFontKeys(cfg)) {
        const meta = FONT_CATALOG[fk];
        if (meta && meta.type === 'webfont' && meta.css && !meta.isImport) {
          parts.push(meta.css);
        }
      }
    }
    parts.push(CORE_CSS);
    if (!useSystemFont) {
      const fontVars = [];
      if (uFont !== 'pretendard' && FONT_CATALOG[uFont]) fontVars.push(`--font-ui:${FONT_CATALOG[uFont].stack}`);
      if (bFont !== 'ridi' && FONT_CATALOG[bFont]) fontVars.push(`--font-main:${FONT_CATALOG[bFont].stack}`);
      if (hFont !== 'same' && FONT_CATALOG[hFont]) fontVars.push(`--font-heading:${FONT_CATALOG[hFont].stack}`);
      if (fontVars.length) parts.push(`:root{${fontVars.join(';')}}`);
    }
    if (cfg.ornamentStyle === 'none') parts.push(NONE_ORNAMENT_CSS);
    if (cfg.wordBreak === 'normal') parts.push(WORD_BREAK_NORMAL_CSS);
    const customVars = [];
    if (cfg.fontSize === 'small') customVars.push('--bs-fs-scale:0.9');
    else if (cfg.fontSize === 'large') customVars.push('--bs-fs-scale:1.12');
    if (cfg.fontWeight === 'light') customVars.push('--bs-font-weight:300');
    else if (cfg.fontWeight === 'bold') customVars.push('--bs-font-weight:600');
    if (cfg.lineHeight === 'compact') customVars.push('--bs-lh-desktop:1.8;--bs-lh-mobile:1.75');
    else if (cfg.lineHeight === 'relaxed') customVars.push('--bs-lh-desktop:2.35;--bs-lh-mobile:2.25');
    if (cfg.letterSpacing === 'tight') customVars.push('--bs-letter-spacing:-0.025em');
    else if (cfg.letterSpacing === 'wide') customVars.push('--bs-letter-spacing:0.03em');
    if (cfg.paraGap === 'compact') customVars.push('--bs-para-gap:1.25em;--bs-para-gap-m:1.45em');
    else if (cfg.paraGap === 'wide') customVars.push('--bs-para-gap:2.6em;--bs-para-gap-m:2.85em');
    if (cfg.chatWidth === 'medium') {
      customVars.push('--bs-card-width:max(840px,87%);--bs-card-width-t:max(800px,88%);--bs-card-width-m:calc(100vw - 18px)');
    } else if (cfg.chatWidth === 'wide') {
      customVars.push('--bs-card-width:max(840px,95%);--bs-card-width-t:max(800px,95%);--bs-card-width-m:calc(100vw - 12px)');
    }
    if (cfg.measure === 'narrow') {
      customVars.push('--bs-measure:34em;--bs-measure-m:18.5em');
    } else if (cfg.measure === 'wide' || cfg.chatWidth !== 'compact') {
      customVars.push('--bs-measure:100%;--bs-measure-m:100%');
    }
    customVars.push(cfg.textAlign === 'left' ? '--bs-text-align:start' : '--bs-text-align:justify');
    if (cfg.dialogueStyle === 'bar') {
      customVars.push('--bs-q2-bg:transparent;--bs-q2-border:0;--bs-q2-radius:0;--bs-q2-shadow:none;--bs-q2-pad:2px 0 2px 14px;--bs-q2-pad-m:2px 0 2px 12px');
    } else if (cfg.dialogueStyle === 'pill') {
      customVars.push('--bs-q2-left:var(--bs-q2-border);--bs-q2-radius:16px;--bs-q2-pad:6px 18px;--bs-q2-pad-m:5px 14px');
    } else if (cfg.dialogueStyle === 'inline') {
      customVars.push('--bs-q2-display:inline;--bs-q2-bg:transparent;--bs-q2-border:0;--bs-q2-left:0;--bs-q2-radius:0;--bs-q2-shadow:none;--bs-q2-pad:0;--bs-q2-pad-m:0;--bs-q2-margin:0;--bs-q2-margin-m:0');
    }
    if (cfg.ornamentStyle !== 'none') {
      if (cfg.ornamentIntensity === 'subtle') customVars.push('--bs-orn-opacity:0.45;--bs-orn-scale:0.85');
      else if (cfg.ornamentIntensity === 'strong') customVars.push('--bs-orn-opacity:1;--bs-orn-scale:1.16');
    }
    if (customVars.length) parts.push(`:root{${customVars.join(';')}}`);
    if (cfg.sidebarLayout === 'wide' || cfg.sidebarLayout === 'grid2') {
      parts.push(WIDE_SIDEBAR_CSS);
      if (cfg.sidebarLayout === 'grid2') parts.push(GRID2_SIDEBAR_VARS_CSS);
    }
    if (cfg.controlBarPos === 'top') parts.push(CONTROL_BAR_TOP_CSS);
    if (cfg.controlBarStyle === 'minimal') {
      parts.push(CONTROL_BAR_MINIMAL_CSS);
      if (cfg.controlBarPos === 'top') parts.push(CONTROL_BAR_TOP_MINIMAL_CSS);
    }
    if (cfg.controlBarAutoDim) parts.push(CONTROL_BAR_AUTODIM_CSS);
    if (cfg.lite?.reduceEffects) parts.push(LITE_EFFECTS_CSS);
    if (cfg.lite?.compactHeader) parts.push(LITE_HEADER_CSS);
    if (useSystemFont) parts.push(LITE_FONT_CSS);
    return `${CSS_BEGIN}\n${parts.join('')}\n${CSS_END}`;
  };

  const buildInstalledCss = (currentCss, cfg = config) => {
    const { masked, blocks } = shieldForeignCss(currentCss);
    let other = stripSiblingCssBlocks(stripOwnCssBlocks(masked));
    const wantImport = needsPretendardImport(cfg);
    if (!wantImport) {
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
    if (wantImport) addImport(FONT_IMPORT);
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
    const importMatches = needsPretendardImport(cfg) ? hasFontImport : !hasFontImport;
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
    let safeTopAbs = hostRect.top + topPad;
    let safeBottomAbs = composerTopAbs !== null
      ? Math.min(hostRect.bottom - bottomGap, composerTopAbs - bottomGap)
      : hostRect.bottom - (isMobile ? 68 : 72);

    if (pos === 'right') {
      try {
        const topFloat = await doc.querySelector('.fixed.top-4.right-4.z-50');
        if (topFloat) {
          const tr = await topFloat.getBoundingClientRect();
          if (tr && tr.height > 0 && tr.bottom < hostRect.top + 220) {
            safeTopAbs = Math.max(safeTopAbs, tr.bottom + 8);
          }
        }
      } catch {}
    }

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

    const settingsOpen = !!(await doc.querySelector('.rs-setting-cont, .fixed.inset-0.z-50, .absolute.inset-0.z-40, .fixed.top-0.left-0.w-full.h-full.z-30.justify-center, [role="dialog"][aria-modal="true"], [x-omni-vn]'));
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
  const LABEL_ORNINTENSITY = { subtle: '은은하게', normal: '보통 (기본)', strong: '풍성하게' };
  const LABEL_DIALOGUE = { card: '카드형 말풍선 (기본)', bar: '포인트 선형 (미니멀)', pill: '라운드 말풍선', inline: '인라인 소설체' };
  const LABEL_WORDBREAK = { 'keep-all': '어절 단위 끊기 (권장)', normal: '글자 단위 끊기' };
  const LABEL_FONTSIZE = { small: '작게', medium: '보통 (기본)', large: '크게' };
  const LABEL_FONTWEIGHT = { light: '얇게 (300)', regular: '보통 (400 · 기본)', bold: '도톰하게 (600)' };
  const LABEL_LINEHEIGHT = { compact: '좁게', normal: '보통 (기본)', relaxed: '넓게' };
  const LABEL_LETTERSPACING = { tight: '좁게', normal: '보통 (기본)', wide: '넓게' };
  const LABEL_PARAGAP = { compact: '좁게', normal: '보통 (기본)', wide: '넓게' };
  const LABEL_MEASURE = { narrow: '좁게 (집중 독서)', normal: '보통 (기본)', wide: '넓게 (시원하게)' };
  const LABEL_CHATWIDTH = { compact: '현재 너비 (좁게 · 기본)', medium: '중간 너비 (기본보다 약간 좁게)', wide: '넓은 너비 (기본 너비에 근접)' };
  const LABEL_SIDEBAR = { default: '기본 1열 (슬림 · 기본)', grid2: '다단 2열 (PC 2열 · 모바일 2열)', wide: '다단 3열 확장 (PC 3열 · 모바일 2열)' };
  const LABEL_CTRLPOS = { bottom: '텍스트 하단 (기본)', top: '텍스트 상단 (본문 위)' };
  const LABEL_CTRLSTYLE = { ribbon: '서재/편지지 리본 띠형 (기본)', minimal: '미니멀 투명 플랫형' };
  const LABEL_TEXTALIGN = { left: '왼쪽 정렬', justify: '양쪽 정렬 (기본)' };
  const LABEL_PORTRAIT = { auto: '자동 인식', full: '풀와이드', portrait: '초상화 액자', split: '스플릿', none: '숨기기' };
  const LABEL_NAVMODE = { floating: '상시 플로팅 (권장)', card: '카드 상·하단 바', off: '사용 안 함' };
  const LABEL_FLOATPOS = { right: '우측 중앙', left: '좌측 중앙', bottom: '하단 (입력창 위)' };
  const LABEL_HOSTMODE = { auto: '자동 감지', risuai: 'RisuAI', pocketrisu: 'PocketRisu' };

  const TAB_HEADER_COPY = Object.freeze({
    theme: Object.freeze({
      title: `${PRESET.menuLabel} 테마 설정`,
      subtitle: '카드 장식·서체·줄바꿈·액자와 독서 편의 기능을 간편하게 설정합니다.',
    }),
    perf: Object.freeze({
      title: `${PRESET.menuLabel} 성능 설정`,
      subtitle: '모바일 경량화·장기 채팅 가리기·플로팅 내비게이터로 쾌적한 환경을 맞춥니다.',
    }),
    bookmarks: Object.freeze({
      title: `${PRESET.menuLabel} 책갈피 확인`,
      subtitle: '캐릭터·채팅 세션별로 저장된 3색 꽃 책갈피를 모아 보고 원하는 턴으로 바로 이동합니다.',
    }),
    diff: Object.freeze({
      title: `${PRESET.menuLabel} 적용 확인`,
      subtitle: '변경 전·후 설정과 창냄(CNUI) 방화벽 보호 상태, 실행 환경을 확인합니다.',
    }),
  });

  const TRACK_A_FIELDS = [
    ['카드 장식 스타일', (c) => c.ornamentStyle],
    ['장식 강도', (c) => c.ornamentIntensity],
    ['대사 말풍선 스타일', (c) => c.dialogueStyle],
    ['한글 줄바꿈 방식', (c) => c.wordBreak],
    ['본문 서체', (c) => c.bodyFont],
    ['제목 · 이름표 서체', (c) => c.headingFont],
    ['UI · 메뉴 서체', (c) => c.uiFont],
    ['글자 크기', (c) => c.fontSize],
    ['본문 굵기', (c) => c.fontWeight],
    ['행간', (c) => c.lineHeight],
    ['자간', (c) => c.letterSpacing],
    ['문단 간격', (c) => c.paraGap],
    ['본문 가로 폭', (c) => c.measure],
    ['문단 정렬', (c) => c.textAlign],
    ['프로필 자동 액자', (c) => c.portraitMode],
    ['대화창 너비', (c) => c.chatWidth],
    ['캐릭터 사이드바 배치', (c) => c.sidebarLayout],
    ['메시지 버튼 위치', (c) => c.controlBarPos],
    ['메시지 버튼 바 스타일', (c) => c.controlBarStyle],
    ['PC 버튼 바 평소 은은하게', (c) => !!c.controlBarAutoDim],
    ['턴 표기 · 책갈피', (c) => !!c.showTurns],
    ['삽화 뒤 대사 보정', (c) => !!c.fixDivMarkdown],
    ['그림자·애니 경량화', (c) => !!c.lite?.reduceEffects],
    ['컴팩트 프로필 헤더', (c) => !!c.lite?.compactHeader],
    ['시스템 폰트 우선', (c) => !!c.lite?.systemFont],
    ['장기 채팅 가리기', (c) => !!c.chatFoldEnabled],
    ['표시할 최근 채팅 수', (c) => clampFoldCount(c.chatFoldCount)],
    ['내비게이터 방식', (c) => c.navMode],
    ['플로팅 위치', (c) => c.floatPos],
    ['실행 중인 앱', (c) => c.hostMode],
  ];

  const computeDraftDiff = (base, draft) => {
    const labels = [];
    if (!base || !draft) return { labels, cssChanged: false };
    for (const [label, getter] of TRACK_A_FIELDS) {
      if (getter(base) !== getter(draft)) labels.push(label);
    }
    return { labels, cssChanged: !cssOptsEqual(base, draft) };
  };

  const countAllBookmarks = () => {
    let total = 0;
    for (const entry of Object.values(bookmarksStore || {})) {
      if (!entry || typeof entry !== 'object') continue;
      for (const c of BM_COLORS) {
        if (Number(entry[c]) >= 1) total += 1;
      }
    }
    return total;
  };

  const spSwitchHtml = (id, checked, label) =>
    `<button type="button" class="bs-sp-switch${checked ? ' on' : ''}" id="${id}" role="switch" aria-checked="${checked ? 'true' : 'false'}" aria-label="${escapeHtml(label)}"><span class="bs-sp-switch-track"><span class="bs-sp-switch-thumb"></span></span></button>`;

  const setSwitchState = (btn, checked) => {
    if (!btn) return;
    const on = Boolean(checked);
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-checked', on ? 'true' : 'false');
  };

  const getModalThemeVarsCss = () => {
    const T = PRESET.uiTheme || {};
    return (
      `:root{color-scheme:dark;--bs-bg:${T.bg};--bs-overlay:${T.overlayBg};--bs-surface:${T.surface};` +
      `--bs-surface-alt:${T.surfaceAlt};--bs-surface-elev:${T.surfaceElevated};--bs-surface-hover:${T.surfaceHover};` +
      `--bs-inset:${T.insetBg};--bs-select:${T.selectBg};--bs-select-hover:${T.selectHover};` +
      `--bs-border:${T.border};--bs-outline:${T.outlineBorder};--bs-accent:${T.accent};` +
      `--bs-accent-hover:${T.accentHover};--bs-accent-text:${T.accentText};--bs-accent-bright:${T.accentBright};` +
      `--bs-white-bg:${T.whiteBtnBg};--bs-white-text:${T.whiteBtnText};--bs-text:${T.textPrimary};` +
      `--bs-text-sub:${T.textSecondary};--bs-text-muted:${T.textMuted};--bs-sw-off:${T.switchTrackOff};` +
      `--bs-sw-knob:${T.switchKnob};--bs-sw-knob-on:${T.switchKnobOn || T.switchKnob};` +
      `--bs-danger:${T.danger};--bs-danger-bg:${T.dangerBg};--bs-danger-border:${T.dangerBorder};--bs-danger-text:${T.dangerText};` +
      `--bs-warn:${T.warn};--bs-warn-bg:${T.warnBg};--bs-warn-border:${T.warnBorder};--bs-warn-text:${T.warnText};` +
      `--bs-ok-bg:${T.okBg};--bs-ok-border:${T.okBorder};--bs-ok-text:${T.okText};` +
      `--bs-pos-bg:${T.posCardBg};--bs-pos-hover:${T.posCardHover};--bs-pos-active:${T.posCardActive};` +
      `--bs-thumb-bg:${T.posThumbBg};--bs-thumb-active:${T.posThumbActiveBg};--bs-font:${T.fontFamily};}`
    );
  };

  const getModalCoreCss = () =>
    '*{box-sizing:border-box}' +
    'html,body{margin:0;padding:0;min-height:100%;background:var(--bs-surface);color:var(--bs-text);font-family:var(--bs-font);font-size:14px;line-height:1.55;overflow-x:clip;-webkit-font-smoothing:antialiased;overflow-wrap:break-word}' +
    '.bs-sp-page{background:var(--bs-surface);min-height:100vh;width:100%;padding:clamp(16px,3vw,32px) clamp(14px,3vw,28px) 92px;display:flex;flex-direction:column;align-items:center}' +
    '.bs-sp-shell{width:min(100%,780px);display:flex;flex-direction:column;gap:22px}' +
    '.bs-sp-header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-bottom:4px}' +
    '.bs-sp-title-wrap{display:flex;align-items:flex-start;gap:12px;min-width:0;flex:1}' +
    '.bs-crest{width:38px;height:38px;border-radius:9999px;background:var(--bs-bg);border:1px solid var(--bs-border);display:flex;align-items:center;justify-content:center;flex-shrink:0}' +
    '.bs-crest img{width:22px;height:22px;object-fit:contain;display:block}' +
    '.bs-sp-title-wrap h1{margin:0;font-size:26px;font-weight:800;letter-spacing:-.03em;line-height:1.2;color:var(--bs-text);word-break:keep-all}' +
    '.bs-sp-title-sub{font-size:13px;color:var(--bs-text-sub);margin-top:5px;line-height:1.45;word-break:keep-all}' +
    '.bs-brand-pill{display:inline-flex;align-items:center;gap:6px;padding:2px 9px 2px 4px;border-radius:9999px;background:var(--bs-surface-elev);border:1px solid var(--bs-border);font-size:11.5px;font-weight:700;color:var(--bs-text-sub);vertical-align:middle}' +
    '.bs-brand-mark{width:18px;height:18px;border-radius:9999px;border:1px solid var(--bs-border);object-fit:cover;flex-shrink:0}' +
    '.bs-sticky-dock{position:sticky;top:0;z-index:25;background:var(--bs-surface);padding:10px 0 12px;margin:-10px 0 0;border-bottom:1px solid var(--bs-border);display:flex;flex-direction:column;gap:10px}' +
    '.bs-sp-tabs{display:flex;gap:8px;flex-wrap:wrap;border-bottom:1px solid var(--bs-border);padding-bottom:14px}' +
    '.bs-sticky-dock .bs-sp-tabs{border-bottom:0;padding-bottom:0}' +
    '.bs-sticky-pv{background:var(--bs-inset);border:1px solid var(--bs-border);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}' +
    '.bs-sticky-pv-head{display:flex;align-items:center;justify-content:space-between;gap:8px}' +
    '.bs-sticky-pv-title{display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:800;color:var(--bs-text)}' +
    '.bs-sticky-pv-body{max-height:255px;overflow-y:auto}' +
    '.bs-sticky-pv .bs-pv-head{min-height:48px;padding:8px 14px}' +
    '.bs-sticky-pv .bs-pv-card[data-lite-hdr="1"] .bs-pv-head{min-height:38px;padding:6px 12px}' +
    '.bs-sticky-pv .bs-pv-body{padding:10px 14px 12px}' +
    '.bs-panel[hidden],.bs-view[hidden],[hidden]{display:none!important}' +
    '.bs-sp-section{display:flex;flex-direction:column;gap:10px;padding-bottom:4px}' +
    '.bs-panel>.bs-sp-section+.bs-sp-section{margin-top:24px}' +
    '.bs-sp-sec-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0;padding-left:2px;font-size:15.5px;font-weight:800;letter-spacing:-.01em;color:var(--bs-text)}' +
    '.bs-sp-sec-head::before{content:"";width:3px;height:15px;border-radius:999px;background:var(--bs-accent-bright);flex-shrink:0}' +
    '.bs-sp-badge{display:inline-flex;align-items:center;padding:2px 8px;border-radius:4px;background:var(--bs-accent);color:var(--bs-accent-text);font-size:11px;font-weight:800;line-height:1.3}' +
    '.bs-sp-badge.muted{background:var(--bs-surface-elev);color:var(--bs-text-sub)}' +
    '.bs-sp-badge.ok{background:var(--bs-ok-bg);border:1px solid var(--bs-ok-border);color:var(--bs-ok-text)}' +
    '.bs-sp-badge.warn{background:var(--bs-warn-bg);border:1px solid var(--bs-warn-border);color:var(--bs-warn-text)}' +
    '.bs-sp-badge.danger{background:var(--bs-danger-bg);border:1px solid var(--bs-danger-border);color:var(--bs-danger-text)}' +
    '.bs-sp-row{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:44px}' +
    '.bs-sp-row-text{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}' +
    '.bs-sp-row-title{font-size:14px;font-weight:600;color:var(--bs-text);line-height:1.4}' +
    '.bs-sp-row-desc{font-size:13px;color:var(--bs-text-sub);line-height:1.45;word-break:keep-all}' +
    '.bs-sp-row-ctrl{display:flex;align-items:center;gap:8px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end}' +
    '.bs-sp-inset{background:var(--bs-inset);border:1px solid var(--bs-border);border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:12px}' +
    '.bs-sp-group{background:var(--bs-inset);border:1px solid var(--bs-border);border-radius:12px;padding:4px 16px;display:flex;flex-direction:column}' +
    '.bs-sp-group>.bs-sp-row{padding:12px 0;border-top:1px solid var(--bs-border)}' +
    '.bs-sp-group>.bs-sp-row:first-child{border-top:0}' +
    '.bs-sp-group>.bs-notice-warn{margin:6px 0}' +
    '.bs-sp-group>.bs-font-guide{margin:8px 0}' +
    '.bs-sp-group>.bs-details{margin:8px 0 12px}' +
    '.bs-sp-group>.bs-sp-pos-block{padding:12px 0;border-top:1px solid var(--bs-border);display:flex;flex-direction:column;gap:12px}' +
    '.bs-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}' +
    '.bs-row-between{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between}' +
    '.bs-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;min-width:44px;padding:10px 18px;border-radius:9999px;border:1px solid transparent;background:var(--bs-surface-elev);color:var(--bs-text);font-family:var(--bs-font);font-size:13.5px;font-weight:700;line-height:1.25;text-decoration:none;cursor:pointer;touch-action:manipulation;white-space:nowrap}' +
    '.bs-btn:hover:not(:disabled){background:var(--bs-surface-hover)}' +
    '.bs-btn:disabled{opacity:.45;cursor:not-allowed}' +
    '.bs-btn.primary{background:var(--bs-accent);border-color:var(--bs-accent);color:var(--bs-accent-text)}' +
    '.bs-btn.primary:hover:not(:disabled){background:var(--bs-accent-hover);border-color:var(--bs-accent-hover)}' +
    '.bs-btn.active{background:var(--bs-white-bg);border-color:var(--bs-white-bg);color:var(--bs-white-text)}' +
    '.bs-btn.active:hover:not(:disabled){opacity:.92}' +
    '.bs-btn.danger{background:var(--bs-danger-bg);border-color:var(--bs-danger-border);color:var(--bs-danger-text)}' +
    '.bs-btn.danger:hover:not(:disabled){border-color:var(--bs-danger)}' +
    '.bs-btn.ghost{background:transparent;border-color:var(--bs-outline);color:var(--bs-text)}' +
    '.bs-btn.ghost:hover:not(:disabled){border-color:var(--bs-text);background:var(--bs-surface-alt)}' +
    '.bs-sp-outline-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:40px;min-width:44px;padding:8px 16px;border-radius:9999px;border:1px solid var(--bs-outline);background:transparent;color:var(--bs-text);font-family:var(--bs-font);font-size:13px;font-weight:700;line-height:1.2;cursor:pointer;touch-action:manipulation;white-space:nowrap}' +
    '.bs-sp-outline-btn:hover:not(:disabled){border-color:var(--bs-text);background:var(--bs-surface-hover)}' +
    '.bs-sp-outline-btn:disabled{opacity:.45;cursor:not-allowed}' +
    '.bs-sp-outline-btn.danger{border-color:var(--bs-danger-border);color:var(--bs-danger-text)}' +
    '.bs-sp-outline-btn.danger:hover:not(:disabled){border-color:var(--bs-danger);background:var(--bs-danger-bg)}' +
    '.bs-sp-outline-btn.sm{min-height:34px;padding:5px 12px;font-size:12px}' +
    '.bs-btn:focus-visible,.bs-sp-outline-btn:focus-visible,.bs-sp-select:focus-visible,.bs-sp-switch:focus-visible,.bs-sp-pos-btn:focus-visible,.bs-input:focus{outline:2px solid var(--bs-text);outline-offset:1px}' +
    '.bs-sp-select{min-height:40px;width:236px;max-width:260px;padding:8px 12px;border-radius:6px;border:1px solid var(--bs-border);background:var(--bs-select);color:var(--bs-text);font-family:var(--bs-font);font-size:13px;font-weight:500;cursor:pointer;touch-action:manipulation}' +
    '.bs-sp-select:hover{background:var(--bs-select-hover)}' +
    '.bs-sp-switch{display:inline-flex;align-items:center;justify-content:center;min-width:52px;min-height:44px;padding:0;border:0;background:transparent;cursor:pointer;touch-action:manipulation;flex-shrink:0}' +
    '.bs-sp-switch-track{width:46px;height:24px;border-radius:9999px;background:var(--bs-sw-off);padding:2px;display:flex;align-items:center;justify-content:flex-start}' +
    '.bs-sp-switch.on .bs-sp-switch-track{background:var(--bs-accent);justify-content:flex-end}' +
    '.bs-sp-switch-thumb{width:20px;height:20px;border-radius:9999px;background:var(--bs-sw-knob);display:block}' +
    '.bs-sp-switch.on .bs-sp-switch-thumb{background:var(--bs-sw-knob-on)}' +
    '.bs-sp-pos-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}' +
    '.bs-sp-pos-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:92px;min-width:44px;padding:12px 8px;border-radius:8px;border:1px solid var(--bs-border);background:var(--bs-pos-bg);color:var(--bs-text-sub);font-family:var(--bs-font);font-size:12.5px;font-weight:700;cursor:pointer;touch-action:manipulation}' +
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
    '.bs-banner{display:none;padding:11px 13px;border-radius:10px;font-size:13px;line-height:1.5;overflow-wrap:break-word;word-break:keep-all}' +
    '.bs-banner.show{display:block}' +
    '.bs-banner.ok{background:var(--bs-ok-bg);border:1px solid var(--bs-ok-border);color:var(--bs-ok-text)}' +
    '.bs-banner.warn{background:var(--bs-warn-bg);border:1px solid var(--bs-warn-border);color:var(--bs-warn-text)}' +
    '.bs-banner.error{background:var(--bs-danger-bg);border:1px solid var(--bs-danger-border);color:var(--bs-danger-text)}' +
    '.bs-notice-warn{padding:11px 14px;border-radius:10px;background:var(--bs-warn-bg);border:1px solid var(--bs-warn-border);color:var(--bs-warn-text);font-size:13px;line-height:1.55;word-break:keep-all}' +
    '.bs-conflict{padding:12px 14px;border-radius:10px;background:var(--bs-danger-bg);border:1px solid var(--bs-danger-border);color:var(--bs-danger-text);font-size:13px;line-height:1.55;word-break:keep-all}' +
    '.bs-conflict strong{display:block;font-size:13.5px;margin-bottom:4px}' +
    '.bs-conflict p{margin:4px 0 0}' +
    '.bs-field{display:flex;flex-direction:column;gap:6px;width:100%}' +
    '.bs-field label{font-size:13px;font-weight:600;color:var(--bs-text)}' +
    '.bs-input{width:100%;min-height:44px;padding:10px 14px;border-radius:8px;border:1px solid var(--bs-border);background:var(--bs-surface-elev);color:var(--bs-text);font-family:var(--bs-font);font-size:14px;line-height:1.4;touch-action:manipulation}' +
    '.bs-input[readonly]{background:var(--bs-surface-alt);color:var(--bs-text-sub);cursor:default;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px}' +
    '.bs-guide{background:var(--bs-surface-alt);border:1px solid var(--bs-border);border-radius:10px;padding:12px 14px;font-size:13px;line-height:1.6;color:var(--bs-text-sub);word-break:keep-all}' +
    '.bs-details{background:var(--bs-surface-alt);border:1px solid var(--bs-border);border-radius:10px;padding:10px 14px}' +
    '.bs-details summary{cursor:pointer;min-height:38px;display:flex;align-items:center;font-size:13.5px;font-weight:700;color:var(--bs-text);touch-action:manipulation}' +
    '.bs-log-box{width:100%;max-height:320px;overflow-y:auto;margin:0;padding:12px 14px;border-radius:10px;border:1px solid var(--bs-border);background:var(--bs-bg);color:var(--bs-text-sub);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:1.55;white-space:pre-wrap;overflow-wrap:break-word}' +
    '.bs-details .bs-log-box{margin-top:10px}' +
    '.bs-floating-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:14px;z-index:9999;width:min(560px,calc(100vw - 24px));padding:11px 14px;border-radius:12px;font-size:13px;line-height:1.45;display:none;overflow-wrap:break-word}' +
    '.bs-floating-toast.show{display:block}' +
    '.bs-floating-toast.ok{background:var(--bs-ok-bg);border:1px solid var(--bs-ok-border);color:var(--bs-ok-text)}' +
    '.bs-floating-toast.warn{background:var(--bs-warn-bg);border:1px solid var(--bs-warn-border);color:var(--bs-warn-text)}' +
    '.bs-floating-toast.error{background:var(--bs-danger-bg);border:1px solid var(--bs-danger-border);color:var(--bs-danger-text)}' +
    '.bs-pending-bar{position:fixed;left:50%;transform:translateX(-50%);bottom:14px;z-index:9980;width:min(760px,calc(100vw - 24px));padding:10px 14px;border-radius:12px;background:var(--bs-surface-elev);border:1px solid var(--bs-accent-bright);color:var(--bs-text);display:none;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}' +
    '.bs-pending-bar.show{display:flex}' +
    '.bs-pending-summary{font-size:13px;font-weight:700;color:var(--bs-text);flex:1;min-width:180px;word-break:keep-all}' +
    '.bs-pending-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}' +
    '.bs-brand-card{background:var(--bs-surface-alt);border:1px solid var(--bs-border);border-radius:12px;overflow:hidden;margin-top:8px}' +
    '.bs-brand-banner{display:block;width:100%;height:auto;max-height:132px;object-fit:cover;border-bottom:1px solid var(--bs-border)}' +
    '.bs-brand-body{padding:14px 16px;display:flex;flex-direction:column;gap:12px}' +
    '.bs-brand-head{display:flex;align-items:center;gap:12px;flex-wrap:wrap}' +
    '.bs-brand-avatar{width:48px;height:48px;border-radius:10px;border:1px solid var(--bs-border);object-fit:cover;flex-shrink:0}' +
    '.bs-brand-links{display:flex;flex-direction:column;gap:8px}' +
    '.bs-brand-link-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}' +
    '.bs-brand-url{flex:1;min-width:190px}' +
    '.bs-submodal-backdrop{position:fixed;inset:0;z-index:9990;background:var(--bs-overlay);display:flex;align-items:center;justify-content:center;padding:12px}' +
    '.bs-submodal{width:min(760px,100%);max-height:90vh;background:var(--bs-surface);border:1px solid var(--bs-border);border-radius:16px;display:flex;flex-direction:column;overflow:hidden}' +
    '.bs-submodal.sm{width:min(460px,100%)}' +
    '.bs-submodal-head{padding:14px 16px;border-bottom:1px solid var(--bs-border);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;background:var(--bs-surface-alt)}' +
    '.bs-submodal-head h3{margin:0;font-size:16px;font-weight:800;line-height:1.3;color:var(--bs-text)}' +
    '.bs-submodal-body{padding:16px;overflow-y:auto;display:flex;flex-direction:column;gap:14px;flex:1}' +
    '.bs-submodal-foot{padding:12px 16px;border-top:1px solid var(--bs-border);background:var(--bs-surface-alt);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}' +
    '.bs-changelog-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px}' +
    '.bs-changelog-item{background:var(--bs-surface-alt);border:1px solid var(--bs-border);border-radius:10px;padding:11px 14px;font-size:13px;line-height:1.6;color:var(--bs-text-sub);word-break:keep-all}' +
    '.bs-changelog-item.latest{border-color:var(--bs-accent)}' +
    '.bs-changelog-item strong{display:block;font-size:13.5px;color:var(--bs-text);margin-bottom:4px}' +
    '.bs-steps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}' +
    '.bs-step{padding:9px 8px;border-radius:10px;text-align:center;font-size:12.5px;font-weight:700;border:1px solid var(--bs-border);background:var(--bs-surface-alt);color:var(--bs-text-sub)}' +
    '.bs-step.active{background:var(--bs-accent);border-color:var(--bs-accent);color:var(--bs-accent-text)}' +
    '.bs-step.done{background:var(--bs-ok-bg);border-color:var(--bs-ok-border);color:var(--bs-ok-text)}' +
    '.bs-wiz-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}' +
    '.bs-wiz-sum-item{padding:10px 12px;border-radius:8px;background:var(--bs-surface-alt);border:1px solid var(--bs-border)}' +
    '.bs-wiz-sum-item span{display:block;font-size:11.5px;color:var(--bs-text-sub);margin-bottom:3px}' +
    '.bs-wiz-sum-item strong{display:block;font-size:13px;color:var(--bs-text)}' +
    SVG_VARS_CSS.replace(':root', '.bs-pv-card[data-orn="svg"]') +
    PNG_VARS_CSS.replace(':root', '.bs-pv-card[data-orn="png"]') +
    BM_SVG_VARS_CSS.replace(':root', '.bs-pv-card[data-orn="svg"],.bs-pv-card[data-orn="none"],.bs-bm-swatches[data-orn="svg"],.bs-bm-swatches[data-orn="none"],.bs-bm-overview[data-orn="svg"],.bs-bm-overview[data-orn="none"]') +
    BM_PNG_VARS_CSS.replace(':root', '.bs-pv-card[data-orn="png"],.bs-bm-swatches[data-orn="png"],.bs-bm-overview[data-orn="png"]') +
    '.bs-pv-wrap{display:flex;flex-direction:column;gap:8px}' +
    `.bs-pv-card{position:relative;width:clamp(min(100%,280px),var(--pv-card-w,72%),100%);margin-inline:auto;overflow:hidden;border-radius:12px;background:${PRESET.pvBg};border:1px solid ${PRESET.pvBorder};color:${PRESET.pvText}}` +
    `.bs-pv-head{position:relative;padding:12px 16px;display:flex;align-items:flex-end;gap:10px;min-height:66px;background:${PRESET.pvHeaderBg};border-bottom:1px solid ${PRESET.pvBorder}}` +
    '.bs-pv-card[data-lite-hdr="1"] .bs-pv-head{min-height:46px;padding:8px 14px}' +
    '.bs-pv-card[data-portrait="portrait"] .bs-pv-head{flex-direction:column;align-items:center;text-align:center;min-height:82px}' +
    '.bs-pv-card[data-portrait="split"] .bs-pv-head{align-items:center;min-height:54px}' +
    '.bs-pv-card[data-portrait="none"] .bs-pv-head{min-height:38px;padding:7px 14px}' +
    `.bs-pv-avatar{width:34px;height:34px;border-radius:9px;flex:none;background:rgba(255,255,255,0.12);border:1px solid ${PRESET.pvBorder};display:grid;place-items:center;font-size:13px;color:${PRESET.pvName}}` +
    '.bs-pv-card[data-portrait="portrait"] .bs-pv-avatar{width:42px;height:48px;border-radius:10px}' +
    '.bs-pv-card[data-portrait="none"] .bs-pv-avatar{display:none}' +
    `.bs-pv-turn{position:absolute;left:10px;top:8px;padding:1px 6px;border-radius:999px;font-size:10px;font-weight:700;background:rgba(15,21,18,0.68);border:1px solid ${PRESET.pvBorder};color:${PRESET.pvName}}` +
    '.bs-pv-card[data-turns="0"] .bs-pv-turn,.bs-pv-card[data-turns="0"] .bs-pv-bm{display:none}' +
    '.bs-pv-bm{position:absolute;top:0;right:58px;width:20px;height:30px;z-index:3;pointer-events:none;background-image:var(--bs-bm-red);background-position:center top;background-size:contain;background-repeat:no-repeat}' +
    '.bs-bm-swatches{display:inline-flex;align-items:center;gap:5px;margin-left:6px;vertical-align:middle}' +
    '.bs-bm-sw{display:inline-block;width:15px;height:22px;background-position:center;background-size:contain;background-repeat:no-repeat}' +
    '.bs-bm-sw-red{background-image:var(--bs-bm-red)}.bs-bm-sw-gray{background-image:var(--bs-bm-gray)}.bs-bm-sw-navy{background-image:var(--bs-bm-navy)}' +
    `.bs-pv-name{font-size:15px;font-weight:700;color:${PRESET.pvName};letter-spacing:-.01em;font-family:var(--pv-font-head,var(--pv-font-ui,inherit))}` +
    '.bs-pv-turn{font-family:var(--pv-font-ui,inherit)}' +
    '.bs-font-guide{display:flex;flex-direction:column;gap:10px;margin:8px 0}' +
    '.bs-font-dl-item{display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-radius:8px;background:var(--bs-surface-alt);border:1px solid var(--bs-border)}' +
    '.bs-font-dl-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}' +
    '.bs-font-dl-title{font-size:13px;font-weight:700;color:var(--bs-text)}' +
    '.bs-font-dl-role{font-size:11px;font-weight:700;padding:2px 8px;border-radius:9999px;background:var(--bs-surface);border:1px solid var(--bs-border);color:var(--bs-text-sub);white-space:nowrap}' +
    '.bs-font-dl-note{font-size:12px;color:var(--bs-text-sub);line-height:1.45;word-break:keep-all}' +
    '.bs-font-dir-body{display:flex;flex-direction:column;gap:8px;margin-top:10px}' +
    '.bs-pv-main{display:flex;flex-direction:column}' +
    '.bs-pv-body{position:relative;z-index:1;width:100%;max-width:var(--pv-measure,94%);margin-inline:auto;padding:13px 16px 15px;font-size:var(--pv-fs,13.5px);font-weight:var(--pv-fw,400);line-height:var(--pv-lh,1.72);letter-spacing:var(--pv-ls,0);text-align:var(--pv-align,justify);text-align-last:start;font-family:var(--pv-font-body,inherit);word-break:var(--pv-wb,keep-all);overflow-wrap:break-word}' +
    `.bs-pv-ctrl{position:relative;z-index:1;width:calc(100% - 24px);max-width:var(--pv-measure,94%);margin:0 auto 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 9px;border:1px solid ${PRESET.pvCtrlBorder || PRESET.pvBorder};border-radius:10px;background:${PRESET.pvCtrlBg || 'rgba(128,128,128,0.08)'};font-family:var(--pv-font-ui,inherit);font-size:10px;color:${PRESET.pvQ1Text}}` +
    `.bs-pv-ctrl::before{content:"◆";position:absolute;left:50%;top:-5px;transform:translateX(-50%);padding:0 5px;background:${PRESET.pvBg};color:${PRESET.pvCtrlAccent || PRESET.pvQ1Text};font-size:8px;line-height:1;pointer-events:none}` +
    '.bs-pv-ctrl-btns{display:inline-flex;align-items:center;gap:4px}' +
    `.bs-pv-pill{padding:1px 6px;border-radius:999px;border:1px solid ${PRESET.pvCtrlBorder || PRESET.pvBorder};background:${PRESET.pvCbtnBg || 'transparent'};font-size:9px;font-weight:700;color:${PRESET.pvQ1Text}}` +
    `.bs-pv-ctrl-btns>span:not(.bs-pv-pill){width:17px;height:17px;border-radius:50%;border:1px solid ${PRESET.pvCbtnBorder || PRESET.pvBorder};background:${PRESET.pvCbtnBg || 'transparent'};display:inline-flex;align-items:center;justify-content:center;font-size:9px;color:${PRESET.pvText}}` +
    `.bs-pv-card[data-ctrl-pos="top"] .bs-pv-ctrl{order:-1;margin:9px auto 0}` +
    '.bs-pv-card[data-ctrl-pos="top"] .bs-pv-ctrl::before{top:auto;bottom:-5px}' +
    `.bs-pv-card[data-ctrl-style="minimal"] .bs-pv-ctrl{background:transparent;border:0;border-top:1px solid ${PRESET.pvCtrlBorder || PRESET.pvBorder};border-radius:0;padding:6px 2px 2px}` +
    `.bs-pv-card[data-ctrl-style="minimal"][data-ctrl-pos="top"] .bs-pv-ctrl{border-top:0;border-bottom:1px solid ${PRESET.pvCtrlBorder || PRESET.pvBorder};padding:2px 2px 6px}` +
    '.bs-pv-card[data-ctrl-style="minimal"] .bs-pv-ctrl::before{display:none}' +
    '.bs-pv-card[data-ctrl-dim="1"] .bs-pv-ctrl{opacity:0.56}' +
    '.bs-pv-card[data-ctrl-dim="1"]:hover .bs-pv-ctrl{opacity:1}' +
    `.bs-pv-hr{position:relative;height:1px;margin:8px auto;width:72%;background:linear-gradient(90deg,transparent,${PRESET.pvBorder} 20%,${PRESET.pvBorder} 80%,transparent)}` +
    `.bs-pv-hr::after{content:"✦";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:0 7px;background:${PRESET.pvBg};color:${PRESET.pvCtrlAccent || PRESET.pvQ1Text};font-size:9px;line-height:1}` +
    `.bs-pv-bq{margin:6px 0 0;padding:5px 10px;border-left:2.5px solid ${PRESET.pvBqBorder || PRESET.pvQ2Border};border-radius:0 7px 7px 0;background:${PRESET.pvBqBg || 'rgba(128,128,128,0.08)'};color:${PRESET.pvQ1Text};font-size:0.9em;text-align:start}` +
    '.bs-pv-body p{margin:0 0 var(--pv-pgap,10px)}.bs-pv-body p:last-child{margin-bottom:0}' +
    `.bs-pv-q2{display:block;width:fit-content;max-width:100%;padding:7px 11px;border-radius:4px 10px 10px 4px;background:${PRESET.pvQ2Bg};border:1px solid ${PRESET.pvBorder};border-left:3px solid ${PRESET.pvQ2Border};color:${PRESET.pvQ2Text};font-weight:700;text-align:start}` +
    `.bs-pv-card[data-dialogue="bar"] .bs-pv-q2{background:transparent;border:0;border-left:3px solid ${PRESET.pvQ2Border};border-radius:0;padding:2px 0 2px 11px}` +
    `.bs-pv-card[data-dialogue="pill"] .bs-pv-q2{border-left:1px solid ${PRESET.pvBorder};border-radius:16px;padding:7px 14px}` +
    '.bs-pv-card[data-dialogue="inline"] .bs-pv-q2{display:inline;background:transparent;border:0;border-radius:0;padding:0}' +
    `.bs-pv-q1{display:block;padding:3px 0 3px 10px;border-left:2px dotted ${PRESET.pvQ1Border};color:${PRESET.pvQ1Text};font-size:0.93em;text-align:start}` +
    '.bs-pv-orn{position:absolute;pointer-events:none;background-repeat:no-repeat;background-size:contain;opacity:var(--pv-orn-op,0.9)}' +
    '.bs-pv-card[data-orn="none"] .bs-pv-orn{display:none}' +
    '.bs-pv-orn-tr{top:2px;right:2px;width:calc(54px * var(--pv-orn-sc,1));height:calc(54px * var(--pv-orn-sc,1));background-image:var(--bs-img-rose);background-position:top right;z-index:2}' +
    '.bs-pv-orn-bl{bottom:3px;left:4px;width:calc(32px * var(--pv-orn-sc,1));height:calc(36px * var(--pv-orn-sc,1));background-image:var(--bs-img-seal);background-position:bottom left;z-index:2}' +
    '.bs-pv-orn-br{bottom:2px;right:3px;width:calc(42px * var(--pv-orn-sc,1));height:calc(42px * var(--pv-orn-sc,1));background-image:var(--bs-img-vine-br);background-position:bottom right;z-index:2}' +
    '.bs-pv-cap{font-size:12px;color:var(--bs-text-sub);display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}' +
    '.bs-bm-summary{display:flex;align-items:center;gap:6px;flex-wrap:wrap}' +
    '.bs-bm-stat{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:9999px;background:var(--bs-surface-alt);border:1px solid var(--bs-border);font-size:12px;color:var(--bs-text-sub)}' +
    '.bs-bm-stat b{color:var(--bs-text)}' +
    '.bs-bm-groups{display:flex;flex-direction:column;gap:10px}' +
    '.bs-bm-char{border:1px solid var(--bs-border);border-radius:10px;background:var(--bs-bg);overflow:hidden}' +
    '.bs-bm-char>summary{list-style:none;cursor:pointer;padding:10px 14px;background:var(--bs-surface-alt);display:flex;align-items:center;justify-content:space-between;gap:8px;user-select:none;min-height:42px}' +
    '.bs-bm-char>summary::-webkit-details-marker{display:none}' +
    '.bs-bm-char-title{display:inline-flex;align-items:center;gap:7px;min-width:0;font-size:13.5px;font-weight:700;color:var(--bs-text)}' +
    '.bs-bm-char-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.bs-bm-char-meta{flex:none;font-size:11.5px;color:var(--bs-text-sub);white-space:nowrap}' +
    '.bs-bm-sess-list{display:flex;flex-direction:column;gap:8px;padding:10px 12px 12px}' +
    '.bs-bm-sess{padding:10px 12px;border-radius:8px;background:var(--bs-surface);border:1px solid var(--bs-border)}' +
    '.bs-bm-sess-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px}' +
    '.bs-bm-sess-title{display:inline-flex;align-items:center;gap:6px;min-width:0;font-size:13px;font-weight:600;color:var(--bs-text)}' +
    '.bs-bm-now{font-size:10.5px;font-weight:700;padding:1px 7px;border-radius:9999px;background:var(--bs-ok-bg);border:1px solid var(--bs-ok-border);color:var(--bs-ok-text)}' +
    '.bs-bm-sess-right{display:inline-flex;align-items:center;gap:8px;font-size:11.5px;color:var(--bs-text-sub)}' +
    '.bs-bm-chips{display:flex;align-items:center;gap:7px;flex-wrap:wrap}' +
    '.bs-bm-chip{display:inline-flex;align-items:center;gap:4px;padding:4px 7px 4px 8px;border-radius:9999px;background:var(--bs-surface-elev);border:1px solid var(--bs-border);font-size:12.5px;color:var(--bs-text)}' +
    '.bs-bm-chip:hover{background:var(--bs-surface-hover)}' +
    '.bs-bm-chip[data-c="red"]{border-color:rgba(201,93,102,0.55)}' +
    '.bs-bm-chip[data-c="gray"]{border-color:rgba(164,174,184,0.55)}' +
    '.bs-bm-chip[data-c="navy"]{border-color:rgba(107,139,196,0.55)}' +
    '.bs-bm-chip-go{display:inline-flex;align-items:center;gap:6px;padding:2px 3px;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;line-height:1.1;touch-action:manipulation}' +
    '.bs-bm-chip .bs-bm-sw{width:16px;height:24px}' +
    '.bs-bm-chip strong{font-size:12.5px;font-weight:700}' +
    '.bs-bm-chip-go-hint{font-size:11px;color:var(--bs-text-sub)}' +
    '.bs-bm-chip-x{border:0;background:transparent;color:var(--bs-text-sub);font-size:12px;font-weight:700;cursor:pointer;padding:2px 5px;line-height:1;border-radius:9999px;touch-action:manipulation}' +
    '.bs-bm-chip-x:hover{color:var(--bs-text);background:var(--bs-surface-alt)}' +
    '.bs-bm-empty{padding:24px 14px;text-align:center;border-radius:10px;background:var(--bs-bg);border:1px dashed var(--bs-border);color:var(--bs-text-sub);font-size:13px;line-height:1.6}' +
    '.bs-bm-empty-icons{display:inline-flex;align-items:center;gap:8px;margin-bottom:8px}' +
    '.bs-bm-empty-icons .bs-bm-sw{width:22px;height:32px}' +
    '.bs-diff-tbl{width:100%;border-collapse:collapse;font-size:12.5px}' +
    '.bs-diff-tbl th,.bs-diff-tbl td{padding:8px 8px;text-align:left;border-top:1px solid var(--bs-border);vertical-align:middle}' +
    '.bs-diff-tbl th{font-size:11.5px;color:var(--bs-text-sub);border-top:0;padding-top:2px}' +
    '.bs-diff-tbl tr[data-changed="1"]{background:var(--bs-warn-bg)}' +
    '.bs-diff-tbl tr[data-changed="1"] td:last-child{color:var(--bs-warn-text);font-weight:700}' +
    '.bs-diff-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}' +
    '.bs-diff-box{padding:10px 12px;border-radius:8px;background:var(--bs-surface-alt);border:1px solid var(--bs-border)}' +
    '.bs-diff-box .k{font-size:11.5px;color:var(--bs-text-sub);margin-bottom:4px}' +
    '.bs-diff-box .v{font-size:13px;font-weight:700;color:var(--bs-text);line-height:1.45}' +
    '.bs-chips{display:flex;flex-wrap:wrap;gap:6px}' +
    '.bs-chip{padding:3px 9px;border-radius:9999px;font-size:11.5px;font-weight:600;background:var(--bs-surface-alt);border:1px solid var(--bs-border);color:var(--bs-text-sub)}' +
    '.bs-chip[data-kind="add"]{background:var(--bs-ok-bg);border-color:var(--bs-ok-border);color:var(--bs-ok-text)}' +
    '.bs-chip[data-kind="rem"]{background:var(--bs-danger-bg);border-color:var(--bs-danger-border);color:var(--bs-danger-text);text-decoration:line-through}' +
    '@media (max-width:560px){.bs-sticky-dock{padding:8px 0 10px;gap:8px}.bs-sticky-pv-body{max-height:185px}.bs-sp-row{flex-direction:column;align-items:stretch;gap:8px}.bs-sp-row-ctrl{justify-content:flex-start}.bs-sp-select{max-width:100%;width:100%}.bs-sp-title-wrap h1{font-size:21px}.bs-diff-grid,.bs-wiz-summary{grid-template-columns:1fr}}';

  const ensureModalStylesheet = () => {
    const head = document.head || document.body;
    if (!head) return;
    if (!document.getElementById('bs-modal-theme-style')) {
      const thEl = document.createElement('style');
      thEl.id = 'bs-modal-theme-style';
      thEl.textContent = getModalThemeVarsCss();
      head.appendChild(thEl);
    }
    if (!document.getElementById('bs-modal-core-style')) {
      const coreEl = document.createElement('style');
      coreEl.id = 'bs-modal-core-style';
      coreEl.textContent = getModalCoreCss();
      head.appendChild(coreEl);
    }
  };

  const loadedPreviewFonts = new Set();
  let activeModalKeyDownCleanup = null;

  const buildPreviewCardHtml = (idPrefix) => `
    <div class="bs-pv-wrap">
      <div class="bs-pv-card" id="${idPrefix}-card" data-orn="svg" data-wb="keep-all" data-dialogue="card" data-portrait="auto" data-ctrl-pos="bottom" data-ctrl-style="ribbon" data-ctrl-dim="0" data-lite-fx="0" data-lite-hdr="0" data-turns="1">
        <span class="bs-pv-orn bs-pv-orn-tr" aria-hidden="true"></span>
        <span class="bs-pv-orn bs-pv-orn-bl" aria-hidden="true"></span>
        <span class="bs-pv-orn bs-pv-orn-br" aria-hidden="true"></span>
        <span class="bs-pv-bm" aria-hidden="true"></span>
        <div class="bs-pv-head">
          <span class="bs-pv-turn">12 / 24</span>
          <div class="bs-pv-avatar" aria-hidden="true">✦</div>
          <div class="bs-pv-name">${PRESET.pvSampleName}</div>
        </div>
        <div class="bs-pv-main">
          <div class="bs-pv-body">
            <p>오래된 창가 너머로 잔잔한 빗소리가 번져 들었다. 문장을 천천히 따라 읽다 보면 서체와 크기, 행간·자간, 어절 끊기의 차이를 한눈에 느낄 수 있다.</p>
            <p><span class="bs-pv-q2">“선택하신 대사 스타일과 조판이 실제 채팅 카드에 이렇게 반영됩니다.”</span></p>
            <p><span class="bs-pv-q1">‘마음에 드는 조합을 고른 뒤 하단 [변경 적용]을 눌러 보세요.’</span></p>
            <div class="bs-pv-hr" aria-hidden="true"></div>
            <div class="bs-pv-bq">서재의 기록 — 마크다운 인용문과 구분선도 테마 톤에 맞춰 정돈됩니다.</div>
          </div>
          <div class="bs-pv-ctrl" aria-hidden="true">
            <span class="bs-pv-ctrl-info">1.4s · 420t</span>
            <span class="bs-pv-ctrl-btns"><span class="bs-pv-pill">1/3</span><span>✎</span><span>↻</span><span>⧉</span><span>⋯</span></span>
          </div>
        </div>
      </div>
      <div class="bs-pv-cap">
        <span id="${idPrefix}-cap">미리보기 준비 중...</span>
        <span>※ 실제 채팅 로그를 읽지 않는 초경량 로컬 미리보기</span>
      </div>
    </div>
  `;

  const buildFoldCountOptionsHtml = () => {
    const opts = [];
    for (let n = FOLD_MIN; n <= FOLD_MAX; n++) {
      opts.push(`<option value="${n}">최근 ${n}개${n === 6 ? ' (기본)' : ''}</option>`);
    }
    return opts.join('');
  };

  const buildFontOptionsHtml = (role, includeSame = false) => {
    const webOpts = [];
    const localOpts = [];
    for (const k of FONT_KEYS) {
      const m = FONT_CATALOG[k];
      if (!m || !m.roles.includes(role)) continue;
      const opt = `<option value="${m.key}">${escapeHtml(m.label)}</option>`;
      if (m.type === 'local') localOpts.push(opt);
      else webOpts.push(opt);
    }
    const parts = [];
    if (includeSame) parts.push('<option value="same">기본 유지 (본문·UI 따름)</option>');
    if (webOpts.length) parts.push(`<optgroup label="웹폰트 (PC · 모바일 지원)">${webOpts.join('')}</optgroup>`);
    if (localOpts.length) parts.push(`<optgroup label="로컬 설치 전용 (PC 전용 · 모바일 미지원)">${localOpts.join('')}</optgroup>`);
    return parts.join('');
  };

  const LOCAL_FONT_METAS = FONT_KEYS.map((k) => FONT_CATALOG[k]).filter((m) => m && m.type === 'local');
  const getFontRoleTag = (m) => {
    if (!m || !Array.isArray(m.roles)) return '서체';
    if (!m.roles.includes('body')) return 'UI · 제목 전용';
    if (m.roles.length === 1 && m.roles[0] === 'body') return '본문 전용';
    return '본문 · UI 공용';
  };
  const buildFontDownloadItemHtml = (m) =>
    `<div class="bs-font-dl-item">` +
      `<div class="bs-font-dl-head">` +
        `<div class="bs-font-dl-title">${escapeHtml(m.label)}</div>` +
        `<span class="bs-font-dl-role">${escapeHtml(getFontRoleTag(m))}</span>` +
      `</div>` +
      `<div class="bs-font-dl-note">${escapeHtml(m.note || '')}</div>` +
      `<div class="bs-brand-link-row">` +
        `<input class="bs-input bs-brand-url" type="text" readonly value="${escapeHtml(m.dlUrl || '')}" data-font-url-input="${m.key}" aria-label="${escapeHtml(m.label)} 다운로드 주소" />` +
        `<button type="button" class="bs-sp-outline-btn sm" data-font-open="${m.key}">다운로드 열기 ↗</button>` +
        `<button type="button" class="bs-sp-outline-btn sm" data-font-copy="${m.key}">주소 복사</button>` +
      `</div>` +
    `</div>`;
  const buildAllLocalFontsDirHtml = () =>
    `<details class="bs-details" id="bs-local-fonts-dir">` +
      `<summary>PC 설치 전용 서체 ${LOCAL_FONT_METAS.length}종 다운로드 링크 모아보기 (모바일 미지원)</summary>` +
      `<div class="bs-font-dir-body">` +
        `<div class="bs-guide">아래 ${LOCAL_FONT_METAS.length}종 서체는 라이선스상 웹폰트 탑재·재배포가 금지되어 있어, 공식 페이지에서 직접 내려받아 <strong>PC에 설치한 뒤 브라우저를 새로고침(F5)</strong>하면 적용됩니다. 모바일(iOS/Android) 및 미설치 기기에서는 기본 대체 서체로 표시됩니다.</div>` +
        LOCAL_FONT_METAS.map(buildFontDownloadItemHtml).join('') +
      `</div>` +
    `</details>`;
  const getSelectedLocalFontNames = (cfg = config) => {
    if (cfg?.lite?.systemFont) return [];
    return getUsedFontKeys(cfg)
      .map((k) => FONT_CATALOG[k])
      .filter((m) => m && m.type === 'local')
      .map((m) => m.label.replace(' (PC 설치)', ''));
  };

  const buildCoreSelectRowsHtml = (prefix) => `
    <div class="bs-sp-row">
      <div class="bs-sp-row-text">
        <span class="bs-sp-row-title">카드 장식 스타일</span>
        <span class="bs-sp-row-desc">모서리 보태니컬 장식 방식을 고릅니다. 고화질 PNG는 1회 GPU 텍스처 디코딩으로 모바일에서 가볍습니다.</span>
      </div>
      <div class="bs-sp-row-ctrl">
        <select id="${prefix}-ornament" class="bs-sp-select" data-bind-select="ornament" aria-label="카드 장식 스타일">
          <option value="svg">기본 SVG 벡터 (초경량)</option>
          <option value="png">고화질 PNG (회화풍 아트워크)</option>
          <option value="none">장식 끄기 (텍스트 집중)</option>
        </select>
      </div>
    </div>
    <div class="bs-sp-row">
      <div class="bs-sp-row-text">
        <span class="bs-sp-row-title">한글 줄바꿈 방식</span>
        <span class="bs-sp-row-desc">장문 서술·대사의 줄바꿈 기준을 고릅니다. 상태창·표·편집창에는 영향을 주지 않습니다.</span>
      </div>
      <div class="bs-sp-row-ctrl">
        <select id="${prefix}-wordbreak" class="bs-sp-select" data-bind-select="wordbreak" aria-label="한글 줄바꿈 방식">
          <option value="keep-all">어절 단위 끊기 (권장)</option>
          <option value="normal">글자 단위 끊기</option>
        </select>
      </div>
    </div>
    <div class="bs-sp-row">
      <div class="bs-sp-row-text">
        <span class="bs-sp-row-title">본문 서체</span>
        <span class="bs-sp-row-desc">선택한 서체만 조건부로 불러오므로 미선택 폰트는 다운로드하지 않습니다.</span>
      </div>
      <div class="bs-sp-row-ctrl">
        <select id="${prefix}-bodyfont" class="bs-sp-select" data-bind-select="bodyfont" aria-label="본문 서체">
          ${buildFontOptionsHtml('body', false)}
        </select>
      </div>
    </div>
    <div class="bs-sp-row">
      <div class="bs-sp-row-text">
        <span class="bs-sp-row-title">제목 · 이름표 서체</span>
        <span class="bs-sp-row-desc">캐릭터 이름표와 제목에 사용할 서체를 선택합니다.</span>
      </div>
      <div class="bs-sp-row-ctrl">
        <select id="${prefix}-headingfont" class="bs-sp-select" data-bind-select="headingfont" aria-label="제목 · 이름표 서체">
          ${buildFontOptionsHtml('heading', true)}
        </select>
      </div>
    </div>
  `;

  async function showSettings(initialTab = 'theme') {
    if (typeof activeModalKeyDownCleanup === 'function') {
      activeModalKeyDownCleanup();
      activeModalKeyDownCleanup = null;
    }
    isSettingsModalOpen = true;
    const openBookmarksDirect = initialTab === 'bookmarks';
    // Track A in-memory draft (0 DB writes / 0 host IPC while browsing & selecting options!)
    let draft = cloneCfg(config);
    let activeTab = ['theme', 'perf', 'bookmarks', 'diff'].includes(initialTab) ? initialTab : 'theme';
    let uiMode = 'settings'; // 'settings' | 'wizard'
    let wizStep = 1; // 1 | 2
    let diffOnlyChanged = false;
    let previewCollapsed = false;
    let bmSearchQuery = '';
    let bmClearConfirm = false;
    let bmClearTimer = null;
    let toastHideTimer = null;
    let userTouchedUi = false;
    let userDismissedWizard = openBookmarksDirect;

    // If cached snapshot already shows completely fresh uninstalled state, start directly in 2-step Wizard (unless opened via Bookmarks shortcut)
    if (!openBookmarksDirect && lastDbSnapshot) {
      const initS = inspectState(lastDbSnapshot, config);
      if (!initS.fullyInstalled && !initS.cssInstalled && !initS.siblingCssInstalled) {
        uiMode = 'wizard';
      }
    }

    ensureModalStylesheet();
    const initHeader = TAB_HEADER_COPY[activeTab] || TAB_HEADER_COPY.theme;
    const initBmCount = countAllBookmarks();

    document.body.innerHTML = `
      <div class="bs-sp-page" id="bs-settings-root" data-bs-tab="${activeTab}">
        <div class="bs-sp-shell">
          <header class="bs-sp-header">
            <div class="bs-sp-title-wrap">
              <div class="bs-crest"><img src="${MENU_ICON_DATA_URI}" width="22" height="22" alt="" /></div>
              <div>
                <h1 id="bs-settings-title">${escapeHtml(initHeader.title)}</h1>
                <div class="bs-sp-title-sub" id="bs-settings-subtitle">${escapeHtml(initHeader.subtitle)}</div>
                <div style="margin-top:6px;">
                  <span class="bs-brand-pill"><img class="bs-brand-mark" src="${BRAND_LOGO_DATA_URI}" width="18" height="18" alt="MiroseV" />v${VERSION} · by MiroseV</span>
                </div>
              </div>
            </div>
            <button type="button" class="bs-sp-outline-btn" id="bs-close">닫기 ✕</button>
          </header>

          <div class="bs-sticky-dock" id="bs-sticky-dock">
            <nav class="bs-sp-tabs" id="bs-tabs-bar" aria-label="설정 탭">
              <button type="button" class="bs-btn${activeTab === 'theme' ? ' active' : ''}" data-tab="theme" id="bs-tab-theme">테마 설정</button>
              <button type="button" class="bs-btn${activeTab === 'perf' ? ' active' : ''}" data-tab="perf" id="bs-tab-perf">성능 설정</button>
              <button type="button" class="bs-btn${activeTab === 'bookmarks' ? ' active' : ''}" data-tab="bookmarks" id="bs-tab-bookmarks">책갈피 확인${initBmCount ? ` (${initBmCount})` : ''}</button>
              <button type="button" class="bs-btn${activeTab === 'diff' ? ' active' : ''}" data-tab="diff" id="bs-tab-diff">적용 확인</button>
            </nav>
            <div class="bs-sticky-pv" id="bs-sticky-preview"${activeTab !== 'theme' ? ' hidden' : ''}>
              <div class="bs-sticky-pv-head">
                <span class="bs-sticky-pv-title">실시간 카드 미리보기 <span class="bs-sp-badge muted">로컬 · IPC 0회</span></span>
                <button type="button" class="bs-sp-outline-btn sm" id="bs-pv-toggle">접기 ▴</button>
              </div>
              <div class="bs-sticky-pv-body" id="bs-sticky-pv-body">
                ${buildPreviewCardHtml('pv-theme')}
              </div>
            </div>
          </div>

          <div id="bs-settings-banner" class="bs-banner" role="status"></div>

          <div class="bs-conflict" id="bs-conflict-banner" role="alert" hidden>
            <strong>⚠ 호환 불가 — 장미서재(BriarStudy)와 백합 정원(LilyGarden)은 함께 쓸 수 없습니다</strong>
            <p id="bs-conflict-css" hidden>현재 <b>${SIBLING_TITLE}</b> 테마 CSS가 설치되어 있습니다. [✦ 전환 설치]를 누르면 ${SIBLING_TITLE} CSS를 안전하게 제거하고 ${PRESET.titleKo}(으)로 교체합니다. (창냄 CNUI 등 다른 CSS는 보존)</p>
            <p id="bs-conflict-dual" hidden>두 테마 플러그인이 동시에 켜져 있습니다. RisuAI 플러그인 메뉴에서 사용하지 않을 쪽을 끄거나 삭제해 주세요. 비활성 테마의 런타임은 렉·중복 방지를 위해 자동 일시정지됩니다.</p>
            <p id="bs-conflict-paused" hidden>이 플러그인(${PRESET.titleKo})의 런타임은 현재 <b>일시정지</b> 상태입니다.</p>
          </div>

          <!-- ==================== 4-TAB FULL SETTINGS VIEW ==================== -->
          <div class="bs-view" id="bs-settings-view">
            <!-- TAB 1: 테마 설정 -->
            <div class="bs-panel" id="panel-theme"${activeTab !== 'theme' ? ' hidden' : ''}>
              <section class="bs-sp-section">
                <h2 class="bs-sp-sec-head">설치 및 관리 <span class="bs-sp-badge muted" id="st-overall-badge">확인 중</span></h2>
                <div class="bs-sp-inset">
                  <div class="bs-sp-row">
                    <div class="bs-sp-row-text">
                      <span class="bs-sp-row-title" id="st-summary-title">${PRESET.titleKo} v${VERSION}</span>
                      <span class="bs-sp-row-desc" id="st-summary-desc">CSS 확인 중 · HTML 확인 중 · 환경 ${escapeHtml(getEffectiveHostLabel(draft))}</span>
                    </div>
                    <div class="bs-sp-row-ctrl">
                      <button type="button" class="bs-btn primary" id="bs-install">✦ 설치 / 업데이트</button>
                      <button type="button" class="bs-sp-outline-btn" id="bs-open-wizard">간편 마법사 ↗</button>
                      <button type="button" class="bs-sp-outline-btn" id="bs-open-changelog">변경 사항</button>
                    </div>
                  </div>
                  <div class="bs-sp-row">
                    <div class="bs-sp-row-text">
                      <span class="bs-sp-row-desc">최신 DB 상태를 다시 확인하거나 권한 점검·테마 원상 복구 제거를 실행합니다.</span>
                    </div>
                    <div class="bs-sp-row-ctrl">
                      <button type="button" class="bs-sp-outline-btn" id="bs-refresh">상태 다시 확인 ↻</button>
                      <button type="button" class="bs-sp-outline-btn" id="bs-preauth">권한 확인</button>
                      <button type="button" class="bs-sp-outline-btn danger" id="bs-uninstall">제거</button>
                    </div>
                  </div>
                </div>
              </section>

              <section class="bs-sp-section">
                <h2 class="bs-sp-sec-head">외형 · 장식 · 대사 스타일</h2>
                <div class="bs-sp-group">
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">카드 장식 스타일</span>
                    <span class="bs-sp-row-desc">모서리 보태니컬 장식 방식을 고릅니다. 고화질 PNG는 1회 GPU 텍스처 디코딩으로 모바일에서 가볍습니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-ornament" class="bs-sp-select" data-bind-select="ornament" aria-label="카드 장식 스타일">
                      <option value="svg">기본 SVG 벡터 (초경량)</option>
                      <option value="png">고화질 PNG (회화풍 아트워크)</option>
                      <option value="none">장식 끄기 (텍스트 집중)</option>
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row" id="row-orn-intensity">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">장식 강도</span>
                    <span class="bs-sp-row-desc">모서리 장식과 밀랍 인장의 선명도와 크기를 3단계로 조절합니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-orn-intensity" class="bs-sp-select" aria-label="장식 강도">
                      <option value="subtle">은은하게</option>
                      <option value="normal">보통 (기본)</option>
                      <option value="strong">풍성하게</option>
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">대사 말풍선 스타일</span>
                    <span class="bs-sp-row-desc">큰따옴표 대사(“...”)의 강조 형식을 취향에 맞게 고릅니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-dialogue" class="bs-sp-select" aria-label="대사 말풍선 스타일">
                      <option value="card">카드형 말풍선 (기본)</option>
                      <option value="bar">포인트 선형 (미니멀)</option>
                      <option value="pill">라운드 말풍선</option>
                      <option value="inline">인라인 소설체</option>
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">프로필 이미지 자동 비율 액자</span>
                    <span class="bs-sp-row-desc">정사각형·세로 캐릭터 일러스트가 잘리지 않도록 비율을 1회 감지(세션 캐시)해 알맞게 표시합니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-portrait" class="bs-sp-select" aria-label="프로필 이미지 자동 비율 액자">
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
                    <span class="bs-sp-row-title">대화창 너비</span>
                    <span class="bs-sp-row-desc">채팅 카드와 입력창의 전체 가로 폭을 조절합니다. (현재 서재 폭 / RisuAI·PocketRisu 기본 폭에서 약간 줄임 / 조금만 줄임)</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-chatwidth" class="bs-sp-select" aria-label="대화창 너비">
                      <option value="compact">현재 너비 (좁게 · 기본)</option>
                      <option value="medium">중간 너비 (기본보다 약간 좁게)</option>
                      <option value="wide">넓은 너비 (기본 너비에 근접)</option>
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">캐릭터 사이드바 배치</span>
                    <span class="bs-sp-row-desc">좌측 캐릭터·폴더 사이드바 폭을 넓혀 여러 줄 격자로 한눈에 배치합니다. (RisuAI · PocketRisu 공통, 열린 폴더 가로 정렬·드래그 이동·밀랍 인장 호환)</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-sidebar" class="bs-sp-select" aria-label="캐릭터 사이드바 배치">
                      <option value="default">기본 1열 (슬림 · 기본)</option>
                      <option value="grid2">다단 2열 (PC 2열 · 모바일 2열)</option>
                      <option value="wide">다단 3열 확장 (PC 3열 · 모바일 2열)</option>
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">메시지 버튼 위치</span>
                    <span class="bs-sp-row-desc">수정·리롤·복사·번역·생성 정보 등 카드 내부 버튼 바를 텍스트 하단에 둘지, 프로필 헤더 아래(본문 위)로 올릴지 선택합니다. (RisuAI 메시지 버튼 배치·순서 설정과 자동 호환)</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-ctrlpos" class="bs-sp-select" aria-label="메시지 버튼 위치">
                      <option value="bottom">텍스트 하단 (기본)</option>
                      <option value="top">텍스트 상단 (본문 위)</option>
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">메시지 버튼 바 스타일</span>
                    <span class="bs-sp-row-desc">상·하단 버튼 바를 테마 전용 리본 띠형으로 꾸밀지, 배경 없는 미니멀 플랫형으로 가볍게 둘지 고릅니다. (본문 폭 자동 정렬)</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-ctrlstyle" class="bs-sp-select" aria-label="메시지 버튼 바 스타일">
                      <option value="ribbon">서재/편지지 리본 띠형 (기본)</option>
                      <option value="minimal">미니멀 투명 플랫형</option>
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">PC 버튼 바 평소 은은하게</span>
                    <span class="bs-sp-row-desc">PC에서 평소 버튼 바를 은은하게 낮춰 독서 몰입감을 높이고, 카드나 버튼에 마우스를 올리면 선명하게 표시합니다. (모바일은 항상 선명)</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    ${spSwitchHtml('bs-ctrl-autodim', draft.controlBarAutoDim, 'PC 버튼 바 평소 은은하게')}
                  </div>
                </div>
                </div>
              </section>

              <section class="bs-sp-section">
                <h2 class="bs-sp-sec-head">서체 및 읽기 조판 <button type="button" class="bs-sp-outline-btn sm" id="bs-typo-reset" style="margin-left:auto;">조판 기본값</button></h2>
                <div class="bs-sp-group">
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">본문 서체</span>
                    <span class="bs-sp-row-desc">선택한 서체만 조건부로 불러오므로 미선택 폰트는 다운로드하지 않습니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-bodyfont" class="bs-sp-select" data-bind-select="bodyfont" aria-label="본문 서체">
                      ${buildFontOptionsHtml('body', false)}
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">제목 · 이름표 서체</span>
                    <span class="bs-sp-row-desc">캐릭터 이름표와 제목에 사용할 서체를 선택합니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-headingfont" class="bs-sp-select" data-bind-select="headingfont" aria-label="제목 · 이름표 서체">
                      ${buildFontOptionsHtml('heading', true)}
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">UI · 메뉴 서체</span>
                    <span class="bs-sp-row-desc">사이드바·버튼·컨트롤 바 등 화면 UI 전반에 적용할 서체를 선택합니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-uifont" class="bs-sp-select" aria-label="UI · 메뉴 서체">
                      ${buildFontOptionsHtml('ui', false)}
                    </select>
                  </div>
                </div>
                <div class="bs-notice-warn" id="bs-font-sys-note" hidden>※ [성능 설정]의 시스템 폰트 우선 모드가 켜져 있어 적용 시 모든 외부 웹폰트가 생략됩니다.</div>
                <div class="bs-font-guide" id="bs-font-guide-slot" hidden></div>
                ${buildAllLocalFontsDirHtml()}
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">글자 크기</span>
                    <span class="bs-sp-row-desc">PC·태블릿·모바일 본문 글자 크기를 3단계로 조절합니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-fontsize" class="bs-sp-select" aria-label="글자 크기">
                      <option value="small">작게</option>
                      <option value="medium">보통 (기본)</option>
                      <option value="large">크게</option>
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">본문 굵기</span>
                    <span class="bs-sp-row-desc">본문 글자의 두께를 3단계로 조절합니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-fontweight" class="bs-sp-select" aria-label="본문 굵기">
                      <option value="light">얇게 (300)</option>
                      <option value="regular">보통 (400 · 기본)</option>
                      <option value="bold">도톰하게 (600)</option>
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">행간</span>
                    <span class="bs-sp-row-desc">줄과 줄 사이의 세로 간격을 3단계로 조절합니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-lineheight" class="bs-sp-select" aria-label="행간">
                      <option value="compact">좁게</option>
                      <option value="normal">보통 (기본)</option>
                      <option value="relaxed">넓게</option>
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">자간</span>
                    <span class="bs-sp-row-desc">글자와 글자 사이의 가로 간격을 3단계로 조절합니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-letterspacing" class="bs-sp-select" aria-label="자간">
                      <option value="tight">좁게</option>
                      <option value="normal">보통 (기본)</option>
                      <option value="wide">넓게</option>
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">문단 간격</span>
                    <span class="bs-sp-row-desc">문단과 문단 사이의 여백을 3단계로 조절합니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-paragap" class="bs-sp-select" aria-label="문단 간격">
                      <option value="compact">좁게</option>
                      <option value="normal">보통 (기본)</option>
                      <option value="wide">넓게</option>
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">본문 가로 폭 (한 줄 길이)</span>
                    <span class="bs-sp-row-desc">한 줄에 들어가는 글의 가로 너비를 3단계로 조절합니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-measure" class="bs-sp-select" aria-label="본문 가로 폭">
                      <option value="narrow">좁게 (집중 독서)</option>
                      <option value="normal">보통 (기본)</option>
                      <option value="wide">넓게 (시원하게)</option>
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">문단 정렬</span>
                    <span class="bs-sp-row-desc">서술 문단의 정렬 방식을 왼쪽 정렬 또는 양쪽 정렬로 선택합니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-textalign" class="bs-sp-select" aria-label="문단 정렬">
                      <option value="left">왼쪽 정렬</option>
                      <option value="justify">양쪽 정렬 (기본)</option>
                    </select>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">한글 줄바꿈 방식</span>
                    <span class="bs-sp-row-desc">장문 서술·대사의 줄바꿈을 어절 단위로 끊을지 글자 단위로 끊을지 고릅니다. (상태창·표·편집창 제외)</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-wordbreak" class="bs-sp-select" data-bind-select="wordbreak" aria-label="한글 줄바꿈 방식">
                      <option value="keep-all">어절 단위 끊기 (권장)</option>
                      <option value="normal">글자 단위 끊기</option>
                    </select>
                  </div>
                </div>
                </div>
              </section>

              <section class="bs-sp-section">
                <h2 class="bs-sp-sec-head">독서 편의 및 마크다운 보정</h2>
                <div class="bs-sp-group">
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">턴 표기 (n / m) 및 3색 꽃 책갈피
                      <span class="bs-bm-swatches" id="bs-bm-swatches" data-orn="svg" aria-hidden="true">
                        <span class="bs-bm-sw bs-bm-sw-red"></span>
                        <span class="bs-bm-sw bs-bm-sw-gray"></span>
                        <span class="bs-bm-sw bs-bm-sw-navy"></span>
                      </span>
                    </span>
                    <span class="bs-sp-row-desc">카드 좌상단 턴 배지를 눌러 최대 3개의 꽃 책갈피를 꽂고, 플로팅 내비게이터에서 바로 이동합니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    ${spSwitchHtml('bs-show-turns', draft.showTurns, '턴 표기 및 3색 꽃 책갈피')}
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">상태창·삽화(&lt;div&gt;/&lt;img&gt;) 뒤 대사 마크다운 자동 보정</span>
                    <span class="bs-sp-row-desc">상태창이나 삽화 직후 빈 줄이 사라져 따옴표 대사·생각 말풍선이 풀리는 현상을 자동 보정합니다. (DB 쓰기 0회)</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    ${spSwitchHtml('bs-fix-div-md', draft.fixDivMarkdown, '상태창·삽화 뒤 대사 마크다운 자동 보정')}
                  </div>
                </div>
                </div>
              </section>

              <!-- Unified MiroseV Brand & GitHub Footer Card (Theme Tab ONLY, §2.6 3-way fallback) -->
              <footer class="bs-brand-card" id="bs-brand-footer" aria-label="브랜드 및 프로젝트 정보">
                <img class="bs-brand-banner" src="${BRAND_BANNER_DATA_URI}" width="520" height="223" loading="lazy" decoding="async" alt="MiroseV Brand Banner" />
                <div class="bs-brand-body">
                  <div class="bs-brand-head">
                    <img class="bs-brand-avatar" src="${BRAND_LOGO_DATA_URI}" width="48" height="48" loading="lazy" decoding="async" alt="MiroseV" />
                    <div class="bs-sp-row-text">
                      <span class="bs-sp-row-title">${PRESET.titleKo} v${VERSION} by MiroseV</span>
                      <span class="bs-sp-row-desc">공식 RisuAI · PocketRisu 전용 · 네이티브 자동 업데이트 지원 · GNU AGPL-3.0</span>
                    </div>
                  </div>
                  <div class="bs-brand-links">
                    <div class="bs-field">
                      <label for="bs-url-repo">프로젝트 GitHub 저장소 (자동 업데이트 원본)</label>
                      <div class="bs-brand-link-row">
                        <input id="bs-url-repo" class="bs-input bs-brand-url" type="text" readonly value="${REPO_URL}" />
                        <button type="button" class="bs-sp-outline-btn" id="bs-open-repo">GitHub 열기 ↗</button>
                        <button type="button" class="bs-sp-outline-btn" id="bs-copy-repo">주소 복사</button>
                      </div>
                    </div>
                    <div class="bs-field">
                      <label for="bs-url-profile">제작자 MiroseV 프로필</label>
                      <div class="bs-brand-link-row">
                        <input id="bs-url-profile" class="bs-input bs-brand-url" type="text" readonly value="${PROFILE_URL}" />
                        <button type="button" class="bs-sp-outline-btn" id="bs-open-profile">MiroseV 열기 ↗</button>
                        <button type="button" class="bs-sp-outline-btn" id="bs-copy-profile">주소 복사</button>
                      </div>
                    </div>
                  </div>
                </div>
              </footer>
            </div>

            <!-- TAB 2: 성능 설정 -->
            <div class="bs-panel" id="panel-perf"${activeTab !== 'perf' ? ' hidden' : ''}>
              <section class="bs-sp-section">
                <h2 class="bs-sp-sec-head">모바일 경량화 (Lite Mode)</h2>
                <div class="bs-sp-group">
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">구형 모바일 추천 프리셋</span>
                    <span class="bs-sp-row-desc">구형 아이폰·아이패드 및 초장문 채팅 환경에서 그림자·헤더·웹폰트를 한 번에 경량화합니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <button type="button" class="bs-sp-outline-btn" id="bs-lite-preset">추천 프리셋 켜기</button>
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">그림자 · 애니메이션 경량화</span>
                    <span class="bs-sp-row-desc">카드·모달 그림자와 전환 애니메이션을 끄고 GPU 부하를 줄입니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    ${spSwitchHtml('bs-lite-effects', draft.lite.reduceEffects, '그림자 · 애니메이션 경량화')}
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">컴팩트 프로필 헤더</span>
                    <span class="bs-sp-row-desc">이미지 헤더 높이를 줄여 모바일에서 한 화면에 더 많은 글을 봅니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    ${spSwitchHtml('bs-lite-header', draft.lite.compactHeader, '컴팩트 프로필 헤더')}
                  </div>
                </div>
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">시스템 폰트 우선 모드 (웹폰트 생략)</span>
                    <span class="bs-sp-row-desc">외부 웹폰트 다운로드 없이 기기 기본 명조·고딕으로 즉시 렌더링합니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    ${spSwitchHtml('bs-lite-font', draft.lite.systemFont, '시스템 폰트 우선 모드')}
                  </div>
                </div>
                </div>
              </section>

              <section class="bs-sp-section">
                <h2 class="bs-sp-sec-head">장기 채팅 가리기 (모바일 발열·렉 방지)</h2>
                <div class="bs-sp-group">
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">과거 채팅 가리기 사용</span>
                    <span class="bs-sp-row-desc">최근 지정한 개수만 화면에 남기고 오래된 채팅을 접습니다. LLM 기억에는 영향이 없으며 책갈피 점프 시 자동 해제됩니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    ${spSwitchHtml('bs-fold-enabled', draft.chatFoldEnabled, '과거 채팅 가리기 사용')}
                  </div>
                </div>
                <div class="bs-sp-row" id="row-fold-count">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">표시할 최근 채팅 수</span>
                    <span class="bs-sp-row-desc">접힌 메시지는 상단 배너에서 언제든 +5개 보기 / 전체 보기로 펼칠 수 있습니다.</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-fold-count" class="bs-sp-select" aria-label="표시할 최근 채팅 수">
                      ${buildFoldCountOptionsHtml()}
                    </select>
                  </div>
                </div>
                </div>
              </section>

              <section class="bs-sp-section">
                <h2 class="bs-sp-sec-head">응답 이동 내비게이터 (DOM 경량화)</h2>
                <div class="bs-sp-group">
                <div class="bs-sp-row">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">내비게이터 표시 방식</span>
                    <span class="bs-sp-row-desc">상시 플로팅은 단일 위젯 1개만 사용해 카드별 삽입보다 DOM 부하가 훨씬 적습니다. (PocketRisu 내장 버튼 자동 대체)</span>
                  </div>
                  <div class="bs-sp-row-ctrl">
                    <select id="bs-sel-navmode" class="bs-sp-select" aria-label="내비게이터 표시 방식">
                      <option value="floating">상시 플로팅 (권장)</option>
                      <option value="card">카드 상·하단 바</option>
                      <option value="off">사용 안 함</option>
                    </select>
                  </div>
                </div>
                <div class="bs-sp-pos-block" id="row-float-pos">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">플로팅 내비게이터 위치</span>
                    <span class="bs-sp-row-desc">채팅 입력창이나 다른 버튼과 겹치지 않는 자리를 선택하세요.</span>
                  </div>
                  <div class="bs-sp-pos-grid" id="seg-floatpos">
                    <button type="button" class="bs-sp-pos-btn" data-bs-floatpos="left">
                      <span class="bs-sp-pos-thumb"><span class="bs-sp-pos-dot lm"></span></span>
                      <span>좌측 중앙</span>
                      <span class="bs-sp-radio"></span>
                    </button>
                    <button type="button" class="bs-sp-pos-btn" data-bs-floatpos="right">
                      <span class="bs-sp-pos-thumb"><span class="bs-sp-pos-dot rm"></span></span>
                      <span>우측 중앙 (기본)</span>
                      <span class="bs-sp-radio"></span>
                    </button>
                    <button type="button" class="bs-sp-pos-btn" data-bs-floatpos="bottom">
                      <span class="bs-sp-pos-thumb"><span class="bs-sp-pos-dot bc"></span></span>
                      <span>하단 (입력창 위)</span>
                      <span class="bs-sp-radio"></span>
                    </button>
                  </div>
                </div>
                </div>
              </section>
            </div>

            <!-- TAB 3: 책갈피 확인 -->
            <div class="bs-panel" id="panel-bookmarks"${activeTab !== 'bookmarks' ? ' hidden' : ''}>
              <section class="bs-sp-section">
                <h2 class="bs-sp-sec-head">저장된 책갈피 <span class="bs-sp-badge muted" id="bs-bm-count-badge">${initBmCount}개</span></h2>
                <div class="bs-sp-inset bs-bm-overview" id="bs-bm-overview" data-orn="svg">
                  <div class="bs-sp-row">
                    <div class="bs-sp-row-text">
                      <span class="bs-sp-row-title">캐릭터 · 채팅 세션별 통합 목록</span>
                      <span class="bs-sp-row-desc">책갈피를 누르면 해당 턴으로 바로 이동합니다. (다른 캐릭터의 책갈피는 좌측 목록 클릭 시 자동 이동)</span>
                    </div>
                    <div class="bs-sp-row-ctrl">
                      <button type="button" class="bs-sp-outline-btn" id="bs-bm-reload">목록 새로고침 ↻</button>
                      <button type="button" class="bs-sp-outline-btn danger" id="bs-bm-clear-all">전체 삭제</button>
                    </div>
                  </div>
                  <input type="search" class="bs-input" id="bs-bm-search" placeholder="캐릭터 봇 또는 채팅 세션 이름으로 검색..." autocomplete="off" />
                  <div class="bs-bm-summary" id="bs-bm-summary"></div>
                  <div class="bs-bm-groups" id="bs-bm-list"></div>
                </div>
              </section>
            </div>

            <!-- TAB 4: 적용 확인 -->
            <div class="bs-panel" id="panel-diff"${activeTab !== 'diff' ? ' hidden' : ''}>
              <section class="bs-sp-section">
                <h2 class="bs-sp-sec-head">변경 전·후 설정 비교 (DiffChecker) <span class="bs-sp-badge muted" id="bs-diff-badge">확인 중</span></h2>
                <div class="bs-sp-inset">
                  <div class="bs-sp-row">
                    <div class="bs-sp-row-text">
                      <span class="bs-sp-row-desc">이 탭을 열었을 때만 메모리 스냅샷으로 비교합니다(추가 DB 읽기 0회).</span>
                    </div>
                    <div class="bs-sp-row-ctrl">
                      <button type="button" class="bs-sp-outline-btn" id="bs-diff-only-changed">변경 항목만 보기</button>
                      <button type="button" class="bs-sp-outline-btn" id="bs-refresh-diff">상태 다시 확인 ↻</button>
                    </div>
                  </div>
                  <table class="bs-diff-tbl">
                    <thead><tr><th>설정 항목</th><th>현재 적용됨</th><th>변경 예정</th></tr></thead>
                    <tbody id="bs-diff-tbody"></tbody>
                  </table>
                </div>
              </section>

              <section class="bs-sp-section">
                <h2 class="bs-sp-sec-head">DB 반영 예상 Diff · 창냄(CNUI) 방화벽</h2>
                <div class="bs-sp-inset">
                  <div class="bs-diff-grid" id="bs-diff-db-grid"></div>
                  <div class="bs-sp-row-title" style="font-size:13px;">CSS 포함 모듈 변화</div>
                  <div class="bs-chips" id="bs-diff-chips"></div>
                  <details class="bs-details" id="bs-diff-details">
                    <summary>마커 경계 · @import · 예상 CSS 요약 보기</summary>
                    <pre class="bs-log-box" id="bs-diff-pre"></pre>
                  </details>
                </div>
              </section>

              <section class="bs-sp-section">
                <h2 class="bs-sp-sec-head">설정 백업 · 이관 (JSON 내보내기 / 불러오기)</h2>
                <div class="bs-sp-inset">
                  <div class="bs-sp-row">
                    <div class="bs-sp-row-text">
                      <span class="bs-sp-row-title">PC ↔ 모바일 맞춤 설정 간편 이관</span>
                      <span class="bs-sp-row-desc">서체·조판·너비·사이드바·버튼 위치 설정을 JSON으로 복사해 다른 기기나 형제 테마에 바로 불러옵니다. (불러오기 후 하단 [변경 적용]으로 확정, DB/IPC 0회)</span>
                    </div>
                    <div class="bs-sp-row-ctrl">
                      <button type="button" class="bs-sp-outline-btn" id="bs-cfg-export">현재 설정 JSON 복사</button>
                      <button type="button" class="bs-sp-outline-btn" id="bs-cfg-import">JSON에서 불러오기</button>
                    </div>
                  </div>
                  <textarea id="bs-cfg-json" class="bs-log-box" rows="4" spellcheck="false" style="resize:vertical;min-height:84px;" placeholder="내보낸 설정 JSON을 여기에 붙여넣은 뒤 [JSON에서 불러오기]를 누르세요."></textarea>
                </div>
              </section>

              <section class="bs-sp-section">
                <h2 class="bs-sp-sec-head">실행 환경 및 작업 기록</h2>
                <div class="bs-sp-inset">
                  <div class="bs-notice-warn">공식 RisuAI와 PocketRisu만 공식 지원합니다. 그 외 비공식 RisuAI 포크는 지원하지 않습니다.</div>
                  <div class="bs-sp-row">
                    <div class="bs-sp-row-text">
                      <span class="bs-sp-row-title">실행 중인 앱</span>
                      <span class="bs-sp-row-desc">PocketRisu 내장 버튼 제어 및 DB 쓰기 방식을 자동 감지하거나 수동 지정합니다.</span>
                    </div>
                    <div class="bs-sp-row-ctrl">
                      <select class="bs-sp-select" id="bs-host-mode" aria-label="실행 중인 앱">
                        <option value="auto">자동 감지 (추천)</option>
                        <option value="risuai">공식 RisuAI</option>
                        <option value="pocketrisu">PocketRisu</option>
                      </select>
                    </div>
                  </div>
                  <pre class="bs-log-box" id="bs-log">옵션을 자유롭게 고른 뒤 하단 [변경 적용] 또는 [✦ 설치 / 업데이트]를 눌러 주세요.</pre>
                </div>
              </section>
            </div>
          </div>
        </div>

        <!-- 2-Step Quick Install Wizard Submodal (RisuPotify Onboarding Style) -->
        <div class="bs-submodal-backdrop" id="bs-wizard-view" role="dialog" aria-modal="true" hidden>
          <div class="bs-submodal">
            <div class="bs-submodal-head">
              <h3>✦ ${PRESET.titleKo} 간편 시작</h3>
              <button type="button" class="bs-sp-outline-btn sm" id="bs-wiz-to-full">전체 설정으로 ✕</button>
            </div>
            <div class="bs-submodal-body" id="bs-wiz-body">
              <div class="bs-steps">
                <div class="bs-step active" id="wiz-ind-1">1. 취향 고르기</div>
                <div class="bs-step" id="wiz-ind-2">2. 확인 및 설치</div>
              </div>

              <div id="wiz-step-1" style="display:flex;flex-direction:column;gap:14px;">
                <div class="bs-sp-inset">
                  ${buildPreviewCardHtml('pv-wiz')}
                </div>
                <div class="bs-sp-group">
                  ${buildCoreSelectRowsHtml('wiz-sel')}
                </div>
                <div class="bs-font-guide" id="wiz-font-guide-slot" hidden></div>
                <div class="bs-guide">
                  나머지 옵션(상시 플로팅 내비게이터 · 프로필 자동 액자 · 턴/책갈피 · 삽화 뒤 대사 보정)은 최적 기본값으로 자동 적용되며, 창냄(CNUI)과 기존 커스텀 CSS는 방화벽으로 안전하게 보존됩니다.
                </div>
              </div>

              <div id="wiz-step-2" style="display:flex;flex-direction:column;gap:14px;" hidden>
                <div class="bs-sp-inset">
                  <div class="bs-sp-row-text">
                    <span class="bs-sp-row-title">선택한 취향으로 바로 설치합니다</span>
                    <span class="bs-sp-row-desc">아래 설정으로 ${PRESET.titleKo} v${VERSION}을(를) 설치합니다. 설치 후에도 [테마 설정]·[성능 설정] 탭에서 언제든 자유롭게 바꿀 수 있습니다.</span>
                  </div>
                  <div class="bs-wiz-summary">
                    <div class="bs-wiz-sum-item"><span>카드 장식 스타일</span><strong id="wiz-sum-orn">-</strong></div>
                    <div class="bs-wiz-sum-item"><span>한글 줄바꿈 방식</span><strong id="wiz-sum-wb">-</strong></div>
                    <div class="bs-wiz-sum-item"><span>서체 조합</span><strong id="wiz-sum-font">-</strong></div>
                  </div>
                  <div class="bs-notice-warn" id="wiz-step2-font-note" hidden></div>
                  <div class="bs-guide">
                    기본 적용 항목: 상시 플로팅 내비게이터 · 프로필 자동 액자 · 턴 표기/3색 책갈피 · 삽화 뒤 대사 보정 · 창냄(CNUI) 보존
                  </div>
                  <div class="bs-row" style="padding-top:4px;">
                    <span class="bs-brand-pill"><img class="bs-brand-mark" src="${BRAND_LOGO_DATA_URI}" width="18" height="18" alt="MiroseV" />v${VERSION} · by MiroseV · 공식 RisuAI / PocketRisu 전용</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="bs-submodal-foot">
              <div class="bs-row-between" id="wiz-foot-1" style="width:100%;">
                <button type="button" class="bs-btn ghost" id="bs-wiz-to-full-b">전체 설정으로 전환</button>
                <button type="button" class="bs-btn primary" id="bs-wiz-next">다음 단계로 →</button>
              </div>
              <div class="bs-row-between" id="wiz-foot-2" style="width:100%;" hidden>
                <button type="button" class="bs-btn ghost" id="bs-wiz-prev">← 이전 단계</button>
                <button type="button" class="bs-btn primary" id="bs-wiz-install">✦ 설치 / 업데이트</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Track B Floating Pending Bar (RisuPotify 1:1 style) -->
        <div id="bs-pending-bar" class="bs-pending-bar" role="region" aria-label="변경 대기 설정">
          <span id="bs-pending-summary" class="bs-pending-summary"></span>
          <div class="bs-pending-actions">
            <button type="button" class="bs-sp-outline-btn" id="bs-revert">변경 취소</button>
            <button type="button" class="bs-btn primary" id="bs-apply-all">변경 적용</button>
          </div>
        </div>

        <!-- Floating Auto-Dismiss Toast (RisuPotify 1:1 style) -->
        <div id="bs-floating-toast" class="bs-floating-toast" role="status" aria-live="polite"></div>

        <!-- Version Changelog Submodal (v1.1.1 -> v2.0.0, NO backdrop-filter) -->
        <div class="bs-submodal-backdrop" id="bs-changelog-modal" role="dialog" aria-modal="true" aria-labelledby="bs-changelog-title" hidden>
          <div class="bs-submodal" tabindex="-1">
            <div class="bs-submodal-head">
              <div>
                <h3 id="bs-changelog-title">${escapeHtml(PRESET.titleKo)} v${VERSION} · 버전별 변경 사항</h3>
                <div class="bs-sp-row-desc" style="margin-top:3px;">v1.1.1 → v${VERSION} 누적 업데이트 요약 · by MiroseV</div>
              </div>
              <button type="button" class="bs-sp-outline-btn sm" id="bs-changelog-close-top">닫기 ✕</button>
            </div>
            <div class="bs-submodal-body">
              <ul class="bs-changelog-list">
                <li class="bs-changelog-item latest">
                  <strong>v2.4.2 (최신) — PocketRisu v1.20.0 (upstream v2026.12.242 동기화) 사이드바·오버레이 완벽 대응</strong>
                  PocketRisu v1.20.0의 신규 <code>.sidebar-layout-slot</code> 및 모바일 좌측 레일 접기(<code>.sidebar-rail-collapsed</code>) 구조에서 다단 사이드바(2·3열)가 접힘 폭(<code>0rem</code>)을 덮어쓰던 현상과 <code>[채팅 | 캐릭터]</code> 탭 바 스타일 풀림을 해결했습니다. 또한 햄버거 메뉴 오픈 시 캐릭터 매니저·접기 버튼까지 강조되던 선택자 오매칭을 교정하고, 캐릭터 매니저(<code>z-40</code>)·북마크 목록(<code>z-30</code>) 오버레이 열림 시 플로팅 내비게이터 자동 숨김(추가 IPC 0회) 및 자동 제안 버튼 한글 줄바꿈 보정을 적용했습니다.
                </li>
                <li class="bs-changelog-item">
                  <strong>v2.4.1 — PocketRisu · RisuAI 첫 인사말(퍼메) 및 단문 카드 너비 찌그러짐 버그 수정</strong>
                  <code>Chat.svelte</code>의 <code>.risu-chat &gt; div</code>(<code>flexium items-start</code>) 내부 <code>customHTML</code> 익명 래퍼(<code>.risu-chat &gt; div &gt; div</code>)가 <code>width: auto</code> 플렉스 아이템으로 축소되면서 일부 봇의 첫 인사말(퍼메)이나 짧은 메시지 카드가 840px(또는 설정 폭)보다 좁게 찌그러지던 Flexbox 충돌을 수정했습니다. 채팅 영역(<code>.default-chat-screen</code>)에 한정해 폭을 100%·세로 중앙 정렬로 고정하고 모바일 여백을 보정하여 채팅 목록(<code>.setting-area</code>) 간섭 없이 모든 봇의 퍼메·대화창 너비(840px / 87% / 95%)를 안정적으로 펼칩니다.
                </li>
                <li class="bs-changelog-item">
                  <strong>v2.4.0 — RisuAI 2026.12 대규모 업데이트(사이드바 · 메시지 버튼 · 온보딩 · 컨트롤) 전면 대응</strong>
                  RisuAI 신규 사이드바 슬롯(<code>.sidebar-layout-slot</code>) 구조에서 다단(2·3열) 사이드바 사용 시 우측 패널이 잘리던 현상을 해결하고 폴더 설정 모달·배경 이미지를 호환했습니다. 또한 신규 [메시지 버튼] 배치 커스텀(다중 툴바 줄바꿈·단축키 숨김 노드·동적 리롤·북마크/번역 활성 표시)과 토큰 제한 <code>잘림</code> 경고 배지, <code>--risu-radius-scale</code> 슬라이더·입력창, 커스텀 온보딩 플로팅 버튼·전체화면 모달, 자동 제안 바 가독성을 완벽히 지원합니다. (PocketRisu 하위 호환 100% 유지)
                </li>
                <li class="bs-changelog-item">
                  <strong>v2.3.1 — PocketRisu 캐릭터 메시지 편집 시 스크롤 튐·편집창 축소 버그 수정</strong>
                  <code>textarea.message-edit-area</code>에 걸려 있던 <code>height:auto !important</code>·<code>overflow:visible !important</code> 충돌을 제거해 PocketRisu <code>TextAreaResizable</code> 자동 높이 확장과 <code>flex-col-reverse</code> 스크롤 위치를 정상 복원했으며, 3중 중첩 스와이프 카운터(<code>1/1</code>, <code>3/3</code>, <code>9/9</code>) 알약 배지 셀렉터를 보정했습니다.
                </li>
                <li class="bs-changelog-item">
                  <strong>v2.3.0 — 버튼 바 전면 폴리싱 · 마크다운 4종 · 유저 카드 구분 · JSON 설정 이관</strong>
                  장미서재(앤티크 골드·보태니컬 서피스·장미 눌림)·백합정원(크림 버튼·브론즈 헤어라인·세이지 호버) 전용 토큰으로 상·하단 버튼 바를 폴리싱하고, [리본 띠형/미니멀 플랫형] 2종 스타일·본문 폭 자동 정렬·PC 호버 은은함 토글·스와이프 알약 배지를 추가했습니다. 또한 본문 마크다운 4종(인용문·<code>✦</code> 구분선·코드·목록) O(1) 스타일링, 유저 카드 은은한 톤 구분, [적용 확인] 탭의 JSON 설정 내보내기/불러오기를 반영했습니다.
                </li>
                <li class="bs-changelog-item">
                  <strong>v2.2.0 — 메시지 버튼 위치(텍스트 상단/하단) 설정 추가</strong>
                  장미서재·백합정원 공통으로 수정·리롤·복사·생성 정보 버튼 바(<code>.control-bar</code>)를 기본 하단에서 텍스트 본문 상단(헤더 바로 아래)으로 올릴 수 있는 [메시지 버튼 위치] 옵션을 추가하고 상단 실시간 미리보기에 반영했습니다. Zero-Lag 순수 조건부 CSS(기본값 +0 byte, 런타임 IPC +0)로 <code>guiHTML</code> 변경 및 시뮬레이터 모달 간섭 없이 즉시 적용됩니다.
                </li>
                <li class="bs-changelog-item">
                  <strong>v2.1.1 — 빈 채팅 폴더 첫 채팅 드롭 불가 버그 수정</strong>
                  장미서재·백합정원 공통으로 채팅 목록 사이드바(<code>.setting-area</code>)의 빈 폴더에 첫 번째 채팅을 드래그 앤 드롭할 수 없던 CSS 간섭(<code>padding:0</code> · <code>overflow:clip</code> · <code>.no-sort</code> 포인터 차단)을 Zero-Lag 순수 CSS로 수정했습니다.
                </li>
                <li class="bs-changelog-item">
                  <strong>v2.1.0 — 다단 확장 캐릭터 사이드바 옵션 추가</strong>
                  장미서재·백합정원 공통으로 좌측 캐릭터·폴더 사이드바를 넓혀 한눈에 보는 [캐릭터 사이드바 배치] 옵션(기본 1열 · 다단 2열 · PC 3열/모바일 2열 다단 확장)을 추가했습니다. Zero-Lag O(1) <code>.rs-sidebar</code> 스코핑으로 상태창·햄버거 플러그인 아이콘 충돌 없이 열린 폴더 가로 정렬·드래그 이동·밀랍 인장을 완벽히 호환합니다.
                </li>
                <li class="bs-changelog-item">
                  <strong>v2.0.1 — 대화창 너비 3단계 조절 추가</strong>
                  장미서재·백합정원 공통으로 채팅 카드와 하단 입력창의 전체 가로 폭을 3단계(현재 너비 840px · 중간 너비 87% · RisuAI/PocketRisu 기본 너비에 근접한 95%)로 조절하는 [대화창 너비] 설정을 추가하고 상단 실시간 미리보기에 반영했습니다.
                </li>
                <li class="bs-changelog-item">
                  <strong>v2.0.0 — 서체 17종 · 조판 커스텀 9종 · 상단 고정 미리보기</strong>
                  본문·제목·UI 서체 17종(웹폰트 12종 조건부 로딩 + PC 설치 전용 5종 다운로드 링크 안내), 조판 커스텀 9종(글자 크기·굵기·행간·자간·문단 간격·가로 폭·정렬·대사 말풍선 4종·장식 강도) + 어절/글자 줄바꿈 명확화, 상단 고정 실시간 카드 미리보기, 버전별 변경 사항 안내 모달 추가.
                </li>
                <li class="bs-changelog-item">
                  <strong>v1.4.0 — 설정창 UI/UX · 팔레트 통합</strong>
                  형제 플러그인 RisuPotify 설정창 UI/UX·팔레트 통합, 4탭 구조, 하단 변경 대기 일괄 적용 바 도입.
                </li>
                <li class="bs-changelog-item">
                  <strong>v1.3.7 — 대형 상태창 봇 전환 렉 해소 · 자동 업데이트</strong>
                  시뮬레이터·대형 상태창 봇 전환 렉 해소(직계 구조 선택자, 0ms CSS 프리폴드, Fold-First 병렬 처리), MiroseV 브랜딩 &amp; 네이티브 자동 업데이트(<code>dist/briarstudy.js</code>, <code>dist/lilygarden.js</code>), GNU AGPL-3.0 전환.
                </li>
                <li class="bs-changelog-item">
                  <strong>v1.2.7 ~ v1.3.6 — 플로팅 네비게이터 · 3색 꽃 책갈피 · 마법사</strong>
                  PocketRisu 내장 네비게이터 통합 플로팅 바, 2단계 간편 마법사 &amp; 로컬 미리보기, 턴 표기(n / m) &amp; 테마별 3색 꽃 책갈피(장미/백합 SVG·PNG 동기화), 책갈피 확인 캐릭터·세션 2단 그룹 탭 &amp; 즉시 이동, 좌측·채팅바 햄버거 1클릭 책갈피 바로가기.
                </li>
                <li class="bs-changelog-item">
                  <strong>v1.1.3 ~ v1.1.4 — 백합 정원 출시 · 방화벽 · 자동 액자</strong>
                  백합 정원(LilyGarden) 단독 테마 출시(세이지 프레임 + 아이보리 편지지 + 백합 4종 SVG/PNG + 어두운 상태창 보호), 장미서재↔백합정원 상호 배타 전환·충돌 보호, 창냄(CNUI) 방화벽 &amp; 1클릭 자가복구, 프로필 자동 비율 액자 5종, 상태창·삽화 뒤 대사 마크다운 자동 보정(DB 쓰기 0회).
                </li>
              </ul>
              <div class="bs-guide">서체·조판·대사 스타일 변경은 상단 <b>테마 설정</b> 탭에서 실시간 카드 미리보기를 보며 고른 뒤, 하단 <b>[변경 적용]</b> 버튼을 누르면 1회 일괄 저장됩니다.</div>
            </div>
            <div class="bs-submodal-foot">
              <span class="bs-sp-row-desc">이 버전에서는 다시 자동으로 뜨지 않습니다. (설치 및 관리 → [변경 사항]으로 언제든 다시 열기)</span>
              <button type="button" class="bs-btn primary" id="bs-changelog-confirm">확인했습니다 ✓</button>
            </div>
          </div>
        </div>

        <!-- Post-Apply F5 Guidance Submodal (RisuPotify .bs-submodal style) -->
        <div class="bs-submodal-backdrop" id="bs-reload-modal" role="dialog" aria-modal="true" hidden>
          <div class="bs-submodal sm">
            <div class="bs-submodal-head">
              <h3 id="bs-rm-title">✦ 적용이 완료되었습니다</h3>
            </div>
            <div class="bs-submodal-body">
              <p id="bs-rm-desc" style="margin:0;font-size:13.5px;line-height:1.6;color:var(--bs-text);">변경된 테마와 스타일을 화면에 완전히 반영하려면 키보드 F5 또는 브라우저 새로고침 버튼을 눌러 주세요.</p>
              <div class="bs-guide" id="bs-rm-note" style="white-space:pre-line;" hidden></div>
            </div>
            <div class="bs-submodal-foot" style="justify-content:flex-end;">
              <button type="button" class="bs-btn primary" id="bs-rm-later">확인</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const $ = (id) => document.getElementById(id);

    const setBanner = (type, message, { toast = true, updateLog = true } = {}) => {
      const text = String(message || '');
      if (updateLog && $('bs-log') && text) $('bs-log').textContent = text;
      const el = $('bs-settings-banner');
      const toastEl = $('bs-floating-toast');
      if (toastHideTimer) { clearTimeout(toastHideTimer); toastHideTimer = null; }
      if (!text) {
        if (el) { el.className = 'bs-banner'; el.textContent = ''; }
        if (toastEl) { toastEl.className = 'bs-floating-toast'; toastEl.textContent = ''; }
        return;
      }
      const cls = type || 'ok';
      const firstLine = text.split('\n')[0];
      if (el) {
        el.className = `bs-banner show ${cls}`;
        el.textContent = firstLine;
      }
      if (toast && toastEl) {
        toastEl.className = `bs-floating-toast show ${cls}`;
        toastEl.textContent = firstLine;
        toastHideTimer = setTimeout(() => {
          toastHideTimer = null;
          if (toastEl) toastEl.className = 'bs-floating-toast';
        }, 3600);
      }
    };

    const setLog = (txt, showToast = false, type = 'ok') => {
      if ($('bs-log')) $('bs-log').textContent = txt;
      if (showToast) setBanner(type, txt, { toast: true, updateLog: false });
    };

    const openReloadModal = (title, desc, note = '') => {
      $('bs-rm-title').textContent = title;
      $('bs-rm-desc').textContent = desc;
      $('bs-rm-note').textContent = note;
      $('bs-rm-note').hidden = !note;
      $('bs-reload-modal').hidden = false;
    };

    // On-demand single-injection webfont loader for preview ONLY (never downloads unselected or local-only fonts)
    const ensurePreviewFont = (fontKey) => {
      if (draft.lite.systemFont || !fontKey || fontKey === 'same' || loadedPreviewFonts.has(fontKey)) return;
      const meta = FONT_CATALOG[fontKey];
      if (!meta || meta.type !== 'webfont' || !meta.css) return;
      loadedPreviewFonts.add(fontKey);
      const st = document.createElement('style');
      st.setAttribute('data-pv-font', fontKey);
      st.textContent = meta.css;
      document.head.appendChild(st);
    };

    const resolvePreviewFontStack = (key, fallbackStack) => {
      if (draft.lite.systemFont) {
        return '"AppleMyungjo","Apple 명조","HCR Batang","Batang","Noto Serif KR",serif';
      }
      const meta = FONT_CATALOG[key];
      return (meta && meta.stack) || fallbackStack;
    };

    const syncVisiblePreview = () => {
      let idPrefix = '';
      if (uiMode === 'wizard' && wizStep === 1) idPrefix = 'pv-wiz';
      else if (uiMode === 'settings' && activeTab === 'theme' && !previewCollapsed) idPrefix = 'pv-theme';
      if (!idPrefix) return;

      const card = $(`${idPrefix}-card`);
      const cap = $(`${idPrefix}-cap`);
      if (!card) return;

      ensurePreviewFont(draft.bodyFont);
      ensurePreviewFont(draft.headingFont);
      ensurePreviewFont(draft.uiFont);

      const uiStack = resolvePreviewFontStack(draft.uiFont, FONT_STACK_PRETENDARD);
      const bodyStack = resolvePreviewFontStack(draft.bodyFont, FONT_STACK_RIDI);
      const headStack = draft.headingFont === 'same' ? uiStack : resolvePreviewFontStack(draft.headingFont, uiStack);

      card.dataset.orn = draft.ornamentStyle;
      card.dataset.wb = draft.wordBreak;
      card.dataset.dialogue = draft.dialogueStyle;
      card.dataset.portrait = uiMode === 'wizard' ? 'auto' : draft.portraitMode;
      card.dataset.ctrlPos = draft.controlBarPos;
      card.dataset.ctrlStyle = draft.controlBarStyle;
      card.dataset.ctrlDim = draft.controlBarAutoDim ? '1' : '0';
      card.dataset.liteFx = draft.lite.reduceEffects ? '1' : '0';
      card.dataset.liteHdr = draft.lite.compactHeader ? '1' : '0';
      card.dataset.turns = draft.showTurns ? '1' : '0';
      card.style.setProperty('--pv-wb', draft.wordBreak);
      card.style.setProperty('--pv-font-ui', uiStack);
      card.style.setProperty('--pv-font-body', bodyStack);
      card.style.setProperty('--pv-font-head', headStack);
      card.style.setProperty('--pv-fs', draft.fontSize === 'small' ? '12.5px' : draft.fontSize === 'large' ? '15px' : '13.5px');
      card.style.setProperty('--pv-fw', draft.fontWeight === 'light' ? '300' : draft.fontWeight === 'bold' ? '600' : '400');
      card.style.setProperty('--pv-lh', draft.lineHeight === 'compact' ? '1.52' : draft.lineHeight === 'relaxed' ? '1.98' : '1.72');
      card.style.setProperty('--pv-ls', draft.letterSpacing === 'tight' ? '-0.025em' : draft.letterSpacing === 'wide' ? '0.03em' : '0');
      card.style.setProperty('--pv-pgap', draft.paraGap === 'compact' ? '6px' : draft.paraGap === 'wide' ? '16px' : '10px');
      card.style.setProperty('--pv-card-w', draft.chatWidth === 'wide' ? '98%' : draft.chatWidth === 'medium' ? '87%' : '72%');
      card.style.setProperty('--pv-measure', draft.measure === 'narrow' ? '82%' : (draft.measure === 'wide' || draft.chatWidth !== 'compact') ? '100%' : '94%');
      card.style.setProperty('--pv-align', draft.textAlign === 'left' ? 'start' : 'justify');
      card.style.setProperty('--pv-orn-op', draft.ornamentIntensity === 'subtle' ? '0.45' : '0.92');
      card.style.setProperty('--pv-orn-sc', draft.ornamentIntensity === 'subtle' ? '0.85' : draft.ornamentIntensity === 'strong' ? '1.16' : '1');

      if (cap) {
        const fontLabel = draft.lite.systemFont
          ? '시스템 기본 폰트'
          : `${getFontLabel(draft.bodyFont)} / 제목: ${getFontLabel(draft.headingFont)} / UI: ${getFontLabel(draft.uiFont)}`;
        const sbNote = draft.sidebarLayout === 'wide' ? ' · 사이드바 3열 확장' : draft.sidebarLayout === 'grid2' ? ' · 사이드바 2열 확장' : '';
        const ctrlNote = (draft.controlBarPos === 'top' ? ' · 버튼 상단' : '') + (draft.controlBarStyle === 'minimal' ? ' · 미니멀 바' : '');
        cap.textContent = `${LABEL_ORNAMENT[draft.ornamentStyle]} · ${LABEL_CHATWIDTH[draft.chatWidth]}${sbNote}${ctrlNote} · ${LABEL_DIALOGUE[draft.dialogueStyle]} · ${draft.wordBreak === 'normal' ? '글자 단위 끊기' : '어절 단위 끊기'} · ${fontLabel}`;
      }
    };

    const renderFontGuideSlot = () => {
      const slots = [$('bs-font-guide-slot'), $('wiz-font-guide-slot')].filter(Boolean);
      const step2Note = $('wiz-step2-font-note');
      const used = getUsedFontKeys(draft);
      const localMetas = used.map((k) => FONT_CATALOG[k]).filter((m) => m && m.type === 'local');
      const webNotes = used.map((k) => FONT_CATALOG[k]).filter((m) => m && m.type === 'webfont' && m.note);
      if (step2Note) {
        if (localMetas.length && !draft.lite.systemFont) {
          const names = localMetas.map((m) => m.label.replace(' (PC 설치)', '')).join(', ');
          step2Note.textContent = `⚠ PC 설치 전용 서체(${names})가 선택되었습니다. 설치 후 PC에 폰트가 없으면 기본 대체 서체로 보입니다. (이전 단계 또는 [테마 설정]에서 다운로드 링크 확인)`;
          step2Note.hidden = false;
        } else {
          step2Note.textContent = '';
          step2Note.hidden = true;
        }
      }
      if (!localMetas.length && !webNotes.length) {
        for (const slot of slots) {
          slot.hidden = true;
          slot.innerHTML = '';
        }
        return;
      }
      const blocks = [];
      if (localMetas.length) {
        const itemsHtml = localMetas.map(buildFontDownloadItemHtml).join('');
        blocks.push(
          `<div class="bs-notice-warn">` +
            `<strong>⚠ 로컬 설치 전용 서체 안내 (PC 전용 · 모바일 미지원)</strong><br>` +
            `선택하신 서체는 라이선스상 웹폰트 탑재·재배포가 불가하여 PC에 직접 설치해야 적용됩니다. 다운로드한 .ttf/.otf 파일을 PC에 설치한 뒤 브라우저를 새로고침(F5)하면 적용됩니다. 모바일(iOS/Android) 및 미설치 기기에서는 기본 대체 서체로 표시됩니다.` +
          `</div>` + itemsHtml
        );
      }
      for (const m of webNotes) {
        blocks.push(`<div class="bs-guide">${escapeHtml(m.note)}</div>`);
      }
      const html = blocks.join('');
      for (const slot of slots) {
        slot.innerHTML = html;
        slot.hidden = false;
      }
    };

    const describeCssModules = (cfg) => {
      const mods = ['공통 골격'];
      mods.push(cfg.ornamentStyle === 'png' ? '고화질 PNG 장식' : cfg.ornamentStyle === 'none' ? '장식 숨김' : '기본 SVG 장식');
      if (cfg.ornamentStyle !== 'none' && cfg.ornamentIntensity !== 'normal') mods.push(`장식:${LABEL_ORNINTENSITY[cfg.ornamentIntensity]}`);
      if (cfg.dialogueStyle !== 'card') mods.push(`대사:${LABEL_DIALOGUE[cfg.dialogueStyle]}`);
      if (cfg.lite?.systemFont) {
        mods.push('시스템 폰트 (웹폰트 생략)');
      } else {
        mods.push(`본문:${getFontLabel(cfg.bodyFont)}`);
        if (cfg.headingFont !== 'same') mods.push(`제목:${getFontLabel(cfg.headingFont)}`);
        if (cfg.uiFont !== 'pretendard') mods.push(`UI:${getFontLabel(cfg.uiFont)}`);
      }
      if (cfg.fontSize !== 'medium') mods.push(`크기:${LABEL_FONTSIZE[cfg.fontSize]}`);
      if (cfg.fontWeight !== 'regular') mods.push(`굵기:${LABEL_FONTWEIGHT[cfg.fontWeight]}`);
      if (cfg.lineHeight !== 'normal') mods.push(`행간:${LABEL_LINEHEIGHT[cfg.lineHeight]}`);
      if (cfg.letterSpacing !== 'normal') mods.push(`자간:${LABEL_LETTERSPACING[cfg.letterSpacing]}`);
      if (cfg.paraGap !== 'normal') mods.push(`문단:${LABEL_PARAGAP[cfg.paraGap]}`);
      if (cfg.measure !== 'normal') mods.push(`가로폭:${LABEL_MEASURE[cfg.measure]}`);
      if (cfg.chatWidth !== 'compact') mods.push(`대화창:${LABEL_CHATWIDTH[cfg.chatWidth]}`);
      if (cfg.sidebarLayout !== 'default') mods.push(`사이드바:${LABEL_SIDEBAR[cfg.sidebarLayout]}`);
      if (cfg.controlBarPos === 'top') mods.push('메시지 버튼:상단');
      if (cfg.controlBarStyle === 'minimal') mods.push('버튼 바:미니멀');
      if (cfg.controlBarAutoDim) mods.push('버튼 바:PC 호버 은은함');
      mods.push(cfg.textAlign === 'left' ? '왼쪽 정렬' : '양쪽 정렬');
      mods.push(cfg.wordBreak === 'normal' ? '글자 단위 끊기' : '어절 단위 끊기');
      if (cfg.lite?.reduceEffects) mods.push('Lite 그림자·애니 생략');
      if (cfg.lite?.compactHeader) mods.push('Lite 컴팩트 헤더');
      return mods;
    };

    // On-demand DiffChecker (ONLY runs when activeTab === 'diff', 0 extra DB calls!)
    const renderDiffPanel = () => {
      if (uiMode !== 'settings' || activeTab !== 'diff') return;
      const rows = [
        ['카드 장식 스타일', LABEL_ORNAMENT[config.ornamentStyle], LABEL_ORNAMENT[draft.ornamentStyle]],
        ['장식 강도', LABEL_ORNINTENSITY[config.ornamentIntensity], LABEL_ORNINTENSITY[draft.ornamentIntensity]],
        ['대사 말풍선 스타일', LABEL_DIALOGUE[config.dialogueStyle], LABEL_DIALOGUE[draft.dialogueStyle]],
        ['한글 줄바꿈 방식', LABEL_WORDBREAK[config.wordBreak], LABEL_WORDBREAK[draft.wordBreak]],
        ['본문 서체', getFontLabel(config.bodyFont), getFontLabel(draft.bodyFont)],
        ['제목 · 이름표 서체', getFontLabel(config.headingFont), getFontLabel(draft.headingFont)],
        ['UI · 메뉴 서체', getFontLabel(config.uiFont), getFontLabel(draft.uiFont)],
        ['글자 크기', LABEL_FONTSIZE[config.fontSize], LABEL_FONTSIZE[draft.fontSize]],
        ['본문 굵기', LABEL_FONTWEIGHT[config.fontWeight], LABEL_FONTWEIGHT[draft.fontWeight]],
        ['행간', LABEL_LINEHEIGHT[config.lineHeight], LABEL_LINEHEIGHT[draft.lineHeight]],
        ['자간', LABEL_LETTERSPACING[config.letterSpacing], LABEL_LETTERSPACING[draft.letterSpacing]],
        ['문단 간격', LABEL_PARAGAP[config.paraGap], LABEL_PARAGAP[draft.paraGap]],
        ['본문 가로 폭', LABEL_MEASURE[config.measure], LABEL_MEASURE[draft.measure]],
        ['문단 정렬', LABEL_TEXTALIGN[config.textAlign], LABEL_TEXTALIGN[draft.textAlign]],
        ['프로필 자동 액자', LABEL_PORTRAIT[config.portraitMode], LABEL_PORTRAIT[draft.portraitMode]],
        ['대화창 너비', LABEL_CHATWIDTH[config.chatWidth], LABEL_CHATWIDTH[draft.chatWidth]],
        ['캐릭터 사이드바 배치', LABEL_SIDEBAR[config.sidebarLayout], LABEL_SIDEBAR[draft.sidebarLayout]],
        ['메시지 버튼 위치', LABEL_CTRLPOS[config.controlBarPos], LABEL_CTRLPOS[draft.controlBarPos]],
        ['메시지 버튼 바 스타일', LABEL_CTRLSTYLE[config.controlBarStyle], LABEL_CTRLSTYLE[draft.controlBarStyle]],
        ['PC 버튼 바 평소 은은하게', config.controlBarAutoDim ? '켜짐' : '꺼짐', draft.controlBarAutoDim ? '켜짐' : '꺼짐'],
        ['턴 표기 · 3색 책갈피', config.showTurns ? '켜짐' : '꺼짐', draft.showTurns ? '켜짐' : '꺼짐'],
        ['삽화 뒤 대사 보정', config.fixDivMarkdown ? '켜짐' : '꺼짐', draft.fixDivMarkdown ? '켜짐' : '꺼짐'],
        ['Lite 그림자·애니 경량화', config.lite.reduceEffects ? '켜짐' : '꺼짐', draft.lite.reduceEffects ? '켜짐' : '꺼짐'],
        ['Lite 컴팩트 헤더', config.lite.compactHeader ? '켜짐' : '꺼짐', draft.lite.compactHeader ? '켜짐' : '꺼짐'],
        ['Lite 시스템 폰트 우선', config.lite.systemFont ? '켜짐' : '꺼짐', draft.lite.systemFont ? '켜짐' : '꺼짐'],
        ['장기 채팅 가리기', config.chatFoldEnabled ? `켜짐 (최근 ${config.chatFoldCount}개)` : '꺼짐', draft.chatFoldEnabled ? `켜짐 (최근 ${draft.chatFoldCount}개)` : '꺼짐'],
        ['내비게이터', config.navMode === 'floating' ? `${LABEL_NAVMODE.floating} (${LABEL_FLOATPOS[config.floatPos]})` : LABEL_NAVMODE[config.navMode], draft.navMode === 'floating' ? `${LABEL_NAVMODE.floating} (${LABEL_FLOATPOS[draft.floatPos]})` : LABEL_NAVMODE[draft.navMode]],
        ['실행 중인 앱', LABEL_HOSTMODE[config.hostMode], LABEL_HOSTMODE[draft.hostMode]],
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
        trHtml.push('<tr><td colspan="3" style="text-align:center;color:var(--bs-text-sub);">변경 대기 중인 설정이 없습니다.</td></tr>');
      }
      $('bs-diff-tbody').innerHTML = trHtml.join('');
      const badge = $('bs-diff-badge');
      badge.textContent = changedCount > 0 ? `변경 ${changedCount}건 대기` : '현재 적용과 동일';
      badge.className = `bs-sp-badge ${changedCount > 0 ? 'warn' : 'muted'}`;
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

      const nextImports = nextCss.match(/^[ \t]*@import\s+[^;]+;/gm) || [];
      const curImports = curCss.match(/^[ \t]*@import\s+[^;]+;/gm) || [];
      const summaryLines = [
        `[마커 시작] ${CSS_BEGIN}`,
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

    const syncBookmarkTabLabel = () => {
      const n = countAllBookmarks();
      const tabBtn = $('bs-tab-bookmarks');
      if (tabBtn) tabBtn.textContent = `책갈피 확인${n ? ` (${n})` : ''}`;
      const badge = $('bs-bm-count-badge');
      if (badge) badge.textContent = `${n}개`;
    };

    // Zero-Lag On-Demand Bookmarks Overview (renders ONLY when 'bookmarks' tab is active, 0 host IPC!)
    const renderBookmarksPanel = () => {
      syncBookmarkTabLabel();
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
                  `<button type="button" class="bs-sp-outline-btn sm" data-bm-del-sess="${escapeHtml(s.key)}">세션 비우기</button>` +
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

    const syncPendingBar = () => {
      const bar = $('bs-pending-bar');
      if (!bar) return;
      const isWiz = uiMode === 'wizard';
      const { labels, cssChanged } = computeDraftDiff(config, draft);
      if (isWiz || labels.length === 0) {
        bar.className = 'bs-pending-bar';
        return;
      }
      const preview = labels.slice(0, 3).join(', ') + (labels.length > 3 ? ` 외 ${labels.length - 3}건` : '');
      const summaryEl = $('bs-pending-summary');
      if (summaryEl) {
        summaryEl.textContent = `변경 대기 ${labels.length}건 (${preview})${cssChanged ? ' · CSS 반영 포함' : ''}`;
      }
      bar.className = 'bs-pending-bar show';
    };

    // Track A pure memory UI sync (0 DB / 0 host IPC!)
    const syncDraftUI = () => {
      const isWiz = uiMode === 'wizard';
      $('bs-wizard-view').hidden = !isWiz;
      document.body.style.overflow = isWiz ? 'hidden' : '';

      const hdr = TAB_HEADER_COPY[activeTab] || TAB_HEADER_COPY.theme;
      if ($('bs-settings-title')) $('bs-settings-title').textContent = hdr.title;
      if ($('bs-settings-subtitle')) $('bs-settings-subtitle').textContent = hdr.subtitle;
      if ($('bs-settings-root')) $('bs-settings-root').setAttribute('data-bs-tab', activeTab);

      if (isWiz) {
        $('wiz-ind-1').className = `bs-step ${wizStep === 1 ? 'active' : 'done'}`;
        $('wiz-ind-2').className = `bs-step ${wizStep === 2 ? 'active' : ''}`;
        $('wiz-step-1').hidden = wizStep !== 1;
        $('wiz-step-2').hidden = wizStep !== 2;
        $('wiz-foot-1').hidden = wizStep !== 1;
        $('wiz-foot-2').hidden = wizStep !== 2;
        if (wizStep === 2) {
          $('wiz-sum-orn').textContent = LABEL_ORNAMENT[draft.ornamentStyle];
          $('wiz-sum-wb').textContent = LABEL_WORDBREAK[draft.wordBreak];
          $('wiz-sum-font').textContent = `${getFontLabel(draft.bodyFont)} / 제목: ${getFontLabel(draft.headingFont)}`;
        }
      }

      document.querySelectorAll('#bs-tabs-bar [data-tab]').forEach((t) => {
        t.classList.toggle('active', t.dataset.tab === activeTab);
      });
      ['theme', 'perf', 'bookmarks', 'diff'].forEach((id) => {
        const p = $('panel-' + id);
        if (p) p.hidden = id !== activeTab;
      });
      if ($('bs-sticky-preview')) $('bs-sticky-preview').hidden = activeTab !== 'theme';
      if ($('bs-sticky-pv-body')) $('bs-sticky-pv-body').hidden = previewCollapsed;
      if ($('bs-pv-toggle')) $('bs-pv-toggle').textContent = previewCollapsed ? '미리보기 펼치기 ▾' : '접기 ▴';

      // Sync shared 4 select controls across BOTH Wizard & Settings identically
      document.querySelectorAll('[data-bind-select="ornament"]').forEach((s) => { s.value = draft.ornamentStyle; });
      document.querySelectorAll('[data-bind-select="wordbreak"]').forEach((s) => { s.value = draft.wordBreak; });
      document.querySelectorAll('[data-bind-select="bodyfont"]').forEach((s) => { s.value = draft.bodyFont; });
      document.querySelectorAll('[data-bind-select="headingfont"]').forEach((s) => { s.value = draft.headingFont; });

      if ($('bs-font-sys-note')) $('bs-font-sys-note').hidden = !draft.lite.systemFont;
      if ($('bs-sel-uifont')) $('bs-sel-uifont').value = draft.uiFont;
      renderFontGuideSlot();
      if ($('row-orn-intensity')) $('row-orn-intensity').hidden = draft.ornamentStyle === 'none';
      if ($('bs-sel-orn-intensity')) $('bs-sel-orn-intensity').value = draft.ornamentIntensity;
      if ($('bs-sel-dialogue')) $('bs-sel-dialogue').value = draft.dialogueStyle;
      if ($('bs-sel-fontsize')) $('bs-sel-fontsize').value = draft.fontSize;
      if ($('bs-sel-fontweight')) $('bs-sel-fontweight').value = draft.fontWeight;
      if ($('bs-sel-lineheight')) $('bs-sel-lineheight').value = draft.lineHeight;
      if ($('bs-sel-letterspacing')) $('bs-sel-letterspacing').value = draft.letterSpacing;
      if ($('bs-sel-paragap')) $('bs-sel-paragap').value = draft.paraGap;
      if ($('bs-sel-measure')) $('bs-sel-measure').value = draft.measure;
      if ($('bs-sel-textalign')) $('bs-sel-textalign').value = draft.textAlign;
      if ($('bs-sel-portrait')) $('bs-sel-portrait').value = draft.portraitMode;
      if ($('bs-sel-chatwidth')) $('bs-sel-chatwidth').value = draft.chatWidth;
      if ($('bs-sel-sidebar')) $('bs-sel-sidebar').value = draft.sidebarLayout;
      if ($('bs-sel-ctrlpos')) $('bs-sel-ctrlpos').value = draft.controlBarPos;
      if ($('bs-sel-ctrlstyle')) $('bs-sel-ctrlstyle').value = draft.controlBarStyle;
      setSwitchState($('bs-ctrl-autodim'), draft.controlBarAutoDim);
      if ($('bs-sel-navmode')) $('bs-sel-navmode').value = draft.navMode;
      document.querySelectorAll('[data-bs-floatpos]').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-bs-floatpos') === draft.floatPos);
      });
      if ($('row-float-pos')) $('row-float-pos').hidden = draft.navMode !== 'floating';
      if ($('bs-host-mode')) $('bs-host-mode').value = draft.hostMode;

      setSwitchState($('bs-show-turns'), draft.showTurns);
      if ($('bs-bm-swatches')) $('bs-bm-swatches').dataset.orn = draft.ornamentStyle;
      setSwitchState($('bs-fix-div-md'), draft.fixDivMarkdown);
      setSwitchState($('bs-fold-enabled'), draft.chatFoldEnabled);
      if ($('bs-fold-count')) $('bs-fold-count').value = String(clampFoldCount(draft.chatFoldCount));
      setSwitchState($('bs-lite-effects'), draft.lite.reduceEffects);
      setSwitchState($('bs-lite-header'), draft.lite.compactHeader);
      setSwitchState($('bs-lite-font'), draft.lite.systemFont);

      const allLite = draft.lite.reduceEffects && draft.lite.compactHeader && draft.lite.systemFont;
      if ($('bs-lite-preset')) $('bs-lite-preset').textContent = allLite ? '추천 프리셋 해제' : '추천 프리셋 켜기';

      syncVisiblePreview();
      renderBookmarksPanel();
      renderDiffPanel();
      syncPendingBar();
    };

    const renderStatusFromDb = (db, keepLog = false) => {
      if (!db) return null;
      const s = inspectState(db, config);
      const badgeEl = $('st-overall-badge');
      const descEl = $('st-summary-desc');
      const cssTxt = s.cssBroken ? '복구 필요' : s.cssLatest ? `최신 v${VERSION}` : s.cssInstalled ? '업뎃 필요' : '미설치';
      const htmlTxt = s.htmlInstalled ? '적용됨' : '미적용';
      const hostTxt = s.themeActive ? getEffectiveHostLabel(config) : (s.theme || '기본');
      if (descEl) {
        descEl.textContent = `CSS ${cssTxt} · HTML ${htmlTxt} · 환경 ${hostTxt}`;
      }
      if (badgeEl) {
        if (s.statusKey === 'conflict') { badgeEl.className = 'bs-sp-badge danger'; badgeEl.textContent = '충돌 경고'; }
        else if (s.cssBroken) { badgeEl.className = 'bs-sp-badge danger'; badgeEl.textContent = '복구 필요'; }
        else if (s.fullyInstalled && s.cssLatest) { badgeEl.className = 'bs-sp-badge ok'; badgeEl.textContent = `최신 v${VERSION}`; }
        else if (s.cssInstalled || s.htmlInstalled) { badgeEl.className = 'bs-sp-badge warn'; badgeEl.textContent = s.fullyInstalled ? '업뎃 필요' : '일부 설치'; }
        else { badgeEl.className = 'bs-sp-badge muted'; badgeEl.textContent = '미설치'; }
      }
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
            ? `CSS 마커 손상이 감지되었습니다. [✦ 마커 복구]를 누르면 창냄·사용자 CSS를 보존한 채 자동 복구됩니다.${cnNote}`
            : s.fullyInstalled && s.cssLatest
              ? `${PRESET.titleKo} v${VERSION} 테마가 최신 상태로 적용되어 있습니다.${cnNote}`
              : `아직 설치되지 않았거나 업데이트가 필요합니다. [✦ 설치 / 업데이트]를 눌러 주세요.${cnNote}`
        );
      }
      renderDiffPanel();
      return s;
    };

    // Shared Track B install executor (used by both [✦ 설치 / 업데이트] and Wizard Step 2)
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
        setLog('권한 4종 확인 및 설치·저장 검증 중...', true, 'ok');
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
        const localFontNames = getSelectedLocalFontNames(config);
        if (localFontNames.length) notes.push(`※ 로컬 설치 전용 서체(${localFontNames.join(', ')})를 사용 중입니다. 아직 PC에 설치하지 않으셨다면 [테마 설정 → 서체 및 읽기 조판]의 다운로드 링크에서 설치 후 새로고침(F5)해 주세요.`);
        const extraNote = notes.join('\n');
        setLog(`설치 완료!${res.flushedLive ? ' (실시간 반영됨)' : ' 화면에 바로 보이지 않으면 새로고침(F5)을 눌러 주세요.'}${extraNote ? '\n' + extraNote : ''}`, true, 'ok');
        openReloadModal(
          `✦ ${PRESET.titleKo} v${VERSION} 설치 완료`,
          '테마 CSS·HTML·컬러스킴 저장이 완료되었습니다. 새 화면을 온전히 불러오려면 키보드 F5 또는 브라우저 새로고침 버튼을 눌러 주세요.',
          extraNote
        );
      } catch (e) {
        setLog('설치 실패: ' + (e?.message || String(e)), true, 'error');
      } finally {
        $('bs-install').disabled = false;
        if ($('bs-wiz-install')) $('bs-wiz-install').disabled = false;
      }
    };

    // Track A event bindings (100% in-memory, 0 DB / 0 host IPC!)
    if ($('bs-pv-toggle')) {
      $('bs-pv-toggle').onclick = () => { previewCollapsed = !previewCollapsed; syncDraftUI(); };
    }
    document.querySelectorAll('#bs-tabs-bar [data-tab]').forEach((t) => {
      t.onclick = () => { userTouchedUi = true; activeTab = t.dataset.tab; syncDraftUI(); };
    });
    document.querySelectorAll('[data-bind-select="ornament"]').forEach((s) => {
      s.onchange = (e) => { userTouchedUi = true; draft.ornamentStyle = e.target.value; syncDraftUI(); };
    });
    document.querySelectorAll('[data-bind-select="wordbreak"]').forEach((s) => {
      s.onchange = (e) => { userTouchedUi = true; draft.wordBreak = e.target.value; syncDraftUI(); };
    });
    document.querySelectorAll('[data-bind-select="bodyfont"]').forEach((s) => {
      s.onchange = (e) => { userTouchedUi = true; draft.bodyFont = e.target.value; syncDraftUI(); };
    });
    document.querySelectorAll('[data-bind-select="headingfont"]').forEach((s) => {
      s.onchange = (e) => { userTouchedUi = true; draft.headingFont = e.target.value; syncDraftUI(); };
    });
    $('bs-sel-uifont').onchange = (e) => { userTouchedUi = true; draft.uiFont = e.target.value; syncDraftUI(); };
    const bindFontLinkActions = (el) => {
      if (!el) return;
      el.onclick = async (e) => {
        const btn = e.target && e.target.closest ? e.target.closest('[data-font-open],[data-font-copy]') : null;
        if (!btn) return;
        const openKey = btn.getAttribute('data-font-open');
        const copyKey = btn.getAttribute('data-font-copy');
        const key = openKey || copyKey;
        const meta = FONT_CATALOG[key];
        if (!meta || !meta.dlUrl) return;
        const inputEl = el.querySelector(`[data-font-url-input="${key}"]`);
        if (openKey) {
          const r = await openExternalWithFallback(meta.dlUrl, { selectEl: inputEl, label: `${meta.label} 공식 다운로드 페이지` });
          setLog(r.message, true, r.opened ? 'ok' : 'warn');
        } else {
          const ok = await copyTextReliable(meta.dlUrl, inputEl);
          setLog(ok ? `${meta.label} 다운로드 주소를 복사했습니다.` : '복사에 실패했습니다. 주소 칸을 길게 눌러 복사해 주세요.', true, ok ? 'ok' : 'warn');
        }
      };
    };
    bindFontLinkActions($('bs-font-guide-slot'));
    bindFontLinkActions($('bs-local-fonts-dir'));
    bindFontLinkActions($('wiz-font-guide-slot'));
    $('bs-sel-orn-intensity').onchange = (e) => { userTouchedUi = true; draft.ornamentIntensity = e.target.value; syncDraftUI(); };
    $('bs-sel-dialogue').onchange = (e) => { userTouchedUi = true; draft.dialogueStyle = e.target.value; syncDraftUI(); };
    $('bs-sel-fontsize').onchange = (e) => { userTouchedUi = true; draft.fontSize = e.target.value; syncDraftUI(); };
    $('bs-sel-fontweight').onchange = (e) => { userTouchedUi = true; draft.fontWeight = e.target.value; syncDraftUI(); };
    $('bs-sel-lineheight').onchange = (e) => { userTouchedUi = true; draft.lineHeight = e.target.value; syncDraftUI(); };
    $('bs-sel-letterspacing').onchange = (e) => { userTouchedUi = true; draft.letterSpacing = e.target.value; syncDraftUI(); };
    $('bs-sel-paragap').onchange = (e) => { userTouchedUi = true; draft.paraGap = e.target.value; syncDraftUI(); };
    $('bs-sel-measure').onchange = (e) => { userTouchedUi = true; draft.measure = e.target.value; syncDraftUI(); };
    $('bs-sel-textalign').onchange = (e) => { userTouchedUi = true; draft.textAlign = e.target.value; syncDraftUI(); };
    $('bs-typo-reset').onclick = () => {
      userTouchedUi = true;
      draft.fontSize = 'medium';
      draft.fontWeight = 'regular';
      draft.lineHeight = 'normal';
      draft.letterSpacing = 'normal';
      draft.paraGap = 'normal';
      draft.measure = 'normal';
      draft.textAlign = 'justify';
      draft.wordBreak = 'keep-all';
      syncDraftUI();
    };
    $('bs-sel-portrait').onchange = (e) => { userTouchedUi = true; draft.portraitMode = e.target.value; syncDraftUI(); };
    $('bs-sel-chatwidth').onchange = (e) => { userTouchedUi = true; draft.chatWidth = e.target.value; syncDraftUI(); };
    $('bs-sel-sidebar').onchange = (e) => { userTouchedUi = true; draft.sidebarLayout = e.target.value; syncDraftUI(); };
    $('bs-sel-ctrlpos').onchange = (e) => { userTouchedUi = true; draft.controlBarPos = e.target.value; syncDraftUI(); };
    $('bs-sel-ctrlstyle').onchange = (e) => { userTouchedUi = true; draft.controlBarStyle = e.target.value; syncDraftUI(); };
    $('bs-ctrl-autodim').onclick = () => { userTouchedUi = true; draft.controlBarAutoDim = !draft.controlBarAutoDim; syncDraftUI(); };
    $('bs-sel-navmode').onchange = (e) => { userTouchedUi = true; draft.navMode = e.target.value; syncDraftUI(); };
    document.querySelectorAll('[data-bs-floatpos]').forEach((b) => {
      b.onclick = () => { userTouchedUi = true; draft.floatPos = b.getAttribute('data-bs-floatpos'); syncDraftUI(); };
    });
    $('bs-host-mode').onchange = (e) => { userTouchedUi = true; draft.hostMode = e.target.value; syncDraftUI(); };
    $('bs-show-turns').onclick = () => { userTouchedUi = true; draft.showTurns = !draft.showTurns; syncDraftUI(); };
    $('bs-fix-div-md').onclick = () => { userTouchedUi = true; draft.fixDivMarkdown = !draft.fixDivMarkdown; syncDraftUI(); };
    $('bs-fold-enabled').onclick = () => { userTouchedUi = true; draft.chatFoldEnabled = !draft.chatFoldEnabled; syncDraftUI(); };
    $('bs-fold-count').onchange = (e) => { userTouchedUi = true; draft.chatFoldCount = clampFoldCount(e.target.value); syncDraftUI(); };
    $('bs-lite-effects').onclick = () => { userTouchedUi = true; draft.lite.reduceEffects = !draft.lite.reduceEffects; syncDraftUI(); };
    $('bs-lite-header').onclick = () => { userTouchedUi = true; draft.lite.compactHeader = !draft.lite.compactHeader; syncDraftUI(); };
    $('bs-lite-font').onclick = () => { userTouchedUi = true; draft.lite.systemFont = !draft.lite.systemFont; syncDraftUI(); };
    $('bs-lite-preset').onclick = () => {
      userTouchedUi = true;
      const next = !(draft.lite.reduceEffects && draft.lite.compactHeader && draft.lite.systemFont);
      draft.lite.reduceEffects = next;
      draft.lite.compactHeader = next;
      draft.lite.systemFont = next;
      if (next && draft.ornamentStyle === 'svg') draft.ornamentStyle = 'png';
      syncDraftUI();
    };
    $('bs-revert').onclick = () => {
      draft = cloneCfg(config);
      syncDraftUI();
      setBanner('ok', '미적용 변경 사항을 되돌렸습니다.');
    };
    $('bs-diff-only-changed').onclick = () => { diffOnlyChanged = !diffOnlyChanged; renderDiffPanel(); };
    if ($('bs-cfg-export')) {
      $('bs-cfg-export').onclick = async () => {
        const box = $('bs-cfg-json');
        const payload = JSON.stringify({
          schema: 'briarstudy-theme-config',
          version: VERSION,
          theme: PRESET.logTag,
          config: cloneCfg(draft),
        }, null, 2);
        if (box) box.value = payload;
        const ok = await copyTextReliable(payload, box);
        setBanner(
          ok ? 'ok' : 'warn',
          ok
            ? '현재 설정 JSON을 클립보드에 복사했습니다. 다른 기기의 [적용 확인 → JSON에서 불러오기]에 붙여넣으세요.'
            : '아래 입력 칸에 설정 JSON을 생성했습니다. 길게 눌러 전체 복사해 주세요.'
        );
      };
    }
    if ($('bs-cfg-import')) {
      $('bs-cfg-import').onclick = () => {
        const box = $('bs-cfg-json');
        const raw = String(box ? box.value : '').trim();
        if (!raw) {
          setBanner('warn', '불러올 설정 JSON을 먼저 입력 칸에 붙여넣어 주세요.');
          return;
        }
        let parsed = null;
        try {
          parsed = JSON.parse(raw);
        } catch {
          setBanner('error', '올바른 JSON 형식이 아닙니다. 중괄호({ ... }) 전체가 빠짐없이 복사되었는지 확인해 주세요.');
          return;
        }
        const srcCfg = parsed && typeof parsed === 'object'
          ? (parsed.config && typeof parsed.config === 'object' ? parsed.config : parsed)
          : null;
        if (!srcCfg || typeof srcCfg !== 'object' || Array.isArray(srcCfg)) {
          setBanner('error', '설정 데이터가 포함된 JSON 객체가 아닙니다.');
          return;
        }
        userTouchedUi = true;
        draft = cloneCfg(srcCfg);
        syncDraftUI();
        const fromTheme = parsed && typeof parsed.theme === 'string' && parsed.theme !== PRESET.logTag
          ? ` (${parsed.theme} 설정을 ${PRESET.logTag}에 호환 적용)`
          : '';
        setBanner('ok', `설정을 불러왔습니다${fromTheme}. 변경 내용을 확인한 뒤 하단 [변경 적용]을 눌러 저장해 주세요.`);
      };
    }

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
      setLog('저장된 책갈피 목록을 다시 불러왔습니다.', true, 'ok');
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
      setLog('저장된 모든 책갈피를 삭제했습니다.', true, 'ok');
    };

    const openChangelogModal = () => {
      const m = $('bs-changelog-modal');
      if (m) m.hidden = false;
    };
    const closeChangelogModal = async () => {
      const m = $('bs-changelog-modal');
      if (m) m.hidden = true;
      seenChangelogVersion = VERSION;
      try { await API.pluginStorage.setItem(STORAGE_SEEN_CHANGELOG, VERSION); } catch {}
    };

    const onWizKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (!$('bs-reload-modal').hidden) { $('bs-reload-modal').hidden = true; return; }
        if ($('bs-changelog-modal') && !$('bs-changelog-modal').hidden) { closeChangelogModal(); return; }
        if (uiMode === 'wizard') switchToFullSettings();
        else closeSettingsModal();
      }
    };

    const closeSettingsModal = async () => {
      if (bmClearTimer) { clearTimeout(bmClearTimer); bmClearTimer = null; }
      if (toastHideTimer) { clearTimeout(toastHideTimer); toastHideTimer = null; }
      isSettingsModalOpen = false;
      document.body.style.overflow = '';
      if (typeof activeModalKeyDownCleanup === 'function') {
        activeModalKeyDownCleanup();
        activeModalKeyDownCleanup = null;
      }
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
        if (!res.ok && res.msg) setLog(res.msg, true, 'warn');
        return;
      }
      const delSess = target.getAttribute('data-bm-del-sess');
      if (delSess) {
        delete bookmarksStore[delSess];
        lastRuntimeSig = '';
        lastFloatSig = '';
        await saveBookmarksStore();
        renderBookmarksPanel();
        setLog('선택한 채팅 세션의 책갈피를 비웠습니다.', true, 'ok');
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
        setLog('책갈피 1개를 삭제했습니다.', true, 'ok');
      }
    };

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
      if ($('bs-changelog-modal')) $('bs-changelog-modal').hidden = true;
      uiMode = 'wizard';
      wizStep = 1;
      syncDraftUI();
      resetWizScroll();
    };
    $('bs-open-changelog').onclick = () => {
      userTouchedUi = true;
      openChangelogModal();
    };
    $('bs-changelog-close-top').onclick = closeChangelogModal;
    $('bs-changelog-confirm').onclick = closeChangelogModal;
    $('bs-changelog-modal').onclick = (e) => {
      if (e.target === $('bs-changelog-modal')) closeChangelogModal();
    };
    $('bs-wizard-view').onclick = (e) => {
      if (e.target === $('bs-wizard-view')) switchToFullSettings();
    };
    document.addEventListener('keydown', onWizKeyDown);
    activeModalKeyDownCleanup = () => document.removeEventListener('keydown', onWizKeyDown);
    $('bs-wiz-to-full').onclick = switchToFullSettings;
    $('bs-wiz-to-full-b').onclick = switchToFullSettings;
    $('bs-wiz-next').onclick = () => { userTouchedUi = true; wizStep = 2; syncDraftUI(); resetWizScroll(); };
    $('bs-wiz-prev').onclick = () => { userTouchedUi = true; wizStep = 1; syncDraftUI(); resetWizScroll(); };
    $('bs-wiz-install').onclick = () => executeInstall(true);

    // Track B explicit commit actions
    $('bs-apply-all').onclick = async () => {
      $('bs-apply-all').disabled = true;
      try {
        const { labels, cssChanged } = computeDraftDiff(config, draft);
        const pre = lastDbSnapshot ? inspectState(lastDbSnapshot, config) : null;
        if (cssChanged && pre && pre.siblingCssInstalled && !pre.cssInstalled) {
          setLog(`현재 ${SIBLING_TITLE} 테마가 설치되어 있어 CSS 옵션을 적용할 수 없습니다. [✦ 전환 설치]를 이용해 주세요.`, true, 'warn');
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
        setLog(`변경 사항 ${labels.length}건을 일괄 적용했습니다.${cssNote}`, true, 'ok');
        if (cssChanged && cssUpdated) {
          const applyNotes = [];
          if (cssFlushed) applyNotes.push('일부 스타일은 이미 실시간 반영되었으며, F5 새로고침 시 모든 요소가 깔끔하게 정렬됩니다.');
          const localFontNames = getSelectedLocalFontNames(config);
          if (localFontNames.length) applyNotes.push(`※ 로컬 설치 전용 서체(${localFontNames.join(', ')})를 사용 중입니다. 아직 PC에 설치하지 않으셨다면 [테마 설정 → 서체 및 읽기 조판]의 다운로드 링크에서 설치 후 새로고침(F5)해 주세요.`);
          openReloadModal(
            '✦ CSS 설정 적용 완료',
            '변경된 스타일과 서체·줄바꿈 옵션을 화면에 완전히 반영하려면 키보드 F5 또는 브라우저 새로고침 버튼을 눌러 주세요.',
            applyNotes.join('\n')
          );
        }
      } catch (e) {
        setLog('일괄 적용 실패: ' + (e?.message || String(e)), true, 'error');
      } finally {
        $('bs-apply-all').disabled = false;
      }
    };

    $('bs-install').onclick = () => executeInstall(false);

    $('bs-uninstall').onclick = async () => {
      if (!window.confirm(`${PRESET.titleKo} 테마를 제거하고 이전 설정으로 복원할까요? (창냄 CNUI 등 타 CSS는 보존됩니다)`)) return;
      $('bs-uninstall').disabled = true;
      try {
        setLog('테마 제거 및 원상 복구 중...', true, 'ok');
        const res = await uninstallTheme();
        await refreshMenuLabel(res.after);
        renderStatusFromDb(res.after, true);
        setLog('테마 제거와 원상 복구가 완료되었습니다. 이제 플러그인을 안전하게 삭제하셔도 됩니다.', true, 'ok');
        openReloadModal(
          '✦ 테마 제거 및 원상 복구 완료',
          '기본 RisuAI 화면으로 돌아가려면 키보드 F5 또는 브라우저 새로고침 버튼을 눌러 주세요.',
          '창냄(CNUI) 등 다른 커스텀 CSS는 그대로 보존되었습니다.'
        );
      } catch (e) {
        setLog('제거 실패: ' + (e?.message || String(e)), true, 'error');
      } finally {
        $('bs-uninstall').disabled = false;
      }
    };

    $('bs-preauth').onclick = async () => {
      $('bs-preauth').disabled = true;
      try {
        setLog('권한 4종(DB 읽기 · 화면 제어 · 대사 보정 · DB 쓰기)을 확인합니다. 팝업 표시를 위해 설정창이 잠시 닫혔다가 자동 복귀합니다...', true, 'ok');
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
          setLog(`현재 환경(PocketRisu)은 별도 권한 팝업 없이 바로 사용할 수 있습니다.\n(${summary})`, true, 'ok');
        } else if (!res.dbWrite) {
          setLog(`DB 쓰기(dbWrite) 권한이 아직 승인되지 않았습니다. 테마 설치·저장을 위해 허용해 주세요.\n(${summary})`, true, 'warn');
        } else {
          setLog(`권한 확인 완료! 이제 설치·적용이 한 번에 동작합니다.\n(${summary})`, true, 'ok');
        }
      } catch (e) {
        setLog('권한 확인 중단: ' + (e?.message || String(e)), true, 'error');
      } finally {
        $('bs-preauth').disabled = false;
      }
    };

    $('bs-rm-later').onclick = () => { $('bs-reload-modal').hidden = true; };

    const handleRefreshDb = async () => {
      const b1 = $('bs-refresh');
      const b2 = $('bs-refresh-diff');
      if (b1) b1.disabled = true;
      if (b2) b2.disabled = true;
      try {
        await refreshHostDetection();
        const db = await API.getDatabase(DB_KEYS).catch(() => null);
        if (db) {
          lastDbSnapshot = db;
          await evaluateConflictState(db);
          renderStatusFromDb(db, false);
          await refreshMenuLabel(db);
          setLog('최신 DB 상태를 다시 확인했습니다.', true, 'ok');
        }
      } finally {
        if (b1) b1.disabled = false;
        if (b2) b2.disabled = false;
      }
    };
    $('bs-refresh').onclick = handleRefreshDb;
    if ($('bs-refresh-diff')) $('bs-refresh-diff').onclick = handleRefreshDb;

    $('bs-close').onclick = closeSettingsModal;

    $('bs-open-repo').onclick = async () => {
      const r = await openExternalWithFallback(REPO_URL, { selectEl: $('bs-url-repo'), label: 'MiroseV-BriarStudy 저장소' });
      setLog(r.message, true, r.opened ? 'ok' : 'warn');
    };
    $('bs-copy-repo').onclick = async () => {
      const ok = await copyTextReliable(REPO_URL, $('bs-url-repo'));
      setLog(ok ? '프로젝트 저장소 주소를 클립보드에 복사했습니다.' : '복사에 실패했습니다. 주소 칸을 길게 눌러 직접 복사해 주세요.', true, ok ? 'ok' : 'warn');
    };
    $('bs-open-profile').onclick = async () => {
      const r = await openExternalWithFallback(PROFILE_URL, { selectEl: $('bs-url-profile'), label: 'MiroseV GitHub 프로필' });
      setLog(r.message, true, r.opened ? 'ok' : 'warn');
    };
    $('bs-copy-profile').onclick = async () => {
      const ok = await copyTextReliable(PROFILE_URL, $('bs-url-profile'));
      setLog(ok ? 'MiroseV 프로필 주소를 클립보드에 복사했습니다.' : '복사에 실패했습니다. 주소 칸을 길게 눌러 직접 복사해 주세요.', true, ok ? 'ok' : 'warn');
    };

    // Instant open (ZERO blocking IPC before showContainer!)
    syncDraftUI();
    if (lastDbSnapshot) renderStatusFromDb(lastDbSnapshot, false);
    if (!openBookmarksDirect && uiMode === 'settings' && seenChangelogVersion !== VERSION) {
      openChangelogModal();
    }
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
            if ($('bs-changelog-modal')) $('bs-changelog-modal').hidden = true;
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
