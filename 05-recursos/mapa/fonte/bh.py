"""Belo Horizonte base map, drawn from lat/lng with a local projection (64 px/km, north up).
Defined once inside <defs> as <g id="rb"> and reused with <use href="#rb"/> + viewBox crops.
Same interface as recife.py: tokens, defs_svg(), view()."""
import math, random
from shapely.geometry import Polygon, LineString, MultiLineString, box, Point
from shapely.ops import unary_union
from shapely import voronoi_polygons, MultiPoint

# ---- map tokens (dark) ----
LAND = '#212540'
WATER = '#171b30'
PARK = '#1d2c37'
AIRPORT = '#262a46'
LOCAL = '#292d4c'
SECOND = '#333a5c'
ARTER = '#3b4370'
HWY = '#474f7c'
CASING = '#1a1d36'
LABEL = '#9ba1ba'
LABEL_WATER = '#7d93c4'
LABEL_PARK = '#7fa6a0'
REEF = '#26304f'

# ---- projection ----
PXKM = 64.0
KX = 104.66 * PXKM      # px per degree of longitude at -19.92
KY = 110.75 * PXKM      # px per degree of latitude
LNG0, LAT0 = -44.085, -19.835
W, H = 1340, 1240

def P(lat, lng):
    return ((lng - LNG0) * KX, (LAT0 - lat) * KY)

def LL(x, y):
    return (LAT0 - y / KY, LNG0 + x / KX)

def PP(pts):
    return [P(a, b) for a, b in pts]

def bearing_pt(lat, lng, brg, km):
    """Point at distance km along compass bearing brg (deg) from (lat, lng)."""
    r = math.radians(brg)
    return (lat + math.cos(r) * km / 110.75, lng + math.sin(r) * km / 104.66)

# ---------------- helpers ----------------
def smooth(pts, closed=False, t=0.5):
    if len(pts) < 3:
        return 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts)
    P_ = pts[:]
    P_ = ([pts[-1]] + pts + [pts[0], pts[1]]) if closed else ([pts[0]] + pts + [pts[-1]])
    d = f'M{P_[1][0]:.1f} {P_[1][1]:.1f}'
    for i in range(1, len(P_) - 2):
        p0, p1, p2, p3 = P_[i - 1], P_[i], P_[i + 1], P_[i + 2]
        c1 = (p1[0] + (p2[0] - p0[0]) * t / 3, p1[1] + (p2[1] - p0[1]) * t / 3)
        c2 = (p2[0] - (p3[0] - p1[0]) * t / 3, p2[1] - (p3[1] - p1[1]) * t / 3)
        d += f' C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p2[0]:.1f} {p2[1]:.1f}'
    return d + (' Z' if closed else '')

def poly(pts):
    return 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + ' Z'

def line(pts):
    return 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts)

def densify_smooth(pts, closed=False, n=8, t=0.5):
    """Sample the Catmull-Rom curve so shapely sees the same shape the SVG draws."""
    if len(pts) < 3:
        return pts
    P_ = ([pts[-1]] + pts + [pts[0], pts[1]]) if closed else ([pts[0]] + pts + [pts[-1]])
    out = []
    for i in range(1, len(P_) - 2):
        p0, p1, p2, p3 = P_[i - 1], P_[i], P_[i + 1], P_[i + 2]
        c1 = (p1[0] + (p2[0] - p0[0]) * t / 3, p1[1] + (p2[1] - p0[1]) * t / 3)
        c2 = (p2[0] - (p3[0] - p1[0]) * t / 3, p2[1] - (p3[1] - p1[1]) * t / 3)
        for k in range(n):
            u = k / n
            x = (1 - u) ** 3 * p1[0] + 3 * (1 - u) ** 2 * u * c1[0] + 3 * (1 - u) * u ** 2 * c2[0] + u ** 3 * p2[0]
            y = (1 - u) ** 3 * p1[1] + 3 * (1 - u) ** 2 * u * c1[1] + 3 * (1 - u) * u ** 2 * c2[1] + u ** 3 * p2[1]
            out.append((x, y))
    out.append(P_[-2])
    return out

# ---------------- places (lat, lng) ----------------
PRACA_SETE = (-19.9191, -43.9386)
RODOVIARIA = (-19.9137, -43.9420)
CD_BARREIRO = (-19.9762, -44.0231)
CD_CONTAGEM = (-19.9103, -44.0537)
# A-01 Hipercentro BH, restrição de carga (área proibida do mock)
HIPERCENTRO = [(-19.9110, -43.9455), (-19.9102, -43.9378), (-19.9122, -43.9322), (-19.9175, -43.9318), (-19.9205, -43.9372),
               (-19.9228, -43.9420), (-19.9218, -43.9488), (-19.9160, -43.9505)]

# ---------------- water ----------------
LAKE = [(-19.8538, -44.0102), (-19.8512, -44.0071), (-19.8478, -44.0049), (-19.8448, -44.0021), (-19.8424, -43.9984),
        (-19.8417, -43.9946), (-19.8432, -43.9921), (-19.8462, -43.9907), (-19.8449, -43.9878), (-19.8423, -43.9861),
        (-19.8409, -43.9822), (-19.8411, -43.9779), (-19.8429, -43.9742), (-19.8456, -43.9712), (-19.8487, -43.9690),
        (-19.8517, -43.9672), (-19.8541, -43.9672), (-19.8552, -43.9699), (-19.8549, -43.9733), (-19.8563, -43.9762),
        (-19.8580, -43.9790), (-19.8592, -43.9829), (-19.8579, -43.9858), (-19.8598, -43.9884), (-19.8604, -43.9921),
        (-19.8587, -43.9946), (-19.8601, -43.9978), (-19.8596, -44.0018), (-19.8576, -44.0052), (-19.8558, -44.0085)]
