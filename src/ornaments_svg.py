from urllib.parse import quote


def svg_to_data_uri(svg: str) -> str:
    compact = " ".join(svg.strip().split()).replace("> <", "><")
    encoded = quote(compact, safe=":/;=?&(),!~*'@")
    return f'"data:image/svg+xml,{encoded}"'


def get_lily_svgs() -> dict[str, str]:
    # Trumpet White Lily (inspired by Easter/Trumpet lily reference) opening down-left with arching slender leaves
    lily_char = """
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="lp1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fffef9"/>
          <stop offset="68%" stop-color="#f2efe3"/>
          <stop offset="100%" stop-color="#d8d7b8"/>
        </linearGradient>
        <linearGradient id="lp2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f7f5eb"/>
          <stop offset="72%" stop-color="#e5e2d2"/>
          <stop offset="100%" stop-color="#c9cba8"/>
        </linearGradient>
        <linearGradient id="llf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7aa188"/>
          <stop offset="100%" stop-color="#3c5e4b"/>
        </linearGradient>
      </defs>
      <g fill="url(#llf)" stroke="#2c4738" stroke-width="1" stroke-linejoin="round">
        <path d="M98 62 C104 38 112 24 116 14 C105 26 96 42 92 62 Z"/>
        <path d="M92 66 C74 72 52 76 22 86 C48 83 72 80 94 74 Z"/>
        <path d="M96 72 C84 86 78 98 76 112 C86 98 94 86 102 74 Z"/>
        <path d="M98 58 C108 46 114 40 118 36 C112 48 106 58 98 68 Z"/>
        <path d="M92 60 C82 50 76 48 70 48 C78 55 86 60 94 64 Z"/>
      </g>
      <path d="M84 48 C81 42 83 36 87 35 C91 36 93 42 90 48 Z" fill="#82a87e" stroke="#3c5a44" stroke-width="0.9"/>
      <g stroke="#c7c3ae" stroke-width="1" stroke-linejoin="round">
        <path d="M74 44 C78 24 88 20 98 26 C88 32 82 40 76 48 Z" fill="url(#lp2)"/>
        <path d="M70 42 C58 18 46 12 36 16 C40 30 52 42 68 48 Z" fill="url(#lp1)"/>
        <path d="M72 44 C64 20 66 8 76 6 C80 18 80 32 74 46 Z" fill="url(#lp1)"/>
        <path d="M74 48 C52 38 26 42 14 58 C30 56 52 56 72 54 Z" fill="url(#lp1)"/>
        <path d="M74 52 C56 54 44 68 42 84 C52 74 62 64 76 56 Z" fill="url(#lp2)"/>
        <path d="M76 50 C74 66 78 76 84 82 C82 70 82 60 80 48 Z" fill="url(#lp2)"/>
      </g>
      <path d="M74 48 C64 46 56 49 52 52" fill="none" stroke="#c8cf92" stroke-width="2.4" stroke-linecap="round" opacity="0.65"/>
      <g stroke="#b8be82" stroke-width="1.15" stroke-linecap="round">
        <line x1="72" y1="49" x2="54" y2="51"/>
        <line x1="72" y1="50" x2="56" y2="57"/>
        <line x1="72" y1="51" x2="60" y2="61"/>
        <line x1="72" y1="50" x2="47" y2="58" stroke="#c8d6a8" stroke-width="1.35"/>
      </g>
      <g fill="#dfb24c" stroke="#9e7424" stroke-width="0.6">
        <ellipse cx="53" cy="51" rx="2.7" ry="1.5" transform="rotate(-14 53 51)"/>
        <ellipse cx="55" cy="57" rx="2.7" ry="1.5" transform="rotate(-8 55 57)"/>
        <ellipse cx="60" cy="61" rx="2.7" ry="1.5" transform="rotate(6 60 61)"/>
      </g>
      <circle cx="46" cy="58" r="2.2" fill="#edf2dc" stroke="#a6b593" stroke-width="0.7"/>
    </svg>
    """

    # Sculptural Pearl-White Elongated Lily Petals (inspired by curved lily petal reference) framing top-right corner
    lily_vine_user = """
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="up1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f7f5ed"/>
          <stop offset="55%" stop-color="#ebe7da"/>
          <stop offset="100%" stop-color="#cbc4b2"/>
        </linearGradient>
        <linearGradient id="up2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fffef9"/>
          <stop offset="65%" stop-color="#e7e3d6"/>
          <stop offset="100%" stop-color="#bfb8a6"/>
        </linearGradient>
      </defs>
      <g fill="#739480" stroke="#3c5749" stroke-width="0.85">
        <path d="M96 16 C86 8 76 6 68 6 C78 12 86 16 94 20 Z"/>
        <path d="M84 26 C70 30 60 36 52 44 C64 38 74 34 86 30 Z"/>
        <path d="M104 34 C112 42 115 50 116 58 C110 50 106 42 102 36 Z"/>
      </g>
      <g stroke="#b6afa0" stroke-width="0.95" stroke-linejoin="round">
        <path d="M98 16 C78 10 56 6 20 18 C40 28 64 28 92 20 Z" fill="url(#up1)"/>
        <path d="M104 14 C86 24 72 42 74 62 C86 52 100 36 108 16 Z" fill="url(#up2)"/>
        <path d="M100 34 C94 58 92 84 106 108 C116 86 116 58 104 34 Z" fill="url(#up1)"/>
      </g>
      <g fill="none" stroke="#c8c2b3" stroke-width="0.65" opacity="0.85">
        <path d="M28 18 C52 16 74 16 94 18"/>
        <path d="M76 56 C84 42 94 28 105 16"/>
        <path d="M106 100 C104 78 103 56 102 38"/>
      </g>
    </svg>
    """

    lily_vine_br = """
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <g fill="none" stroke="#628773" stroke-width="2" stroke-linecap="round">
        <path d="M8 110 C34 106 58 114 88 108 C104 104 108 94 110 76 C112 52 106 30 110 8"/>
        <path d="M24 106 C48 112 76 104 98 102 C108 100 112 84 106 60 C102 42 108 24 104 12" stroke="#8eb39e" stroke-width="1.2"/>
      </g>
      <g fill="#739a84" stroke="#344e41" stroke-width="0.9">
        <path d="M22 108 C28 116 38 116 42 110 C34 106 26 105 22 108 Z"/>
        <path d="M52 110 C60 117 70 116 74 109 C66 105 58 106 52 110 Z"/>
        <path d="M108 78 C116 72 116 62 109 57 C104 64 104 72 108 78 Z"/>
        <path d="M108 46 C115 40 115 28 108 24 C103 32 103 40 108 46 Z"/>
      </g>
      <g stroke="#d2b97e" stroke-width="1">
        <path d="M105 105 C96 100 90 91 88 84 C96 86 104 93 109 102 Z" fill="#f7f5ef"/>
        <circle cx="106" cy="103" r="2" fill="#e2c478"/>
      </g>
    </svg>
    """

    lily_seal = """
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 96">
      <path d="M27 56 L18 90 L30 82 L37 92 L41 60 Z" fill="#4c7461" stroke="#2c473a" stroke-width="1.2"/>
      <path d="M53 56 L62 90 L50 82 L43 92 L39 60 Z" fill="#6d947f" stroke="#2c473a" stroke-width="1.2"/>
      <circle cx="40" cy="36" r="28" fill="#c7ae72" stroke="#856e3d" stroke-width="2"/>
      <circle cx="40" cy="36" r="22" fill="#466959" stroke="#e2c478" stroke-width="1.8"/>
      <g fill="#f4f1e6" stroke="#c9af70" stroke-width="0.9">
        <path d="M40 35 C35 26 35 19 40 15 C45 19 45 26 40 35 Z"/>
        <path d="M40 37 C35 46 35 53 40 57 C45 53 45 46 40 37 Z"/>
        <path d="M39 36 C30 31 23 31 19 36 C23 41 30 41 39 36 Z"/>
        <path d="M41 36 C50 31 57 31 61 36 C57 41 50 41 41 36 Z"/>
      </g>
      <circle cx="40" cy="36" r="3.4" fill="#e2c478"/>
    </svg>
    """

    return {
        "rose": svg_to_data_uri(lily_char),
        "vine_user": svg_to_data_uri(lily_vine_user),
        "seal": svg_to_data_uri(lily_seal),
        "vine_br": svg_to_data_uri(lily_vine_br),
    }


