import type { SVGProps } from 'react'

export interface HockeyStickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slap shot: the puck is dropped on the ice, the stick winds up and smacks it clean out of the picture, and the goal lamp comes on
// and flashes; then the referee drops the puck again.
const css = `
.la-hockey-stick { overflow: visible; }
.la-hockey-stick .la-hockey-stick__stick { transform-box: view-box; transform-origin: 20px 4px; }
.la-hockey-stick .la-hockey-stick__puck { transform-box: view-box; transform-origin: 6.5px 9px; }
.la-hockey-stick .la-hockey-stick__fx-lamp, .la-hockey-stick .la-hockey-stick__fx-lit { opacity: 0; }
.la-hockey-stick:hover .la-hockey-stick__puck, .la-hockey-stick.la-on .la-hockey-stick__puck { animation: la-hockey-stick-puck 1.45s both; }
.la-hockey-stick:hover .la-hockey-stick__stick, .la-hockey-stick.la-on .la-hockey-stick__stick { animation: la-hockey-stick-stick 1.45s both; }
.la-hockey-stick:hover .la-hockey-stick__fx-lamp, .la-hockey-stick.la-on .la-hockey-stick__fx-lamp { animation: la-hockey-stick-fx-lamp 1.45s both; }
.la-hockey-stick:hover .la-hockey-stick__fx-lit, .la-hockey-stick.la-on .la-hockey-stick__fx-lit { animation: la-hockey-stick-fx-lit 1.45s both; }
@keyframes la-hockey-stick-puck {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  4.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.55% { opacity: 1; transform: translateY(12px); animation-timing-function: linear; }
  25.52% { opacity: 1; transform: translateY(12px); animation-timing-function: linear; }
  33.79% { opacity: 1; transform: translate(-19px, 8px) rotate(-14deg) scale(.6); animation-timing-function: steps(1, end); }
  34.48% { opacity: 0; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  81.38% { opacity: 1; transform: translateY(-12px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.55% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-hockey-stick-stick {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.79% { transform: translate(1px, -4px) rotate(-36deg); animation-timing-function: linear; }
  21.38% { transform: translate(1px, -4px) rotate(-38deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26.55% { transform: rotate(-20deg); animation-timing-function: linear; }
  30% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.1% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.52% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hockey-stick-fx-lamp {
  0% { opacity: 0; transform: translateY(3px); animation-timing-function: steps(1, end); }
  37.24% { opacity: 1; transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.76% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  80.69% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-hockey-stick-fx-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  42.76% { opacity: 1; animation-timing-function: steps(1, end); }
  51.72% { opacity: 0; animation-timing-function: steps(1, end); }
  56.55% { opacity: 1; animation-timing-function: steps(1, end); }
  66.21% { opacity: 0; animation-timing-function: steps(1, end); }
  71.03% { opacity: 1; animation-timing-function: steps(1, end); }
  80.69% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-hockey-stick .la-hockey-stick__puck, .la-hockey-stick .la-hockey-stick__stick, .la-hockey-stick .la-hockey-stick__fx-lamp, .la-hockey-stick .la-hockey-stick__fx-lit { animation: none !important; } }
`

export function HockeyStickIcon({ size = 24, animate, className, ...props }: HockeyStickIconProps) {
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
      className={`la-hockey-stick${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hockey-stick__fx-lamp">
        <path className="la-hockey-stick__fx-lamp-base" d="M2.5 12h8" />
        <path className="la-hockey-stick__fx-lamp-dome" d="M4 12V9.5a2.5 2.5 0 0 1 5 0V12" />
        <path className="la-hockey-stick__fx-lit" fill="currentColor" d="M4 12V9.5a2.5 2.5 0 0 1 5 0V12z" />
        <path className="la-hockey-stick__fx-lit" d="M6.5 3.5v-2M2.3 5.3.9 3.9M10.7 5.3l1.4-1.4" />
      </g>
      <g className="la-hockey-stick__puck">
        <path d="M11 4v4c0 1.1-2.025 2-4.5 2S2 9.1 2 8V4" />
        <ellipse cx="6.5" cy="4" rx="4.5" ry="2" />
      </g>
      <g className="la-hockey-stick__stick">
        <path d="M18.21 3.106a2 2 0 0 1 3.579 1.789l-6.895 13.789A6 6 0 0 1 9.529 22H4.5a1 1 0 0 1 0-5h5.528a2 2 0 0 0 1.788-1.105z" />
        <path d="m18.59 11.295-3.578-1.789" />
        <path d="m20.79 6.895-3.578-1.789" />
        <path d="M7 17v5" />
      </g>
    </svg>
  )
}

export default HockeyStickIcon