ARRUDAS = [(-19.9725, -44.0222), (-19.968, -44.0195), (-19.959, -44.0105),
           (-19.951, -44.0005), (-19.944, -43.9890), (-19.937, -43.9775), (-19.9305, -43.9675), (-19.9255, -43.9595),
           (-19.9205, -43.9515), (-19.9172, -43.9440), (-19.9158, -43.9360), (-19.9152, -43.9280), (-19.9165, -43.9195),
           (-19.9182, -43.9100), (-19.9200, -43.9000), (-19.9222, -43.8900), (-19.9245, -43.8780)]

# ---------------- green and built ----------------
SERRA = [(-20.020, -44.030), (-20.006, -44.022), (-19.997, -44.006), (-19.9905, -43.9915), (-19.9845, -43.9790),
         (-19.9775, -43.9665), (-19.9705, -43.9550), (-19.9655, -43.9445), (-19.9620, -43.9340), (-19.9590, -43.9245),
         (-19.9548, -43.9150), (-19.9505, -43.9050), (-19.9462, -43.8950), (-19.9420, -43.8820),
         (-19.9560, -43.8820), (-19.9640, -43.8960), (-19.9700, -43.9110), (-19.9740, -43.9250), (-19.9790, -43.9370),
         (-19.9845, -43.9500), (-19.9910, -43.9650), (-19.9985, -43.9800), (-20.0070, -43.9950), (-20.0160, -44.0100),
         (-20.0220, -44.0230)]
MANGABEIRAS = [(-19.9468, -43.9172), (-19.9452, -43.9095), (-19.9480, -43.9010), (-19.9540, -43.8985), (-19.9590, -43.9060),
               (-19.9600, -43.9160), (-19.9560, -43.9225), (-19.9505, -43.9230)]
PARQUE_MUN = [(-19.9206, -43.9372), (-19.9196, -43.9330), (-19.9218, -43.9298), (-19.9248, -43.9302), (-19.9266, -43.9336),
              (-19.9248, -43.9362)]
ROLA_MOCA = [(-20.000, -44.080), (-19.992, -44.062), (-19.997, -44.048), (-20.008, -44.040), (-20.020, -44.050), (-20.020, -44.080)]
PARKS_SMALL = {
    'jacques': [(-19.9478, -43.9958), (-19.9462, -43.9925), (-19.9490, -43.9902), (-19.9512, -43.9932)],
    'aggeo': [(-19.9700, -43.9765), (-19.9668, -43.9722), (-19.9695, -43.9690), (-19.9730, -43.9730)],
    'ecologico': [(-19.8472, -43.9700), (-19.8455, -43.9655), (-19.8490, -43.9632), (-19.8510, -43.9668)],
    'zoo': [(-19.8585, -44.0115), (-19.8535, -44.0105), (-19.8520, -44.0160), (-19.8580, -44.0185)],
    'bonfim': [(-19.9035, -43.9545), (-19.9015, -43.9505), (-19.9045, -43.9480), (-19.9068, -43.9520)],
    'lindeia': [(-19.9890, -44.0420), (-19.9860, -44.0360), (-19.9905, -44.0330), (-19.9945, -44.0390)],
}
_rw_c = (-19.8510, -43.9490)
RUNWAY = [bearing_pt(*_rw_c, 310, 1.25), bearing_pt(*_rw_c, 130, 1.25)]
AIRPORT_POLY = [bearing_pt(*bearing_pt(*_rw_c, 310, 1.45), 220, 0.42), bearing_pt(*bearing_pt(*_rw_c, 310, 1.45), 40, 0.34),
                bearing_pt(*bearing_pt(*_rw_c, 130, 1.45), 40, 0.34), bearing_pt(*bearing_pt(*_rw_c, 130, 1.45), 220, 0.42)]
MINEIRAO = (-19.8659, -43.9711)
UFMG = [(-19.8640, -43.9690), (-19.8605, -43.9600), (-19.8660, -43.9540), (-19.8760, -43.9560), (-19.8790, -43.9650), (-19.8730, -43.9705)]

# ---------------- Contorno and the planned grid ----------------
CONTORNO = [(-19.9098, -43.9468), (-19.9090, -43.9372), (-19.9112, -43.9270), (-19.9168, -43.9200), (-19.9268, -43.9180),
            (-19.9375, -43.9205), (-19.9445, -43.9292), (-19.9462, -43.9410), (-19.9410, -43.9518), (-19.9318, -43.9575),
            (-19.9205, -43.9560)]

def _afonso():
    a = bearing_pt(*PRACA_SETE, 329, 0.70)
    return [a, PRACA_SETE, bearing_pt(*PRACA_SETE, 149, 1.2), bearing_pt(*PRACA_SETE, 149, 2.6), bearing_pt(*PRACA_SETE, 149, 4.15)]

