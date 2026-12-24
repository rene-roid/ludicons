import type { SVGProps } from 'react'

export interface ListXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snipped off the list: the X opens and shuts like a pair of scissors and cuts its way along the middle row, three
// snips and it is gone; then it goes back to its place and a fresh row slides in.
const css = `
.la-list-x .la-list-x__a { transform-box: view-box; transform-origin: 18px 12px; }
.la-list-x .la-list-x__b { transform-box: view-box; transform-origin: 18px 12px; }
.la-list-x:hover .la-list-x__x, .la-list-x.la-on .la-list-x__x { animation: la-list-x-x 1.08s both; }
.la-list-x:hover .la-list-x__a, .la-list-x.la-on .la-list-x__a { animation: la-list-x-a 1.08s both; }
.la-list-x:hover .la-list-x__b, .la-list-x.la-on .la-list-x__b { animation: la-list-x-b 1.08s both; }
.la-list-x:hover .la-list-x__row-2, .la-list-x.la-on .la-list-x__row-2 { animation: la-list-x-row-2 1.08s both; }
@keyframes la-list-x-x {
  0% { transform: none; animation-timing-function: ease-out; }
  10.19% { transform: translate(1.2px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.59%, 24.07% { transform: translate(-4.8px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.56%, 37.04% { transform: translate(-8px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.44%, 51.85% { transform: translate(-11.4px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74.07%, 100% { transform: none; }
}
@keyframes la-list-x-a {
  0% { transform: none; animation-timing-function: ease-out; }
  10.19% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.59% { transform: rotate(-23deg); animation-timing-function: ease-out; }
  24.07% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.56% { transform: rotate(-23deg); animation-timing-function: ease-out; }
  37.04% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.44%, 51.85% { transform: rotate(-23deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74.07%, 100% { transform: none; }
}
@keyframes la-list-x-b {
  0% { transform: none; animation-timing-function: ease-out; }
  10.19% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.59% { transform: rotate(23deg); animation-timing-function: ease-out; }
  24.07% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.56% { transform: rotate(23deg); animation-timing-function: ease-out; }
  37.04% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.44%, 51.85% { transform: rotate(23deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74.07%, 100% { transform: none; }
}
@keyframes la-list-x-row-2 {
  0%, 13.89% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  17.59%, 26.85% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.263; animation-timing-function: linear; }
  30.56%, 39.81% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.662; animation-timing-function: linear; }
  43.52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.93; animation-timing-function: steps(1, end); }
  43.89% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.93; animation-timing-function: steps(1, end); }
  63.89% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.93; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  90.74%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-list-x .la-list-x__x, .la-list-x .la-list-x__a, .la-list-x .la-list-x__b, .la-list-x .la-list-x__row-2 { animation: none !important; } }
`

export function ListXIcon({ size = 24, animate, className, ...props }: ListXIconProps) {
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
      className={`la-list-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M16 5H3" />
      <path className="la-list-x__row-2" pathLength={1} d="M11 12H3" />
      <path d="M16 19H3" />
      <g className="la-list-x__x">
        <path className="la-list-x__a" d="m15.5 9.5 5 5" />
        <path className="la-list-x__b" d="m20.5 9.5-5 5" />
      </g>
    </svg>
  )
}

export default ListXIcon
