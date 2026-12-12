import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig, continueRender, delayRender,
} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {geoOrthographic, geoNaturalEarth1, geoPath, geoGraticule10, geoInterpolate, geoArea, GeoProjection} from 'd3-geo';
import world from './world.json';
import voRaw from './vo.json';

// ================= font =================
export const FONT = 'Montserrat';
const fh = delayRender('font');
Promise.all([600, 800, 900].map((w) =>
  loadFont({family: FONT, url: staticFile(`fonts/montserrat-latin-${w}-normal.woff2`), weight: String(w)}),
)).then(() => continueRender(fh));

// ================= theme (kalem: navy + pastel) =================
export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const C = {
  bg1: '#1E3556', bg2: '#0E1B30', sea1: '#35587F', sea2: '#24426A', ink: '#14213D',
  yellow: '#FFC93C', pink: '#FF6B81', white: '#FFFFFF', mint: '#2EE6A6', water: '#7FE3F0', ice: '#DDF3FF',
};
const LAND = ['#EBD7A8', '#BEDDC6', '#E9C2AE', '#C3CDE6', '#E3C9D8', '#D3E2B4', '#E8DCAE', '#BBD8E0', '#D5CCE6'];
const VISIT = '#FFC93C';

// ================= voice timeline =================
type Word = {w: string; s: number; e: number};
type VO = Record<string, {words: Word[]; end: number; text: string}>;
const VOD = voRaw as VO;
const PH = Object.keys(VOD);
const GAP: Record<string, number> = {
  h1: 0.15, h2: 0.05, k1: 0.35, k2: 0.15, s1: 0.25, s2: 0.05, n1: 0.22, b1: 0.25, b2: 0.05,
  a1: 0.25, a2: 0.22, a3: 0.1, e1: 0.25, e2: 0.22, e3: 0.08, f1: 0.3, f2: 0.25, f3: 0.35,
};
const S: Record<string, number> = {}; // absolute time first word starts
const AUD: Record<string, number> = {}; // absolute time audio file starts
let VEND = 0;
{
  let t = 0;
  for (const k of PH) {
    t += GAP[k] ?? 0.2;
    const lead = VOD[k].words[0].s;
    S[k] = t;
    AUD[k] = t - lead;
    t += VOD[k].end - lead;
  }
  VEND = t;
}
const T_END = VEND + 0.35; // end-card ajakan IKUTI
export const DURATION = Math.ceil((T_END + 2.3) * FPS);
const sec = (s: number) => Math.round(s * FPS);
const wS = (k: string, i: number) => AUD[k] + VOD[k].words[i].s;
const wE = (k: string, i: number) => AUD[k] + VOD[k].words[i].e;
const pEnd = (k: string) => AUD[k] + VOD[k].end;