# ---------------- roads: (level, [(lat, lng)], smooth) ----------------
ROADS = {
    # highways and expressways
    'anel': ('h', [(-19.9772, -43.9740), (-19.9690, -43.9838), (-19.9585, -43.9928), (-19.9465, -43.9982),
                   (-19.9340, -43.9995), (-19.9200, -44.0002), (-19.9060, -43.9980), (-19.8950, -43.9900), (-19.8870, -43.9780),
                   (-19.8800, -43.9620), (-19.8742, -43.9450), (-19.8700, -43.9280), (-19.8660, -43.9120), (-19.8610, -43.8950),
                   (-19.8560, -43.8760)], True),
    'br040': ('h', [(-19.9060, -43.9980), (-19.9072, -44.0150), (-19.9080, -44.0350), (-19.9052, -44.0550), (-19.8990, -44.0780)], True),
    'br381': ('h', [(-19.9585, -43.9928), (-19.9610, -44.0100), (-19.9630, -44.0300), (-19.9642, -44.0500), (-19.9672, -44.0780)], True),
    'expressa': ('h', [(-19.9128, -43.9520), (-19.9162, -43.9660), (-19.9200, -43.9800), (-19.9240, -43.9940), (-19.9280, -44.0100),
                       (-19.9322, -44.0280), (-19.9372, -44.0480), (-19.9412, -44.0780)], True),
    'cristiano': ('h', [(-19.9100, -43.9405), (-19.9032, -43.9345), (-19.8930, -43.9282), (-19.8820, -43.9232), (-19.8700, -43.9182),
                        (-19.8570, -43.9132), (-19.8450, -43.9092), (-19.8330, -43.9052)], True),
    'antonio': ('h', [(-19.9085, -43.9452), (-19.8985, -43.9500), (-19.8880, -43.9545), (-19.8780, -43.9585), (-19.8680, -43.9615),
                      (-19.8580, -43.9632), (-19.8480, -43.9640), (-19.8330, -43.9652)], True),
    'br040s': ('h', [(-19.9772, -43.9740), (-19.9860, -43.9705), (-19.9975, -43.9655), (-20.0120, -43.9610)], True),
    'br356': ('h', [(-19.9760, -43.9430), (-19.9860, -43.9452), (-19.9990, -43.9470), (-20.0120, -43.9485)], True),
    # arterials
    'afonso': ('a', _afonso(), False),
    'amazonas': ('a', [(-19.9158, -43.9342), PRACA_SETE, (-19.9245, -43.9465), (-19.9290, -43.9535), (-19.9312, -43.9605),
                       (-19.9330, -43.9705), (-19.9345, -43.9840), (-19.9372, -43.9965), (-19.9412, -44.0105), (-19.9452, -44.0255),
                       (-19.9495, -44.0430), (-19.9530, -44.0600), (-19.9562, -44.0780)], True),
    'tereza': ('a', [(-19.9205, -43.9560), (-19.9252, -43.9622), (-19.9302, -43.9692), (-19.9356, -43.9768), (-19.9410, -43.9852),
                     (-19.9465, -43.9932), (-19.9522, -44.0010)], True),
    'minerio': ('a', [(-19.9522, -44.0010), (-19.9578, -44.0085), (-19.9640, -44.0152), (-19.9700, -44.0202), (-19.9762, -44.0231)], True),
    'andradas': ('a', [(-19.9158, -43.9342), (-19.9170, -43.9255), (-19.9185, -43.9150), (-19.9200, -43.9050), (-19.9218, -43.8950),
                       (-19.9240, -43.8780)], True),
    'raja': ('a', [(-19.9410, -43.9518), (-19.9490, -43.9530), (-19.9575, -43.9562), (-19.9648, -43.9605), (-19.9718, -43.9655)], True),
    'carmo': ('a', [(-19.9452, -43.9338), (-19.9528, -43.9356), (-19.9606, -43.9380), (-19.9686, -43.9406), (-19.9760, -43.9430)], True),
    'pedro2': ('a', [(-19.9132, -43.9502), (-19.9080, -43.9580), (-19.9020, -43.9662), (-19.8960, -43.9742), (-19.8905, -43.9810)], True),
    'carlosluz': ('a', [(-19.9135, -43.9600), (-19.9030, -43.9665), (-19.8925, -43.9712), (-19.8820, -43.9738), (-19.8700, -43.9742)], True),
    'silvalobo': ('a', [(-19.9318, -43.9772), (-19.9362, -43.9766), (-19.9418, -43.9742), (-19.9472, -43.9712), (-19.9520, -43.9690)], True),
    'barao': ('a', [(-19.9468, -43.9538), (-19.9505, -43.9618), (-19.9535, -43.9700), (-19.9560, -43.9800), (-19.9585, -43.9928)], True),
    'joaocesar': ('a', [(-19.9452, -44.0255), (-19.9370, -44.0350), (-19.9290, -44.0450), (-19.9200, -44.0560), (-19.9110, -44.0680)], True),
    'sinfronio': ('a', [(-19.9640, -44.0310), (-19.9700, -44.0262), (-19.9762, -44.0231), (-19.9832, -44.0168), (-19.9905, -44.0105)], True),
    'bandeirantes': ('a', [(-19.9440, -43.9298), (-19.9480, -43.9240), (-19.9512, -43.9165)], True),
    'flavio': ('a', [(-19.9112, -43.9270), (-19.9040, -43.9195), (-19.8960, -43.9120), (-19.8885, -43.9040)], True),
    # secondary
    'prudente': ('s', [(-19.9462, -43.9410), (-19.9515, -43.9468), (-19.9568, -43.9510)], True),
    'otacilio': ('s', None, True),  # ring around the lake, filled below
    'abilio': ('s', [(-19.8870, -43.9780), (-19.8790, -43.9880), (-19.8700, -43.9960), (-19.8620, -44.0040)], True),
    'portugal': ('s', [(-19.8480, -43.9640), (-19.8440, -43.9560), (-19.8400, -43.9480)], True),
    'catalao': ('s', [(-19.8925, -43.9712), (-19.8840, -43.9655), (-19.8760, -43.9620)], True),
    'eldorado': ('s', [(-19.9322, -44.0280), (-19.9400, -44.0330), (-19.9480, -44.0370), (-19.9560, -44.0420)], True),
    'nsfatima': ('s', [(-19.9285, -43.9160), (-19.9330, -43.9060), (-19.9380, -43.8960), (-19.9420, -43.8860)], True),
    'contagem_c': ('s', [(-19.9110, -44.0680), (-19.9160, -44.0600), (-19.9230, -44.0520), (-19.9300, -44.0460)], True),
    'santaterezinha': ('s', [(-19.9050, -43.9180), (-19.9090, -43.9070), (-19.9120, -43.8960)], True),
    'cachoeirinha': ('s', [(-19.8930, -43.9282), (-19.8880, -43.9400), (-19.8840, -43.9500)], True),
    'buritis': ('s', [(-19.9648, -43.9605), (-19.9700, -43.9680), (-19.9740, -43.9760), (-19.9760, -43.9840)], True),
}

