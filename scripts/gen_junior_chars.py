# -*- coding: utf-8 -*-
"""Gera Terry / Ryu / Homem Misterioso no estilo flat do Chester V1.
Saida: D:\\projetos\\junior\\svgs\\fixed\\
"""
from pathlib import Path

OUT = Path(r"D:\projetos\junior\svgs\fixed")
OUT.mkdir(parents=True, exist_ok=True)
O = "#241A16"

PAL = {
    "terry": dict(
        skin="#F4BA92", skin_sh="#DF9E74",
        hair="#F4C443", hair_sh="#D9A526",
        main="#C82328", main_sh="#99181C",
        tee="#F7F7F7", tee_sh="#DCDCE0",
        pants="#2E5282", pants_sh="#1F395E",
        shoe="#C82328", shoe_sh="#99181C", sole="#F7F7F7",
        glove="#2B2A2E", glove_sh="#1A191C",
        accent="#E2B93B", belt="#2B2A2E",
        band="#C82328", band_sh="#99181C",
    ),
    "ryu": dict(
        skin="#E8B48C", skin_sh="#D19A72",
        hair="#2E2119", hair_sh="#1E1510",
        main="#F7F7F7", main_sh="#DCDCE0",
        tee="#F7F7F7", tee_sh="#DCDCE0",
        pants="#F7F7F7", pants_sh="#DCDCE0",
        shoe="#E8B48C", shoe_sh="#D19A72", sole="#E8B48C",
        glove="#C82328", glove_sh="#99181C",
        accent="#E2B93B", belt="#1E1E22",
        band="#C82328", band_sh="#99181C",
    ),
    "misterioso": dict(
        skin="#F4BA92", skin_sh="#DF9E74",
        hair="#4A3323", hair_sh="#332214",
        main="#6B4226", main_sh="#4E2F1A",
        tee="#EDEDED", tee_sh="#CFCFCF",
        pants="#2E4A6E", pants_sh="#1F3550",
        shoe="#2B1D14", shoe_sh="#1A1109", sole="#17100A",
        glove="#F4BA92", glove_sh="#DF9E74",
        accent="#C9A227", belt="#2B1D14",
        band="#6B4226", band_sh="#4E2F1A",
    ),
}


def style(p):
    s = [
        ".outline{stroke:%s;stroke-width:14;stroke-linecap:round;stroke-linejoin:round}" % O,
        ".thin{stroke:%s;stroke-width:8;stroke-linecap:round;stroke-linejoin:round;fill:none}" % O,
        ".thin2{stroke:%s;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;fill:none;opacity:1}" % O,
        ".skin{fill:%s}.skin-sh{fill:%s}" % (p["skin"], p["skin_sh"]),
        ".hair{fill:%s}.hair-sh{fill:%s}" % (p["hair"], p["hair_sh"]),
        ".main{fill:%s}.main-sh{fill:%s}" % (p["main"], p["main_sh"]),
        ".tee{fill:%s}.tee-sh{fill:%s}" % (p["tee"], p["tee_sh"]),
        ".pants{fill:%s}.pants-sh{fill:%s}" % (p["pants"], p["pants_sh"]),
        ".shoe{fill:%s}.shoe-sh{fill:%s}.sole{fill:%s}" % (p["shoe"], p["shoe_sh"], p["sole"]),
        ".glove{fill:%s}.glove-sh{fill:%s}" % (p["glove"], p["glove_sh"]),
        ".band{fill:%s}.band-sh{fill:%s}" % (p["band"], p["band_sh"]),
        ".belt{fill:%s}" % p["belt"],
        ".accent{fill:%s}" % p["accent"],
        ".eye{fill:#FFFFFF}",
        ".ink{fill:%s}" % O,
        ".strand{stroke:%s;stroke-width:6;fill:none;stroke-linecap:round}" % p["hair_sh"],
    ]
    return "<style>" + "".join(s) + "</style>"


