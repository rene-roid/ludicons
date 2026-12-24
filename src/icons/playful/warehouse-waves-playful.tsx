import { type SVGProps, useId } from 'react'

export interface WarehouseWavesPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// High water: the flood rolls past the warehouse in long waves, and a rubber duck pops up out of the water in front
// of it, rides up and down on them, dead calm, and is swallowed again. A dash window that travels against the roll keeps
// the ends of the waves round and in place.
const css = `
.la-warehouse-waves-playful .la-warehouse-waves-playful__fx-sea-a, .la-warehouse-waves-playful .la-warehouse-waves-playful__fx-sea-b { opacity: 0; }
.la-warehouse-waves-playful .la-warehouse-waves-playful__fx-duck { opacity: 0; }
.la-warehouse-waves-playful .la-warehouse-waves-playful__fx-duck, .la-warehouse-waves-playful .la-warehouse-waves-playful__fx-gap { transform-box: view-box; transform-origin: 12px 15px; }
.la-warehouse-waves-playful .la-warehouse-waves-playful__fx-gap { opacity: 0; }
.la-warehouse-waves-playful:hover .la-warehouse-waves-playful__real-a, .la-warehouse-waves-playful.la-on .la-warehouse-waves-playful__real-a { animation: la-warehouse-waves-playful-real 1.4s both; }
.la-warehouse-waves-playful:hover .la-warehouse-waves-playful__real-b, .la-warehouse-waves-playful.la-on .la-warehouse-waves-playful__real-b { animation: la-warehouse-waves-playful-real 1.4s both; }
.la-warehouse-waves-playful:hover .la-warehouse-waves-playful__fx-sea-a, .la-warehouse-waves-playful.la-on .la-warehouse-waves-playful__fx-sea-a { animation: la-warehouse-waves-playful-sea-show 1.4s both, la-warehouse-waves-playful-window-far 1.4s both; }
.la-warehouse-waves-playful:hover .la-warehouse-waves-playful__fx-sea-b, .la-warehouse-waves-playful.la-on .la-warehouse-waves-playful__fx-sea-b { animation: la-warehouse-waves-playful-sea-show 1.4s both, la-warehouse-waves-playful-window-near 1.4s both; }
.la-warehouse-waves-playful:hover .la-warehouse-waves-playful__near, .la-warehouse-waves-playful.la-on .la-warehouse-waves-playful__near { animation: la-warehouse-waves-playful-roll-near 1.4s both; }
.la-warehouse-waves-playful:hover .la-warehouse-waves-playful__far, .la-warehouse-waves-playful.la-on .la-warehouse-waves-playful__far { animation: la-warehouse-waves-playful-roll-far 1.4s both; }
.la-warehouse-waves-playful:hover .la-warehouse-waves-playful__fx-duck, .la-warehouse-waves-playful.la-on .la-warehouse-waves-playful__fx-duck { animation: la-warehouse-waves-playful-duck-show 1.4s both, la-warehouse-waves-playful-bob 1.4s both; }
.la-warehouse-waves-playful:hover .la-warehouse-waves-playful__fx-gap, .la-warehouse-waves-playful.la-on .la-warehouse-waves-playful__fx-gap { animation: la-warehouse-waves-playful-gap-show 1.4s both, la-warehouse-waves-playful-bob 1.4s both; }
@keyframes la-warehouse-waves-playful-real {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.14% { opacity: 0; animation-timing-function: steps(1, end); }
  97.86%, 100% { opacity: 1; }
}
@keyframes la-warehouse-waves-playful-sea-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.14% { opacity: 1; animation-timing-function: steps(1, end); }
  97.86%, 100% { opacity: 0; }
}
@keyframes la-warehouse-waves-playful-roll-near {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, 1); }
  97.14% { transform: translate(-20px, 0px); animation-timing-function: steps(1, end); }
  99.29%, 100% { transform: none; }
}
@keyframes la-warehouse-waves-playful-roll-far {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, 1); }
  97.14% { transform: translate(-10px, 0px); animation-timing-function: steps(1, end); }
  99.29%, 100% { transform: none; }
}
@keyframes la-warehouse-waves-playful-window-far {
  0% { stroke-dasharray: 20 100; stroke-dashoffset: -10; animation-timing-function: cubic-bezier(.3, 0, .7, 1); }
  97.14%, 100% { stroke-dasharray: 20 100; stroke-dashoffset: -20; }
}
@keyframes la-warehouse-waves-playful-window-near {
  0% { stroke-dasharray: 20 100; stroke-dashoffset: -10; animation-timing-function: cubic-bezier(.3, 0, .7, 1); }
  97.14%, 100% { stroke-dasharray: 20 100; stroke-dashoffset: -30; }
}
@keyframes la-warehouse-waves-playful-duck-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.57% { opacity: 1; animation-timing-function: steps(1, end); }
  86.43%, 100% { opacity: 0; }
}
@keyframes la-warehouse-waves-playful-bob {
  0% { transform: translate(0px, 11px); animation-timing-function: linear; }
  14.29% { transform: translate(0px, 11px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  28.57% { transform: translate(0px, 0px) rotate(0deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39.29% { transform: translate(0px, 1px) rotate(-8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50% { transform: translate(0px, -0.3px) rotate(0deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60.71% { transform: translate(0px, 1px) rotate(8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70% { transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  85.71% { transform: translate(0px, 11px); animation-timing-function: steps(1, end); }
  87.14%, 100% { transform: none; }
}
@keyframes la-warehouse-waves-playful-gap-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.57% { opacity: 1; animation-timing-function: steps(1, end); }
  86.43%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-warehouse-waves-playful .la-warehouse-waves-playful__real-a, .la-warehouse-waves-playful .la-warehouse-waves-playful__real-b, .la-warehouse-waves-playful .la-warehouse-waves-playful__fx-sea-a, .la-warehouse-waves-playful .la-warehouse-waves-playful__fx-sea-b, .la-warehouse-waves-playful .la-warehouse-waves-playful__near, .la-warehouse-waves-playful .la-warehouse-waves-playful__far, .la-warehouse-waves-playful .la-warehouse-waves-playful__fx-duck, .la-warehouse-waves-playful .la-warehouse-waves-playful__fx-gap { animation: none !important; } }
`