def _make_briar_bookmark_svg(
    ribbon_top: str,
    ribbon_bot: str,
    trim: str,
    leaf_fill: str,
    leaf_stroke: str,
    petal_dark: str,
    petal_mid: str,
    petal_light: str,
    swirl: str,
) -> str:
    svg = f"""
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 84">
      <defs>
        <linearGradient id="brb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="{ribbon_top}"/>
          <stop offset="100%" stop-color="{ribbon_bot}"/>
        </linearGradient>
      </defs>
      <path d="M9 5 Q28 1 47 5 V79 L28 65 L9 79 Z" fill="url(#brb)" stroke="{trim}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M13 8.5 V71.5 L28 60.5 L43 71.5 V8.5" fill="none" stroke="{trim}" stroke-width="0.9" opacity="0.65"/>
      <g fill="{leaf_fill}" stroke="{leaf_stroke}" stroke-width="0.9" stroke-linejoin="round">
        <path d="M28 36 C19 30 13 24 12 18 C19 19 25 24 28 31 Z"/>
        <path d="M28 36 C37 30 43 24 44 18 C37 19 31 24 28 31 Z"/>
        <path d="M28 39 C20 44 15 50 15 56 C21 53 26 48 28 43 Z"/>
        <path d="M28 39 C36 44 41 50 41 56 C35 53 30 48 28 43 Z"/>
      </g>
      <path d="M28 46 V57" stroke="{leaf_stroke}" stroke-width="1.6" stroke-linecap="round"/>
      <g stroke="{petal_dark}" stroke-width="0.95" stroke-linejoin="round">
        <circle cx="28" cy="34" r="13.2" fill="{petal_dark}"/>
        <path d="M28 21.5 C34.5 21.5 39.5 26 40 32 C35 29.5 31 30 28 32 C25 30 21 29.5 16 32 C16.5 26 21.5 21.5 28 21.5 Z" fill="{petal_mid}"/>
        <path d="M16.5 33.5 C16 40.5 21.5 46 28 46.5 C34.5 46 40 40.5 39.5 33.5 C36 37 32 38.5 28 38.5 C24 38.5 20 37 16.5 33.5 Z" fill="{petal_mid}"/>
        <circle cx="28" cy="34" r="8.6" fill="{petal_light}"/>
      </g>
      <path d="M22.5 33.5 C22.5 28.8 27.5 26.8 31.4 29.4 C34.5 31.5 34.2 36.8 30.6 38.8 C27 40.8 22.4 38.8 22.8 34.4" fill="none" stroke="{petal_dark}" stroke-width="1.65" stroke-linecap="round"/>
      <path d="M25.2 34 C25.4 31.2 28.6 30.4 30.4 32.2 C31.8 33.6 31 36.2 28.5 36.6 C26.6 36.9 25.6 35.3 26.6 33.9 C27.4 32.8 29 33.1 29.1 34.3" fill="none" stroke="{swirl}" stroke-width="1.4" stroke-linecap="round"/>
      <circle cx="28" cy="14" r="2.1" fill="{trim}" opacity="0.9"/>
    </svg>
    """
    return svg_to_data_uri(svg)