# ---------------- ROSTOS ----------------
FACES = {
    "calm": """
    <rect class="eye outline" x="-70" y="-22" width="48" height="52" rx="21"/>
    <circle class="ink" cx="-46" cy="4" r="9"/>
    <rect class="eye outline" x="22" y="-22" width="48" height="52" rx="21"/>
    <circle class="ink" cx="46" cy="4" r="9"/>
    <path class="thin" d="M -70 -28 Q -48 -34 -26 -28"/>
    <path class="thin" d="M 70 -28 Q 48 -34 26 -28"/>
    <path class="thin" d="M -22 54 Q 0 66 22 54"/>""",
    "confident": """
    <rect class="eye outline" x="-70" y="-22" width="48" height="52" rx="21"/>
    <circle class="ink" cx="-46" cy="4" r="9"/>
    <rect class="eye outline" x="22" y="-22" width="48" height="52" rx="21"/>
    <circle class="ink" cx="46" cy="4" r="9"/>
    <path class="thin" d="M -70 -32 L -24 -20"/>
    <path class="thin" d="M 70 -34 L 24 -20"/>
    <path class="thin" d="M -26 50 Q 4 72 30 46"/>""",
    "surprised": """
    <rect class="eye outline" x="-72" y="-26" width="52" height="58" rx="23"/>
    <circle class="ink" cx="-46" cy="3" r="7"/>
    <rect class="eye outline" x="20" y="-26" width="52" height="58" rx="23"/>
    <circle class="ink" cx="46" cy="3" r="7"/>
    <path class="thin" d="M -68 -42 Q -46 -52 -26 -40"/>
    <path class="thin" d="M 26 -40 Q 46 -52 68 -42"/>
    <ellipse fill="#7A2424" class="outline" cx="0" cy="60" rx="14" ry="18"/>""",
    "happy": """
    <rect class="eye outline" x="-70" y="-20" width="48" height="50" rx="21"/>
    <circle class="ink" cx="-46" cy="5" r="9"/>
    <rect class="eye outline" x="22" y="-20" width="48" height="50" rx="21"/>
    <circle class="ink" cx="46" cy="5" r="9"/>
    <path class="thin" d="M -68 -32 Q -46 -40 -26 -30"/>
    <path class="thin" d="M 26 -30 Q 46 -40 68 -32"/>
    <path class="eye outline" d="M -32 46 Q 0 82 32 46 Z"/>""",
    "fight": """
    <rect class="eye outline" x="-70" y="-14" width="48" height="44" rx="19"/>
    <circle class="ink" cx="-44" cy="6" r="9"/>
    <rect class="eye outline" x="22" y="-14" width="48" height="44" rx="19"/>
    <circle class="ink" cx="44" cy="6" r="9"/>
    <path class="thin" d="M -72 -30 L -22 -14"/>
    <path class="thin" d="M 72 -30 L 22 -14"/>
    <path class="thin" d="M -24 58 Q 0 48 24 58"/>""",
    "serious": """
    <rect class="eye outline" x="-70" y="-19" width="48" height="48" rx="20"/>
    <circle class="ink" cx="-44" cy="4" r="8"/>
    <rect class="eye outline" x="22" y="-19" width="48" height="48" rx="20"/>
    <circle class="ink" cx="44" cy="4" r="8"/>
    <path class="thin" d="M -70 -26 L -24 -30"/>
    <path class="thin" d="M 70 -26 L 24 -30"/>
    <path class="thin" d="M -20 56 L 20 56"/>""",
    "focused": """
    <rect class="eye outline" x="-70" y="-9" width="48" height="34" rx="16"/>
    <circle class="ink" cx="-44" cy="7" r="8"/>
    <rect class="eye outline" x="22" y="-9" width="48" height="34" rx="16"/>
    <circle class="ink" cx="44" cy="7" r="8"/>
    <path class="thin" d="M -68 -20 L -24 -32"/>
    <path class="thin" d="M 68 -20 L 24 -32"/>
    <path class="thin" d="M -18 58 Q 0 52 18 58"/>""",
    "stern": """
    <rect class="eye outline" x="-70" y="-18" width="48" height="46" rx="20"/>
    <circle class="ink" cx="-44" cy="4" r="8"/>
    <rect class="eye outline" x="22" y="-18" width="48" height="46" rx="20"/>
    <circle class="ink" cx="44" cy="4" r="8"/>
    <path class="thin" d="M -68 -24 L -24 -32"/>
    <path class="thin" d="M 68 -24 L 24 -32"/>
    <path class="thin" d="M -18 56 Q 0 62 18 56"/>""",
}

