import base64
import hashlib
import json
import pathlib
import re
import sys
import zipfile
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / "src"
ASSETS_PNG = ROOT / "assets" / "png"
ASSETS_BRAND = ROOT / "assets" / "brand"
BUILD = ROOT / "build"
DIST = ROOT / "dist"
FIXED_DIST_KEEP = {"briarstudy.js", "lilygarden.js", "SHA256SUMS.txt"}
REPO_URL = "https://github.com/MiroseVenner/MiroseV-BriarStudy"
RAW_DIST_BASE = "https://raw.githubusercontent.com/MiroseVenner/MiroseV-BriarStudy/main/dist"

sys.path.insert(0, str(SRC))
from ornaments_svg import (  # noqa: E402
    get_briar_bookmark_svgs,
    get_briar_svgs,
    get_lily_bookmark_svgs,
    get_lily_svgs,
)

VERSION = "2.4.2"
VERSION_US = VERSION.replace(".", "_")

FONT_IMPORT = '@import url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.8/dist/web/static/pretendard-dynamic-subset.css");'
FONT_FACE_CSS = '@font-face{font-family:"RIDIBatang";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_twelve@1.0/RIDIBatang.woff") format("woff");font-weight:400;font-style:normal;font-display:swap}'
GYEONGGI_FONT_FACE_CSS = (
    '@font-face{font-family:"GyeonggiMillenniumTitle";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/2410-3@1.0/Title_Medium.woff") format("woff");font-weight:400;font-style:normal;font-display:swap}'
    '@font-face{font-family:"GyeonggiMillenniumTitle";src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/2410-3@1.0/Title_Bold.woff") format("woff");font-weight:700;font-style:normal;font-display:swap}'
)