def _make_lily_bookmark_svg(
    ribbon_top: str,
    ribbon_bot: str,
    trim: str,
    leaf_fill: str,
    leaf_stroke: str,
    petal_outer: str,
    petal_inner: str,
    petal_stroke: str,
    stamen: str,
) -> str:
    svg = f"""
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 84">
      <defs>
        <linearGradient id="lrb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="{ribbon_top}"/>
          <stop offset="100%" stop-color="{ribbon_bot}"/>
        </linearGradient>
      </defs>
      <path d="M9 5 Q28 1 47 5 V79 L28 65 L9 79 Z" fill="url(#lrb)" stroke="{trim}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M13 8.5 V71.5 L28 60.5 L43 71.5 V8.5" fill="none" stroke="{trim}" stroke-width="0.9" opacity="0.68"/>
      <g fill="{leaf_fill}" stroke="{leaf_stroke}" stroke-width="0.85" stroke-linejoin="round">
        <path d="M28 43 C20 45 14 50 13 57 C19 54 24 50 28 46 Z"/>
        <path d="M28 43 C36 45 42 50 43 57 C37 54 32 50 28 46 Z"/>
        <path d="M28 38 C20 32 14 25 13 19 C19 22 24 28 28 34 Z"/>
        <path d="M28 38 C36 32 42 25 43 19 C37 22 32 28 28 34 Z"/>
      </g>
      <path d="M28 45 V58" stroke="{leaf_stroke}" stroke-width="1.5" stroke-linecap="round"/>
      <g stroke="{petal_stroke}" stroke-width="0.9" stroke-linejoin="round">
        <path d="M28 35 C24 27 24.5 20 28 15.5 C31.5 20 32 27 28 35 Z" fill="{petal_inner}"/>
        <path d="M28 36 C24 44 24.5 50 28 53.5 C31.5 50 32 44 28 36 Z" fill="{petal_outer}"/>
        <path d="M27.5 35 C20 31.5 14.5 28 12.5 24 C17.5 24 23 27.5 28 34 Z" fill="{petal_outer}"/>
        <path d="M28.5 35 C36 31.5 41.5 28 43.5 24 C38.5 24 33 27.5 28 34 Z" fill="{petal_outer}"/>
        <path d="M27.5 36 C20.5 38 15 41.5 13.5 46 C18.5 45.5 23.5 42 28 37 Z" fill="{petal_inner}"/>
        <path d="M28.5 36 C35.5 38 41 41.5 42.5 46 C37.5 45.5 32.5 42 28 37 Z" fill="{petal_inner}"/>
      </g>
      <g stroke="{stamen}" stroke-width="1.05" stroke-linecap="round">
        <line x1="28" y1="35.5" x2="22.5" y2="29"/>
        <line x1="28" y1="35.5" x2="33.5" y2="29"/>
        <line x1="28" y1="35.5" x2="28" y2="26.5"/>
      </g>
      <g fill="{stamen}">
        <circle cx="22.2" cy="28.6" r="1.45"/>
        <circle cx="33.8" cy="28.6" r="1.45"/>
        <circle cx="28" cy="26" r="1.5"/>
        <circle cx="28" cy="35.5" r="2.2"/>
      </g>
      <circle cx="28" cy="11.2" r="1.9" fill="{trim}" opacity="0.9"/>
    </svg>
    """
    return svg_to_data_uri(svg)


def get_briar_bookmark_svgs() -> dict[str, str]:
    return {
        "red": _make_briar_bookmark_svg(
            "#b5283a", "#6e1420", "#e5c787", "#4f7d5d", "#26402e",
            "#5e0d18", "#c82d41", "#ef6878", "#fff0e6"
        ),
        "gray": _make_briar_bookmark_svg(
            "#7c8892", "#49535c", "#dde4ea", "#668075", "#354740",
            "#3c454d", "#9eaab4", "#dfe6ec", "#ffffff"
        ),
        "navy": _make_briar_bookmark_svg(
            "#2f5694", "#18305a", "#e5c98a", "#44746b", "#1e3d38",
            "#14274a", "#3d6bb5", "#7aa8f0", "#eef5ff"
        ),
    }


def get_lily_bookmark_svgs() -> dict[str, str]:
    return {
        "red": _make_lily_bookmark_svg(
            "#b03042", "#6c1825", "#ebd08e", "#5b8c6f", "#2c4c3a",
            "#f7cbd1", "#fff7f6", "#9a404e", "#e8be54"
        ),
        "gray": _make_lily_bookmark_svg(
            "#7b8790", "#4b555d", "#e2e8ec", "#6b8d7a", "#385043",
            "#d7e0e6", "#ffffff", "#5d6a73", "#e2cf92"
        ),
        "navy": _make_lily_bookmark_svg(
            "#305896", "#19325e", "#ebd08e", "#4b7d6f", "#21423a",
            "#bdd6f6", "#f7fbff", "#34578c", "#e8c258"
        ),
    }


def get_bookmark_svgs() -> dict[str, str]:
    return get_briar_bookmark_svgs()