NOSE = '<path class="thin" d="M -8 24 Q 0 34 8 24"/>'


def star(cx, cy, ro, ri, fill):
    import math
    pts = []
    for i in range(10):
        ang = math.radians(-90 + i * 36)
        r = ro if i % 2 == 0 else ri
        pts.append("%.1f,%.1f" % (cx + r * math.cos(ang), cy + r * math.sin(ang)))
    return '<polygon fill="%s" points="%s"/>' % (fill, " ".join(pts))


def ears(p):
    return ('<circle class="skin outline" cx="-118" cy="10" r="26"/>'
            '<circle class="skin outline" cx="118" cy="10" r="26"/>')


def head_shape(p):
    return ('<rect class="skin outline" x="-112" y="-105" width="224" height="205" rx="78" ry="78"/>'
            '<path class="skin-sh" d="M -102 -35 Q 0 -15 102 -35 L 95 -65 L -95 -65 Z"/>')


def head(p, face, kind):
    hair_back = ""
    locks = ""
    if kind == "terry":
        lock_l = ('<path class="hair outline" d="M -86 -62 C -126 0, -130 84, -116 138 '
                  'C -110 120, -104 108, -98 96 C -102 60, -98 18, -82 -40 Z"/>'
                  '<path class="hair-sh" d="M -118 24 C -124 64, -122 96, -114 122 L -106 108 '
                  'C -112 84, -112 50, -108 26 Z"/>')
        lock_r = ('<path class="hair outline" d="M 86 -62 C 126 0, 130 84, 116 138 '
                  'C 110 120, 104 108, 98 96 C 102 60, 98 18, 82 -40 Z"/>'
                  '<path class="hair-sh" d="M 118 24 C 124 64, 122 96, 114 122 L 106 108 '
                  'C 112 84, 112 50, 108 26 Z"/>')
        hair_back = ""
        locks = lock_l + lock_r
        front = ('<path class="main outline" d="M -112 -62 C -112 -150, -62 -170, 0 -170 '
                 'C 62 -170, 112 -150, 112 -62 Z"/>'
                 '<path class="main-sh" d="M -62 -62 C -62 -144, 62 -144, 62 -62 Z"/>'
                 '<path class="thin2" d="M 0 -134 L 0 -78"/>'
                 + star(0, -112, 25, 10.5, "#F7F7F7") +
                 '<path class="main outline" d="M -134 -84 C -86 -70, 86 -70, 134 -84 '
                 'C 140 -60, 80 -44, 0 -44 C -80 -44, -140 -60, -134 -84 Z"/>'
                 '<path class="main-sh" d="M -122 -68 C -74 -60, 74 -60, 122 -68 '
                 'C 118 -56, 62 -52, 0 -52 C -62 -52, -118 -56, -122 -68 Z"/>')
    elif kind == "ryu":
        hair_back = ('<path class="band outline" d="M 112 -54 C 150 -84 178 -62 206 -34 '
                     'C 186 -42 160 -30 134 -34 Z"/>'
                     '<path class="band outline" d="M 110 -36 C 148 -60 170 -36 196 -2 '
                     'C 176 -14 152 -2 128 -10 Z"/>')
        front = ('<path class="hair outline" d="M -114 -58 C -120 -104, -92 -132, -56 -140 '
                 'L -66 -120 L -40 -142 L -30 -118 L -6 -144 L 4 -118 L 30 -142 L 40 -116 '
                 'L 66 -138 L 72 -114 L 96 -132 C 116 -118, 122 -90, 114 -58 Z"/>'
                 '<path class="strand" d="M -78 -108 C -40 -126, 40 -126, 78 -108"/>'
                 '<path class="hair outline" d="M -114 -44 L -110 16 L -98 16 L -100 -44 Z"/>'
                 '<path class="hair outline" d="M 114 -44 L 110 16 L 98 16 L 100 -44 Z"/>'
                 '<rect class="band outline" x="-118" y="-84" width="236" height="24" rx="12"/>'
                 '<path class="band-sh thin" d="M -108 -72 L 108 -72" opacity="0.5"/>')
    else:  # misterioso
        hair_back = ''
        front = ('<path class="hair outline" d="M -114 -38 C -114 -108, -58 -132, -6 -130 '
                 'C 48 -128, 114 -104, 114 -38 L 108 -6 '
                 'C 104 -26, 100 -40, 94 -54 C 68 -46, 42 -42, 18 -48 L 0 -44 L -18 -48 '
                 'C -42 -42, -68 -46, -94 -54 C -100 -40, -104 -26, -108 -6 Z"/>'
                 '<path class="hair-sh" d="M -108 -62 C -100 -102, -74 -120, -40 -126 '
                 'C -70 -114, -92 -92, -98 -58 Z"/>'
                 '<path class="strand" d="M -72 -100 C -40 -116, 40 -116, 72 -100"/>'
                 '<path class="thin2" d="M 34 -122 C 22 -96, 2 -72, -30 -58"/>')
    return ('<g class="head">' + hair_back + ears(p) + head_shape(p) + locks +
            FACES[face] + NOSE + front + '</g>')