NONE_ORNAMENT_CSS = ".briar-ornaments,.rose-corner{display:none!important}"
WORD_BREAK_NORMAL_CSS = ":root{--bs-word-break:normal}"
LITE_EFFECTS_CSS = (
    '.study-card,.text-scroll-area mark[risu-mark="quote2"],.bs-nav-bar,[x-bs-nav-owner],[x-bs-float-nav],[x-bs-pr-nav="1"],[x-bs-fold-banner],[x-bs-bm-pop],'
    ':is(.fixed.z-50.bg-darkbg.border-darkborderc.p-4.items-start,.right-2.bottom-16.p-5.bg-darkbg.flex-col.gap-3.rounded-md,[data-slot="dropdown-menu-content"]),'
    ':is([data-dialog-content],[data-alert-dialog-content],[role="dialog"].bg-darkbg,.bg-darkbg.p-4.break-any.rounded-md),'
    '[data-sonner-toaster] [data-sonner-toast][data-styled="true"]{box-shadow:none!important}'
    '.rs-sidebar div[class~="left-[-4px]"][class~="h-[20px]!"],.bs-nav-btn,[x-bs-action],[x-bs-float-nav] button,[x-bs-pr-nav="1"]>button,[x-bs-fold-banner] [x-bs-fold-act],.button-group button,.control-bar{animation:none!important;transition:none!important}'
)
LITE_HEADER_CSS = (
    ".image-header{height:300px!important;min-height:220px!important;max-height:340px!important}"
    ".fade-overlay{height:105px!important}"
    "@media (max-width:699px){.image-header{height:210px!important;min-height:170px!important;max-height:240px!important}.fade-overlay{height:84px!important}}"
)
LITE_FONT_CSS = (
    ':root{--font-main:"AppleMyungjo","Apple 명조","HCR Batang","Batang","바탕","Noto Serif CJK KR","Noto Serif KR","NanumMyeongjo",serif;'
    '--font-heading:"AppleMyungjo","Apple 명조","HCR Batang","Batang","바탕","Noto Serif CJK KR","Noto Serif KR","NanumMyeongjo",serif;'
    '--font-ui:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",system-ui,"Segoe UI",Roboto,sans-serif}'
)
WIDE_SIDEBAR_CSS = (
    ":root{--sidebar-desktop-width:15rem;--sidebar-mobile-width:8.3rem;--folder-desktop-width:14rem;--folder-mobile-width:7.8rem;"
    "--bs-sb-cols-desktop:0.4rem max-content 0.4rem max-content 0.4rem max-content;--bs-sb-cols-mobile:0.35rem max-content 0.35rem max-content}"
    ".sidebar-layout-slot:has(>.sidebar-motion-panel>.rs-sidebar>:is(.character-list,.grow,.flex-grow,.flex-1)){--sidebar-rail-size:var(--sidebar-desktop-width)!important}"
    ".rs-sidebar :is(.h-4.min-h-4.w-14,.h-3.min-h-3.w-12){width:0.4rem!important;min-width:0.4rem!important;height:4.1rem!important}"
    ".rs-sidebar:not(.risu-sub-sidebar-close):has(>:is(.character-list,.grow,.flex-grow,.flex-1)){width:var(--sidebar-desktop-width)!important;min-width:var(--sidebar-desktop-width)!important;flex-shrink:0!important}"
    ".rs-sidebar>:is(.character-list,.grow,.flex-grow,.flex-1){display:grid!important;grid-template-columns:var(--bs-sb-cols-desktop)!important;grid-auto-flow:row dense!important;justify-content:center!important;align-content:start!important;align-items:center!important;row-gap:0.25rem!important;padding-block:0.45rem!important;width:100%!important}"
    ".rs-sidebar .p-1.flex.flex-col.items-center.py-1.mt-1.rounded-lg.relative{display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;justify-content:center!important;align-items:center!important;row-gap:0.35rem!important;padding:0.4rem 0.2rem!important;width:var(--folder-desktop-width)!important;max-width:100%!important;grid-column:1 / -1!important}"
    ".rs-sidebar .p-1.flex.flex-col.items-center.py-1.mt-1.rounded-lg.relative>.absolute.border.border-selected{left:0!important}"
    ".rs-sidebar [role=\"listitem\"].items-center{padding:0.1rem!important}"
    ".rs-sidebar>:is(.character-list,.grow,.flex-grow,.flex-1)>.flex.flex-col.items-center.gap-2.px-2{grid-column:1 / -1!important;justify-self:center!important;width:100%!important;margin-top:0.25rem!important}"
    ".rs-sidebar [role=\"listitem\"] :is(.sidebar-avatar,.avatar>img,.avatar>div){width:3.3rem!important;height:3.3rem!important;min-width:3.3rem!important;min-height:3.3rem!important;max-width:none!important}"
    ".rs-sidebar div[class~=\"left-[-4px]\"][class~=\"h-[20px]!\"]{top:-6px!important;left:-3px!important;width:24px!important;height:29px!important}"
    "div.absolute.z-20.flex-col.items-center:is(.w-20,.w-16,.min-w-20,.min-w-16){z-index:30!important;width:var(--sidebar-desktop-width)!important;min-width:var(--sidebar-desktop-width)!important;flex-direction:row!important;flex-wrap:wrap!important;justify-content:flex-start!important;padding:0.3rem!important;gap:0.2rem!important;height:auto!important}"
    "div.absolute.z-20.flex-col.items-center:is(.w-20,.w-16,.min-w-20,.min-w-16)>:is(div.mt-2,hr){display:none!important}"
    "div.absolute.z-20.flex-col.items-center:is(.w-20,.w-16,.min-w-20,.min-w-16)>button.ico{margin:0!important;flex-grow:0!important;width:3.3rem!important;height:3.3rem!important;min-height:3.3rem!important}"
    "@media (max-width:768px){"
    ".sidebar-layout-slot:has(>.sidebar-motion-panel>.rs-sidebar>:is(.character-list,.grow,.flex-grow,.flex-1)){--sidebar-rail-size:var(--sidebar-mobile-width)!important}"
    ".rs-sidebar :is(.h-4.min-h-4.w-14,.h-3.min-h-3.w-12){width:0.35rem!important;min-width:0.35rem!important;height:1rem!important}"
    ".rs-sidebar:not(.risu-sub-sidebar-close):has(>:is(.character-list,.grow,.flex-grow,.flex-1)),div.absolute.z-20.flex-col.items-center:is(.w-20,.w-16,.min-w-20,.min-w-16){width:var(--sidebar-mobile-width)!important;min-width:var(--sidebar-mobile-width)!important}"
    "div.absolute.z-20.flex-col.items-center:is(.w-20,.w-16,.min-w-20,.min-w-16){padding:0.3rem!important;gap:0.4rem!important}"
    "div.absolute.z-20.flex-col.items-center:is(.w-20,.w-16,.min-w-20,.min-w-16)>button.ico{width:3rem!important;height:3rem!important;min-height:3rem!important}"
    ".rs-sidebar>:is(.character-list,.grow,.flex-grow,.flex-1){grid-template-columns:var(--bs-sb-cols-mobile)!important;row-gap:0.35rem!important}"
    ".rs-sidebar .p-1.flex.flex-col.items-center.py-1.mt-1.rounded-lg.relative{width:var(--folder-mobile-width)!important}"
    ".rs-sidebar [role=\"listitem\"] :is(.sidebar-avatar,.avatar>img,.avatar>div){width:2.9rem!important;height:2.9rem!important;min-width:2.9rem!important;min-height:2.9rem!important}"
    ".rs-sidebar div[class~=\"left-[-4px]\"][class~=\"h-[20px]!\"]{top:-5px!important;left:-3px!important;width:21px!important;height:26px!important}"
    "}"
    "@media (width < 25rem){.sidebar-layout-slot.sidebar-rail-collapsed{--sidebar-rail-size:0rem!important}}"
)
GRID2_SIDEBAR_VARS_CSS = (
    ":root{--sidebar-desktop-width:10.6rem;--folder-desktop-width:9.8rem;--bs-sb-cols-desktop:0.4rem max-content 0.4rem max-content}"
)
CONTROL_BAR_TOP_CSS = (
    ".content-body{display:flex;flex-direction:column;padding-top:12px;padding-bottom:28px}"
    ".content-body>.text-scroll-area{min-width:0}"
    ".content-body>.control-bar{order:-1;margin:0 auto 20px;padding:8px 12px}"
    ".content-body>.control-bar::before{top:auto;bottom:-6px}"
    "@media (max-width:699px){.content-body{padding-top:10px;padding-bottom:22px}.content-body>.control-bar{margin-bottom:14px;padding:8px 10px}}"
)
CONTROL_BAR_MINIMAL_CSS = (
    ".content-body>.control-bar{background:transparent;border:0;border-top:1px solid var(--bs-ctrl-border);border-radius:0;padding:10px 2px 2px}"
    ".content-body>.control-bar::before{display:none}"
)
CONTROL_BAR_TOP_MINIMAL_CSS = (
    ".content-body>.control-bar{border-top:0;border-bottom:1px solid var(--bs-ctrl-border);padding:2px 2px 10px}"
)
CONTROL_BAR_AUTODIM_CSS = (
    "@media (hover:hover) and (pointer:fine){"
    ".control-bar{opacity:0.56;transition:opacity 0.16s ease}"
    ".study-card:hover .control-bar,.control-bar:hover,.control-bar:focus-within{opacity:1}}"
)