def lake_ring():
    pts = PP(LAKE)
    cx = sum(p[0] for p in pts) / len(pts); cy = sum(p[1] for p in pts) / len(pts)
    ring = []
    for x, y in pts:
        dx, dy = x - cx, y - cy; d = math.hypot(dx, dy) or 1
        ring.append((x + dx / d * 9, y + dy / d * 9))
    return ring

# ---------------- local street texture (Voronoi districts) ----------------
# (lat, lng, angle deg, spacing px, dropout)
SEEDS = [
    (-19.9050, -43.9470, -10, 14, .16), (-19.9130, -43.9620, 30, 14, .16), (-19.9050, -43.9780, 18, 15, .16),
    (-19.8920, -43.9750, -12, 15, .18), (-19.8780, -43.9480, 8, 16, .2), (-19.8820, -43.9250, -28, 15, .18),
    (-19.8740, -43.9050, 22, 16, .2), (-19.9060, -43.9220, 12, 14, .15), (-19.9050, -43.8960, -20, 15, .15),
    (-19.9290, -43.9010, 35, 15, .18), (-19.9450, -43.9200, -40, 15, .22), (-19.9505, -43.9350, -15, 15, .18),
    (-19.9505, -43.9480, 20, 15, .18), (-19.9560, -43.9585, -30, 17, .25), (-19.9420, -43.9620, 5, 15, .15),
    (-19.9280, -43.9720, -18, 14, .15), (-19.9360, -43.9830, 25, 15, .18), (-19.9700, -43.9700, 45, 18, .32),
    (-19.9580, -43.9970, -5, 16, .2), (-19.9380, -43.9930, 15, 15, .16), (-19.9500, -44.0250, 0, 19, .22),
    (-19.9400, -44.0450, 30, 15, .16), (-19.9600, -44.0600, -10, 17, .2), (-19.9150, -44.0550, 12, 17, .22),
    (-19.9050, -44.0150, -25, 16, .2), (-19.9750, -44.0200, 22, 15, .15), (-19.9900, -44.0000, -15, 16, .26),
    (-19.9950, -44.0400, 35, 16, .26), (-19.9820, -43.9500, 50, 18, .36), (-19.9480, -43.9120, -45, 18, .34),
    (-19.8480, -43.9850, 0, 18, .26), (-19.8450, -44.0250, 20, 17, .2), (-19.8850, -44.0000, 35, 15, .2),
    (-19.8700, -44.0200, -10, 16, .2), (-19.8450, -43.9300, 15, 16, .22), (-19.8600, -43.8950, -15, 16, .22),
    (-19.8900, -44.0450, 25, 17, .24), (-19.9300, -43.8880, 5, 15, .2),
]

def _poly(pts_ll, closed_smooth=False):
    pts = PP(pts_ll)
    if closed_smooth:
        pts = densify_smooth(pts, closed=True)
    return Polygon(pts).buffer(0)

def exclusions():
    ex = [_poly(LAKE, True).buffer(2), _poly(SERRA, True), _poly(MANGABEIRAS, True), _poly(PARQUE_MUN, True), _poly(ROLA_MOCA, True),
          _poly(AIRPORT_POLY), _poly(UFMG, True)]
    ex += [_poly(p, True) for p in PARKS_SMALL.values()]
    mx, my = P(*MINEIRAO)
    ex.append(Point(mx, my).buffer(13).union(Point(mx + 14, my + 10).buffer(6)))
    return unary_union(ex)

def _hatch(region, ang, sp, drop, rnd, seg_scale=(1.4, 3.2), jitter=0.18):
    out = []
    if region.is_empty:
        return out
    minx, miny, maxx, maxy = region.bounds
    cx, cy = (minx + maxx) / 2, (miny + maxy) / 2
    R = math.hypot(maxx - minx, maxy - miny) / 2 + 10
    a = math.radians(ang)
    ux, uy = math.cos(a), math.sin(a)
    vx, vy = -math.sin(a), math.cos(a)
    for (dx1, dy1, dx2, dy2) in [(ux, uy, vx, vy), (vx, vy, ux, uy)]:
        off = -R
        while off <= R:
            o = off + rnd.uniform(-sp * jitter, sp * jitter)
            t = -R
            while t < R:
                L = rnd.uniform(sp * seg_scale[0], sp * seg_scale[1])
                if rnd.random() > drop:
                    x1 = cx + o * dx2 + t * dx1; y1 = cy + o * dy2 + t * dy1
                    x2 = cx + o * dx2 + (t + L) * dx1; y2 = cy + o * dy2 + (t + L) * dy1
                    out.append(((x1, y1), (x2, y2)))
                t += L
            off += sp
    segs = MultiLineString(out).intersection(region)
    res = []
    geoms = getattr(segs, 'geoms', [segs])
    for g in geoms:
        if g.is_empty or g.geom_type != 'LineString' or g.length < 3:
            continue
        (x1, y1), (x2, y2) = g.coords[0], g.coords[-1]
        res.append(f'M{x1:.0f} {y1:.0f}L{x2:.0f} {y2:.0f}')
    return res

def _grid(region, ang, sp, origin):
    """Perfectly regular grid through origin (the planned centre)."""
    out = []
    minx, miny, maxx, maxy = region.bounds
    ox, oy = origin
    R = math.hypot(maxx - minx, maxy - miny) + 40
    a = math.radians(ang)
    ux, uy = math.cos(a), math.sin(a)
    vx, vy = -math.sin(a), math.cos(a)
    lines = []
    for (dx1, dy1, dx2, dy2) in [(ux, uy, vx, vy), (vx, vy, ux, uy)]:
        k = -int(R / sp) - 1
        while k * sp <= R:
            o = k * sp
            lines.append(((ox + o * dx2 - R * dx1, oy + o * dy2 - R * dy1), (ox + o * dx2 + R * dx1, oy + o * dy2 + R * dy1)))
            k += 1
    segs = MultiLineString(lines).intersection(region)
    for g in getattr(segs, 'geoms', [segs]):
        if g.is_empty or g.geom_type != 'LineString' or g.length < 2:
            continue
        (x1, y1), (x2, y2) = g.coords[0], g.coords[-1]
        out.append(f'M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}')
    return out