// ================= route =================
type WP = {p: [number, number]; t: number; y: number; mode?: 'swim' | 'ice'};
const WPS: WP[] = [
  {p: [-70.91, -53.16], t: wE('k2', 7), y: 1998},          // 0 Punta Arenas
  {p: [-69.2, -51.6], t: wS('s1', 0) + 0.1, y: 1998},
  {p: [-66.5, -33.0], t: wE('s1', 0), y: 1999},            // 2 Argentina
  {p: [-77.04, -12.05], t: wE('s1', 1), y: 1999},          // 3 Peru
  {p: [-78.5, -0.2], t: wE('s1', 2), y: 2000},             // 4 Ekuador
  {p: [-75.57, 6.25], t: wE('s1', 3), y: 2000},            // 5 Kolombia (Medellin)
  {p: [-77.6, 8.0], t: wE('s2', 4), y: 2001},              // 6 Darien Gap
  {p: [-79.52, 8.98], t: pEnd('s2'), y: 2001},             // 7 Panama
  {p: [-84.09, 9.93], t: wE('n1', 1) - 0.2, y: 2001},      // 8 Kosta Rika
  {p: [-86.25, 12.13], t: wE('n1', 1), y: 2001},           // 9 Nikaragua
  {p: [-87.2, 14.07], t: wE('n1', 1) + 0.15, y: 2001},     // 10 Honduras
  {p: [-90.5, 14.6], t: wS('n1', 2), y: 2002},             // 11 Guatemala
  {p: [-99.13, 19.43], t: wE('n1', 2), y: 2002},           // 12 Meksiko
  {p: [-110.94, 31.34], t: wS('n1', 4), y: 2002},          // 13 Nogales, AS
  {p: [-115.14, 36.17], t: wE('n1', 4), y: 2002},          // 14 Las Vegas
  {p: [-112.5, 47.5], t: wS('n1', 5), y: 2003},            // 15 Montana
  {p: [-114.0, 51.0], t: wE('n1', 5), y: 2003},            // 16 Kanada
  {p: [-135.05, 60.72], t: wE('n1', 6), y: 2004},          // 17 Yukon
  {p: [-147.72, 64.84], t: wE('n1', 7), y: 2005},          // 18 Alaska (Fairbanks)
  {p: [-160.79, 63.87], t: wS('b1', 2), y: 2005},          // 19 Unalakleet
  {p: [-168.09, 65.6], t: wE('b1', 4), y: 2006},           // 20 Cape Prince of Wales
  {p: [-169.81, 66.16], t: wE('b2', 6), y: 2006, mode: 'ice'}, // 21 Uelen (Rusia)
  {p: [166.4, 68.05], t: wS('a1', 0), y: 2006},            // 22 Chukotka
  {p: [153.7, 67.46], t: wE('a1', 0), y: 2011},            // 23 Srednekolymsk (Siberia)
  {p: [129.73, 62.03], t: wE('a1', 0) + 0.35, y: 2013},    // 24 Yakutsk
  {p: [107.6, 51.83], t: wS('a1', 1), y: 2017},            // 25 Ulan-Ude
  {p: [106.92, 47.92], t: wE('a1', 1), y: 2017},           // 26 Ulaanbaatar
  {p: [87.62, 43.83], t: wE('a1', 2), y: 2018},            // 27 Xinjiang (Cina)
  {p: [76.89, 43.24], t: wS('a1', 3), y: 2019},            // 28 Almaty
  {p: [51.2, 43.65], t: wE('a1', 3), y: 2024},             // 29 Aktau
  {p: [49.87, 40.41], t: wE('a3', 6), y: 2024, mode: 'swim'}, // 30 Baku (renang Kaspia)
  {p: [32.86, 39.93], t: wE('e1', 0), y: 2025},            // 31 Turki
  {p: [28.98, 41.01], t: wE('e1', 0) + 0.25, y: 2025},     // 32 Istanbul
  {p: [23.32, 42.7], t: wE('e1', 1), y: 2025},             // 33 Bulgaria
  {p: [26.1, 44.43], t: wE('e1', 2), y: 2025},             // 34 Rumania
  {p: [19.04, 47.5], t: wE('e1', 3), y: 2025},             // 35 Hungaria
  {p: [17.1, 48.15], t: wE('e1', 3) + 0.2, y: 2025},       // 36 Slowakia
  {p: [3.39, 50.6], t: wE('e1', 4), y: 2026},              // 37 Belgia
  {p: [1.66, 50.89], t: wE('e1', 5), y: 2026},             // 38 Prancis
  {p: [1.29, 51.11], t: wE('e3', 1), y: 2026, mode: 'swim'}, // 39 Dover (renang Selat Inggris)
  {p: [-0.33, 53.74], t: wE('f1', 6), y: 2026},            // 40 Hull
];
for (let i = 1; i < WPS.length; i++) WPS[i].t = Math.max(WPS[i].t, WPS[i - 1].t + 0.12);
const WP_T = WPS.map((w) => w.t);

// visited countries: NE name -> [label, waypoint index]
const VISITED: [string, string, number][] = [
  ['Chile', 'CHILE', 0], ['Argentina', 'ARGENTINA', 2], ['Peru', 'PERU', 3], ['Ecuador', 'EKUADOR', 4],
  ['Colombia', 'KOLOMBIA', 5], ['Panama', 'PANAMA', 7], ['Costa Rica', 'KOSTA RIKA', 8], ['Nicaragua', 'NIKARAGUA', 9],
  ['Honduras', 'HONDURAS', 10], ['Guatemala', 'GUATEMALA', 11], ['Mexico', 'MEKSIKO', 12],
  ['United States of America', 'AMERIKA SERIKAT', 13], ['Canada', 'KANADA', 16], ['Russia', 'RUSIA', 21],
  ['Mongolia', 'MONGOLIA', 26], ['China', 'CINA', 27], ['Kazakhstan', 'KAZAKHSTAN', 28], ['Azerbaijan', 'AZERBAIJAN', 30],
  ['Turkey', 'TURKI', 31], ['Bulgaria', 'BULGARIA', 33], ['Romania', 'RUMANIA', 34], ['Hungary', 'HUNGARIA', 35],
  ['Slovakia', 'SLOWAKIA', 36], ['Belgium', 'BELGIA', 37], ['France', 'PRANCIS', 38], ['United Kingdom', 'INGGRIS', 39],
];
const VISIT_T: Record<string, number> = {};
VISITED.forEach(([n, , i]) => { VISIT_T[n] = WPS[i].t - 0.15; });
// extra labels for places that are not countries
const PLACES: {label: string; i: number}[] = [
  {label: 'ALASKA (AS)', i: 18}, {label: 'SIBERIA', i: 23},
];