def clean_stale_dist_files() -> None:
    if not DIST.exists():
        return
    removed = []
    for p in DIST.iterdir():
        if p.is_file() and p.name not in FIXED_DIST_KEEP and f"_v{VERSION}" not in p.name:
            p.unlink()
            removed.append(p.name)
    if removed:
        print(f"[build] Cleaned stale dist files (latest-only v{VERSION}): {', '.join(removed)}")


def load_brand_embed_assets() -> dict[str, str]:
    logo_path = ASSETS_BRAND / "embed_logo.webp"
    banner_path = ASSETS_BRAND / "embed_banner.webp"
    for p, max_kb in ((logo_path, 8), (banner_path, 35)):
        if not p.exists():
            raise RuntimeError(f"Missing brand embed asset: {p}")
        if p.stat().st_size > max_kb * 1024:
            raise RuntimeError(f"Brand embed asset {p.name} ({p.stat().st_size} B) exceeds {max_kb}KB limit!")
    logo_b64 = base64.b64encode(logo_path.read_bytes()).decode("ascii")
    banner_b64 = base64.b64encode(banner_path.read_bytes()).decode("ascii")
    total_b64 = len(logo_b64) + len(banner_b64)
    if total_b64 > 55 * 1024:
        raise RuntimeError(f"Combined brand embed Base64 ({total_b64} B) exceeds 55KB limit!")
    print(f"[build] Verified MiroseV brand embed assets: total Base64 = {total_b64:,} bytes ({total_b64/1024:.1f} KB)")
    return {
        "logo": f"data:image/webp;base64,{logo_b64}",
        "banner": f"data:image/webp;base64,{banner_b64}",
    }


def assert_version_within_500_bytes(js_text: str, label: str) -> None:
    head = js_text.encode("utf-8")[:500]
    needle = f"//@version {VERSION}".encode("utf-8")
    idx = head.find(needle)
    if idx < 0:
        raise RuntimeError(f"{label}: //@version {VERSION} not found within first 500 UTF-8 bytes!")
    print(f"[build] Verified 500B loader limit ({label}): //@version at byte {idx}..{idx + len(needle)}")


def load_png_group(mapping: dict[str, str], label: str, max_kb: int) -> dict[str, str]:
    total_b64 = 0
    uris = {}
    for key, fname in mapping.items():
        p = ASSETS_PNG / fname
        if not p.exists():
            raise RuntimeError(f"Missing PNG asset: {p}")
        with Image.open(p) as im:
            if im.mode not in ("RGBA", "P"):
                raise RuntimeError(f"PNG {fname} must have transparency (RGBA or P), got {im.mode}")
        b64 = base64.b64encode(p.read_bytes()).decode("ascii")
        total_b64 += len(b64)
        uris[key] = f"data:image/png;base64,{b64}"
    if total_b64 > max_kb * 1024:
        raise RuntimeError(f"{label} PNG Base64 total {total_b64} exceeds {max_kb}KB limit!")
    print(f"[build] Verified {label} PNG assets ({len(mapping)}): total Base64 = {total_b64:,} bytes ({total_b64/1024:.1f} KB)")
    return uris


