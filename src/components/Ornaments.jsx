// Bộ hình vẽ SVG dùng lại nhiều lần: dấu sáp, cành hoa khô, cành lá, trái tim.
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <radialGradient id="wax" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#f4e6bd" />
          <stop offset=".55" stopColor="#d7bd7e" />
          <stop offset="1" stopColor="#a98a4c" />
        </radialGradient>
        <filter id="waxEdge" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="7" />
        </filter>
        <symbol id="seal" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="44" fill="url(#wax)" filter="url(#waxEdge)" />
          <circle cx="50" cy="50" r="31" fill="none" stroke="#b39556" strokeWidth="2.4" opacity=".75" />
          <circle cx="50" cy="50" r="31" fill="none" stroke="#fbf1d2" strokeWidth="1" opacity=".7" transform="translate(-1 -1)" />
          <path d="M50 66C38 57 33 51 33 44.5 33 39 37 35 42 35c3.4 0 6.2 1.9 8 4.6 1.8-2.7 4.6-4.6 8-4.6 5 0 9 4 9 9.5C67 51 62 57 50 66Z" fill="none" stroke="#9c7f45" strokeWidth="3" strokeLinejoin="round" />
          <path d="M50 64C39 56 34.5 50.5 34.5 44.5" fill="none" stroke="#fbf1d2" strokeWidth="1.1" opacity=".8" transform="translate(-1 -1.2)" />
        </symbol>
        <symbol id="sprig" viewBox="0 0 140 300">
          <g fill="none" stroke="#8a6a45" strokeLinecap="round">
            <path d="M70 298C68 240 66 190 72 120 75 90 80 60 86 30" strokeWidth="2.2" />
            <path d="M71 210C58 196 46 186 30 180M70 175C84 160 98 150 116 146M72 140C60 124 48 112 34 104M75 110C88 96 100 86 118 80M80 76C70 62 62 50 52 40M83 58C92 46 102 38 114 32" strokeWidth="1.4" />
          </g>
          <g fill="#c79b5a">
            <circle cx="30" cy="180" r="5" /><circle cx="24" cy="173" r="4" /><circle cx="35" cy="172" r="4" /><circle cx="22" cy="184" r="3.5" />
            <circle cx="116" cy="146" r="5" /><circle cx="122" cy="139" r="4" /><circle cx="111" cy="138" r="4" /><circle cx="124" cy="150" r="3.5" />
            <circle cx="34" cy="104" r="5" /><circle cx="27" cy="98" r="4" /><circle cx="38" cy="96" r="4" /><circle cx="26" cy="108" r="3.2" />
            <circle cx="118" cy="80" r="5" /><circle cx="124" cy="73" r="4" /><circle cx="112" cy="72" r="3.8" />
            <circle cx="52" cy="40" r="4.6" /><circle cx="46" cy="34" r="3.6" /><circle cx="57" cy="32" r="3.6" />
            <circle cx="114" cy="32" r="4.4" /><circle cx="108" cy="25" r="3.4" /><circle cx="119" cy="24" r="3.4" />
            <circle cx="86" cy="28" r="5" /><circle cx="80" cy="20" r="4" /><circle cx="92" cy="19" r="4" /><circle cx="86" cy="11" r="3.4" />
          </g>
          <g fill="#8c6436" opacity=".75">
            <circle cx="29" cy="179" r="1.8" /><circle cx="116" cy="145" r="1.8" /><circle cx="33" cy="103" r="1.8" /><circle cx="118" cy="79" r="1.7" /><circle cx="86" cy="27" r="1.8" /><circle cx="52" cy="39" r="1.6" /><circle cx="114" cy="31" r="1.6" />
          </g>
        </symbol>
        <symbol id="branch" viewBox="0 0 200 420">
          <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
            <path d="M100 418C96 330 98 230 108 120 112 80 118 40 124 6" />
            <path d="M99 360C76 344 60 320 54 292 78 300 94 324 99 360ZM100 300C124 286 142 262 148 234 124 242 106 266 100 300ZM102 240C78 222 64 198 60 170 84 180 98 204 102 240ZM105 182C128 166 144 142 148 114 126 124 110 148 105 182ZM109 128C88 110 78 86 76 60 98 72 108 96 109 128ZM114 84C132 68 142 46 144 22 126 32 116 56 114 84Z" />
            <path d="M99 360 66 306M100 300 138 246M102 240 70 184M105 182 140 126M109 128 84 74M114 84 138 34" strokeWidth=".8" />
          </g>
        </symbol>
        <symbol id="heart" viewBox="0 0 24 24">
          <path d="M12 21C5.5 15.6 2 12.2 2 8.2 2 5.3 4.3 3 7.1 3c2 0 3.8 1.1 4.9 2.8C13.1 4.1 14.9 3 16.9 3 19.7 3 22 5.3 22 8.2c0 4-3.5 7.4-10 12.8Z" />
        </symbol>
      </defs>
    </svg>
  );
}

export const Use = ({ id, className, style }) => (
  <svg className={className} style={style} aria-hidden="true"><use href={'#' + id} /></svg>
);

export const Divider = () => (
  <div className="divider" aria-hidden="true">
    <span /><svg viewBox="0 0 24 24"><use href="#heart" /></svg><span />
  </div>
);
