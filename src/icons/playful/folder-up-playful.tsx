import { useId, type SVGProps } from 'react'

export interface FolderUpPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lift-off: the folder opens, the arrow rises onto the edge and fires its engine, blasts off out of the folder and is gone, small, up in the sky; the folder claps shut and the next arrow is raised onto the launch pad.
const css = `
.la-folder-up-playful__fx-shut { opacity: 0; }
.la-folder-up-playful { overflow: visible; }
.la-folder-up-playful__fx-flap { transform-box: view-box; transform-origin: 12px 20px; }
.la-folder-up-playful__fx-flap, .la-folder-up-playful__fx-back, .la-folder-up-playful__fx-inside { opacity: 0; }
.la-folder-up-playful__fx-inside-arrow, .la-folder-up-playful__hole { transform-box: view-box; transform-origin: 12px 13px; }
.la-folder-up-playful__fx-inside-fire { transform-box: view-box; transform-origin: 12px 16.5px; }
.la-folder-up-playful:hover .la-folder-up-playful__closed, .la-folder-up-playful.la-on .la-folder-up-playful__closed { animation: la-folder-up-playful-swap 1.2s steps(1, end) both; }
.la-folder-up-playful:hover .la-folder-up-playful__fx-back, .la-folder-up-playful.la-on .la-folder-up-playful__fx-back { animation: la-folder-up-playful-show 1.2s steps(1, end) both; }
.la-folder-up-playful:hover .la-folder-up-playful__fx-flap, .la-folder-up-playful.la-on .la-folder-up-playful__fx-flap { animation: la-folder-up-playful-flap 1.2s both; }
.la-folder-up-playful:hover .la-folder-up-playful__folder, .la-folder-up-playful.la-on .la-folder-up-playful__folder { animation: la-folder-up-playful-recoil 1.2s both; }
.la-folder-up-playful:hover .la-folder-up-playful__fx-inside, .la-folder-up-playful.la-on .la-folder-up-playful__fx-inside { animation: la-folder-up-playful-inside 1.2s steps(1, end) both; }
.la-folder-up-playful:hover .la-folder-up-playful__fx-inside-arrow, .la-folder-up-playful.la-on .la-folder-up-playful__fx-inside-arrow { animation: la-folder-up-playful-launch 1.2s both; }
.la-folder-up-playful:hover .la-folder-up-playful__hole, .la-folder-up-playful.la-on .la-folder-up-playful__hole { animation: la-folder-up-playful-launch 1.2s both; }
.la-folder-up-playful:hover .la-folder-up-playful__fx-inside-fire, .la-folder-up-playful.la-on .la-folder-up-playful__fx-inside-fire { animation: la-folder-up-playful-fire 1.2s steps(1, end) both; }
.la-folder-up-playful:hover .la-folder-up-playful__arrow, .la-folder-up-playful.la-on .la-folder-up-playful__arrow { animation: la-folder-up-playful-reload 1.2s both; }
.la-folder-up-playful:hover .la-folder-up-playful__fx-shut, .la-folder-up-playful.la-on .la-folder-up-playful__fx-shut { animation: la-folder-up-playful-shut 1.2s steps(1, end) both; }
@keyframes la-folder-up-playful-swap {
  0% { opacity: 1; }
  3% { opacity: 0; }
  75%, 100% { opacity: 1; }
}
@keyframes la-folder-up-playful-show {
  0% { opacity: 0; }
  3% { opacity: 1; }
  60.83%, 100% { opacity: 0; }
}
@keyframes la-folder-up-playful-flap {
  0% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 0; animation-timing-function: steps(1, end); }
  3% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  60.83%, 100% { transform: none; opacity: 0; }
}
@keyframes la-folder-up-playful-recoil {
  0%, 26% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  46%, 72.5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.33% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-folder-up-playful-inside {
  0% { opacity: 0; }
  3% { opacity: 1; }
  58%, 100% { opacity: 0; }
}
@keyframes la-folder-up-playful-launch {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  17%, 27% { transform: translateY(-9px); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  42% { transform: translateY(-18px); animation-timing-function: cubic-bezier(.3, .4, .7, .8); }
  55%, 99% { transform: translateY(-25px) scale(.15); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-folder-up-playful-fire {
  0% { transform: scale(0); }
  13% { transform: scale(.6); }
  18% { transform: scale(.85); }
  24% { transform: scale(1.1); }
  30% { transform: scale(.85); }
  36% { transform: scale(1.15); }
  42% { transform: scale(.9); }
  48%, 100% { transform: scale(1.1); }
}
@keyframes la-folder-up-playful-reload {
  0% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  3% { transform: translateY(11px); opacity: 0; animation-timing-function: steps(1, end); }
  75% { transform: translateY(11px); opacity: 1; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  97.5%, 100% { transform: none; opacity: 1; }
}
@keyframes la-folder-up-playful-shut {
  0% { opacity: 0; transform: none; }
  60.83% { opacity: 1; transform: translateX(0px); }
  62.22% { opacity: 1; transform: translateX(-40px); }
  63.61% { opacity: 1; transform: translateX(-80px); }
  65% { opacity: 1; transform: translateX(-120px); }
  66.39% { opacity: 1; transform: translateX(-160px); }
  67.78% { opacity: 1; transform: translateX(-200px); }
  69.17% { opacity: 1; transform: translateX(-240px); }
  70.56% { opacity: 1; transform: translateX(-280px); }
  71.94% { opacity: 1; transform: translateX(-320px); }
  73.33% { opacity: 1; transform: translateX(-360px); }
  75%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-up-playful .la-folder-up-playful__fx-shut, .la-folder-up-playful .la-folder-up-playful__closed, .la-folder-up-playful .la-folder-up-playful__fx-back, .la-folder-up-playful .la-folder-up-playful__fx-flap, .la-folder-up-playful .la-folder-up-playful__folder, .la-folder-up-playful .la-folder-up-playful__fx-inside, .la-folder-up-playful .la-folder-up-playful__fx-inside-arrow, .la-folder-up-playful .la-folder-up-playful__hole, .la-folder-up-playful .la-folder-up-playful__fx-inside-fire, .la-folder-up-playful .la-folder-up-playful__arrow { animation: none !important; } }
`

