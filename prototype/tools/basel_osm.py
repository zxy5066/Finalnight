#!/usr/bin/env python3
"""Lädt den echten Stadtplan von Basel aus OpenStreetMap (Overpass) und wandelt ihn
in kompakte Spieldaten um: Gebäude (Grundriss + Höhe), Strassen, Rhein, Brücken, Parks.

Aufruf:  python3 tools/basel_osm.py            -> lädt und schreibt src/basel-data.json
         python3 tools/basel_osm.py roh.json   -> nur umwandeln (bereits geladene Overpass-Antwort)

Koordinaten im Spiel: Meter, Ursprung Mittlere Brücke, x = Osten, z = Süden (Three.js: -z = Norden).
Kartendaten: © OpenStreetMap-Mitwirkende (ODbL).
"""
import json, math, sys, urllib.request, urllib.parse, os

# Basler Innenstadt: Spalentor bis Wettsteinbrücke, Barfüsserplatz bis Johanniterbrücke, Kleinbasel bis Messe
S, W, N, E = 47.5505, 7.5800, 47.5665, 7.6010
LAT0, LON0 = 47.5604, 7.5885  # Mittlere Brücke
KX = math.cos(math.radians(LAT0)) * 111320.0
KZ = 110574.0

QUERY = f"""
[out:json][timeout:240];
(
  way["building"]({S},{W},{N},{E});
  relation["building"]({S},{W},{N},{E});
  way["highway"]({S},{W},{N},{E});
  way["natural"="water"]({S},{W},{N},{E});
  relation["natural"="water"]({S},{W},{N},{E});
  way["waterway"="riverbank"]({S},{W},{N},{E});
  way["leisure"~"park|garden|pitch"]({S},{W},{N},{E});
  way["landuse"~"grass|recreation_ground|cemetery"]({S},{W},{N},{E});
  way["amenity"="fountain"]({S},{W},{N},{E});
  node["amenity"="fountain"]({S},{W},{N},{E});
  way["railway"="tram"]({S},{W},{N},{E});
);
out geom;
"""

ROAD_W = {
    'primary': 12, 'secondary': 10, 'tertiary': 9, 'residential': 7, 'unclassified': 7,
    'living_street': 6, 'pedestrian': 8, 'service': 4.5, 'footway': 3, 'path': 2.5,
    'steps': 3, 'cycleway': 3, 'primary_link': 8, 'secondary_link': 7, 'tertiary_link': 7, 'trunk': 14,
}


def xz(lat, lon):
    return ((lon - LON0) * KX, -(lat - LAT0) * KZ)


def simplify(pts, tol):
    """Douglas-Peucker auf [(x, z), ...]."""
    if len(pts) < 3:
        return pts
    def rec(a, b):
        (ax, az), (bx, bz) = pts[a], pts[b]
        dx, dz = bx - ax, bz - az
        L = math.hypot(dx, dz) or 1e-9
        best, bi = -1, -1
        for i in range(a + 1, b):
            px, pz = pts[i]
            d = abs(dz * px - dx * pz + bx * az - bz * ax) / L
            if d > best:
                best, bi = d, i
        if best > tol:
            return rec(a, bi)[:-1] + rec(bi, b)
        return [pts[a], pts[b]]
    return rec(0, len(pts) - 1)


def simplify_ring(ring, tol):
    """Geschlossener Ring (ohne Wiederholung des Startpunkts): am weitesten entfernten Punkt teilen."""
    if len(ring) < 4:
        return ring
    x0, z0 = ring[0]
    k = max(range(len(ring)), key=lambda i: (ring[i][0] - x0) ** 2 + (ring[i][1] - z0) ** 2)
    a = simplify(ring[:k + 1], tol)
    b = simplify(ring[k:] + [ring[0]], tol)
    return a[:-1] + b[:-1]


def area(poly):
    s = 0.0
    for i in range(len(poly)):
        x1, z1 = poly[i]; x2, z2 = poly[(i + 1) % len(poly)]
        s += x1 * z2 - x2 * z1
    return s / 2


def ring_from(geom):
    pts = [xz(p['lat'], p['lon']) for p in geom]
    if len(pts) > 1 and pts[0] == pts[-1]:
        pts = pts[:-1]
    return pts