def get_theme_icon_svgs() -> dict[str, str]:
    # Single velvety crimson rose petal (BriarStudy emblem)
    rose_petal = """
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <defs>
        <radialGradient id="rp" cx="68%" cy="54%" r="72%">
          <stop offset="0%" stop-color="#e34d5d"/>
          <stop offset="56%" stop-color="#a82435"/>
          <stop offset="100%" stop-color="#61121d"/>
        </radialGradient>
      </defs>
      <path d="M56 34 C48 24 41 12 31 11 C22 11 19 17 13 21 C8 25 6 31 10 37 C11 45 16 53 24 53 C30 53 33 49 41 48 C48 47 54 41 56 34 Z" fill="url(#rp)" stroke="#4c0d16" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M55 34 C46 37 35 37 22 33" fill="none" stroke="#d95c6b" stroke-width="1" opacity="0.65"/>
      <path d="M53 33 C44 29 36 22 28 16" fill="none" stroke="#d95c6b" stroke-width="0.9" opacity="0.5"/>
      <path d="M53 35 C44 41 34 45 24 47" fill="none" stroke="#d95c6b" stroke-width="0.9" opacity="0.45"/>
      <path d="M55.5 34 C53 32.5 50.5 33.5 48.5 35.2 C51 36.4 53.5 36.2 55.5 34 Z" fill="#f2dfd0" opacity="0.92"/>
    </svg>
    """

    # Reinterpreted brushed antique champagne-gold Fleur-de-lis (Lily Garden emblem)
    lily_crest = """
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <defs>
        <linearGradient id="fl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f7eed1"/>
          <stop offset="48%" stop-color="#dec076"/>
          <stop offset="100%" stop-color="#9e7d3b"/>
        </linearGradient>
      </defs>
      <g fill="url(#fl)" stroke="#6e5626" stroke-width="1.4" stroke-linejoin="round">
        <path d="M32 5 C24 14 22 25 29 41 H35 C42 25 40 14 32 5 Z"/>
        <path d="M29 41 C22 26 11 22 7 30 C4 36 9 43 16 42 C12 37 15 31 20 33 C24 35 26 38 27 41 Z"/>
        <path d="M35 41 C42 26 53 22 57 30 C60 36 55 43 48 42 C52 37 49 31 44 33 C40 35 38 38 37 41 Z"/>
        <path d="M29 45 C27 51 23 54 19 52 C17 50 18 46 21 46 C20 49 23 50 26 45 Z"/>
        <path d="M35 45 C37 51 41 54 45 52 C47 50 46 46 43 46 C44 49 41 50 38 45 Z"/>
        <path d="M29 45 L32 59 L35 45 Z"/>
        <rect x="23" y="40.5" width="18" height="4.8" rx="2.2"/>
      </g>
      <path d="M32 9 V39" stroke="#fff8e3" stroke-width="1.1" opacity="0.82"/>
    </svg>
    """

    return {
        "briar": svg_to_data_uri(rose_petal),
        "lily": svg_to_data_uri(lily_crest),
    }