def make_ornament_vars_css(uris: dict[str, str], quoted: bool = False) -> str:
    def wrap(u: str) -> str:
        return u if quoted else f'"{u}"'

    return (
        f":root{{--bs-img-rose:url({wrap(uris['rose'])});"
        f"--bs-img-vine-user:url({wrap(uris['vine_user'])});"
        f"--bs-img-seal:url({wrap(uris['seal'])});"
        f"--bs-img-vine-br:url({wrap(uris['vine_br'])})}}"
    )


def make_bm_vars_css(bm_uris: dict[str, str], quoted: bool = False) -> str:
    def wrap(u: str) -> str:
        return u if quoted else f'"{u}"'

    return (
        f":root{{--bs-bm-red:url({wrap(bm_uris['red'])});"
        f"--bs-bm-gray:url({wrap(bm_uris['gray'])});"
        f"--bs-bm-navy:url({wrap(bm_uris['navy'])})}}"
    )


def render_plugin(tpl_path: pathlib.Path, replacements: dict[str, str]) -> str:
    js = tpl_path.read_text(encoding="utf-8")
    for k, v in replacements.items():
        if k not in js:
            raise RuntimeError(f"Missing placeholder {k} in {tpl_path.name}")
        js = js.replace(k, v)
    return js


def make_css_header(marker_title: str, art_label: str) -> str:
    return (
        "/* ==========================================================================\n"
        f" * {marker_title} v{VERSION} by MiroseV — Custom CSS ({art_label}, Minified)\n"
        f" * - Project: {REPO_URL}\n"
        " * - Zero-Lag Core + O(1) Attribute Selectors + 5-Mode Portrait Frame + Bookmarks\n"
        " * - Webfonts: RIDIBatang (본문) + Pretendard (UI)\n"
        " * - License: GNU AGPL-3.0 (excluding third-party fonts & original code)\n"
        " * ========================================================================== */\n"
    )


def make_css_footer(marker_title: str, art_label: str) -> str:
    return f"/* END — {marker_title} v{VERSION} by MiroseV ({art_label}) */\n"


