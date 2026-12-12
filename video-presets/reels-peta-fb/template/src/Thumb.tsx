import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {geoNaturalEarth1} from 'd3-geo';
import {MapSVG, C, FONT, outline, W} from './Bushby';

// Thumbnail / cover 1080x1920
export const Thumb: React.FC = () => {
  const flat = geoNaturalEarth1().rotate([-145, 0]).scale(215).translate([W / 2, 1180]);
  return (
    <AbsoluteFill style={{background: `radial-gradient(80% 55% at 50% 55%, ${C.bg1} 0%, ${C.bg2} 100%)`, overflow: 'hidden'}}>
      <MapSVG proj={flat} t={999} globe={false} showAll />
      {/* title */}
      <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', padding: '0 50px', boxSizing: 'border-box'}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 104, lineHeight: 1.02, color: C.white, textShadow: `${outline(8)}, 0 12px 0 ${C.ink}`}}>
          JALAN KAKI<br /><span style={{color: C.yellow}}>28 TAHUN</span>
        </div>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 60, lineHeight: 1.1, color: C.white, marginTop: 14, textShadow: `${outline(7)}, 0 10px 0 ${C.ink}`}}>
          CUMA BUAT PULANG KE RUMAH?!
        </div>
      </div>
      {/* portrait */}
      <div style={{position: 'absolute', left: 300, top: 600, width: 480, height: 560, transform: 'rotate(-4deg)', border: `10px solid ${C.white}`,
        borderRadius: 30, overflow: 'hidden', boxShadow: `0 0 0 7px ${C.ink}, 16px 16px 0 7px ${C.ink}`}}>
        <Img src={staticFile('img/karl_portrait.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%'}} />
      </div>
      <div style={{position: 'absolute', left: 120, top: 1040, transform: 'rotate(-8deg)', background: C.yellow, border: `7px solid ${C.ink}`,
        borderRadius: 22, boxShadow: `10px 10px 0 ${C.ink}`, padding: '10px 30px', fontFamily: FONT, fontWeight: 900, fontSize: 70, color: C.ink}}>±50.000 KM</div>
      <div style={{position: 'absolute', right: 90, top: 1120, transform: 'rotate(6deg)', background: C.pink, border: `7px solid ${C.ink}`,
        borderRadius: 22, boxShadow: `10px 10px 0 ${C.ink}`, padding: '8px 26px', fontFamily: FONT, fontWeight: 900, fontSize: 54, color: C.white,
        textShadow: outline(3)}}>31 NEGARA</div>
      <div style={{position: 'absolute', top: 1440, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 52, color: C.white,
        textShadow: `${outline(5)}`}}>KISAH NYATA KARL BUSHBY</div>
      <div style={{position: 'absolute', top: 1520, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 20, color: 'rgba(255,255,255,0.5)'}}>
        Foto: Hullian111/Wikimedia Commons, CC BY-SA 4.0</div>
    </AbsoluteFill>
  );
};
