import { type SVGProps } from 'react'

export interface ArrowLeftToLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Trampoline: the arrow hops, drops onto the line, which sags into a V under it and flings it back; a second, smaller landing, and the line wobbles flat.
const css = `
.la-arrow-left-to-line__arrow { transform-box: fill-box; transform-origin: 0% 50%; }
.la-arrow-left-to-line__fx-a { opacity: 0; transform-box: view-box; transform-origin: 3px 5px; }
.la-arrow-left-to-line__fx-b { opacity: 0; transform-box: view-box; transform-origin: 3px 19px; }
.la-arrow-left-to-line:hover .la-arrow-left-to-line__arrow, .la-arrow-left-to-line.la-on .la-arrow-left-to-line__arrow { animation: la-arrow-left-to-line-hop 1.1s both; }
.la-arrow-left-to-line:hover .la-arrow-left-to-line__line, .la-arrow-left-to-line.la-on .la-arrow-left-to-line__line { animation: la-arrow-left-to-line-swap 1.1s steps(1, end) both; }
.la-arrow-left-to-line:hover .la-arrow-left-to-line__fx-a, .la-arrow-left-to-line.la-on .la-arrow-left-to-line__fx-a { animation: la-arrow-left-to-line-sag-a 1.1s both, la-arrow-left-to-line-show 1.1s steps(1, end) both; }
.la-arrow-left-to-line:hover .la-arrow-left-to-line__fx-b, .la-arrow-left-to-line.la-on .la-arrow-left-to-line__fx-b { animation: la-arrow-left-to-line-sag-b 1.1s both, la-arrow-left-to-line-show 1.1s steps(1, end) both; }
@keyframes la-arrow-left-to-line-hop {
  0%   { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%  { transform: translateX(1.5px); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  28%  { transform: translateX(-2px); animation-timing-function: ease-out; }
  38%  { transform: translateX(-3.6px) scale(0.86, 1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%  { transform: translateX(1px) scale(1.04, 0.96); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  68%  { transform: translateX(-2px); animation-timing-function: ease-out; }
  74%  { transform: translateX(-2.6px) scale(0.95, 1.04); animation-timing-function: ease-out; }
  86%  { transform: translateX(0.4px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-arrow-left-to-line-swap {
  0% { opacity: 1; }
  27%, 95% { opacity: 0; }
  96%, 100% { opacity: 1; }
}
@keyframes la-arrow-left-to-line-show {
  0% { opacity: 0; }
  27%, 95% { opacity: 1; }
  96%, 100% { opacity: 0; }
}
@keyframes la-arrow-left-to-line-sag-a {
  0%, 28% { transform: none; animation-timing-function: ease-out; }
  38%  { transform: rotate(13deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%  { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  62%, 68% { transform: none; animation-timing-function: ease-out; }
  74%  { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  82%  { transform: rotate(-1.5deg); animation-timing-function: ease-in-out; }
  89%  { transform: rotate(0.4deg); }
  94%, 100% { transform: none; }
}
@keyframes la-arrow-left-to-line-sag-b {
  0%, 28% { transform: none; animation-timing-function: ease-out; }
  38%  { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%  { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  62%, 68% { transform: none; animation-timing-function: ease-out; }
  74%  { transform: rotate(-5deg); animation-timing-function: ease-in-out; }
  82%  { transform: rotate(1.5deg); animation-timing-function: ease-in-out; }
  89%  { transform: rotate(-0.4deg); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-left-to-line .la-arrow-left-to-line__arrow, .la-arrow-left-to-line .la-arrow-left-to-line__line, .la-arrow-left-to-line .la-arrow-left-to-line__fx-a, .la-arrow-left-to-line .la-arrow-left-to-line__fx-b { animation: none !important; } }
`

export function ArrowLeftToLineIcon({ size = 24, animate, className, ...props }: ArrowLeftToLineIconProps) {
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
      className={`la-arrow-left-to-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrow-left-to-line__line" d="M3 19V5" />
      <path className="la-arrow-left-to-line__fx-a" d="M3 5v7" />
      <path className="la-arrow-left-to-line__fx-b" d="M3 19v-7" />
      <g className="la-arrow-left-to-line__arrow">
        <path d="m13 6-6 6 6 6" />
        <path d="M7 12h14" />
      </g>
    </svg>
  )
}

export default ArrowLeftToLineIcon