def build():
    manual_dir = BUILD / "manual"
    plugin_dir = BUILD / "plugin"
    for d in (manual_dir, plugin_dir, DIST):
        d.mkdir(parents=True, exist_ok=True)
    clean_stale_dist_files()

    core_css = (SRC / "v1_1_3_core.css").read_text(encoding="utf-8").strip()
    briar_theme_css = (SRC / "v1_1_3_briar_theme.css").read_text(encoding="utf-8").strip()
    lily_theme_css = (SRC / "v1_1_3_lily_theme.css").read_text(encoding="utf-8").strip()

    briar_svgs = get_briar_svgs()
    lily_svgs = get_lily_svgs()
    briar_bm_svgs = get_briar_bookmark_svgs()
    lily_bm_svgs = get_lily_bookmark_svgs()

    briar_pngs = load_png_group(
        {
            "rose": "rose-corner-char.png",
            "vine_user": "vine-corner-user.png",
            "seal": "wax-seal-bl.png",
            "vine_br": "vine-corner-br.png",
        },
        "BriarStudy",
        max_kb=45,
    )
    lily_pngs = load_png_group(
        {
            "rose": "lily-corner-char.png",
            "vine_user": "lily-vine-user.png",
            "seal": "lily-seal-bl.png",
            "vine_br": "lily-vine-br.png",
        },
        "LilyGarden",
        max_kb=45,
    )
    briar_bm_pngs = load_png_group(
        {"red": "bookmark-briar-red.png", "gray": "bookmark-briar-gray.png", "navy": "bookmark-briar-navy.png"},
        "BriarBookmarks",
        max_kb=12,
    )
    lily_bm_pngs = load_png_group(
        {"red": "bookmark-lily-red.png", "gray": "bookmark-lily-gray.png", "navy": "bookmark-lily-navy.png"},
        "LilyBookmarks",
        max_kb=12,
    )
    icon_pngs = load_png_group(
        {"briar": "icon-rose-petal.png", "lily": "icon-lily-crest.png"},
        "MenuIcons",
        max_kb=10,
    )
    brand_embeds = load_brand_embed_assets()

    briar_svg_vars = make_ornament_vars_css(briar_svgs, quoted=True)
    briar_png_vars = make_ornament_vars_css(briar_pngs, quoted=False)
    lily_svg_vars = make_ornament_vars_css(lily_svgs, quoted=True)
    lily_png_vars = make_ornament_vars_css(lily_pngs, quoted=False)
    briar_bm_svg_vars = make_bm_vars_css(briar_bm_svgs, quoted=True)
    briar_bm_png_vars = make_bm_vars_css(briar_bm_pngs, quoted=False)
    lily_bm_svg_vars = make_bm_vars_css(lily_bm_svgs, quoted=True)
    lily_bm_png_vars = make_bm_vars_css(lily_bm_pngs, quoted=False)

    html_tpl = (SRC / "v1_1_3_template.html").read_text(encoding="utf-8")
    html_tpl = re.sub(
        r"(<!--\s*장미서재·백합정원\(BriarStudy & LilyGarden\)\s+)v[\d.]+(\s+by MiroseV\s+—\s+(?:BEGIN|END)\s*-->)",
        rf"\1v{VERSION}\2",
        html_tpl,
    )
    nav_js = (
        (SRC / "v1_1_3_navigator.js")
        .read_text(encoding="utf-8")
        .replace("__VERSION_JSON__", json.dumps(VERSION, ensure_ascii=False))
        .replace("__VERSION__", VERSION)
        .replace("__BM_NAV_VARS_CSS__", json.dumps(briar_bm_svg_vars, ensure_ascii=False))
    )
    assert_version_within_500_bytes(nav_js, f"briarstudy_navigator_v{VERSION}.js")
    briar_cs = json.loads((SRC / "BriarStudy_v1.1_colorScheme.json").read_text(encoding="utf-8"))
    lily_cs = json.loads((SRC / "LilyGarden_v1.1.1_colorScheme.json").read_text(encoding="utf-8"))

    nav_fname = f"briarstudy_navigator_v{VERSION}.js"
    tpl_fname = f"briarstudy_v{VERSION_US}_template.html"
    (manual_dir / tpl_fname).write_text(html_tpl, encoding="utf-8")
    (manual_dir / nav_fname).write_text(nav_js, encoding="utf-8")

    themes = [
        {
            "slug": "BriarStudy",
            "plugin_name": "briar_study_theme",
            "display_name": f"장미서재(BriarStudy) 올인원 테마 v{VERSION} by MiroseV",
            "fixed_js": "briarstudy.js",
            "update_url": f"{RAW_DIST_BASE}/briarstudy.js",
            "marker_title": "장미서재(BriarStudy)",
            "desc": f"장미서재(BriarStudy) v{VERSION} by MiroseV — 단독 올인원 테마, Zero-Lag 2트랙 UI, 1줄 메뉴 상태 배지, 창냄(CNUI) 공존·자가복구, 상태창·삽화 뒤 대사 마크다운 자동 보정, 턴 표기·3색 책갈피, 프로필 자동 액자 5종, PocketRisu 통합 내비게이터",
            "title": "BriarStudy (장미서재)",
            "theme_css": briar_theme_css,
            "svg_vars": briar_svg_vars,
            "png_vars": briar_png_vars,
            "bm_svg_vars": briar_bm_svg_vars,
            "bm_png_vars": briar_bm_png_vars,
            "cs": briar_cs,
            "icon_uri": icon_pngs["briar"],
            "preset": {
                "logTag": "BriarStudy",
                "markerTitle": "장미서재(BriarStudy)",
                "titleKo": "장미서재 (BriarStudy)",
                "subtitleKo": "칠흑 숲과 붉은 장미의 고전 서재",
                "menuId": "briar-study-theme-settings",
                "menuLabel": "장미서재",
                "anchorKey": "bs_menu_anchor",
                "badgeAttr": "x-bs-menu-badge",
                "badgeStateAttr": "x-bs-menu-state",
                "storageCfg": "briarstudy.config.v1",
                "storageBackup": "briarstudy.themeBackup.v1",
                "storageBm": "briarstudy.bookmarks.v1",
                "markerPrefix": "BRIARSTUDY",
                "siblingMarkerPrefix": "LILYGARDEN",
                "siblingTitleKo": "백합 정원 (LilyGarden)",
                "siblingAnchorKey": "lg_menu_anchor",
                "navBg": "#171e1b",
                "navSurface": "#1f2823",
                "navBorder": "rgba(158,139,105,0.44)",
                "navSep": "rgba(158,139,105,0.22)",
                "navText": "#ded8cd",
                "navAccent": "#c8b6a4",
                "navMuted": "#a8a092",
                "navToggle": "#cfa058",
                "uiTheme": {
                    "bg": "#0F1512",
                    "overlayBg": "rgba(6, 10, 8, 0.88)",
                    "surface": "#171E1B",
                    "surfaceAlt": "#1F2823",
                    "surfaceElevated": "#25302B",
                    "surfaceHover": "#2B3A32",
                    "insetBg": "#1C2420",
                    "selectBg": "#25302B",
                    "selectHover": "#2B3A32",
                    "border": "rgba(158, 139, 105, 0.28)",
                    "outlineBorder": "rgba(158, 139, 105, 0.44)",
                    "accent": "#6D604B",
                    "accentHover": "#7E6F58",
                    "accentText": "#F5F1EA",
                    "accentBright": "#9E8B69",
                    "whiteBtnBg": "#BFB5A5",
                    "whiteBtnText": "#121815",
                    "textPrimary": "#D9D3C8",
                    "textSecondary": "#ABA090",
                    "textMuted": "#968F80",
                    "switchTrackOff": "#36423B",
                    "switchKnob": "#D9D3C8",
                    "switchKnobOn": "#E8E1D6",
                    "danger": "#A65E64",
                    "dangerBg": "#25181A",
                    "dangerBorder": "#6E3E43",
                    "dangerText": "#D8A8AE",
                    "warn": "#A88B56",
                    "warnBg": "#241F15",
                    "warnBorder": "#635232",
                    "warnText": "#D9D0BE",
                    "okBg": "#1B2821",
                    "okBorder": "#4B6452",
                    "okText": "#CBD3CA",
                    "posCardBg": "#131A17",
                    "posCardHover": "#1F2823",
                    "posCardActive": "#25302B",
                    "posThumbBg": "#202B25",
                    "posThumbActiveBg": "#2B3A32",
                    "fontFamily": '"Pretendard", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", system-ui, "Segoe UI", sans-serif',
                },
                "pvBg": "#171e1b",
                "pvBorder": "rgba(158,139,105,0.42)",
                "pvHeaderBg": "linear-gradient(135deg,#243129 0%,#171e1b 65%,#2b1d21 100%)",
                "pvName": "#f1dbcc",
                "pvText": "#ded8cd",
                "pvQ2Bg": "rgba(43,61,51,0.44)",
                "pvQ2Border": "#a35b68",
                "pvQ2Text": "#f3e2d4",
                "pvQ1Border": "rgba(158,139,105,0.45)",
                "pvQ1Text": "#c3b0a0",
                "pvCtrlBg": "rgba(15,21,18,0.48)",
                "pvCtrlBorder": "rgba(158,139,105,0.36)",
                "pvCtrlAccent": "#9e8b69",
                "pvCbtnBg": "rgba(31,40,35,0.88)",
                "pvCbtnBorder": "rgba(158,139,105,0.44)",
                "pvBqBg": "rgba(31,40,35,0.52)",
                "pvBqBorder": "#a35b68",
                "pvSampleName": "서재의 기록관",
            },
        },
        {
            "slug": "LilyGarden",
            "plugin_name": "lily_garden_theme",
            "display_name": f"백합 정원(LilyGarden) 올인원 테마 v{VERSION} by MiroseV",
            "fixed_js": "lilygarden.js",
            "update_url": f"{RAW_DIST_BASE}/lilygarden.js",
            "marker_title": "백합 정원(LilyGarden)",
            "desc": f"백합 정원(LilyGarden) v{VERSION} by MiroseV — 세이지 정원 & 아이보리 편지지 단독 올인원 테마, Zero-Lag 2트랙 UI, 1줄 메뉴 상태 배지, 창냄(CNUI) 공존·자가복구, 상태창·삽화 뒤 대사 마크다운 자동 보정, 턴 표기·3색 책갈피, 프로필 자동 액자 5종, PocketRisu 통합 내비게이터",
            "title": "LilyGarden (백합 정원)",
            "theme_css": lily_theme_css,
            "svg_vars": lily_svg_vars,
            "png_vars": lily_png_vars,
            "bm_svg_vars": lily_bm_svg_vars,
            "bm_png_vars": lily_bm_png_vars,
            "cs": lily_cs,
            "icon_uri": icon_pngs["lily"],
            "preset": {
                "logTag": "LilyGarden",
                "markerTitle": "백합 정원(LilyGarden)",
                "titleKo": "백합 정원 (LilyGarden)",
                "subtitleKo": "세이지 정원 프레임과 아이보리 편지지",
                "menuId": "lily-garden-theme-settings",
                "menuLabel": "백합정원",
                "anchorKey": "lg_menu_anchor",
                "badgeAttr": "x-lg-menu-badge",
                "badgeStateAttr": "x-lg-menu-state",
                "storageCfg": "lilygarden.config.v1",
                "storageBackup": "lilygarden.themeBackup.v1",
                "storageBm": "lilygarden.bookmarks.v1",
                "markerPrefix": "LILYGARDEN",
                "siblingMarkerPrefix": "BRIARSTUDY",
                "siblingTitleKo": "장미서재 (BriarStudy)",
                "siblingAnchorKey": "bs_menu_anchor",
                "navBg": "#303A34",
                "navSurface": "#36423B",
                "navBorder": "rgba(148,169,154,0.46)",
                "navSep": "rgba(148,169,154,0.22)",
                "navText": "#DCE3DC",
                "navAccent": "#A6CFB5",
                "navMuted": "#B7C4BA",
                "navToggle": "#C4A86D",
                "uiTheme": {
                    "bg": "#111715",
                    "overlayBg": "rgba(6, 10, 8, 0.88)",
                    "surface": "#18211E",
                    "surfaceAlt": "#1F2B27",
                    "surfaceElevated": "#25332E",
                    "surfaceHover": "#2B3D36",
                    "insetBg": "#1C2622",
                    "selectBg": "#25332E",
                    "selectHover": "#2B3D36",
                    "border": "rgba(126, 169, 146, 0.26)",
                    "outlineBorder": "rgba(126, 169, 146, 0.42)",
                    "accent": "#466D5B",
                    "accentHover": "#537F6B",
                    "accentText": "#F2F7F4",
                    "accentBright": "#7EA992",
                    "whiteBtnBg": "#B8C5BD",
                    "whiteBtnText": "#111715",
                    "textPrimary": "#D8DFD9",
                    "textSecondary": "#A2B1A9",
                    "textMuted": "#8A9D93",
                    "switchTrackOff": "#34433D",
                    "switchKnob": "#D8DFD9",
                    "switchKnobOn": "#E4EBE6",
                    "danger": "#A6636B",
                    "dangerBg": "#25181A",
                    "dangerBorder": "#6E3F45",
                    "dangerText": "#D8A8AE",
                    "warn": "#A89A68",
                    "warnBg": "#232117",
                    "warnBorder": "#5F573B",
                    "warnText": "#D8D6C8",
                    "okBg": "#192923",
                    "okBorder": "#456958",
                    "okText": "#C8D6CE",
                    "posCardBg": "#141D1A",
                    "posCardHover": "#1F2B27",
                    "posCardActive": "#25332E",
                    "posThumbBg": "#202E29",
                    "posThumbActiveBg": "#2B3D36",
                    "fontFamily": '"Pretendard", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", system-ui, "Segoe UI", sans-serif',
                },
                "pvBg": "#E6E0D4",
                "pvBorder": "rgba(148,169,154,0.52)",
                "pvHeaderBg": "linear-gradient(135deg,#3a4a40 0%,#303A34 65%,#445649 100%)",
                "pvName": "#F4EFE6",
                "pvText": "#28231A",
                "pvQ2Bg": "rgba(52,87,67,0.11)",
                "pvQ2Border": "#345743",
                "pvQ2Text": "#1E3327",
                "pvQ1Border": "rgba(128,113,86,0.42)",
                "pvQ1Text": "#5A5243",
                "pvCtrlBg": "rgba(219,212,197,0.58)",
                "pvCtrlBorder": "rgba(164,141,92,0.48)",
                "pvCtrlAccent": "#735318",
                "pvCbtnBg": "#EFECE3",
                "pvCbtnBorder": "rgba(109,98,81,0.46)",
                "pvBqBg": "rgba(219,212,197,0.65)",
                "pvBqBorder": "#4C705B",
                "pvSampleName": "정원의 기록관",
            },
        },
    ]

    for th in themes:
        slug = th["slug"]
        svg_css_fname = f"{slug}_v{VERSION}.css"
        png_css_fname = f"{slug}_v{VERSION}_PNG.css"
        cs_fname = f"{slug}_v{VERSION}_colorScheme.json"

        svg_css = f"{make_css_header(th['marker_title'], 'SVG Vector')}{FONT_IMPORT}{th['theme_css']}{th['svg_vars']}{th['bm_svg_vars']}{FONT_FACE_CSS}{core_css}{make_css_footer(th['marker_title'], 'SVG Vector')}"
        png_css = f"{make_css_header(th['marker_title'], 'PNG Artwork')}{FONT_IMPORT}{th['theme_css']}{th['png_vars']}{th['bm_png_vars']}{FONT_FACE_CSS}{core_css}{make_css_footer(th['marker_title'], 'PNG Artwork')}"

        (manual_dir / svg_css_fname).write_text(svg_css, encoding="utf-8")
        (manual_dir / png_css_fname).write_text(png_css, encoding="utf-8")
        (manual_dir / cs_fname).write_text(json.dumps(th["cs"], ensure_ascii=False), encoding="utf-8")

        plugin_js = render_plugin(
            SRC / "v1_1_3_plugin_template.js",
            {
                "__PLUGIN_NAME__": th["plugin_name"],
                "__PLUGIN_DISPLAY_NAME__": th["display_name"],
                "__UPDATE_URL__": th["update_url"],
                "__PLUGIN_DESC__": th["desc"],
                "__VERSION_JSON__": json.dumps(VERSION, ensure_ascii=False),
                "__VERSION__": VERSION,
                "__THEME_PRESET__": json.dumps(th["preset"], ensure_ascii=False),
                "__FONT_IMPORT__": json.dumps(FONT_IMPORT, ensure_ascii=False),
                "__FONT_FACE_CSS__": json.dumps(FONT_FACE_CSS, ensure_ascii=False),
                "__GYEONGGI_FONT_FACE_CSS__": json.dumps(GYEONGGI_FONT_FACE_CSS, ensure_ascii=False),
                "__THEME_VARS_CSS__": json.dumps(th["theme_css"], ensure_ascii=False),
                "__CORE_CSS__": json.dumps(core_css, ensure_ascii=False),
                "__SVG_VARS_CSS__": json.dumps(th["svg_vars"], ensure_ascii=False),
                "__PNG_VARS_CSS__": json.dumps(th["png_vars"], ensure_ascii=False),
                "__BM_SVG_VARS_CSS__": json.dumps(th["bm_svg_vars"], ensure_ascii=False),
                "__BM_PNG_VARS_CSS__": json.dumps(th["bm_png_vars"], ensure_ascii=False),
                "__NONE_ORNAMENT_CSS__": json.dumps(NONE_ORNAMENT_CSS, ensure_ascii=False),
                "__WORD_BREAK_NORMAL_CSS__": json.dumps(WORD_BREAK_NORMAL_CSS, ensure_ascii=False),
                "__LITE_EFFECTS_CSS__": json.dumps(LITE_EFFECTS_CSS, ensure_ascii=False),
                "__LITE_HEADER_CSS__": json.dumps(LITE_HEADER_CSS, ensure_ascii=False),
                "__LITE_FONT_CSS__": json.dumps(LITE_FONT_CSS, ensure_ascii=False),
                "__WIDE_SIDEBAR_CSS__": json.dumps(WIDE_SIDEBAR_CSS, ensure_ascii=False),
                "__GRID2_SIDEBAR_VARS_CSS__": json.dumps(GRID2_SIDEBAR_VARS_CSS, ensure_ascii=False),
                "__CONTROL_BAR_TOP_CSS__": json.dumps(CONTROL_BAR_TOP_CSS, ensure_ascii=False),
                "__CONTROL_BAR_MINIMAL_CSS__": json.dumps(CONTROL_BAR_MINIMAL_CSS, ensure_ascii=False),
                "__CONTROL_BAR_TOP_MINIMAL_CSS__": json.dumps(CONTROL_BAR_TOP_MINIMAL_CSS, ensure_ascii=False),
                "__CONTROL_BAR_AUTODIM_CSS__": json.dumps(CONTROL_BAR_AUTODIM_CSS, ensure_ascii=False),
                "__BUNDLED_HTML__": json.dumps(html_tpl, ensure_ascii=False),
                "__BUNDLED_COLOR_SCHEME__": json.dumps(th["cs"], ensure_ascii=False),
                "__MENU_ICON_DATA_URI__": json.dumps(th["icon_uri"], ensure_ascii=False),
                "__BRAND_LOGO_DATA_URI__": json.dumps(brand_embeds["logo"], ensure_ascii=False),
                "__BRAND_BANNER_DATA_URI__": json.dumps(brand_embeds["banner"], ensure_ascii=False),
            },
        )
        assert_version_within_500_bytes(plugin_js, th["fixed_js"])

        plugin_fname = f"{slug}_v{VERSION}_for_RisuAI_theme_All_in_One_Plugin.js"
        (plugin_dir / plugin_fname).write_text(plugin_js, encoding="utf-8")
        (DIST / plugin_fname).write_text(plugin_js, encoding="utf-8")
        (DIST / th["fixed_js"]).write_text(plugin_js, encoding="utf-8")

        manual_zip = DIST / f"{slug}_v{VERSION}_for_RisuAI.zip"
        with zipfile.ZipFile(manual_zip, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
            for fname in (svg_css_fname, png_css_fname, tpl_fname, cs_fname, nav_fname):
                zf.write(manual_dir / fname, arcname=fname)

        plugin_zip = DIST / f"{slug}_v{VERSION}_for_RisuAI_theme_All_in_One_Plugin.zip"
        with zipfile.ZipFile(plugin_zip, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
            zf.write(plugin_dir / plugin_fname, arcname=plugin_fname)

        print(f"[build] {slug} v{VERSION} CSS (SVG/PNG): {len(svg_css):,} / {len(png_css):,} bytes")
        print(f"[build] {slug} v{VERSION} Plugin JS:     {len(plugin_js):,} bytes (fixed: {th['fixed_js']})")
        print(f"[build] Packaged: {manual_zip.name} ({manual_zip.stat().st_size:,} B), {plugin_zip.name} ({plugin_zip.stat().st_size:,} B)")

    sha_lines = []
    for p in sorted(DIST.iterdir(), key=lambda x: x.name.lower()):
        if p.is_file() and p.name != "SHA256SUMS.txt":
            digest = hashlib.sha256(p.read_bytes()).hexdigest()
            sha_lines.append(f"{digest}  {p.name}")
    (DIST / "SHA256SUMS.txt").write_text("\n".join(sha_lines) + "\n", encoding="utf-8")
    print(f"[build] Wrote SHA256SUMS.txt ({len(sha_lines)} entries)")


if __name__ == "__main__":
    build()