// ================= helpers =================
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.65, 0, 0.35, 1);
type V3 = [number, number, number];
const toV = ([lon, lat]: [number, number]): V3 => {
  const l = (lon * Math.PI) / 180, p = (lat * Math.PI) / 180;
  return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)];
};
const toLL = (v: V3): [number, number] => {
  const n = Math.hypot(...v) || 1;
  return [(Math.atan2(v[1], v[0]) * 180) / Math.PI, (Math.asin(v[2] / n) * 180) / Math.PI];
};
const slerp = (a: [number, number], b: [number, number], u: number) => geoInterpolate(a, b)(u) as [number, number];

// route head position + index of current segment
const headAt = (t: number): {p: [number, number]; i: number; u: number} => {
  if (t <= WP_T[0]) return {p: WPS[0].p, i: 0, u: 0};
  for (let i = 0; i < WPS.length - 1; i++) {
    if (t < WP_T[i + 1]) {
      const u = (t - WP_T[i]) / (WP_T[i + 1] - WP_T[i]);
      const ue = Easing.inOut(Easing.sin)(u);
      return {p: slerp(WPS[i].p, WPS[i + 1].p, ue), i, u: ue};
    }
  }
  return {p: WPS[WPS.length - 1].p, i: WPS.length - 1, u: 0};
};
const yearAt = (t: number) => {
  const h = headAt(t);
  if (h.i >= WPS.length - 1) return WPS[WPS.length - 1].y;
  return Math.floor(WPS[h.i].y + (WPS[h.i + 1].y - WPS[h.i].y) * h.u);
};

// ================= camera =================
const T_FLY0 = S.k2 - 0.1; // start flying from hook globe to Chile
const T_FLAT = S.f2 - 0.15; // globe -> flat map
const hookCenter = (t: number): [number, number] => [10 - t * 22, 12];
const camCenter = (t: number): [number, number] => {
  // smoothed follow: average head over a short trailing window
  let v: V3 = [0, 0, 0];
  const N = 10;
  for (let j = 0; j < N; j++) {
    const hv = toV(headAt(t - j * 0.07).p);
    v = [v[0] + hv[0], v[1] + hv[1], v[2] + hv[2]];
  }
  const follow = toLL(v);
  if (t < T_FLY0) return hookCenter(t);
  const flyEnd = WP_T[0] + 0.1;
  if (t < flyEnd) return slerp(hookCenter(T_FLY0), follow, ease((t - T_FLY0) / (flyEnd - T_FLY0)));
  return follow;
};
const tw = (i: number) => WP_T[i];
const ZK: [number, number][] = [
  [0, 430], [T_FLY0, 460], [tw(0), 1050], [tw(1) + 0.2, 1000],
  [tw(5), 1050], [tw(6), 2100], [tw(7) + 0.2, 1700], [tw(8) + 0.25, 820],
  [tw(17), 820], [tw(19), 1500], [tw(20), 1800], [tw(21) + 0.15, 1800], [tw(22) + 0.4, 700],
  [tw(28), 800], [tw(29), 1500], [tw(30) + 0.1, 1500], [tw(31) + 0.3, 1200],
  [tw(37), 1500], [tw(38), 3400], [tw(39) + 0.2, 3600], [tw(40), 2600], [T_FLAT + 1, 2600],
];
const zoomAt = (t: number) => {
  if (t <= ZK[0][0]) return ZK[0][1];
  for (let i = 0; i < ZK.length - 1; i++) {
    const [t0, z0] = ZK[i];
    const [t1, z1] = ZK[i + 1];
    if (t < t1) {
      const u = ease((t - t0) / Math.max(0.001, t1 - t0));
      return Math.exp(Math.log(z0) + (Math.log(z1) - Math.log(z0)) * u);
    }
  }
  return ZK[ZK.length - 1][1];
};
const GLOBE_CY = 1020;