def terry_back_hair(p):
    """Cabelo comprido caindo por tras dos ombros (desenhado antes do tronco)."""
    return ('<path class="hair outline" d="M -108 -60 C -136 6, -136 76, -122 134 '
            'L -110 120 L -100 138 L -90 92 L -84 66 L 84 66 L 90 92 L 100 138 '
            'L 110 120 L 122 134 C 136 76, 136 6, 108 -60 Z"/>'
            '<path class="hair-sh" d="M -128 40 C -134 86, -130 116, -120 130 L -108 118 '
            'C -116 96, -118 66, -114 42 Z"/>'
            '<path class="hair-sh" d="M 128 40 C 134 86, 130 116, 120 130 L 108 118 '
            'C 116 96, 118 66, 114 42 Z"/>')


def head_back(p):
    return ('<g class="head">'
            '<circle class="skin outline" cx="-118" cy="10" r="26"/>'
            '<circle class="skin outline" cx="118" cy="10" r="26"/>'
            '<rect class="skin outline" x="-112" y="-105" width="224" height="205" rx="78" ry="78"/>'
            '<path class="hair outline" d="M -114 -28 C -114 -132, -58 -150, 0 -150 '
            'C 58 -150, 114 -132, 114 -28 C 114 30, 74 58, 0 66 '
            'C -74 58, -114 30, -114 -28 Z"/>'
            '<path class="thin2" d="M -62 -134 C -70 -72, -64 -14, -44 16"/>'
            '<path class="thin2" d="M 0 -144 L 0 32"/>'
            '<path class="thin2" d="M 62 -134 C 70 -72, 64 -14, 44 16"/>'
            '</g>')


# ---------------- TORSO ----------------
NECK = '<rect class="skin outline" x="-26" y="-52" width="52" height="64" rx="13"/>'