def stitch(ways):
    """Verbindet Teilstücke (Multipolygon-Mitglieder) zu geschlossenen Ringen."""
    segs = [list(w) for w in ways if len(w) >= 2]
    rings = []
    while segs:
        cur = segs.pop(0)
        changed = True
        while changed and cur[0] != cur[-1]:
            changed = False
            for i, s in enumerate(segs):
                if s[0] == cur[-1]: cur += s[1:]
                elif s[-1] == cur[-1]: cur += s[::-1][1:]
                elif s[-1] == cur[0]: cur = s[:-1] + cur
                elif s[0] == cur[0]: cur = s[::-1][:-1] + cur
                else: continue
                segs.pop(i); changed = True; break
        rings.append(cur)
    return rings


def num(v):
    try:
        return float(str(v).replace('m', '').replace(',', '.').split(';')[0].strip())
    except Exception:
        return None


def building_height(t, a):
    h = num(t.get('height')) or num(t.get('building:height'))
    if h:
        return h
    lv = num(t.get('building:levels'))
    roof = num(t.get('roof:levels')) or 0
    if lv:
        return lv * 3.1 + roof * 2.2 + 1.5
    b = t.get('building', 'yes')
    if b in ('church', 'cathedral'):
        return 26
    if b in ('garage', 'shed', 'roof', 'kiosk', 'hut', 'carport'):
        return 3.2
    # Altstadt-Durchschnitt: 4-5 Geschosse; kleine Grundrisse etwas niedriger
    return 12 if a < 80 else 15 if a < 400 else 17


def convert(data):
    out = {'buildings': [], 'roads': [], 'water': [], 'green': [], 'tram': [], 'fountains': [], 'names': {}}
    water_ways = []
    for el in data['elements']:
        t = el.get('tags', {})
        typ = el['type']
        if typ == 'node':
            if t.get('amenity') == 'fountain':
                x, z = xz(el['lat'], el['lon']); out['fountains'].append([round(x, 1), round(z, 1)])
            continue
        if typ == 'way' and 'geometry' in el:
            pts = ring_from(el['geometry'])
            if 'building' in t and len(pts) >= 3:
                poly = simplify_ring(pts, 0.35)
                if len(poly) < 3: continue
                a = abs(area(poly))
                if a < 6: continue
                if area(poly) < 0: poly = poly[::-1]   # einheitlicher Umlaufsinn
                h = building_height(t, a)
                minh = num(t.get('min_height')) or 0
                kind = 0
                b = t.get('building', 'yes')
                if b in ('church', 'cathedral') or t.get('amenity') == 'place_of_worship': kind = 1
                if t.get('building') == 'bridge' or t.get('bridge'): kind = 2
                rec = [round(h, 1), round(minh, 1), kind, [round(v, 1) for p in poly for v in p]]
                name = t.get('name')
                if name: rec.append(name)
                out['buildings'].append(rec)
            elif 'highway' in t:
                hw = t['highway']
                if hw in ('proposed', 'construction', 'platform', 'corridor', 'elevator', 'bus_stop'): continue
                line = simplify(ring_from(el['geometry']) if el['geometry'][0] != el['geometry'][-1] else [xz(p['lat'], p['lon']) for p in el['geometry']], 0.6)
                w = num(t.get('width')) or ROAD_W.get(hw, 4)
                br = 1 if t.get('bridge') in ('yes', 'viaduct') else 0
                lay = int(num(t.get('layer')) or 0)
                rec = [round(w, 1), br, lay, [round(v, 1) for p in line for v in p]]
                if t.get('name'): rec.append(t['name'])
                out['roads'].append(rec)
            elif t.get('natural') == 'water' or t.get('waterway') == 'riverbank':
                if len(pts) >= 3 and abs(area(pts)) < 400:   # Brunnenbecken, Teiche
                    cx = sum(p[0] for p in pts) / len(pts); cz = sum(p[1] for p in pts) / len(pts)
                    if 'brunnen' in t.get('name', '').lower() or t.get('water') in ('fountain', 'drinking_fountain', None):
                        out['fountains'].append([round(cx, 1), round(cz, 1)])
                else:
                    water_ways.append(pts)
            elif t.get('leisure') or t.get('landuse'):
                poly = simplify_ring(pts, 1.0)
                if len(poly) >= 3 and abs(area(poly)) > 50:
                    out['green'].append([round(v, 1) for p in poly for v in p])
            elif t.get('railway') == 'tram':
                line = simplify([xz(p['lat'], p['lon']) for p in el['geometry']], 0.8)
                out['tram'].append([round(v, 1) for p in line for v in p])
            elif t.get('amenity') == 'fountain' and pts:
                cx = sum(p[0] for p in pts) / len(pts); cz = sum(p[1] for p in pts) / len(pts)
                out['fountains'].append([round(cx, 1), round(cz, 1)])
        elif typ == 'relation':
            members = [m for m in el.get('members', []) if m.get('geometry') and m.get('role', 'outer') in ('outer', '')]
            rings = stitch([[xz(p['lat'], p['lon']) for p in m['geometry']] for m in members])
            if t.get('natural') == 'water' or t.get('waterway') == 'riverbank':
                for r in rings:
                    water_ways.append(r[:-1] if r[0] == r[-1] else r)
            elif 'building' in t:
                for r in rings:
                    r = r[:-1] if r[0] == r[-1] else r
                    poly = simplify_ring(r, 0.35)
                    if len(poly) < 3: continue
                    a = abs(area(poly))
                    if area(poly) < 0: poly = poly[::-1]
                    h = building_height(t, a)
                    kind = 1 if t.get('building') in ('church', 'cathedral') else 0
                    rec = [round(h, 1), round(num(t.get('min_height')) or 0, 1), kind, [round(v, 1) for p in poly for v in p]]
                    if t.get('name'): rec.append(t['name'])
                    out['buildings'].append(rec)
    for pts in water_ways:
        poly = simplify_ring(pts, 1.0)
        if len(poly) >= 3 and abs(area(poly)) > 30:
            if area(poly) < 0: poly = poly[::-1]
            out['water'].append([round(v, 1) for p in poly for v in p])
    out['bbox'] = [S, W, N, E]
    out['origin'] = [LAT0, LON0]
    out['credit'] = '© OpenStreetMap-Mitwirkende (ODbL)'
    return out