// ================= data =================
type Feat = {type: 'Feature'; properties: {n: string}; geometry: any};
const FEATS = ((world as any).features as Feat[]).map((f) => {
  // d3 expects clockwise exterior rings; Natural Earth GeoJSON is counter-clockwise -> fix per polygon
  const polys = (f.geometry.coordinates as number[][][][]).map((poly) => {
    const g = {type: 'Polygon', coordinates: poly} as any;
    return geoArea(g) > 2 * Math.PI ? poly.map((r) => [...r].reverse()) : poly;
  });
  return {...f, geometry: {type: 'MultiPolygon', coordinates: polys}};
});
const GRAT = geoGraticule10();

// route geometry up to time t, split by travel mode
const routeSegments = (t: number) => {
  const h = headAt(t);
  const segs: {mode: string; coords: [number, number][]}[] = [];
  const push = (mode: string, a: [number, number], b: [number, number]) => {
    const last = segs[segs.length - 1];
    if (last && last.mode === mode) last.coords.push(b);
    else segs.push({mode, coords: [a, b]});
  };
  if (t <= WP_T[0]) return segs;
  for (let i = 0; i < Math.min(h.i, WPS.length - 1); i++) push(WPS[i + 1].mode ?? 'walk', WPS[i].p, WPS[i + 1].p);
  if (h.i < WPS.length - 1 && h.u > 0) push(WPS[h.i + 1].mode ?? 'walk', WPS[h.i].p, h.p);
  return segs;
};
const fullRoute = () => routeSegments(1e6);

// ================= map renderer =================
export const MapSVG: React.FC<{proj: GeoProjection; t: number; globe: boolean; showAll?: boolean}> = ({proj, t, globe, showAll}) => {
  const path = geoPath(proj);
  const k = proj.scale();
  const segs = showAll ? fullRoute() : routeSegments(t);
  const lineW = globe ? Math.max(5, Math.min(9, k / 200)) : 4;
  return (
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <defs>
        <radialGradient id="sea" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor={C.sea1} />
          <stop offset="100%" stopColor={C.sea2} />
        </radialGradient>
      </defs>
      <path d={path({type: 'Sphere'}) ?? ''} fill="url(#sea)" stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
      <path d={path(GRAT) ?? ''} fill="none" stroke="#FFFFFF" strokeOpacity={0.07} strokeWidth={1} />
      {FEATS.map((f, i) => {
        const d = path(f as any);
        if (!d) return null;
        const vt = VISIT_T[f.properties.n];
        const lit = vt === undefined ? 0 : showAll ? 1 : interpolate(t, [vt, vt + 0.4], [0, 1], clamp);
        return (
          <g key={f.properties.n + i}>
            <path d={d} fill={LAND[i % LAND.length]} stroke={C.ink} strokeOpacity={0.55} strokeWidth={0.8} strokeLinejoin="round" />
            {lit > 0 && <path d={d} fill={VISIT} fillOpacity={lit} stroke={C.ink} strokeWidth={1.4} strokeLinejoin="round" />}
          </g>
        );
      })}
      {segs.map((s, i) => {
        const d = path({type: 'LineString', coordinates: s.coords} as any) ?? '';
        const col = s.mode === 'swim' ? C.water : s.mode === 'ice' ? C.ice : C.pink;
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={C.ink} strokeWidth={lineW + 5} strokeLinecap="round" strokeLinejoin="round" />
            <path d={d} fill="none" stroke={col} strokeWidth={lineW} strokeLinecap="round" strokeLinejoin="round"
              strokeDasharray={s.mode === 'walk' ? undefined : `${lineW * 1.6} ${lineW * 1.4}`} />
          </g>
        );
      })}
      {/* start & finish markers */}
      {(showAll || t >= WP_T[0]) && (() => {
        const a = proj(WPS[0].p);
        return a && <circle cx={a[0]} cy={a[1]} r={globe ? 11 : 8} fill={C.white} stroke={C.ink} strokeWidth={4} />;
      })()}
      {showAll && (() => {
        const b = proj(WPS[WPS.length - 1].p);
        return b && <circle cx={b[0]} cy={b[1]} r={9} fill={C.yellow} stroke={C.ink} strokeWidth={4} />;
      })()}
    </svg>
  );
};

// is a lon/lat point on the visible hemisphere of an orthographic projection?
const visible = (proj: GeoProjection, p: [number, number]) => {
  const r = proj.rotate();
  const c: [number, number] = [-r[0], -r[1]];
  const a = toV(c), b = toV(p);
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2] > 0.15;
};