def torso_terry(p):
    return (
        NECK +
        '<rect class="tee outline" x="-64" y="-10" width="128" height="135" rx="18"/>'
        '<rect class="tee-sh" x="-56" y="88" width="112" height="24"/>'
        '<rect class="belt outline" x="-68" y="112" width="136" height="24" rx="6"/>'
        '<rect class="accent thin" x="-16" y="110" width="32" height="28" rx="4"/>'
        '<path class="main outline" d="M -72 -14 L -24 -14 L -24 114 L -74 114 Z"/>'
        '<path class="main-sh" d="M -70 72 L -28 72 L -28 110 L -70 110 Z"/>'
        '<path class="thin" d="M -60 78 L -36 78"/>'
        '<path class="main outline" d="M 24 -14 L 72 -14 L 74 114 L 24 114 Z"/>'
        '<path class="main-sh" d="M 28 72 L 70 72 L 70 110 L 28 110 Z"/>'
        '<path class="thin" d="M 36 78 L 60 78"/>'
        '<path class="main outline" d="M -78 -24 L -32 -24 L -22 14 L -72 10 Z"/>'
        '<path class="main outline" d="M 78 -24 L 32 -24 L 22 14 L 72 10 Z"/>'
        '<path class="tee thin" d="M -74 -12 L -84 26 L -68 28 Z"/>'
        '<path class="tee thin" d="M 74 -12 L 84 26 L 68 28 Z"/>'
    )


def torso_ryu(p):
    return (
        NECK +
        '<rect class="main outline" x="-66" y="-10" width="132" height="140" rx="16"/>'
        '<path class="skin outline" d="M -26 -14 L 0 40 L 26 -14 Z"/>'
        '<path class="main outline" d="M -68 -16 L -42 -16 L 6 88 L -18 96 Z"/>'
        '<path class="main outline" d="M 68 -16 L 42 -16 L -6 88 L 18 96 Z"/>'
        '<path class="main-sh" d="M -62 -8 L -46 -8 L -2 80 L -14 84 Z"/>'
        '<path class="thin" d="M 62 -10 L 46 -10 L 2 78 L 14 82" opacity="0.35"/>'
        '<rect class="belt outline" x="-70" y="94" width="140" height="28" rx="5"/>'
        '<rect class="belt outline" x="-18" y="100" width="36" height="38" rx="6"/>'
        '<path class="belt outline" d="M -14 134 L -8 172 L 0 134 Z"/>'
        '<path class="belt outline" d="M 4 134 L 12 172 L 20 134 Z"/>'
    )


def torso_m(p):
    return (
        NECK +
        '<rect class="tee outline" x="-48" y="-10" width="96" height="132" rx="14"/>'
        '<path class="main outline" d="M -74 -14 L -40 -14 L -28 118 L -76 118 Z"/>'
        '<path class="main outline" d="M 74 -14 L 40 -14 L 28 118 L 76 118 Z"/>'
        '<path class="main-sh" d="M -70 60 L -32 60 L -28 112 L -70 112 Z"/>'
        '<path class="main-sh" d="M 70 60 L 32 60 L 28 112 L 70 112 Z"/>'
        '<path class="main outline" d="M -80 -24 L -42 -24 L -30 12 L -72 6 Z"/>'
        '<path class="main outline" d="M 80 -24 L 42 -24 L 30 12 L 72 6 Z"/>'
        '<path class="main-sh outline" d="M -40 -14 L -18 2 L -30 34 L -48 20 Z"/>'
        '<path class="main-sh outline" d="M 40 -14 L 18 2 L 30 34 L 48 20 Z"/>'
        '<rect class="belt outline" x="-68" y="112" width="136" height="22" rx="5"/>'
    )


def torso_m_back(p):
    txt = ('font-family="Arial Black, Arial, sans-serif" font-size="22" font-weight="900" '
           'fill="#F7F7F7" stroke="%s" stroke-width="3" paint-order="stroke" letter-spacing="0.5"' % O)
    return (
        NECK +
        '<rect class="main outline" x="-72" y="-14" width="144" height="132" rx="14"/>'
        '<path class="main-sh" d="M -66 90 L 66 90 L 66 112 L -66 112 Z"/>'
        '<path class="main outline" d="M -56 -26 L 56 -26 L 62 -8 L -62 -8 Z"/>'
        '<path class="thin" d="M 0 -8 L 0 112"/>'
        '<text x="0" y="26" text-anchor="middle" %s>STREET</text>'
        '<text x="0" y="54" text-anchor="middle" %s>FIGHTER</text>'
    ) % (txt, txt)


