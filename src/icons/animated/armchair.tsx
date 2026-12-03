import { type SVGProps } from 'react'

export interface ArmchairIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Someone flops into it: the chair squashes hard, its legs splay and dust puffs out at the feet, then it springs back up and rocks side to side on its legs before settling.
const css = `
.la-armchair__rock { transform-box: view-box; transform-origin: 12px 20px; }
.la-armchair__seat { transform-box: view-box; transform-origin: 12px 18px; }
.la-armchair__leg-l { transform-box: view-box; transform-origin: 5px 18px; }
.la-armchair__leg-r { transform-box: view-box; transform-origin: 19px 18px; }
.la-armchair__fx-dust-l, .la-armchair__fx-dust-r { opacity: 0; }
.la-armchair:hover .la-armchair__rock, .la-armchair.la-on .la-armchair__rock { animation: la-armchair-rock 1.1s ease-in-out both; }
.la-armchair:hover .la-armchair__seat, .la-armchair.la-on .la-armchair__seat { animation: la-armchair-flop 1.1s both; }
.la-armchair:hover .la-armchair__leg-l, .la-armchair.la-on .la-armchair__leg-l { animation: la-armchair-splay-l 1.1s both; }
.la-armchair:hover .la-armchair__leg-r, .la-armchair.la-on .la-armchair__leg-r { animation: la-armchair-splay-r 1.1s both; }
.la-armchair:hover .la-armchair__fx-dust-l, .la-armchair.la-on .la-armchair__fx-dust-l { animation: la-armchair-dust .45s .2s ease-out both; }
.la-armchair:hover .la-armchair__fx-dust-r, .la-armchair.la-on .la-armchair__fx-dust-r { animation: la-armchair-dust .45s .22s ease-out both; }
@keyframes la-armchair-flop {
  0%   { transform: none; animation-timing-function: ease-out; }
  10%  { transform: scale(.97, 1.04); animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  22%  { transform: scale(1.1, .8); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38%  { transform: scale(.95, 1.08); animation-timing-function: ease-in-out; }
  52%  { transform: scale(1.03, .96); animation-timing-function: ease-in-out; }
  64%  { transform: scale(.99, 1.01); }
  74%, 100% { transform: none; }
}
@keyframes la-armchair-splay-l {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  22% { transform: translateX(-.7px) rotate(28deg); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateX(.3px) rotate(-6deg); animation-timing-function: ease-in-out; }
  52% { transform: rotate(3deg); }
  64%, 100% { transform: none; }
}
@keyframes la-armchair-splay-r {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  22% { transform: translateX(.7px) rotate(-28deg); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateX(-.3px) rotate(6deg); animation-timing-function: ease-in-out; }
  52% { transform: rotate(-3deg); }
  64%, 100% { transform: none; }
}
@keyframes la-armchair-rock {
  0%, 40% { transform: none; }
  52% { transform: rotate(-5deg); }
  66% { transform: rotate(4deg); }
  78% { transform: rotate(-2deg); }
  88% { transform: rotate(.8deg); }
  100% { transform: none; }
}
@keyframes la-armchair-dust {
  0%   { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  10%  { opacity: 1; }
  45%  { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-armchair .la-armchair__rock, .la-armchair .la-armchair__seat, .la-armchair .la-armchair__leg-l, .la-armchair .la-armchair__leg-r, .la-armchair .la-armchair__fx-dust-l, .la-armchair .la-armchair__fx-dust-r { animation: none !important; } }
`

export function ArmchairIcon({ size = 24, animate, className, ...props }: ArmchairIconProps) {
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
      className={`la-armchair${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-armchair__rock">
        <g className="la-armchair__seat">
          <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
          <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" />
        </g>
        <path className="la-armchair__leg-l" d="M5 18v2" />
        <path className="la-armchair__leg-r" d="M19 18v2" />
      </g>
      {/* dust kicked out at the feet by the impact */}
      <path className="la-armchair__fx-dust-l" pathLength={1} strokeWidth={1.5} d="M3.5 21.5c-1.2 0-2.2-.4-3-1.2" />
      <path className="la-armchair__fx-dust-r" pathLength={1} strokeWidth={1.5} d="M20.5 21.5c1.2 0 2.2-.4 3-1.2" />
    </svg>
  )
}

export default ArmchairIcon
