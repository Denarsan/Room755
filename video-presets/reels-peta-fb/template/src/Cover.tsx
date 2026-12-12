import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {geoNaturalEarth1} from 'd3-geo';
import {MapSVG, C, FONT, outline, W} from './Bushby';

// Sampul "interaktif" ala kreator pro. Semua info penting ada di tengah (aman untuk crop 4:5 / 1:1).
type Props = {cta: string};

const Icon: React.FC<{d: React.ReactNode; label: string; bg?: string}> = ({d, label, bg = C.white}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
    <div style={{width: 92, height: 92, borderRadius: '50%', background: bg, border: `5px solid ${C.ink}`, boxShadow: `5px 5px 0 ${C.ink}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <svg viewBox="0 0 24 24" width={50} height={50} fill="none" stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">{d}</svg>
    </div>
    <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 26, color: C.white, textShadow: outline(3)}}>{label}</div>
  </div>
);

export const Cover: React.FC<Props> = ({cta}) => {
  const flat = geoNaturalEarth1().rotate([-145, 0]).scale(215).translate([W / 2, 960]);
  return (
    <AbsoluteFill style={{background: `radial-gradient(80% 55% at 50% 50%, ${C.bg1} 0%, ${C.bg2} 100%)`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, opacity: 0.55}}>
        <MapSVG proj={flat} t={999} globe={false} showAll />
      </div>

      {/* label seri */}
      <div style={{position: 'absolute', top: 250, width: '100%', display: 'flex', justifyContent: 'center', gap: 14}}>
        <div style={{background: C.ink, border: `4px solid ${C.white}`, borderRadius: 999, padding: '6px 24px', fontFamily: FONT, fontWeight: 900,
          fontSize: 32, color: C.white, letterSpacing: 2}}>KISAH NYATA <span style={{color: C.yellow}}>• EPS. 1</span></div>
      </div>

      {/* judul */}
      <div style={{position: 'absolute', top: 320, width: '100%', textAlign: 'center'}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 118, lineHeight: 1, color: C.white, textShadow: `${outline(8)}, 0 12px 0 ${C.ink}`}}>
          JALAN KAKI<br /><span style={{color: C.yellow}}>28 TAHUN</span>
        </div>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 52, lineHeight: 1.15, color: C.white, marginTop: 14, textShadow: `${outline(6)}, 0 8px 0 ${C.ink}`}}>
          CUMA BUAT PULANG KE RUMAH?!
        </div>
      </div>

      {/* foto */}
      <div style={{position: 'absolute', left: 330, top: 680, width: 420, height: 500, transform: 'rotate(-3deg)', border: `10px solid ${C.white}`,
        borderRadius: 28, overflow: 'hidden', boxShadow: `0 0 0 7px ${C.ink}, 14px 14px 0 7px ${C.ink}`}}>
        <Img src={staticFile('img/karl_portrait.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%'}} />
        <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, background: C.ink, padding: '8px 0', textAlign: 'center',
          fontFamily: FONT, fontWeight: 900, fontSize: 34, color: C.white, letterSpacing: 1}}>KARL BUSHBY</div>
      </div>

      {/* stiker fakta */}
      <div style={{position: 'absolute', left: 50, top: 760, transform: 'rotate(-7deg)', background: C.yellow, border: `6px solid ${C.ink}`,
        borderRadius: 20, boxShadow: `8px 8px 0 ${C.ink}`, padding: '8px 22px', textAlign: 'center'}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 56, color: C.ink, lineHeight: 1}}>±50.000</div>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 30, color: C.ink}}>KILOMETER</div>
      </div>
      <div style={{position: 'absolute', right: 50, top: 820, transform: 'rotate(7deg)', background: C.pink, border: `6px solid ${C.ink}`,
        borderRadius: 20, boxShadow: `8px 8px 0 ${C.ink}`, padding: '8px 22px', textAlign: 'center'}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 56, color: C.white, lineHeight: 1, textShadow: outline(3)}}>31</div>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 30, color: C.white, textShadow: outline(3)}}>NEGARA</div>
      </div>
      <div style={{position: 'absolute', left: 40, top: 1010, transform: 'rotate(-4deg)', background: C.white, border: `6px solid ${C.ink}`,
        borderRadius: 18, boxShadow: `8px 8px 0 ${C.ink}`, padding: '6px 18px', fontFamily: FONT, fontWeight: 900, fontSize: 32, color: C.ink}}>
        CHILE <span style={{color: C.pink}}>➜</span> INGGRIS
      </div>
      <div style={{position: 'absolute', right: 40, top: 1040, transform: 'rotate(5deg)', background: C.water, border: `6px solid ${C.ink}`,
        borderRadius: 18, boxShadow: `8px 8px 0 ${C.ink}`, padding: '6px 18px', fontFamily: FONT, fontWeight: 900, fontSize: 30, color: C.ink}}>
        + RENANG 288 KM
      </div>

      {/* pita ajakan */}
      <div style={{position: 'absolute', top: 1225, width: '100%', display: 'flex', justifyContent: 'center'}}>
        <div style={{background: C.white, border: `6px solid ${C.ink}`, borderRadius: 16, boxShadow: `8px 8px 0 ${C.ink}`, padding: '8px 30px',
          fontFamily: FONT, fontWeight: 900, fontSize: 44, color: C.ink, transform: 'rotate(-1.5deg)'}}>
          TONTON SAMPAI <span style={{color: C.pink}}>HABIS!</span>
        </div>
      </div>

      {/* tombol ikuti + kursor */}
      <div style={{position: 'absolute', top: 1340, width: '100%', display: 'flex', justifyContent: 'center'}}>
        <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 16, background: '#E53935', border: `6px solid ${C.ink}`,
          borderRadius: 999, boxShadow: `8px 8px 0 ${C.ink}`, padding: '14px 44px 14px 30px'}}>
          <svg viewBox="0 0 24 24" width={54} height={54} fill={C.white} stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round">
            <path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6z" />
            <path d="M9.5 18.5a2.5 2.5 0 0 0 5 0" fill="none" stroke={C.white} strokeWidth={2.4} />
          </svg>
          <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 60, color: C.white, letterSpacing: 2, textShadow: outline(3)}}>{cta}</div>
          {/* kursor klik */}
          <svg viewBox="0 0 24 24" width={110} height={110} style={{position: 'absolute', right: -70, bottom: -70, transform: 'rotate(-12deg)'}}>
            <path d="M4 2 L4 20 L9 15 L12.5 22 L15.5 20.5 L12 13.5 L19 13.5 Z" fill={C.white} stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
          </svg>
          {[[-30, -28, -40], [-46, 6, 0], [-30, 40, 40]].map(([x, y, r], i) => (
            <div key={i} style={{position: 'absolute', left: x, top: `calc(50% + ${y}px)`, width: 26, height: 7, borderRadius: 4, background: C.yellow,
              transform: `rotate(${r}deg)`}} />
          ))}
        </div>
      </div>

      {/* ikon interaksi */}
      <div style={{position: 'absolute', top: 1505, width: '100%', display: 'flex', justifyContent: 'center', gap: 46}}>
        <Icon label="SUKA" bg={C.yellow} d={<><path d="M7 11v9H4v-9z" /><path d="M7 11l4-8a2 2 0 0 1 3 2l-1 5h6a2 2 0 0 1 2 2.3l-1.4 6A2 2 0 0 1 17.6 20H7" /></>} />
        <Icon label="KOMENTAR" d={<path d="M4 5h16v11H9l-5 4z" />} />
        <Icon label="BAGIKAN" bg={C.mint} d={<><path d="M14 4l7 7-7 7" /><path d="M21 11H10a6 6 0 0 0-6 6v2" /></>} />
      </div>

      <div style={{position: 'absolute', top: 1665, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 20,
        color: 'rgba(255,255,255,0.5)'}}>Foto: Hullian111/Wikimedia Commons, CC BY-SA 4.0</div>
    </AbsoluteFill>
  );
};
