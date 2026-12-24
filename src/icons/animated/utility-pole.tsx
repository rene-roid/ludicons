import { type SVGProps, useId } from 'react'

export interface UtilityPoleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The power comes on: two little houses stand at the foot of the pole, the current runs in along the arm from both
// sides and drops down the pole, and their lights flicker on, first one, then the other.
const css = `
.la-utility-pole .la-utility-pole__fx-left { opacity: 0; }
.la-utility-pole .la-utility-pole__fx-right { opacity: 0; }
.la-utility-pole .la-utility-pole__fx-lit-left { opacity: 0; }
.la-utility-pole .la-utility-pole__fx-lit-right { opacity: 0; }
.la-utility-pole .la-utility-pole__fx-arm { opacity: 0; }
.la-utility-pole .la-utility-pole__fx-mast { opacity: 0; }
.la-utility-pole:hover .la-utility-pole__fx-left, .la-utility-pole.la-on .la-utility-pole__fx-left { animation: la-utility-pole-left 1.25s both; }
.la-utility-pole:hover .la-utility-pole__fx-right, .la-utility-pole.la-on .la-utility-pole__fx-right { animation: la-utility-pole-right 1.25s both; }
.la-utility-pole:hover .la-utility-pole__fx-lit-left, .la-utility-pole.la-on .la-utility-pole__fx-lit-left { animation: la-utility-pole-lit-left-show 1.25s both; }
.la-utility-pole:hover .la-utility-pole__fx-lit-right, .la-utility-pole.la-on .la-utility-pole__fx-lit-right { animation: la-utility-pole-lit-right-show 1.25s both; }
.la-utility-pole:hover .la-utility-pole__fx-arm, .la-utility-pole.la-on .la-utility-pole__fx-arm { animation: la-utility-pole-arm 1.25s both; }
.la-utility-pole:hover .la-utility-pole__fx-mast, .la-utility-pole.la-on .la-utility-pole__fx-mast { animation: la-utility-pole-mast 1.25s both; }
@keyframes la-utility-pole-left {
  0% { opacity: 0; transform: translate(0px, 10px); animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; transform: translate(0px, 10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.4% { opacity: 1; transform: none; animation-timing-function: linear; }
  77.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.4% { opacity: 1; transform: translate(0px, 10px); animation-timing-function: steps(1, end); }
  90.48%, 100% { opacity: 0; transform: translate(0px, 10px); }
}
@keyframes la-utility-pole-right {
  0% { opacity: 0; transform: translate(0px, 10px); animation-timing-function: steps(1, end); }
  6.4% { opacity: 1; transform: translate(0px, 10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { opacity: 1; transform: none; animation-timing-function: linear; }
  83.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  96% { opacity: 1; transform: translate(0px, 10px); animation-timing-function: steps(1, end); }
  96.08%, 100% { opacity: 0; transform: translate(0px, 10px); }
}
@keyframes la-utility-pole-lit-left-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  46.4% { opacity: 1; animation-timing-function: steps(1, end); }
  52% { opacity: 0; animation-timing-function: steps(1, end); }
  56.8% { opacity: 1; animation-timing-function: steps(1, end); }
  90.48%, 100% { opacity: 0; }
}
@keyframes la-utility-pole-lit-right-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  52% { opacity: 1; animation-timing-function: steps(1, end); }
  57.6% { opacity: 0; animation-timing-function: steps(1, end); }
  62.4% { opacity: 1; animation-timing-function: steps(1, end); }
  96.08%, 100% { opacity: 0; }
}
@keyframes la-utility-pole-arm {
  0% { opacity: 0; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  22.4% { opacity: 1; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: linear; }
  32.8% { opacity: 1; stroke-dasharray: 0.01 40; stroke-dashoffset: -9; animation-timing-function: steps(1, end); }
  32.88%, 100% { opacity: 0; stroke-dasharray: 0.01 40; stroke-dashoffset: -9; }
}
@keyframes la-utility-pole-mast {
  0% { opacity: 0; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  32.8% { opacity: 1; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.6% { opacity: 1; stroke-dasharray: 0.01 40; stroke-dashoffset: -16; animation-timing-function: steps(1, end); }
  45.68%, 100% { opacity: 0; stroke-dasharray: 0.01 40; stroke-dashoffset: -16; }
}
@media (prefers-reduced-motion: reduce) { .la-utility-pole .la-utility-pole__fx-left, .la-utility-pole .la-utility-pole__fx-right, .la-utility-pole .la-utility-pole__fx-lit-left, .la-utility-pole .la-utility-pole__fx-lit-right, .la-utility-pole .la-utility-pole__fx-arm, .la-utility-pole .la-utility-pole__fx-mast { animation: none !important; } }
`

export function UtilityPoleIcon({ size = 24, animate, className, ...props }: UtilityPoleIconProps) {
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
      className={`la-utility-pole${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-utility-pole-ground-${uid}`}>
          <path d="M0 0h24v23H0z" />
        </clipPath>
        <mask id={`la-utility-pole-panes-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <path fill="#000" stroke="none" d="M4.1 17.4h2.6v2.6H4.1zM17.3 17.4h2.6v2.6h-2.6z" />
        </mask>
      </defs>
      <path d="M12 2v20" />
      <path d="M2 5h20" />
      <path d="M3 3v2" />
      <path d="M7 3v2" />
      <path d="M17 3v2" />
      <path d="M21 3v2" />
      <path d="m19 5-7 7-7-7" />
      <path className="la-utility-pole__fx-arm" strokeWidth={5.4} d="M3 5h9M21 5h-9" />
      <path className="la-utility-pole__fx-mast" strokeWidth={5.4} d="M12 5v16" />
      <g clipPath={`url(#la-utility-pole-ground-${uid})`}>
        <g className="la-utility-pole__fx-left">
          <path className="la-utility-pole__fx-left-wall" strokeWidth={1.6} d="M2 22v-4.6l3.4-3.4 3.4 3.4V22z" />
          <path className="la-utility-pole__fx-lit-left" mask={`url(#la-utility-pole-panes-${uid})`} fill="currentColor" strokeWidth={1.6} d="M2 22v-4.6l3.4-3.4 3.4 3.4V22z" />
        </g>
        <g className="la-utility-pole__fx-right">
          <path className="la-utility-pole__fx-right-wall" strokeWidth={1.6} d="M15.2 22v-4.6l3.4-3.4 3.4 3.4V22z" />
          <path className="la-utility-pole__fx-lit-right" mask={`url(#la-utility-pole-panes-${uid})`} fill="currentColor" strokeWidth={1.6} d="M15.2 22v-4.6l3.4-3.4 3.4 3.4V22z" />
        </g>
      </g>
    </svg>
  )
}

export default UtilityPoleIcon