export function WarehouseWavesPlayfulIcon({ size = 24, animate, className, ...props }: WarehouseWavesPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-warehouse-waves-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-warehouse-waves-playful-building-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-warehouse-waves-playful__fx-gap" fill="#000" stroke="#000" strokeWidth="2.6" d="M8 12 4.9 11.5a.6.6 0 0 1-.1-1.2L7.4 9.2a3 3 0 1 1 5.3 2.3c2.3.3 4.2-.4 5.7-2 .3-.4 1-.2 1 .4.2 3.3-1 6.1-3.3 8.1H9.4C7.4 16.5 6.8 14.2 8 12z" />
          {/* the duck floats right in front of the door and covers all of it */}
          <path className="la-warehouse-waves-playful__fx-gap" fill="#000" stroke="none" d="M4.6 12.5V8L7 6.3h10L19.4 8v4.5L17 20H7z" />
        </mask>
        <mask id={`la-warehouse-waves-playful-surf-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-warehouse-waves-playful__far" fill="#000" stroke="#000" strokeWidth="4" d="M-8 16q2.5 2 5 0t5 0 5 0 5 0 5 0 5 0 5 0 5 0 5 0V30H-8z" />
        </mask>
      </defs>
      <g mask={`url(#la-warehouse-waves-playful-surf-${uid})`}>
        <path className="la-warehouse-waves-playful__fx-duck" fill="currentColor" stroke="none" fillRule="evenodd" d="M8 12 4.9 11.5a.6.6 0 0 1-.1-1.2L7.4 9.2a3 3 0 1 1 5.3 2.3c2.3.3 4.2-.4 5.7-2 .3-.4 1-.2 1 .4.2 3.3-1 6.1-3.3 8.1H9.4C7.4 16.5 6.8 14.2 8 12zM9.9 8.3a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8z" />
      </g>
      <g mask={`url(#la-warehouse-waves-playful-building-${uid})`}>
        <path d="M2 11V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8v3" />
        <path d="M6 11v-1a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
      </g>
      <path className="la-warehouse-waves-playful__real-a" d="M2 16q2.5 2 5 0t5 0 5 0 5 0" />
      <path className="la-warehouse-waves-playful__real-b" d="M2 21q2.5 2 5 0t5 0 5 0 5 0" />
      <g className="la-warehouse-waves-playful__far">
        <path className="la-warehouse-waves-playful__fx-sea-a" pathLength={45} d="M-8 16q2.5 2 5 0t5 0 5 0 5 0 5 0 5 0 5 0 5 0 5 0" />
      </g>
      <g className="la-warehouse-waves-playful__near">
        <path className="la-warehouse-waves-playful__fx-sea-b" pathLength={55} d="M-8 21q2.5 2 5 0t5 0 5 0 5 0 5 0 5 0 5 0 5 0 5 0 5 0 5 0" />
      </g>
    </svg>
  )
}

export default WarehouseWavesPlayfulIcon
