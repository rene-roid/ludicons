import { type SVGProps } from 'react'

export interface ArrowRightToLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Trampoline: the arrow hops, drops onto the line, which sags into a V under it and flings it back; a second, smaller landing, and the line wobbles flat.
const css = `
.la-arrow-right-to-line__arrow { transform-box: fill-box; transform-origin: 100% 50%; }
.la-arrow-right-to-line__fx-a { opacity: 0; transform-box: view-box; transform-origin: 21px 5px; }
.la-arrow-right-to-line__fx-b { opacity: 0; transform-box: view-box; transform-origin: 21px 19px; }
.la-arrow-right-to-line:hover .la-arrow-right-to-line__arrow, .la-arrow-right-to-line.la-on .la-arrow-right-to-line__arrow { animation: la-arrow-right-to-line-hop 1.1s both; }
.la-arrow-right-to-line:hover .la-arrow-right-to-line__line, .la-arrow-right-to-line.la-on .la-arrow-right-to-line__line { animation: la-arrow-right-to-line-swap 1.1s steps(1, end) both; }
.la-arrow-right-to-line:hover .la-arrow-right-to-line__fx-a, .la-arrow-right-to-line.la-on .la-arrow-right-to-line__fx-a { animation: la-arrow-right-to-line-sag-a 1.1s both, la-arrow-right-to-line-show 1.1s steps(1, end) both; }
.la-arrow-right-to-line:hover .la-arrow-right-to-line__fx-b, .la-arrow-right-to-line.la-on .la-arrow-right-to-line__fx-b { animation: la-arrow-right-to-line-sag-b 1.1s both, la-arrow-right-to-line-show 1.1s steps(1, end) both; }
@keyframes la-arrow-right-to-line-hop {
  0%   { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%  { transform: translateX(-1.5px); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  28%  { transform: translateX(2px); animation-timing-function: ease-out; }
  38%  { transform: translateX(3.6px) scale(0.86, 1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%  { transform: translateX(-1px) scale(1.04, 0.96); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  68%  { transform: translateX(2px); animation-timing-function: ease-out; }
  74%  { transform: translateX(2.6px) scale(0.95, 1.04); animation-timing-function: ease-out; }
  86%  { transform: translateX(-0.4px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-arrow-right-to-line-swap {
  0% { opacity: 1; }
  27%, 95% { opacity: 0; }
  96%, 100% { opacity: 1; }
}
@keyframes la-arrow-right-to-line-show {
  0% { opacity: 0; }
  27%, 95% { opacity: 1; }
  96%, 100% { opacity: 0; }
}
@keyframes la-arrow-right-to-line-sag-a {
  0%, 28% { transform: none; animation-timing-function: ease-out; }
  38%  { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%  { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  62%, 68% { transform: none; animation-timing-function: ease-out; }
  74%  { transform: rotate(-5deg); animation-timing-function: ease-in-out; }
  82%  { transform: rotate(1.5deg); animation-timing-function: ease-in-out; }
  89%  { transform: rotate(-0.4deg); }
  94%, 100% { transform: none; }
}
@keyframes la-arrow-right-to-line-sag-b {
  0%, 28% { transform: none; animation-timing-function: ease-out; }
  38%  { transform: rotate(13deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%  { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  62%, 68% { transform: none; animation-timing-function: ease-out; }
  74%  { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  82%  { transform: rotate(-1.5deg); animation-timing-function: ease-in-out; }
  89%  { transform: rotate(0.4deg); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-right-to-line .la-arrow-right-to-line__arrow, .la-arrow-right-to-line .la-arrow-right-to-line__line, .la-arrow-right-to-line .la-arrow-right-to-line__fx-a, .la-arrow-right-to-line .la-arrow-right-to-line__fx-b { animation: none !important; } }
`

export function ArrowRightToLineIcon({ size = 24, animate, className, ...props }: ArrowRightToLineIconProps) {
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
      className={`la-arrow-right-to-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrow-right-to-line__line" d="M21 5v14" />
      <path className="la-arrow-right-to-line__fx-a" d="M21 5v7" />
      <path className="la-arrow-right-to-line__fx-b" d="M21 19v-7" />
      <g className="la-arrow-right-to-line__arrow">
        <path d="M17 12H3" />
        <path d="m11 18 6-6-6-6" />
      </g>
    </svg>
  )
}

export default ArrowRightToLineIcon
