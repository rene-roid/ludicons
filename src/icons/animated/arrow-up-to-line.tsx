import { type SVGProps } from 'react'

export interface ArrowUpToLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Trampoline: the arrow ducks, leaps up into the line, which bows into a V over it and flings it back down to rest as the line snaps flat.
const css = `
.la-arrow-up-to-line__arrow { transform-box: fill-box; transform-origin: 50% 0%; }
.la-arrow-up-to-line__fx-a { opacity: 0; transform-box: view-box; transform-origin: 5px 3px; }
.la-arrow-up-to-line__fx-b { opacity: 0; transform-box: view-box; transform-origin: 19px 3px; }
.la-arrow-up-to-line:hover .la-arrow-up-to-line__arrow, .la-arrow-up-to-line.la-on .la-arrow-up-to-line__arrow { animation: la-arrow-up-to-line-hop .87s both; }
.la-arrow-up-to-line:hover .la-arrow-up-to-line__line, .la-arrow-up-to-line.la-on .la-arrow-up-to-line__line { animation: la-arrow-up-to-line-swap .87s steps(1, end) both; }
.la-arrow-up-to-line:hover .la-arrow-up-to-line__fx-a, .la-arrow-up-to-line.la-on .la-arrow-up-to-line__fx-a { animation: la-arrow-up-to-line-sag-a .87s both, la-arrow-up-to-line-show .87s steps(1, end) both; }
.la-arrow-up-to-line:hover .la-arrow-up-to-line__fx-b, .la-arrow-up-to-line.la-on .la-arrow-up-to-line__fx-b { animation: la-arrow-up-to-line-sag-b .87s both, la-arrow-up-to-line-show .87s steps(1, end) both; }
@keyframes la-arrow-up-to-line-hop {
  0%   { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.78%  { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  35.56%  { transform: translateY(-2px); animation-timing-function: ease-out; }
  48.26%  { transform: translateY(-3.6px) scale(1.1, 0.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.74%, 100% { transform: none; }
}
@keyframes la-arrow-up-to-line-swap {
  0% { opacity: 1; }
  34.29%, 88.9% { opacity: 0; }
  90.17%, 100% { opacity: 1; }
}
@keyframes la-arrow-up-to-line-show {
  0% { opacity: 0; }
  34.29%, 88.9% { opacity: 1; }
  90.17%, 100% { opacity: 0; }
}
@keyframes la-arrow-up-to-line-sag-a {
  0%, 35.56% { transform: none; animation-timing-function: ease-out; }
  48.26%  { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.2%, 100% { transform: none; }
}
@keyframes la-arrow-up-to-line-sag-b {
  0%, 35.56% { transform: none; animation-timing-function: ease-out; }
  48.26%  { transform: rotate(13deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.2%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-up-to-line .la-arrow-up-to-line__arrow, .la-arrow-up-to-line .la-arrow-up-to-line__line, .la-arrow-up-to-line .la-arrow-up-to-line__fx-a, .la-arrow-up-to-line .la-arrow-up-to-line__fx-b { animation: none !important; } }
`

export function ArrowUpToLineIcon({ size = 24, animate, className, ...props }: ArrowUpToLineIconProps) {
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
      className={`la-arrow-up-to-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrow-up-to-line__line" d="M5 3h14" />
      <path className="la-arrow-up-to-line__fx-a" d="M5 3h7" />
      <path className="la-arrow-up-to-line__fx-b" d="M19 3h-7" />
      <g className="la-arrow-up-to-line__arrow">
        <path d="m18 13-6-6-6 6" />
        <path d="M12 7v14" />
      </g>
    </svg>
  )
}

export default ArrowUpToLineIcon