def contorno_poly():
    return Polygon(densify_smooth(PP(CONTORNO), closed=True, t=0.25)).buffer(0)

def texture():
    frame = box(-20, -20, W + 20, H + 20)
    ex = exclusions()
    cont = contorno_poly()
    land = frame.difference(ex)
    pts = MultiPoint([P(a, b) for a, b, *_ in SEEDS])
    cells = voronoi_polygons(pts, extend_to=frame)
    segs = []
    for cell in cells.geoms:
        # find the seed inside this cell
        for (a, b, ang, sp, drop) in SEEDS:
            if cell.contains(Point(*P(a, b))):
                break
        else:
            continue
        rnd = random.Random(int(abs(a * 1e4 + b * 1e3)))
        region = cell.intersection(land).difference(cont.buffer(3))
        segs += _hatch(region, ang, sp, drop, rnd)
    # planned centre: streets every 120 m at 14 deg, regular
    inner = cont.buffer(-3).difference(ex)
    o = P(*PRACA_SETE)
    grid = _grid(inner, 14, 0.12 * PXKM, o)
    return ''.join(segs), ''.join(grid)

AV_SP = 0.685   # km between avenues; k=1 passes the Palacio das Artes, k=2 is Av. Brasil

def avenues_centre():
    """The diagonal avenue grid of the planned centre (45 deg to the streets), clipped to the Contorno."""
    inner = contorno_poly().buffer(-2)
    o = P(*PRACA_SETE)
    out = []
    a = math.radians(59)
    ux, uy = math.cos(a), math.sin(a)       # along Afonso Pena
    vx, vy = -math.sin(a), math.cos(a)      # along Amazonas
    sp = AV_SP * PXKM
    lines = []
    for k in range(-6, 7):
        if k == 0:
            continue                         # Afonso Pena and Amazonas are drawn as arterials
        for (dx1, dy1, dx2, dy2) in [(ux, uy, vx, vy), (vx, vy, ux, uy)]:
            off = k * sp
            lines.append(((o[0] + off * dx2 - 400 * dx1, o[1] + off * dy2 - 400 * dy1), (o[0] + off * dx2 + 400 * dx1, o[1] + off * dy2 + 400 * dy1)))
    segs = MultiLineString(lines).intersection(inner)
    for g in getattr(segs, 'geoms', [segs]):
        if g.is_empty or g.geom_type != 'LineString' or g.length < 8:
            continue
        (x1, y1), (x2, y2) = g.coords[0], g.coords[-1]
        out.append(f'M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}')
    return ''.join(out)

WIDTH = {'h': 7, 'a': 4.5, 's': 3}
COLOR = {'h': HWY, 'a': ARTER, 's': SECOND}

def road_d(name):
    k, pts, sm = ROADS[name]
    if name == 'otacilio':
        return smooth(lake_ring(), closed=True, t=0.45)
    p = PP(pts)
    return smooth(p) if sm else line(p)