// ================= overlays =================
const Avatar: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 6) * 4;
  return (
    <div style={{position: 'absolute', left: x - 62, top: y - 150 + bob, width: 124, height: 150, transform: `scale(${s})`, transformOrigin: '62px 150px'}}>
      <div style={{width: 124, height: 124, borderRadius: '50%', border: `7px solid ${C.white}`, boxShadow: `0 0 0 5px ${C.ink}, 0 10px 20px rgba(0,0,0,0.4)`,
        overflow: 'hidden', background: C.white}}>
        <Img src={staticFile('img/karl_face.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', left: 50, top: 118, width: 0, height: 0, borderLeft: '12px solid transparent',
        borderRight: '12px solid transparent', borderTop: `26px solid ${C.white}`}} />
    </div>
  );
};

const Chip: React.FC<{x: number; y: number; text: string; o: number; s: number; color?: string}> = ({x, y, text, o, s, color = C.white}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -100%) scale(${s})`, opacity: o}}>
    <div style={{background: color, border: `4px solid ${C.ink}`, borderRadius: 14, boxShadow: `5px 5px 0 ${C.ink}`,
      padding: '4px 14px', fontFamily: FONT, fontWeight: 900, fontSize: 32, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 1}}>{text}</div>
  </div>
);

export const outline = (px: number, col = C.ink) =>
  [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]]
    .map(([x, y]) => `${x * px}px ${y * px}px 0 ${col}`).join(', ');

const Captions: React.FC<{t: number}> = ({t}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  let k = PH[0];
  PH.forEach((p) => { if (t >= S[p] - 0.06) k = p; });
  if (t > pEnd(k) + 0.6 && k === PH[PH.length - 1]) return null;
  const ws = VOD[k].words;
  const s = spring({frame: frame - sec(S[k]) + 2, fps, config: {damping: 16, stiffness: 160}});
  const size = ws.length > 8 ? 70 : ws.length > 5 ? 80 : 92;
  // punctuation from the script text (walk the text with a cursor)
  const text = VOD[k].text;
  let cur = 0;
  const shown = ws.map((w) => {
    const at = text.toLowerCase().indexOf(w.w.toLowerCase(), cur);
    if (at < 0) return w.w;
    let end = at + w.w.length;
    while (end < text.length && /[,.!?:]/.test(text[end])) end++;
    cur = end;
    return text.slice(at, end);
  });
  return (
    <div style={{position: 'absolute', top: 250, left: 50, right: 50, display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
      gap: '2px 24px', opacity: s, transform: `translateY(${(1 - s) * 20}px)`}}>
      {ws.map((w, i) => {
        const a = AUD[k] + w.s;
        const active = t >= a && t < AUD[k] + w.e + 0.08;
        const said = t >= a;
        const pop = spring({frame: frame - sec(a), fps, config: {damping: 12, stiffness: 220}});
        const tok = shown[i];
        return (
          <span key={i} style={{fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.12, display: 'inline-block',
            color: active ? C.yellow : C.white, opacity: said ? 1 : 0.4,
            transform: `translateY(${said ? (1 - Math.min(1, pop)) * 18 : 0}px) scale(${active ? 1 + 0.06 * pop : 1})`,
            textShadow: `${outline(6)}, 0 9px 0 ${C.ink}`}}>{tok.toUpperCase()}</span>
        );
      })}
    </div>
  );
};

const Card: React.FC<{children: React.ReactNode; top: number; s: number; color?: string; tilt?: number}> = ({children, top, s, color = C.white, tilt = 0}) => (
  <div style={{position: 'absolute', top, width: '100%', display: 'flex', justifyContent: 'center', opacity: s,
    transform: `translateY(${(1 - s) * 60}px) rotate(${tilt}deg)`}}>
    <div style={{background: color, border: `6px solid ${C.ink}`, borderRadius: 28, boxShadow: `10px 10px 0 ${C.ink}`, padding: '16px 34px', textAlign: 'center'}}>
      {children}
    </div>
  </div>
);
const winS = (t: number, a: number, b: number, d = 0.3) => Math.min(interpolate(t, [a, a + d], [0, 1], clamp), interpolate(t, [b, b + d], [1, 0], clamp));

// ================= end-card: ajakan IKUTI (standar preset) =================
export const END_CTA = {button: 'IKUTI', line1: 'Kisah nyata berikutnya', line2: 'jangan sampai ketinggalan!'};
const EndCard: React.FC<{t: number}> = ({t}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (t < T_END) return null;
  const bg = interpolate(t, [T_END, T_END + 0.3], [0, 0.82], clamp);
  const s = spring({frame: frame - sec(T_END + 0.1), fps, config: {damping: 12, stiffness: 150}});
  // kursor bergerak ke tombol lalu "klik"
  const cur = interpolate(t, [T_END + 0.4, T_END + 0.95], [1, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  const press = t > T_END + 0.95 && t < T_END + 1.15 ? 0.92 : 1;
  const clicked = t >= T_END + 1.0;
  const bell = clicked ? Math.sin((t - T_END - 1.0) * 30) * 14 * Math.exp(-(t - T_END - 1.0) * 3) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `rgba(14,27,48,${bg})`}} />
      <div style={{position: 'absolute', top: 700, width: '100%', textAlign: 'center', opacity: s, transform: `translateY(${(1 - s) * 40}px)`}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 64, color: C.white, textShadow: `${outline(6)}, 0 8px 0 ${C.ink}`}}>{END_CTA.line1.toUpperCase()}</div>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.yellow, textShadow: outline(4), marginTop: 6}}>{END_CTA.line2}</div>
      </div>
      <div style={{position: 'absolute', top: 920, width: '100%', display: 'flex', justifyContent: 'center', transform: `scale(${s * press})`}}>
        <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 18, background: clicked ? '#9AA3B5' : '#E53935',
          border: `6px solid ${C.ink}`, borderRadius: 999, boxShadow: `8px 8px 0 ${C.ink}`, padding: '18px 54px 18px 36px'}}>
          <svg viewBox="0 0 24 24" width={64} height={64} style={{transform: `rotate(${bell}deg)`}} fill={C.white} stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round">
            <path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6z" />
            <path d="M9.5 18.5a2.5 2.5 0 0 0 5 0" fill="none" stroke={C.white} strokeWidth={2.4} />
          </svg>
          <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 72, color: C.white, letterSpacing: 2, textShadow: outline(3)}}>
            {clicked ? 'DIIKUTI' : END_CTA.button}</div>
          <svg viewBox="0 0 24 24" width={120} height={120} style={{position: 'absolute', right: -80 - cur * 260, bottom: -80 - cur * 300, transform: 'rotate(-12deg)'}}>
            <path d="M4 2 L4 20 L9 15 L12.5 22 L15.5 20.5 L12 13.5 L19 13.5 Z" fill={C.white} stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div style={{position: 'absolute', top: 1110, width: '100%', textAlign: 'center', opacity: interpolate(t, [T_END + 1.1, T_END + 1.4], [0, 1], clamp),
        fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.white, textShadow: outline(4)}}>Tulis di komentar: kisah siapa yang mau dibahas?</div>
    </AbsoluteFill>
  );
};

// ================= main =================
export const Bushby: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / FPS;

  // ---- globe projection ----
  const c = camCenter(t);
  const z = zoomAt(t);
  const globe = geoOrthographic().scale(z).translate([W / 2, GLOBE_CY]).rotate([-c[0], -c[1]]).clipAngle(90).precision(0.6);
  // ---- flat projection (final) ----
  const flatO = interpolate(t, [T_FLAT, T_FLAT + 0.7], [0, 1], {...clamp, easing: ease});
  const flat = geoNaturalEarth1().rotate([-145, 0]).scale(205).translate([W / 2, 1000]);

  const h = headAt(t);
  const hp = globe(h.p);
  const routeOn = t >= WP_T[0] - 0.3;
  const avS = spring({frame: frame - sec(WP_T[0] - 0.3), fps, config: {damping: 12, stiffness: 160}});

  // hook
  const hookS = spring({frame: frame - 2, fps, config: {damping: 14, stiffness: 140}});
  const hookO = interpolate(t, [S.k1 - 0.2, S.k1 + 0.1], [1, 0], clamp);
  // Karl intro card
  const introS = winS(t, S.k1 - 0.1, WP_T[0] - 0.4);

  // year badge
  const yearO = winS(t, WP_T[0] - 0.2, T_FLAT - 0.2);
  // fact chips (events)
  const facts: {a: number; b: number; title: string; sub: string; color: string}[] = [
    {a: wS('s2', 3), b: pEnd('s2') + 0.3, title: 'DARIEN GAP', sub: 'Hutan tanpa jalan, Kolombia–Panama', color: C.pink},
    {a: wS('b1', 4), b: pEnd('b2') + 0.3, title: 'SELAT BERING • MARET 2006', sub: 'Menyeberang di atas es laut', color: C.ice},
    {a: wS('a2', 0), b: pEnd('a3') + 0.3, title: 'BERENANG 288 KM', sub: 'Laut Kaspia • 31 hari (2024)', color: C.water},
    {a: wS('e2', 0), b: pEnd('e3') + 0.4, title: 'SELAT INGGRIS', sub: 'Mendarat dekat Dover • 5 Okt 2026', color: C.water},
    {a: wS('f1', 0), b: T_FLAT, title: 'HULL, INGGRIS', sub: 'Tiba di rumah ibunya • 2 Nov 2026', color: C.yellow},
  ];

  // final stats & joke
  const statS = spring({frame: frame - sec(S.f2), fps, config: {damping: 14, stiffness: 130}});
  const jokeS = spring({frame: frame - sec(wS('f3', 2)), fps, config: {damping: 11, stiffness: 170}});

  return (
    <AbsoluteFill style={{background: `radial-gradient(80% 55% at 50% 52%, ${C.bg1} 0%, ${C.bg2} 100%)`, overflow: 'hidden'}}>
      {/* globe */}
      <AbsoluteFill style={{opacity: 1 - flatO}}>
        {flatO < 1 && <MapSVG proj={globe} t={t} globe />}
      </AbsoluteFill>
      {/* flat map final */}
      {flatO > 0 && (
        <AbsoluteFill style={{opacity: flatO, transform: `scale(${1.15 - 0.15 * flatO})`}}>
          <MapSVG proj={flat} t={t} globe={false} showAll />
        </AbsoluteFill>
      )}

      {/* country chips */}
      {flatO < 0.5 && VISITED.map(([n, label, i]) => {
        const a = WPS[i].t - 0.15;
        if (t < a || t > a + 1.6) return null;
        if (!visible(globe, WPS[i].p)) return null;
        const p = globe(WPS[i].p);
        if (!p) return null;
        const s = spring({frame: frame - sec(a), fps, config: {damping: 12, stiffness: 200}});
        const o = interpolate(t, [a + 1.25, a + 1.6], [1, 0], clamp);
        return <Chip key={n} x={p[0]} y={p[1] + 95} text={label} o={o * Math.min(1, s * 1.5)} s={0.7 + 0.3 * s} />;
      })}
      {flatO < 0.5 && PLACES.map(({label, i}) => {
        const a = WPS[i].t - 0.15;
        if (t < a || t > a + 1.4) return null;
        const p = globe(WPS[i].p);
        if (!p || !visible(globe, WPS[i].p)) return null;
        const s = spring({frame: frame - sec(a), fps, config: {damping: 12, stiffness: 200}});
        return <Chip key={label} x={p[0]} y={p[1] + 95} text={label} o={interpolate(t, [a + 1.1, a + 1.4], [1, 0], clamp)} s={0.7 + 0.3 * s} color="#E3EEFF" />;
      })}

      {/* avatar head */}
      {routeOn && flatO < 1 && hp && visible(globe, h.p) && <Avatar x={hp[0]} y={hp[1]} s={avS * (1 - flatO)} />}

      {/* hook title */}
      {hookO > 0 && (
        <div style={{position: 'absolute', top: 1500, width: '100%', textAlign: 'center', opacity: hookO * hookS, transform: `scale(${0.8 + 0.2 * hookS})`}}>
          <div style={{display: 'inline-block', background: C.yellow, border: `6px solid ${C.ink}`, borderRadius: 22, boxShadow: `10px 10px 0 ${C.ink}`,
            padding: '10px 34px', fontFamily: FONT, fontWeight: 900, fontSize: 60, color: C.ink}}>28 TAHUN JALAN KAKI</div>
        </div>
      )}

      {/* Karl intro */}
      {introS > 0 && (
        <div style={{position: 'absolute', top: 1180, width: '100%', display: 'flex', justifyContent: 'center', opacity: introS,
          transform: `translateY(${(1 - introS) * 60}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 26, background: C.white, border: `6px solid ${C.ink}`, borderRadius: 30,
            boxShadow: `10px 10px 0 ${C.ink}`, padding: '18px 34px 18px 18px'}}>
            <div style={{width: 170, height: 170, borderRadius: 22, overflow: 'hidden', border: `5px solid ${C.ink}`}}>
              <Img src={staticFile('img/karl_face.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
            <div>
              <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 60, color: C.ink, lineHeight: 1}}>KARL BUSHBY</div>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 30, color: '#4A5670', marginTop: 8}}>Mantan tentara Inggris</div>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 30, color: '#4A5670'}}>Mulai jalan: 1 Nov 1998</div>
            </div>
          </div>
        </div>
      )}

      {/* year badge */}
      {yearO > 0 && (
        <div style={{position: 'absolute', top: 1440, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: yearO}}>
          <div style={{background: C.ink, borderRadius: 18, padding: '8px 26px', border: `4px solid ${C.white}`, fontFamily: FONT, fontWeight: 900,
            fontSize: 46, color: C.white, letterSpacing: 2, fontVariantNumeric: 'tabular-nums'}}>
            TAHUN <span style={{color: C.yellow}}>{yearAt(t)}</span>
          </div>
        </div>
      )}

      {/* fact cards */}
      {facts.map((f) => {
        const s = winS(t, f.a, f.b, 0.25);
        if (s <= 0) return null;
        return (
          <Card key={f.title} top={1240} s={s}>
            <div style={{display: 'inline-block', background: f.color, border: `4px solid ${C.ink}`, borderRadius: 12, padding: '2px 16px',
              fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.ink}}>{f.title}</div>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.ink, marginTop: 8}}>{f.sub}</div>
          </Card>
        );
      })}

      {/* final stats */}
      {t > S.f2 - 0.1 && (
        <div style={{position: 'absolute', top: 1270, width: '100%', display: 'flex', justifyContent: 'center', gap: 18, opacity: statS,
          transform: `translateY(${(1 - statS) * 50}px)`}}>
          {[['28', 'TAHUN'], ['±50.000', 'KM'], ['31', 'NEGARA']].map(([a, b], i) => (
            <div key={b} style={{background: i === 1 ? C.yellow : C.white, border: `5px solid ${C.ink}`, borderRadius: 22, boxShadow: `8px 8px 0 ${C.ink}`,
              padding: '10px 18px', textAlign: 'center', minWidth: 200}}>
              <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 56, color: C.ink, lineHeight: 1}}>{a}</div>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.ink}}>{b}</div>
            </div>
          ))}
        </div>
      )}
      {t > wS('f3', 2) - 0.1 && (
        <div style={{position: 'absolute', top: 1450, width: '100%', display: 'flex', justifyContent: 'center',
          transform: `scale(${jokeS}) rotate(-3deg)`}}>
          <div style={{background: C.pink, border: `5px solid ${C.ink}`, borderRadius: 20, boxShadow: `8px 8px 0 ${C.ink}`, padding: '10px 26px',
            fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.white, textShadow: outline(3)}}>MIMIN KE WARUNG: NAIK MOTOR</div>
        </div>
      )}

      <EndCard t={t} />
      <Captions t={t} />
      <div style={{position: 'absolute', top: 175, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 22,
        color: 'rgba(255,255,255,0.55)'}}>Rute disederhanakan • Foto: Hullian111/Wikimedia Commons, CC BY-SA 4.0</div>

      {/* ---------- audio ---------- */}
      {PH.map((k) => (
        <Sequence key={k} from={Math.max(0, sec(AUD[k]))}><Audio src={staticFile(`vo/${k}.wav`)} /></Sequence>
      ))}
      {[T_FLY0, tw(8), tw(22), tw(31), T_FLAT].map((a, i) => (
        <Sequence key={'w' + i} from={sec(a)}><Audio src={staticFile('sfx_whoosh.wav')} volume={0.3} /></Sequence>
      ))}
      {VISITED.map(([n, , i]) => (
        <Sequence key={'t' + n} from={sec(WPS[i].t - 0.15)}><Audio src={staticFile('sfx_tick.wav')} volume={0.12} /></Sequence>
      ))}
      <Sequence from={sec(wS('a3', 0))}><Audio src={staticFile('sfx_splash.wav')} volume={0.3} /></Sequence>
      <Sequence from={sec(wS('e3', 0))}><Audio src={staticFile('sfx_splash.wav')} volume={0.3} /></Sequence>
      <Sequence from={sec(S.f2)}><Audio src={staticFile('sfx_ding.wav')} volume={0.25} /></Sequence>
      <Sequence from={sec(T_END + 0.05)}><Audio src={staticFile('sfx_whoosh.wav')} volume={0.2} /></Sequence>
      <Sequence from={sec(T_END + 0.95)}><Audio src={staticFile('sfx_tick.wav')} volume={0.45} /></Sequence>
    </AbsoluteFill>
  );
};