export function FolderUpPlayfulIcon({ size = 24, animate, className, ...props }: FolderUpPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-folder-up-playful-behind-${uid}`
  const holeId = `la-folder-up-playful-hole-${uid}`
  const floorId = `la-folder-up-playful-floor-${uid}`
  const strobeId = `la-folder-up-playful-strobe-${uid}`

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-folder-up-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={behindId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="25" fill="white" />
        </mask>
        <mask id={holeId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <g className="la-folder-up-playful__hole" stroke="black" strokeWidth={5}>
          <path d="M12 10v9" />
          <path d="m9 13 3-3 3 3" />
          </g>
        </mask>
        <mask id={floorId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="3" y="4" width="18" height="15" fill="white" />
        </mask>
        <clipPath id={strobeId}><path d="M-2-2h28v28H-2z" /></clipPath>
      </defs>
      <g className="la-folder-up-playful__folder">
        <g className="la-folder-up-playful__closed">
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        </g>
        <g mask={`url(#${floorId})`}>
          <g className="la-folder-up-playful__arrow">
            <path d="M12 10v6" />
            <path d="m9 13 3-3 3 3" />
          </g>
        </g>
        <g mask={`url(#${holeId})`}>
          <path className="la-folder-up-playful__fx-back" d="M20 12V8a2 2 0 0 0-2-2h-5.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2" />
        </g>
        <g mask={`url(#${behindId})`}>
          <g className="la-folder-up-playful__fx-inside">
            <g className="la-folder-up-playful__fx-inside-arrow">
              <path className="la-folder-up-playful__fx-inside-shaft" d="M12 10v6" />
              <path className="la-folder-up-playful__fx-inside-head" d="m9 13 3-3 3 3" />
              <path className="la-folder-up-playful__fx-inside-fire" d="M9.8 18.6c0-1.2 1-1.8 2.2-1.8s2.2.6 2.2 1.8c0 1.8-1.4 2.6-2.2 4.4-.8-1.8-2.2-2.6-2.2-4.4z" fill="currentColor" stroke="none" />
            </g>
          </g>
        </g>
        <g clipPath={`url(#${strobeId})`}>
          <path className="la-folder-up-playful__fx-shut" d="M20.01 11.98V8a2 2 0 0 0-2-2H12.1a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2M6.02 16.46L7.12 13.27Q7.81 11.98 9.01 11.98H20Q22 11.98 22 13.98L20.94 18.2Q20.6 20 19 20H4M60.07 11.79V8a2 2 0 0 0-2-2H52.1a2 2 0 0 1-1.69-.9L49.6 3.9A2 2 0 0 0 47.93 3H44a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2M46.21 16.14L47.27 13.05Q47.95 11.79 49.11 11.79H60Q62 11.79 62 13.79L60.98 18.2Q60.65 20 59.03 20H44M100.21 11.36V8a2 2 0 0 0-2-2H92.1a2 2 0 0 1-1.69-.9L89.6 3.9A2 2 0 0 0 87.93 3H84a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2M86.65 15.39L87.63 12.53Q88.26 11.36 89.33 11.36H100Q102 11.36 102 13.36L101.05 18.2Q100.75 20 99.11 20H84M140.46 10.63V8a2 2 0 0 0-2-2H132.1a2 2 0 0 1-1.69-.9L129.6 3.9A2 2 0 0 0 127.93 3H124a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2M127.39 14.11L128.24 11.64Q128.78 10.63 129.71 10.63H140Q142 10.63 142 12.63L141.18 18.2Q140.92 20 139.23 20H124M180.8 9.59V8a2 2 0 0 0-2-2H172.1a2 2 0 0 1-1.69-.9L169.6 3.9A2 2 0 0 0 167.93 3H164a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2M168.45 12.29L169.11 10.37Q169.53 9.59 170.24 9.59H180Q182 9.59 182 11.59L181.37 18.2Q181.16 20 179.4 20H164M221.2 8.41V8a2 2 0 0 0-2-2H212.1a2 2 0 0 1-1.69-.9L209.6 3.9A2 2 0 0 0 207.93 3H204a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2M209.65 10.21L210.09 8.93Q210.37 8.41 210.86 8.41H220Q222 8.41 222 10.41L221.57 18.2Q221.44 20 219.6 20H204M259.54 6H252.1a2 2 0 0 1-1.69-.9L249.6 3.9A2 2 0 0 0 247.93 3H244a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2M250.71 8.39L250.96 7.66Q251.12 7.37 251.39 7.37H260Q262 7.37 262 9.37L261.76 18.2Q261.68 20 259.77 20H244M299.79 6H292.1a2 2 0 0 1-1.69-.9L289.6 3.9A2 2 0 0 0 287.93 3H284a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2M291.45 7.11L291.57 6.77Q291.64 6.64 291.77 6.64H300Q302 6.64 302 8.64L301.89 18.2Q301.85 20 299.89 20H284M339.93 6H332.1a2 2 0 0 1-1.69-.9L329.6 3.9A2 2 0 0 0 327.93 3H324a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2M331.89 6.36L331.93 6.25Q331.95 6.21 331.99 6.21H340Q342 6.21 342 8.21L341.96 18.2Q341.95 20 339.97 20H324M379.99 6H372.1a2 2 0 0 1-1.69-.9L369.6 3.9A2 2 0 0 0 367.93 3H364a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2M372.08 6.04L372.08 6.03Q372.09 6.02 372.09 6.02H380Q382 6.02 382 8.02L382 18.2Q382 20 380 20H364" />
        </g>
        <path className="la-folder-up-playful__fx-flap" d="M6 16.5l1.1-3.2A2 2 0 0 1 9 12H20a2 2 0 0 1 1.94 2.5l-1 4A2 2 0 0 1 19 20H4" />
      </g>
    </svg>
  )
}

export default FolderUpPlayfulIcon