def roads():
    cas, fill = [], []
    av = avenues_centre()
    cas.append(f'<path d="{av}" stroke="{CASING}" stroke-width="4.4" fill="none" stroke-linecap="round"/>')
    fill.append(f'<path d="{av}" stroke="{SECOND}" stroke-width="2.2" fill="none" stroke-linecap="round"/>')
    for lvl in ['s', 'a', 'h']:
        for name, (k, pts, sm) in ROADS.items():
            if k != lvl:
                continue
            d = road_d(name)
            w = WIDTH[k]
            cas.append(f'<path d="{d}" stroke="{CASING}" stroke-width="{w + 2.5}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
            fill.append(f'<path d="{d}" stroke="{COLOR[k]}" stroke-width="{w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
        if lvl == 'a':
            dc = smooth(PP(CONTORNO), closed=True, t=0.25)
            cas.append(f'<path d="{dc}" stroke="{CASING}" stroke-width="{WIDTH["a"] + 2.5}" fill="none" stroke-linejoin="round"/>')
            fill.append(f'<path d="{dc}" stroke="{ARTER}" stroke-width="{WIDTH["a"]}" fill="none" stroke-linejoin="round"/>')
    return ''.join(cas) + ''.join(fill)

# ---------------- labels ----------------
def label(x, y, t, size=12, weight=500, color=LABEL, halo=LAND, upper=False, spacing=None, italic=False, anchor='middle', rot=0):
    st = ' font-style="italic"' if italic else ''
    ls = f' letter-spacing="{spacing}"' if spacing else ''
    tr = f' transform="rotate({rot} {x:.1f} {y:.1f})"' if rot else ''
    return (f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" font-family="Inter, system-ui, sans-serif" font-size="{size}" font-weight="{weight}"{st}{ls}{tr} '
            f'fill="{color}" stroke="{halo}" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke">{t.upper() if upper else t}</text>')

def lab_ll(lat, lng, t, **kw):
    x, y = P(lat, lng)
    return label(x, y, t, **kw)

def orient(pts):
    dx = pts[-1][0] - pts[0][0]; dy = pts[-1][1] - pts[0][1]
    if abs(dx) < abs(dy):
        return pts[::-1] if dy > 0 else pts
    return pts[::-1] if dx < 0 else pts

def path_label(key, t, offset='50%', color=LABEL, halo=LAND, italic=False, size=12, pts_ll=None, sm=True, dy=4):
    """Text along a road, always reading left to right (or bottom to top on near-vertical stretches)."""
    if pts_ll is None:
        _, pts_ll, sm = ROADS[key]
    p = PP(pts_ll)
    dense = densify_smooth(p, n=12) if sm else p
    ln = LineString(dense)
    f = float(offset.rstrip('%')) / 100
    a = ln.interpolate(max(0.0, f - 0.04), normalized=True); b = ln.interpolate(min(1.0, f + 0.04), normalized=True)
    dx, dy_ = b.x - a.x, b.y - a.y
    flip = (dx < 0) if abs(dx) >= abs(dy_) * 0.6 else (dy_ > 0)
    if flip:
        p = p[::-1]; f = 1 - f
    d = smooth(p) if sm else line(p)
    st = ' font-style="italic"' if italic else ''
    return (f'<path id="rbl-{key}" d="{d}" fill="none" stroke="none"/>'
            f'<text font-family="Inter, system-ui, sans-serif" font-size="{size}" font-weight="500"{st} fill="{color}" stroke="{halo}" stroke-width="3.5" '
            f'stroke-linejoin="round" paint-order="stroke" dy="{dy}"><textPath href="#rbl-{key}" startOffset="{f * 100:.1f}%" text-anchor="middle">{t}</textPath></text>')

PLANE = '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>'

NEIGHBOURHOODS = [
    (-19.9230, -43.9445, 'Centro'), (-19.9370, -43.9318, 'Savassi'), (-19.9318, -43.9262, 'Funcionários'),
    (-19.9330, -43.9465, 'Lourdes'), (-19.9248, -43.9228, 'Santa Efigênia'), (-19.9285, -43.9540, 'Barro Preto'),
    (-19.9035, -43.9265, 'Floresta'), (-19.9040, -43.9440, 'Lagoinha'), (-19.9105, -43.9650, 'Carlos Prates'),
    (-19.9010, -43.9815, 'Padre Eustáquio'), (-19.8890, -43.9640, 'Caiçara'), (-19.9285, -43.9740, 'Prado'),
    (-19.9418, -43.9600, 'Gutierrez'), (-19.9398, -43.9845, 'Gameleira'), (-19.9590, -43.9990, 'Betânia'),
    (-19.9705, -43.9745, 'Buritis'), (-19.9760, -44.0105, 'Barreiro'), (-19.9545, -44.0190, 'Cidade Industrial'),
    (-19.9440, -44.0420, 'Eldorado'), (-19.9445, -43.9150, 'Serra'), (-19.9525, -43.9420, 'Sion'),
    (-19.9105, -43.9090, 'Santa Tereza'), (-19.8890, -43.9150, 'Cidade Nova'), (-19.8800, -43.9440, 'São Francisco'),
    (-19.8865, -44.0060, 'Coração Eucarístico'), (-19.9180, -44.0230, 'Califórnia'), (-19.9840, -43.9420, 'Belvedere'),
]

def base_group():
    tex, grid = texture()
    o = [f'<rect x="-20" y="-20" width="{W + 40}" height="{H + 40}" fill="{LAND}"/>',
         f'<path d="{tex}" stroke="{LOCAL}" stroke-width="1.6" fill="none"/>',
         f'<path d="{grid}" stroke="{LOCAL}" stroke-width="1.4" fill="none"/>']
    # green and built
    o.append(f'<path d="{smooth(PP(SERRA), closed=True, t=0.45)}" fill="{PARK}"/>')
    o.append(f'<path d="{smooth(PP(ROLA_MOCA), closed=True, t=0.45)}" fill="{PARK}"/>')
    o.append(f'<path d="{smooth(PP(MANGABEIRAS), closed=True, t=0.45)}" fill="{PARK}"/>')
    o.append(f'<path d="{smooth(PP(PARQUE_MUN), closed=True, t=0.35)}" fill="{PARK}"/>')
    for pts in PARKS_SMALL.values():
        o.append(f'<path d="{smooth(PP(pts), closed=True, t=0.5)}" fill="{PARK}"/>')
    o.append(f'<path d="{smooth(PP(UFMG), closed=True, t=0.4)}" fill="{AIRPORT}" opacity="0.6"/>')
    o.append(f'<path d="{poly(PP(AIRPORT_POLY))}" fill="{AIRPORT}"/>')
    (rx1, ry1), (rx2, ry2) = PP(RUNWAY)
    o.append(f'<path d="M{rx1:.1f} {ry1:.1f} L{rx2:.1f} {ry2:.1f}" stroke="#343a62" stroke-width="7" stroke-linecap="round"/>'
             f'<path d="M{rx1:.1f} {ry1:.1f} L{rx2:.1f} {ry2:.1f}" stroke="#4a5178" stroke-width="1.2" stroke-dasharray="7 7"/>')
    mx, my = P(*MINEIRAO)
    o.append(f'<ellipse cx="{mx:.1f}" cy="{my:.1f}" rx="11" ry="9" fill="{AIRPORT}" stroke="#30365a" stroke-width="2"/>'
             f'<ellipse cx="{mx:.1f}" cy="{my:.1f}" rx="5.5" ry="4" fill="{PARK}"/>')
    # water
    o.append(f'<path d="{smooth(PP(LAKE), closed=True, t=0.5)}" fill="{WATER}"/>')
    o.append(f'<path d="{smooth(PP(ARRUDAS))}" stroke="{WATER}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
    o.append(roads())
    # road and ridge labels are placed per view (view() -> road_labels), so they never get cut at the edge or sit under an overlay;
    # the base only carries their paths, in both directions
    for key, t, off, pts_ll, col, halo in ROAD_LABELS:
        sm, p = _rl_pts(key, pts_ll)
        o.append(f'<path id="rbl-{key}" d="{smooth(p) if sm else line(p)}" fill="none" stroke="none"/>'
                 f'<path id="rbl-{key}-r" d="{smooth(p[::-1]) if sm else line(p[::-1])}" fill="none" stroke="none"/>')
    return ''.join(o)

SERRA_RIDGE = [(-19.9950, -44.0100), (-19.9868, -43.9900), (-19.9790, -43.9700), (-19.9720, -43.9550)]
# (key, text, preferred offset, own points or None for the road's, color, halo)
ROAD_LABELS = [('serra', 'Serra do Curral', 0.50, SERRA_RIDGE, LABEL_PARK, PARK),
               ('anel', 'Anel Rodoviário', 0.14, None, LABEL, LAND), ('expressa', 'Via Expressa', 0.62, None, LABEL, LAND),
               ('amazonas', 'Av. Amazonas', 0.40, None, LABEL, LAND), ('cristiano', 'Av. Cristiano Machado', 0.55, None, LABEL, LAND),
               ('antonio', 'Av. Antônio Carlos', 0.45, None, LABEL, LAND), ('br040', 'BR-040', 0.55, None, LABEL, LAND),
               ('br381', 'BR-381', 0.42, None, LABEL, LAND), ('raja', 'Av. Raja Gabaglia', 0.55, None, LABEL, LAND),
               ('carmo', 'Av. N. S. do Carmo', 0.55, None, LABEL, LAND), ('br356', 'BR-356', 0.55, None, LABEL, LAND)]

def _rl_pts(key, pts_ll):
    if pts_ll is not None:
        return True, PP(pts_ll)
    _, pts, sm = ROADS[key]
    return sm, PP(pts)

_RL_LINES = {}
def _rl_line(key, pts_ll):
    if key not in _RL_LINES:
        sm, p = _rl_pts(key, pts_ll)
        _RL_LINES[key] = LineString(densify_smooth(p, n=12) if sm else p)
    return _RL_LINES[key]

def road_labels(x, y, w, h, obstacles=(), placed=()):
    """Each road label at the offset nearest its preferred one where it sits whole inside the view, on a fairly straight stretch,
    clear of the obstacles and of the other labels; left out when there is no such place. Returns (svg, boxes)."""
    from shapely.ops import substring as _sub
    inner = box(x + 6, y + 6, x + w - 6, y + h - 6)
    obs = [box(ox - 4, oy - 4, ox + ow + 4, oy + oh + 4) for ox, oy, ow, oh in obstacles] + [box(*b) for b in placed]
    out, taken = [], []
    for key, t, f0, pts_ll, col, halo in ROAD_LABELS:
        ln = _rl_line(key, pts_ll)
        L = ln.length
        tw = _text_w(t, 12, False, 0) + 6
        if tw > L * 0.9 or not ln.intersects(inner):
            continue
        cands = [f0] + [f0 + s * k * 0.01 for k in range(1, 95) for s in (-1, 1)]
        for f in cands:
            a, b = f * L - tw / 2, f * L + tw / 2
            if a < 0 or b > L:
                continue
            seg = _sub(ln, a, b)
            (sx, sy), (ex, ey) = seg.coords[0], seg.coords[-1]
            if math.hypot(ex - sx, ey - sy) < 0.92 * seg.length:
                continue
            g = seg.buffer(8)
            if not inner.contains(g) or any(g.intersects(o) for o in obs) or any(g.intersects(o) for o in taken):
                continue
            dx, dy = ex - sx, ey - sy
            flip = (dx < 0) if abs(dx) >= abs(dy) * 0.6 else (dy > 0)
            ref, off = (f'rbl-{key}-r', 1 - f) if flip else (f'rbl-{key}', f)
            out.append(f'<text font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="500" fill="{col}" stroke="{halo}" stroke-width="3.5" '
                       f'stroke-linejoin="round" paint-order="stroke" dy="4"><textPath href="#{ref}" startOffset="{off * 100:.1f}%" text-anchor="middle">{t}</textPath></text>')
            taken.append(g)
            break
    return ''.join(out)

CITIES = [(-19.9265, -44.0590, 'Contagem'), (-19.9930, -43.9230, 'Nova Lima')]
# (lat, lng, lines, size, weight, color, halo, italic, icon)
FEATURES = [
    (-19.8505, -43.9862, ['Lagoa da', 'Pampulha'], 12, 500, LABEL_WATER, WATER, True, None),
    (-19.9530, -43.9168, ['Parque das', 'Mangabeiras'], 12, 500, LABEL_PARK, PARK, False, None),
    (-19.8425, -43.9440, ['Aeroporto da Pampulha'], 12, 500, LABEL, LAND, False, 'plane'),
]

def _text_w(t, size, upper, spacing_em):
    n = len(t)
    per = (0.70 if upper else 0.56) * size
    return n * per + max(0, n - 1) * spacing_em * size

def place_labels(x, y, w, h, obstacles=(), skip=()):
    """Neighbourhood and city labels inside the view, minus the ones that would touch an obstacle."""
    out = []
    obs = [(ox - 6, oy - 6, ox + ow + 6, oy + oh + 6) for ox, oy, ow, oh in obstacles]
    items = [(a, b, t, 11, 600, True, 0.06, LABEL) for a, b, t in NEIGHBOURHOODS] + [(a, b, t, 15, 600, False, 0.02, '#b4b9cc') for a, b, t in CITIES]
    for lat, lng, t, size, wt, up, sp, col in items:
        if t in skip:
            continue
        cx, cy = P(lat, lng)
        tw = _text_w(t, size, up, sp)
        bx0, by0, bx1, by1 = cx - tw / 2, cy - size * 0.78, cx + tw / 2, cy + size * 0.22
        if bx0 < x + 4 or bx1 > x + w - 4 or by0 < y + 4 or by1 > y + h - 4:
            continue
        if any(not (bx1 < a0 or bx0 > a1 or by1 < b0 or by0 > b1) for a0, b0, a1, b1 in obs):
            continue
        out.append(label(cx, cy, t, size, wt, col, LAND, upper=up, spacing=f'{sp}em'))
    for lat, lng, lines, size, wt, col, halo, it, icon in FEATURES:
        cx, cy = P(lat, lng)
        tw = max(_text_w(t, size, False, 0) for t in lines) + (18 if icon else 0)
        hh = size * 1.25 * len(lines)
        bx0, by0, bx1, by1 = cx - tw / 2, cy - size, cx + tw / 2, cy - size + hh
        if bx0 < x + 4 or bx1 > x + w - 4 or by0 < y + 4 or by1 > y + h - 4:
            continue
        if any(not (bx1 < a0 or bx0 > a1 or by1 < b0 or by0 > b1) for a0, b0, a1, b1 in obs):
            continue
        if icon:
            out.append(f'<g transform="translate({bx0:.1f},{cy - 10:.1f}) scale(0.62)" fill="none" stroke="{col}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">{PLANE}</g>')
            out.append(label(bx0 + 18, cy + 2, lines[0], size, wt, col, halo, anchor='start'))
        else:
            for i, t in enumerate(lines):
                out.append(label(cx, cy + i * size * 1.25, t, size, wt, col, halo, italic=it))
    return ''.join(out)

def _placed_boxes(x, y, w, h, obstacles=(), skip=()):
    """The boxes of the neighbourhood, city and feature labels place_labels draws in this view (same tests, same order)."""
    out = []
    obs = [(ox - 6, oy - 6, ox + ow + 6, oy + oh + 6) for ox, oy, ow, oh in obstacles]
    items = [(a, b, t, 11, True, 0.06) for a, b, t in NEIGHBOURHOODS] + [(a, b, t, 15, False, 0.02) for a, b, t in CITIES]
    for lat, lng, t, size, up, sp in items:
        if t in skip:
            continue
        cx, cy = P(lat, lng)
        tw = _text_w(t, size, up, sp)
        bx0, by0, bx1, by1 = cx - tw / 2, cy - size * 0.78, cx + tw / 2, cy + size * 0.22
        if bx0 < x + 4 or bx1 > x + w - 4 or by0 < y + 4 or by1 > y + h - 4:
            continue
        if any(not (bx1 < a0 or bx0 > a1 or by1 < b0 or by0 > b1) for a0, b0, a1, b1 in obs):
            continue
        out.append((bx0 - 3, by0 - 3, bx1 + 3, by1 + 3))
    for lat, lng, lines, size, wt, col, halo, it, icon in FEATURES:
        cx, cy = P(lat, lng)
        tw = max(_text_w(t, size, False, 0) for t in lines) + (18 if icon else 0)
        hh = size * 1.25 * len(lines)
        bx0, by0, bx1, by1 = cx - tw / 2, cy - size, cx + tw / 2, cy - size + hh
        if bx0 < x + 4 or bx1 > x + w - 4 or by0 < y + 4 or by1 > y + h - 4:
            continue
        if any(not (bx1 < a0 or bx0 > a1 or by1 < b0 or by0 > b1) for a0, b0, a1, b1 in obs):
            continue
        out.append((bx0 - 3, by0 - 3, bx1 + 3, by1 + 3))
    return out

def defs_svg():
    g = base_group()
    return (f'<svg width="0" height="0" style="position: absolute; width: 0; height: 0; overflow: hidden" aria-hidden="true"><defs>'
            f'<g id="rb">{g}</g></defs></svg>')

def view(x, y, w, h, overlays='', dim=0.0, out_w=None, out_h=None, extra_style='', obstacles=(), skip=(), labels=True):
    ow = out_w or w; oh = out_h or h
    dm = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#0f1120" opacity="{dim}"/>' if dim else ''
    lb = place_labels(x, y, w, h, obstacles, skip) if labels else ''
    lb = road_labels(x, y, w, h, obstacles, _placed_boxes(x, y, w, h, obstacles, skip) if labels else ()) + lb
    return (f'<svg width="{ow}" height="{oh}" viewBox="{x} {y} {w} {h}" preserveAspectRatio="xMidYMid slice" '
            f'style="position: absolute; inset: 0; width: 100%; height: 100%; display: block{extra_style}" aria-hidden="true"><use href="#rb"/>{lb}{dm}{overlays}</svg>')

# ---------------- geometry for overlays ----------------
from shapely.ops import substring

def road_line(name):
    if name == 'contorno':
        return LineString(densify_smooth(PP(CONTORNO), closed=True, t=0.25))
    k, pts, sm = ROADS[name]
    p = PP(pts)
    return LineString(densify_smooth(p, n=12) if sm else p)

def along(name, a_ll, b_ll):
    """Points of road `name` between the spots nearest to a and b, in drawing coordinates."""
    ln = road_line(name)
    da, db = ln.project(Point(*P(*a_ll))), ln.project(Point(*P(*b_ll)))
    if name == 'contorno':
        L = ln.length
        fwd = (db - da) % L
        if fwd <= L / 2:
            if da + fwd <= L:
                seg = list(substring(ln, da, da + fwd).coords)
            else:
                seg = list(substring(ln, da, L).coords) + list(substring(ln, 0, da + fwd - L).coords)
        else:
            back = L - fwd
            if da - back >= 0:
                seg = list(substring(ln, da - back, da).coords)[::-1]
            else:
                seg = (list(substring(ln, 0, da).coords)[::-1] + list(substring(ln, L - (back - da), L).coords)[::-1])
        return seg
    if da <= db:
        return list(substring(ln, da, db).coords)
    return list(substring(ln, db, da).coords)[::-1]

def heading(p0, p1):
    """Screen heading in degrees for the vehicle arrow (0 = up, clockwise)."""
    return math.degrees(math.atan2(p1[0] - p0[0], -(p1[1] - p0[1])))

if __name__ == '__main__':
    import sys
    g = defs_svg()
    print(len(g), 'bytes')
    # standalone preview of the whole base
    html = (f'<!doctype html><html><head><meta charset="utf-8"><style>body{{margin:0;background:#0f1120}}</style></head><body>'
            f'{g}<svg width="{W}" height="{H}" viewBox="0 0 {W} {H}"><use href="#rb"/>{place_labels(0, 0, W, H)}</svg></body></html>')
    open(sys.argv[1] if len(sys.argv) > 1 else '/tmp/bh.html', 'w').write(html)