# ---------------- PERNAS / PES ----------------
def legs_jeans(p, boots=False):
    shoe = ('<g transform="translate(-52, 285)">'
            '<path class="shoe outline" d="M -34 -18 L 34 -18 L 36 26 L 46 40 L 46 52 L -40 52 L -40 40 L -34 26 Z"/>'
            '<path class="sole outline" d="M -42 44 L 46 44 L 44 58 L -40 58 Z"/>'
            '</g>'
            '<g transform="translate(52, 285)">'
            '<path class="shoe outline" d="M -34 -18 L 34 -18 L 36 26 L 46 40 L 46 52 L -40 52 L -40 40 L -34 26 Z"/>'
            '<path class="sole outline" d="M -42 44 L 46 44 L 44 58 L -40 58 Z"/>'
            '</g>') if boots else (
            '<g transform="translate(-52, 285)">'
            '<path class="shoe outline" d="M -42 36 C -42 -10, 32 -10, 32 36 Z"/>'
            '<path class="sole outline" d="M -46 34 L 36 34 L 36 52 C 36 58, -46 58, -46 52 Z"/>'
            '<path class="thin" d="M -32 30 C -32 12, -14 12, -12 30"/>'
            '<path class="thin" d="M -10 10 L 6 10"/>'
            '<path class="thin" d="M -6 20 L 10 20"/>'
            '</g>'
            '<g transform="translate(52, 285)">'
            '<path class="shoe outline" d="M -32 36 C -32 -10, 42 -10, 42 36 Z"/>'
            '<path class="sole outline" d="M -36 34 L 46 34 L 46 52 C 46 58, -36 58, -36 52 Z"/>'
            '<path class="thin" d="M 12 30 C 14 12, 32 12, 32 30"/>'
            '<path class="thin" d="M 6 10 L 10 10"/>'
            '<path class="thin" d="M 6 20 L 10 20"/>'
            '</g>')
    return (
        '<path class="pants outline" d="M -66 135 L -74 285 L -22 285 L -16 165 Z"/>'
        '<path class="pants-sh" d="M -34 165 L -36 278 L -26 278 L -22 165 Z"/>'
        '<path class="pants outline" d="M 66 135 L 74 285 L 22 285 L 16 165 Z"/>'
        '<path class="pants-sh" d="M 22 165 L 26 278 L 36 278 L 34 165 Z"/>'
        '<path class="pants outline" d="M -68 125 L 68 125 L 66 168 L -66 168 Z"/>'
        + shoe
    )


def legs_gi(p):
    return (
        '<path class="pants outline" d="M -68 130 L -80 282 L -20 282 L -16 160 Z"/>'
        '<path class="pants-sh" d="M -40 170 L -46 276 L -34 276 L -30 170 Z"/>'
        '<path class="pants outline" d="M 68 130 L 80 282 L 20 282 L 16 160 Z"/>'
        '<path class="pants-sh" d="M 40 170 L 46 276 L 34 276 L 30 170 Z"/>'
        '<path class="pants outline" d="M -70 120 L 70 120 L 68 166 L -68 166 Z"/>'
        '<g transform="translate(-50, 282)">'
        '<path class="skin outline" d="M -32 8 C -32 -6, 28 -6, 28 8 L 32 38 C 32 50, -32 50, -32 38 Z"/>'
        '<path class="thin" d="M -24 4 L -24 24"/>'
        '</g>'
        '<g transform="translate(50, 282)">'
        '<path class="skin outline" d="M -28 8 C -28 -6, 32 -6, 32 8 L 36 38 C 36 50, -28 50, -28 38 Z"/>'
        '<path class="thin" d="M 24 4 L 24 24"/>'
        '</g>'
    )


# ---------------- BRACOS ----------------
def limb(pts, fill, w=26):
    """Membro em capsula: traco externo (contorno) + traco interno (cor)."""
    return ('<path d="%s" fill="none" stroke="%s" stroke-width="%d" stroke-linecap="round" '
            'stroke-linejoin="round"/>'
            '<path d="%s" fill="none" stroke="%s" stroke-width="%d" stroke-linecap="round" '
            'stroke-linejoin="round"/>') % (pts, O, w + 14, pts, fill, w)