def get_briar_svgs() -> dict[str, str]:
    return {
        'seal': '"data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 40 48\'%3E%3Cdefs%3E%3CradialGradient id=\'w\' cx=\'38%25\' cy=\'32%25\' r=\'68%25\'%3E%3Cstop offset=\'0%25\' stop-color=\'%23d43b4a\'/%3E%3Cstop offset=\'55%25\' stop-color=\'%239c1927\'/%3E%3Cstop offset=\'100%25\' stop-color=\'%23630d17\'/%3E%3C/radialGradient%3E%3ClinearGradient id=\'r\' x1=\'0\' y1=\'0\' x2=\'0\' y2=\'1\'%3E%3Cstop offset=\'0%25\' stop-color=\'%23991926\'/%3E%3Cstop offset=\'100%25\' stop-color=\'%235c0c15\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cellipse cx=\'20\' cy=\'21\' rx=\'15.5\' ry=\'15.5\' fill=\'%23000\' opacity=\'0.38\'/%3E%3Cpath d=\'M13 27 C10 34 8 40 5 45 L11.5 41.5 L15.5 46.5 C16.5 40 17.5 34 18.5 29 Z\' fill=\'url(%23r)\' stroke=\'%2333060b\' stroke-width=\'1\'/%3E%3Cpath d=\'M27 27 C30 34 32 40 35 45 L28.5 41.5 L24.5 46.5 C23.5 40 22.5 34 21.5 29 Z\' fill=\'url(%23r)\' stroke=\'%2333060b\' stroke-width=\'1\'/%3E%3Cpath d=\'M20 3 C23 3 24.4 5.6 27.2 5.2 C30 4.8 32.5 7 32.2 9.8 C32 12.4 35.2 13.6 35.8 16.4 C36.5 19.3 34.4 21.6 35 24.3 C35.5 27 33 29.6 30.4 29.8 C27.8 30 27 33.2 24.2 33.8 C21.5 34.4 19.8 32.2 17.4 33.3 C14.9 34.4 12.2 32.6 11.4 30 C10.6 27.5 7.4 27.6 6 25.1 C4.6 22.6 6.2 19.8 4.8 17.2 C3.5 14.7 5.6 12 8.2 11.2 C10.7 10.5 10.6 7.2 13.2 6 C15.8 4.8 17.4 3 20 3 Z\' fill=\'url(%23w)\' stroke=\'%233b060c\' stroke-width=\'1.2\'/%3E%3Cpath d=\'M10.5 11.8 C12.2 9.4 15.2 7.8 18.2 7.5\' fill=\'none\' stroke=\'%23f7b7be\' stroke-width=\'1.4\' stroke-linecap=\'round\' opacity=\'0.8\'/%3E%3Ccircle cx=\'20\' cy=\'19\' r=\'10.3\' fill=\'%23851420\' stroke=\'%23570b13\' stroke-width=\'1.2\'/%3E%3Ccircle cx=\'20\' cy=\'19\' r=\'9.2\' fill=\'none\' stroke=\'%23e89da5\' stroke-width=\'0.8\' opacity=\'0.65\'/%3E%3Cpath d=\'M14.8 17.6 C15.4 13.8 20.1 12.6 23.3 14.9 C25.9 16.8 25.8 21.1 22.9 23.2 C20.1 25.2 15.9 24.3 14.8 21.2\' fill=\'none\' stroke=\'%23f3dac0\' stroke-width=\'1.45\' stroke-linecap=\'round\'/%3E%3Cpath d=\'M17 19 C17.3 16.4 20.3 15.7 22 17.4 C23.3 18.7 22.9 21 20.9 21.7 C19.2 22.3 17.7 21 18.2 19.4 C18.6 18.2 20.2 18.1 20.6 19.2\' fill=\'none\' stroke=\'%23fff0de\' stroke-width=\'1.35\' stroke-linecap=\'round\'/%3E%3C/svg%3E"',
        'vine_br': '"data:image/svg+xml,%3Csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20viewBox=\'0%200%20110%20110\'%3E%3Cdefs%3E%3ClinearGradient%20id=\'bst1\'%20x1=\'0\'%20y1=\'1\'%20x2=\'1\'%20y2=\'0\'%3E%3Cstop%20offset=\'0%25\'%20stop-color=\'%235b7d5e\'/%3E%3Cstop%20offset=\'55%25\'%20stop-color=\'%23334d39\'/%3E%3Cstop%20offset=\'100%25\'%20stop-color=\'%2319291e\'/%3E%3C/linearGradient%3E%3ClinearGradient%20id=\'bst2\'%20x1=\'1\'%20y1=\'1\'%20x2=\'0\'%20y2=\'0\'%3E%3Cstop%20offset=\'0%25\'%20stop-color=\'%236e5745\'/%3E%3Cstop%20offset=\'60%25\'%20stop-color=\'%23423328\'/%3E%3Cstop%20offset=\'100%25\'%20stop-color=\'%23211812\'/%3E%3C/linearGradient%3E%3ClinearGradient%20id=\'bth\'%20x1=\'0\'%20y1=\'1\'%20x2=\'1\'%20y2=\'0\'%3E%3Cstop%20offset=\'0%25\'%20stop-color=\'%23a63845\'/%3E%3Cstop%20offset=\'100%25\'%20stop-color=\'%233d0f15\'/%3E%3C/linearGradient%3E%3ClinearGradient%20id=\'blf\'%20x1=\'0\'%20y1=\'1\'%20x2=\'1\'%20y2=\'0\'%3E%3Cstop%20offset=\'0%25\'%20stop-color=\'%235a8063\'/%3E%3Cstop%20offset=\'100%25\'%20stop-color=\'%231c3022\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath%20d=\'M16%2099%20C48%20100%2076%20100%2090%2086%20C100%2074%20100%2044%2098%2014\'%20fill=\'none\'%20stroke=\'%23000\'%20stroke-width=\'6.5\'%20stroke-linecap=\'round\'%20opacity=\'0.28\'/%3E%3Cpath%20d=\'M95%2036%20C86%2030%2083%2020%2088%2014%20C95%2020%2098%2028%2097%2037%20Z\'%20fill=\'url(%23blf)\'%20stroke=\'%23142419\'%20stroke-width=\'1.2\'/%3E%3Cpath%20d=\'M94%2064%20C84%2061%2078%2054%2081%2047%20C89%2050%2094%2056%2096%2064%20Z\'%20fill=\'url(%23blf)\'%20stroke=\'%23142419\'%20stroke-width=\'1.2\'/%3E%3Cpath%20d=\'M58%2098%20C52%2090%2043%2088%2038%2093%20C44%2099%2052%20101%2059%2099%20Z\'%20fill=\'url(%23blf)\'%20stroke=\'%23142419\'%20stroke-width=\'1.2\'/%3E%3Cpath%20d=\'M18%20100%20C40%2094%2058%20103%2077%2095%20C92%2089%2096%2072%2095%2052%20C94%2036%20101%2023%2096%209\'%20fill=\'none\'%20stroke=\'%2316100c\'%20stroke-width=\'5\'%20stroke-linecap=\'round\'/%3E%3Cpath%20d=\'M18%20100%20C40%2094%2058%20103%2077%2095%20C92%2089%2096%2072%2095%2052%20C94%2036%20101%2023%2096%209\'%20fill=\'none\'%20stroke=\'url(%23bst2)\'%20stroke-width=\'3\'%20stroke-linecap=\'round\'/%3E%3Cpath%20d=\'M10%20101%20C36%20103%2065%2098%2083%2089%20C97%2081%20102%2063%2099%2040%20C97%2026%2099%2015%2095%206\'%20fill=\'none\'%20stroke=\'%23101c14\'%20stroke-width=\'5.8\'%20stroke-linecap=\'round\'/%3E%3Cpath%20d=\'M10%20101%20C36%20103%2065%2098%2083%2089%20C97%2081%20102%2063%2099%2040%20C97%2026%2099%2015%2095%206\'%20fill=\'none\'%20stroke=\'url(%23bst1)\'%20stroke-width=\'3.6\'%20stroke-linecap=\'round\'/%3E%3Cpath%20d=\'M14%20100.5%20C38%20102%2065%2097.5%2082%2088.5%20C95.5%2080.5%20100.5%2063%2098%2040\'%20fill=\'none\'%20stroke=\'%238fb899\'%20stroke-width=\'0.9\'%20stroke-linecap=\'round\'%20opacity=\'0.65\'/%3E%3Cpath%20d=\'M96%2022%20C88%2018%2085%209%2092%206%20C96%204%20101%208%2098%2013\'%20fill=\'none\'%20stroke=\'%23101c14\'%20stroke-width=\'2.8\'%20stroke-linecap=\'round\'/%3E%3Cpath%20d=\'M96%2022%20C88%2018%2085%209%2092%206%20C96%204%20101%208%2098%2013\'%20fill=\'none\'%20stroke=\'url(%23bst1)\'%20stroke-width=\'1.6\'%20stroke-linecap=\'round\'/%3E%3Cpath%20d=\'M32%20101%20L28%2094%20L37%20100%20Z\'%20fill=\'url(%23bth)\'%20stroke=\'%2326090d\'%20stroke-width=\'0.9\'/%3E%3Cpath%20d=\'M64%2097%20L61%2089%20L69%2095%20Z\'%20fill=\'url(%23bth)\'%20stroke=\'%2326090d\'%20stroke-width=\'0.9\'/%3E%3Cpath%20d=\'M84%2087%20L80%2079%20L88%2084%20Z\'%20fill=\'url(%23bth)\'%20stroke=\'%2326090d\'%20stroke-width=\'0.9\'/%3E%3Cpath%20d=\'M99%2071%20L106%2067%20L99%2065%20Z\'%20fill=\'url(%23bth)\'%20stroke=\'%2326090d\'%20stroke-width=\'0.9\'/%3E%3Cpath%20d=\'M98%2049%20L90%2046%20L98%2043%20Z\'%20fill=\'url(%23bth)\'%20stroke=\'%2326090d\'%20stroke-width=\'0.9\'/%3E%3Cpath%20d=\'M98%2030%20L105%2026%20L98%2024%20Z\'%20fill=\'url(%23bth)\'%20stroke=\'%2326090d\'%20stroke-width=\'0.9\'/%3E%3Ccircle%20cx=\'87\'%20cy=\'85\'%20r=\'3.8\'%20fill=\'%239c1927\'%20stroke=\'%2333060c\'%20stroke-width=\'1.1\'/%3E%3Cpath%20d=\'M85.4%2083.8%20C86.5%2082.6%2088.3%2082.8%2088.8%2084.3\'%20fill=\'none\'%20stroke=\'%23f7b7be\'%20stroke-width=\'0.85\'%20stroke-linecap=\'round\'/%3E%3C/svg%3E"',
        'rose': '"data:image/svg+xml,%3Csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20viewBox=\'0%200%20100%20100\'%3E%3Cdefs%3E%3CradialGradient%20id=\'rp1\'%20cx=\'40%25\'%20cy=\'35%25\'%20r=\'65%25\'%3E%3Cstop%20offset=\'0%25\'%20stop-color=\'%23e04555\'/%3E%3Cstop%20offset=\'55%25\'%20stop-color=\'%23a61c2b\'/%3E%3Cstop%20offset=\'100%25\'%20stop-color=\'%235e0c16\'/%3E%3C/radialGradient%3E%3CradialGradient%20id=\'rp2\'%20cx=\'35%25\'%20cy=\'30%25\'%20r=\'70%25\'%3E%3Cstop%20offset=\'0%25\'%20stop-color=\'%23f05b69\'/%3E%3Cstop%20offset=\'50%25\'%20stop-color=\'%23b82233\'/%3E%3Cstop%20offset=\'100%25\'%20stop-color=\'%23690e19\'/%3E%3C/radialGradient%3E%3ClinearGradient%20id=\'lf\'%20x1=\'0\'%20y1=\'0\'%20x2=\'1\'%20y2=\'1\'%3E%3Cstop%20offset=\'0%25\'%20stop-color=\'%235c8566\'/%3E%3Cstop%20offset=\'55%25\'%20stop-color=\'%23375941\'/%3E%3Cstop%20offset=\'100%25\'%20stop-color=\'%231d3324\'/%3E%3C/linearGradient%3E%3ClinearGradient%20id=\'lf2\'%20x1=\'1\'%20y1=\'0\'%20x2=\'0\'%20y2=\'1\'%3E%3Cstop%20offset=\'0%25\'%20stop-color=\'%234d7356\'/%3E%3Cstop%20offset=\'100%25\'%20stop-color=\'%231a2e20\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cellipse%20cx=\'55\'%20cy=\'47\'%20rx=\'33\'%20ry=\'31\'%20fill=\'%23000\'%20opacity=\'0.34\'/%3E%3Cpath%20d=\'M48%2030%20C38%2014%2022%209%2011%2013%20C18%2023%2028%2033%2044%2037%20Z\'%20fill=\'url(%23lf)\'%20stroke=\'%23142419\'%20stroke-width=\'1.5\'%20stroke-linejoin=\'round\'/%3E%3Cpath%20d=\'M45%2034%20C33%2026%2023%2019%2015%2015\'%20fill=\'none\'%20stroke=\'%238fb899\'%20stroke-width=\'0.9\'%20stroke-linecap=\'round\'%20opacity=\'0.8\'/%3E%3Cpath%20d=\'M60%2028%20C68%2015%2080%2010%2090%2014%20C85%2024%2076%2033%2063%2036%20Z\'%20fill=\'url(%23lf2)\'%20stroke=\'%23142419\'%20stroke-width=\'1.4\'%20stroke-linejoin=\'round\'/%3E%3Cpath%20d=\'M62%2032%20C72%2025%2080%2020%2086%2016\'%20fill=\'none\'%20stroke=\'%238fb899\'%20stroke-width=\'0.85\'%20stroke-linecap=\'round\'%20opacity=\'0.75\'/%3E%3Cpath%20d=\'M36%2048%20C20%2046%2010%2053%206%2063%20C18%2064%2031%2061%2041%2054%20Z\'%20fill=\'url(%23lf2)\'%20stroke=\'%23142419\'%20stroke-width=\'1.5\'%20stroke-linejoin=\'round\'/%3E%3Cpath%20d=\'M38%2051%20C25%2053%2016%2057%2010%2061\'%20fill=\'none\'%20stroke=\'%238fb899\'%20stroke-width=\'0.85\'%20stroke-linecap=\'round\'%20opacity=\'0.75\'/%3E%3Cpath%20d=\'M66%2056%20C78%2065%2086%2078%2083%2091%20C71%2085%2062%2074%2058%2061%20Z\'%20fill=\'url(%23lf)\'%20stroke=\'%23142419\'%20stroke-width=\'1.5\'%20stroke-linejoin=\'round\'/%3E%3Cpath%20d=\'M62%2059%20C70%2069%2076%2078%2080%2086\'%20fill=\'none\'%20stroke=\'%238fb899\'%20stroke-width=\'0.9\'%20stroke-linecap=\'round\'%20opacity=\'0.8\'/%3E%3Cpath%20d=\'M46%2062%20C40%2074%2039%2084%2046%2092%20C53%2084%2056%2074%2054%2063%20Z\'%20fill=\'url(%23lf2)\'%20stroke=\'%23142419\'%20stroke-width=\'1.4\'%20stroke-linejoin=\'round\'/%3E%3Cpath%20d=\'M50%2064%20C47%2073%2046%2081%2046%2088\'%20fill=\'none\'%20stroke=\'%238fb899\'%20stroke-width=\'0.85\'%20stroke-linecap=\'round\'%20opacity=\'0.75\'/%3E%3Cpath%20d=\'M53%2020%20C67%2018%2079%2027%2080%2041%20C81%2055%2071%2067%2057%2069%20C42%2071%2029%2061%2028%2047%20C27%2032%2038%2021%2053%2020%20Z\'%20fill=\'url(%23rp1)\'%20stroke=\'%2333060c\'%20stroke-width=\'1.6\'/%3E%3Cpath%20d=\'M36%2028%20C44%2019%2060%2018%2069%2026%20C64%2029%2054%2027%2046%2031%20C39%2034%2035%2042%2033%2048%20C27%2042%2029%2033%2036%2028%20Z\'%20fill=\'url(%23rp2)\'%20stroke=\'%2333060c\'%20stroke-width=\'1.4\'/%3E%3Cpath%20d=\'M73%2029%20C82%2037%2082%2052%2074%2061%20C71%2053%2073%2044%2068%2037%20C64%2031%2058%2029%2053%2028%20C61%2025%2068%2025%2073%2029%20Z\'%20fill=\'url(%23rp1)\'%20stroke=\'%2333060c\'%20stroke-width=\'1.4\'/%3E%3Cpath%20d=\'M31%2052%20C34%2064%2047%2072%2060%2069%20C55%2064%2045%2064%2039%2058%20C34%2053%2033%2047%2032%2042%20C29%2045%2029%2049%2031%2052%20Z\'%20fill=\'url(%23rp1)\'%20stroke=\'%2333060c\'%20stroke-width=\'1.4\'/%3E%3Cpath%20d=\'M54%2027%20C64%2027%2072%2035%2071%2046%20C70%2057%2060%2064%2049%2062%20C38%2060%2033%2050%2036%2039%20C39%2031%2046%2027%2054%2027%20Z\'%20fill=\'url(%23rp2)\'%20stroke=\'%2333060c\'%20stroke-width=\'1.4\'/%3E%3Cpath%20d=\'M43%2044%20C43%2035%2052%2030%2060%2034%20C67%2038%2067%2049%2060%2055%20C53%2060%2042%2057%2040%2049\'%20fill=\'none\'%20stroke=\'%2333060c\'%20stroke-width=\'2.1\'%20stroke-linecap=\'round\'/%3E%3Cpath%20d=\'M44%2043%20C44%2036%2052%2031%2059%2035%20C65%2039%2065%2048%2059%2053%20C53%2058%2044%2055%2042%2048\'%20fill=\'none\'%20stroke=\'%23f5b8bf\'%20stroke-width=\'1.1\'%20stroke-linecap=\'round\'%20opacity=\'0.85\'/%3E%3Cpath%20d=\'M48%2045%20C48%2039%2055%2037%2059%2041%20C62%2045%2060%2051%2054%2051%20C49%2051%2047%2046%2050%2043%20C52%2040%2056%2041%2056%2045%20C56%2047%2053%2048%2052%2046\'%20fill=\'none\'%20stroke=\'%2333060c\'%20stroke-width=\'1.9\'%20stroke-linecap=\'round\'/%3E%3Cpath%20d=\'M49%2044%20C49%2040%2055%2038%2058%2042%20C60%2045%2058%2049%2054%2050%20C50%2050%2048%2046%2051%2043%20C53%2041%2055%2042%2055%2044\'%20fill=\'none\'%20stroke=\'%23fde0e3\'%20stroke-width=\'1\'%20stroke-linecap=\'round\'%20opacity=\'0.9\'/%3E%3Cpath%20d=\'M39%2027%20C45%2022%2054%2021%2061%2023\'%20fill=\'none\'%20stroke=\'%23f7b7be\'%20stroke-width=\'1.1\'%20stroke-linecap=\'round\'%20opacity=\'0.75\'/%3E%3Cpath%20d=\'M75%2037%20C77%2043%2076%2050%2073%2055\'%20fill=\'none\'%20stroke=\'%23f7b7be\'%20stroke-width=\'1\'%20stroke-linecap=\'round\'%20opacity=\'0.65\'/%3E%3C/svg%3E"',
        'vine_user': '"data:image/svg+xml,%3Csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20viewBox=\'0%200%20110%20110\'%3E%3Cdefs%3E%3ClinearGradient%20id=\'st1\'%20x1=\'0\'%20y1=\'0\'%20x2=\'1\'%20y2=\'1\'%3E%3Cstop%20offset=\'0%25\'%20stop-color=\'%235b7d5e\'/%3E%3Cstop%20offset=\'50%25\'%20stop-color=\'%23344f3a\'/%3E%3Cstop%20offset=\'100%25\'%20stop-color=\'%231b2b20\'/%3E%3C/linearGradient%3E%3ClinearGradient%20id=\'st2\'%20x1=\'1\'%20y1=\'0\'%20x2=\'0\'%20y2=\'1\'%3E%3Cstop%20offset=\'0%25\'%20stop-color=\'%23735c49\'/%3E%3Cstop%20offset=\'55%25\'%20stop-color=\'%2347372b\'/%3E%3Cstop%20offset=\'100%25\'%20stop-color=\'%23241b15\'/%3E%3C/linearGradient%3E%3ClinearGradient%20id=\'th\'%20x1=\'0\'%20y1=\'0\'%20x2=\'1\'%20y2=\'1\'%3E%3Cstop%20offset=\'0%25\'%20stop-color=\'%23a63845\'/%3E%3Cstop%20offset=\'100%25\'%20stop-color=\'%233d0f15\'/%3E%3C/linearGradient%3E%3ClinearGradient%20id=\'ulf\'%20x1=\'0\'%20y1=\'0\'%20x2=\'1\'%20y2=\'1\'%3E%3Cstop%20offset=\'0%25\'%20stop-color=\'%235a8063\'/%3E%3Cstop%20offset=\'100%25\'%20stop-color=\'%231e3324\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath%20d=\'M18%2011%20C46%2010%2074%2010%2088%2022%20C100%2034%20100%2064%2098%2094\'%20fill=\'none\'%20stroke=\'%23000\'%20stroke-width=\'7\'%20stroke-linecap=\'round\'%20opacity=\'0.28\'/%3E%3Cpath%20d=\'M48%2011%20C41%204%2032%204%2027%209%20C34%2014%2042%2015%2049%2013%20Z\'%20fill=\'url(%23ulf)\'%20stroke=\'%23142419\'%20stroke-width=\'1.2\'/%3E%3Cpath%20d=\'M96%2058%20C104%2051%20106%2042%20101%2037%20C95%2043%2093%2051%2095%2059%20Z\'%20fill=\'url(%23ulf)\'%20stroke=\'%23142419\'%20stroke-width=\'1.2\'/%3E%3Cpath%20d=\'M84%2022%20C79%2014%2071%2013%2065%2018%20C71%2023%2078%2026%2085%2024%20Z\'%20fill=\'url(%23ulf)\'%20stroke=\'%23142419\'%20stroke-width=\'1.2\'/%3E%3Cpath%20d=\'M12%2013%20C34%2019%2052%207%2072%2013%20C88%2018%2093%2033%2095%2052%20C97%2069%2091%2084%2096%2098\'%20fill=\'none\'%20stroke=\'%2316100c\'%20stroke-width=\'5.2\'%20stroke-linecap=\'round\'/%3E%3Cpath%20d=\'M12%2013%20C34%2019%2052%207%2072%2013%20C88%2018%2093%2033%2095%2052%20C97%2069%2091%2084%2096%2098\'%20fill=\'none\'%20stroke=\'url(%23st2)\'%20stroke-width=\'3.2\'%20stroke-linecap=\'round\'/%3E%3Cpath%20d=\'M22%209%20C45%207%2068%2014%2084%2023%20C98%2031%20102%2048%2099%2070%20C97%2083%2099%2095%2096%20104\'%20fill=\'none\'%20stroke=\'%23101c14\'%20stroke-width=\'6\'%20stroke-linecap=\'round\'/%3E%3Cpath%20d=\'M22%209%20C45%207%2068%2014%2084%2023%20C98%2031%20102%2048%2099%2070%20C97%2083%2099%2095%2096%20104\'%20fill=\'none\'%20stroke=\'url(%23st1)\'%20stroke-width=\'3.8\'%20stroke-linecap=\'round\'/%3E%3Cpath%20d=\'M26%208.5%20C46%207%2068%2013.5%2083%2022%20C96%2030%20100.5%2046%2098%2068\'%20fill=\'none\'%20stroke=\'%238fb899\'%20stroke-width=\'0.9\'%20stroke-linecap=\'round\'%20opacity=\'0.65\'/%3E%3Cpath%20d=\'M81%2021%20C91%2012%20103%2017%2098%2028%20C94%2035%2084%2034%2083%2027\'%20fill=\'none\'%20stroke=\'%23101c14\'%20stroke-width=\'3.4\'%20stroke-linecap=\'round\'/%3E%3Cpath%20d=\'M81%2021%20C91%2012%20103%2017%2098%2028%20C94%2035%2084%2034%2083%2027\'%20fill=\'none\'%20stroke=\'url(%23st1)\'%20stroke-width=\'2\'%20stroke-linecap=\'round\'/%3E%3Cpath%20d=\'M36%209%20L31%202%20L41%208%20Z\'%20fill=\'url(%23th)\'%20stroke=\'%2326090d\'%20stroke-width=\'0.9\'/%3E%3Cpath%20d=\'M58%2012%20L55%2020%20L63%2014%20Z\'%20fill=\'url(%23th)\'%20stroke=\'%2326090d\'%20stroke-width=\'0.9\'/%3E%3Cpath%20d=\'M75%2016%20L80%209%20L80%2019%20Z\'%20fill=\'url(%23th)\'%20stroke=\'%2326090d\'%20stroke-width=\'0.9\'/%3E%3Cpath%20d=\'M95%2038%20L86%2042%20L95%2044%20Z\'%20fill=\'url(%23th)\'%20stroke=\'%2326090d\'%20stroke-width=\'0.9\'/%3E%3Cpath%20d=\'M100%2056%20L107%2061%20L99%2062%20Z\'%20fill=\'url(%23th)\'%20stroke=\'%2326090d\'%20stroke-width=\'0.9\'/%3E%3Cpath%20d=\'M97%2076%20L89%2079%20L97%2082%20Z\'%20fill=\'url(%23th)\'%20stroke=\'%2326090d\'%20stroke-width=\'0.9\'/%3E%3Cpath%20d=\'M97%2090%20L104%2094%20L96%2095%20Z\'%20fill=\'url(%23th)\'%20stroke=\'%2326090d\'%20stroke-width=\'0.9\'/%3E%3Ccircle%20cx=\'86\'%20cy=\'25\'%20r=\'4.2\'%20fill=\'%239c1927\'%20stroke=\'%2333060c\'%20stroke-width=\'1.1\'/%3E%3Cpath%20d=\'M84.3%2023.6%20C85.5%2022.3%2087.6%2022.5%2088.2%2024.2\'%20fill=\'none\'%20stroke=\'%23f7b7be\'%20stroke-width=\'0.9\'%20stroke-linecap=\'round\'/%3E%3C/svg%3E"',
    }