def from_api_tiles(files):
    """OSM-API-Kacheln (map.json) zusammenführen und ins Overpass-Format 'out geom' bringen."""
    nodes, ways, rels = {}, {}, {}
    for fn in files:
        for el in json.load(open(fn))['elements']:
            {'node': nodes, 'way': ways, 'relation': rels}[el['type']][el['id']] = el
    geom = lambda w: [{'lat': nodes[n]['lat'], 'lon': nodes[n]['lon']} for n in w['nodes'] if n in nodes]
    els = [n for n in nodes.values() if n.get('tags')]
    for w in ways.values():
        e = dict(w); e['geometry'] = geom(w)
        if len(e['geometry']) >= 2: els.append(e)
    for r in rels.values():
        t = r.get('tags', {})
        if 'building' not in t and t.get('natural') != 'water': continue
        mem = []
        for m in r['members']:
            if m['type'] == 'way' and m['ref'] in ways:
                mem.append({'role': m.get('role', ''), 'geometry': geom(ways[m['ref']])})
        e = dict(r); e['members'] = mem; els.append(e)
    return {'elements': els}


def main():
    here = os.path.dirname(os.path.abspath(__file__))
    if len(sys.argv) > 2 or (len(sys.argv) == 2 and 'tile_' in sys.argv[1]):
        data = from_api_tiles(sys.argv[1:])
    elif len(sys.argv) > 1:
        data = json.load(open(sys.argv[1]))
    else:
        req = urllib.request.Request('https://overpass-api.de/api/interpreter',
                                     data=urllib.parse.urlencode({'data': QUERY}).encode(),
                                     headers={'User-Agent': 'finalnight-game-builder/1.0'})
        data = json.load(urllib.request.urlopen(req, timeout=300))
    out = convert(data)
    dst = os.path.join(here, '..', 'src', 'basel-data.json')
    with open(dst, 'w') as f:
        json.dump(out, f, separators=(',', ':'), ensure_ascii=False)
    print(f"Gebäude {len(out['buildings'])}, Strassen {len(out['roads'])}, Wasser {len(out['water'])}, "
          f"Grün {len(out['green'])}, Tram {len(out['tram'])}, Brunnen {len(out['fountains'])}, "
          f"{os.path.getsize(dst) // 1024} KB")


if __name__ == '__main__':
    main()