def hand_shape(cx, cy, fill, w=56, h=52, rot=0):
    return ('<g transform="translate(%.1f,%.1f) rotate(%d)">'
            '<rect class="outline" x="%.1f" y="%.1f" width="%d" height="%d" rx="%d" fill="%s"/>'
            '</g>') % (cx, cy, rot, -w / 2.0, -h / 2.0, w, h, min(w, h) // 2 - 2, fill)


def arm_side(p, upper, hand):
    return (limb("M 80 -10 C 100 28, 102 82, 98 124", p[upper], 26)
            + hand_shape(98, 136, p[hand], 56, 54))


def arm_out(p, upper, hand):
    return (limb("M 70 -16 C 108 22, 138 60, 158 88", p[upper], 26)
            + hand_shape(166, 102, p[hand], 56, 52, 40))


def arm_point(p, upper, hand):
    return (limb("M 70 -16 C 102 14, 132 40, 158 50", p[upper], 26)
            + hand_shape(170, 54, p[hand], 52, 46, 82)
            + '<rect class="outline" x="188" y="45" width="46" height="18" rx="9" fill="%s"/>'
              % p[hand]
            + '<path class="thin2" d="M 198 54 L 224 54"/>')


def arm_thumbs(p, upper, hand):
    return (limb("M 70 -16 C 104 6, 132 28, 140 34", p[upper], 25)
            + limb("M 140 34 C 148 12, 148 -10, 146 -22", p[upper], 25)
            + '<path class="outline" d="M 132 -50 L 132 -92 C 132 -106, 158 -106, 158 -92 L 158 -50 Z" '
              'fill="%s"/>' % p[hand]
            + hand_shape(144, -32, p[hand], 60, 56))


def arms_crossed(p, upper, hand):
    return (limb("M -76 8 C -62 46, -18 66, 52 50", p[upper], 25)
            + hand_shape(64, 48, p[hand], 52, 46, -6)
            + limb("M 76 8 C 62 46, 18 70, -52 60", p[upper], 25)
            + hand_shape(-64, 58, p[hand], 52, 46, 6))


def arms_guard(p, upper, hand):
    return (limb("M 72 -12 C 94 30, 98 60, 88 74", p[upper], 24)
            + limb("M 88 74 C 80 52, 74 22, 72 2", p[upper], 24)
            + hand_shape(72, -10, p[hand], 50, 46)
            + limb("M -72 -12 C -94 30, -98 60, -88 74", p[upper], 24)
            + limb("M -88 74 C -80 52, -74 22, -72 2", p[upper], 24)
            + hand_shape(-72, -10, p[hand], 50, 46))


def arm_punch(p, upper, hand):
    return (limb("M 70 -12 C 120 4, 170 20, 200 30", p[upper], 30)
            + '<rect class="outline" x="188" y="6" width="26" height="50" rx="8" fill="%s"/>'
              % p["main_sh"]
            + hand_shape(228, 32, p[hand], 66, 62, 90))


def arm_back(p):
    return (limb("M 78 6 C 96 42, 100 84, 96 118", p["main"], 26)
            + hand_shape(96, 130, p["skin"], 54, 50))


def mirror(svg):
    return svg + '<g transform="scale(-1,1)">' + svg + '</g>'


# ---------------- MONTAGEM ----------------
def draw(p, kind, pose, face):
    if kind == "terry":
        upper, hand = "skin", "glove"
        torso = torso_terry(p)
        legs = legs_jeans(p, boots=False)
        back_hair = ""
    elif kind == "ryu":
        upper, hand = "main", "skin"
        torso = torso_ryu(p)
        legs = legs_gi(p)
        back_hair = ""
    else:
        upper, hand = "main", "glove"
        torso = torso_m(p)
        legs = legs_jeans(p, boots=True)
        back_hair = ""

    if pose == "neutral":
        body = legs + back_hair + mirror(arm_side(p, upper, hand)) + torso + '<g transform="translate(0,-135)">' + head(p, face, kind) + '</g>'
    elif pose == "point":
        body = legs + back_hair + '<g transform="scale(-1,1)">' + arm_side(p, upper, hand) + '</g>' + torso + '<g transform="translate(0,-135)">' + head(p, face, kind) + '</g>' + arm_point(p, upper, hand)
    elif pose == "crossed":
        body = legs + back_hair + torso + arms_crossed(p, upper, hand) + '<g transform="translate(0,-135)">' + head(p, face, kind) + '</g>'
    elif pose == "surprised":
        body = legs + back_hair + mirror(arm_out(p, upper, hand)) + torso + '<g transform="translate(0,-135)">' + head(p, face, kind) + '</g>'
    elif pose == "cta":
        body = legs + back_hair + '<g transform="scale(-1,1)">' + arm_side(p, upper, hand) + '</g>' + torso + '<g transform="translate(0,-135)">' + head(p, face, kind) + '</g>' + arm_thumbs(p, upper, hand)
    elif pose == "fight":
        guard = arms_guard(p, upper, hand)
        body = legs + back_hair + torso + guard + '<g transform="translate(0,-135)">' + head(p, face, kind) + '</g>'
    elif pose == "punch":
        body = legs + back_hair + '<g transform="scale(-1,1)">' + arm_side(p, upper, hand) + '</g>' + torso + '<g transform="translate(0,-135)">' + head(p, face, kind) + '</g>' + arm_punch(p, upper, hand)
    elif pose == "back":
        body = legs + back_hair + mirror(arm_back(p)) + torso_m_back(p) + '<g transform="translate(0,-135)">' + head_back(p) + '</g>'
    else:
        raise ValueError(pose)
    return body


CHARACTERS = {
    "terry": [
        ("terry_neutral", "neutral", "calm"),
        ("terry_point", "point", "confident"),
        ("terry_crossed", "crossed", "confident"),
        ("terry_surprised", "surprised", "surprised"),
        ("terry_cta", "cta", "happy"),
        ("terry_fight", "fight", "fight"),
    ],
    "ryu": [
        ("ryu_neutral", "neutral", "serious"),
        ("ryu_guard", "fight", "focused"),
        ("ryu_crossed", "crossed", "serious"),
        ("ryu_surprised", "surprised", "surprised"),
    ],
    "misterioso": [
        ("misterioso_soco", "punch", "stern"),
        ("misterioso_costas", "back", "stern"),
    ],
}

COLS = {"terry": 3, "ryu": 2, "misterioso": 2}
CW, CH = 560, 800


def doc(w, h, inner, p, bg=None):
    bgrect = '<rect x="0" y="0" width="%d" height="%d" fill="%s"/>' % (w, h, bg) if bg else ""
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d">%s%s%s</svg>'
            % (w, h, w, h, style(p), bgrect, inner))


def main():
    for kind, poses in CHARACTERS.items():
        p = PAL[kind]
        cols = COLS[kind]
        rows = (len(poses) + cols - 1) // cols
        cells = []
        for i, (name, pose, face) in enumerate(poses):
            body = draw(p, kind, pose, face)
            # arquivo individual
            (OUT / (name + ".svg")).write_text(
                doc(540, 800, '<g transform="translate(270,430)">' + body + '</g>', p),
                encoding="utf-8")
            col, row = i % cols, i // cols
            cells.append('<g transform="translate(%d,%d)">%s</g>'
                         % (col * CW + CW // 2, row * CH + 410, body))
        sheet = doc(cols * CW, rows * CH, "".join(cells), p, bg="#FF00FF")
        (OUT / (kind + "_sheet.svg")).write_text(sheet, encoding="utf-8")
        print(kind, "->", len(poses), "poses, sheet", cols * CW, "x", rows * CH)


if __name__ == "__main__":
    main()
