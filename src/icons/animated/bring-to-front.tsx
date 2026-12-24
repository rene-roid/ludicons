import { type SVGProps, useId } from 'react'

export interface BringToFrontIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shuffled to the top: the middle card turns solid as it goes behind the other two, is pulled out from between them,
// and slapped down on top of the pile, knocking the others apart.
const css = `
.la-bring-to-front__fx-top, .la-bring-to-front__fx-corners, .la-bring-to-front__fx-under { opacity: 0; }
.la-bring-to-front__face { transform-box: fill-box; transform-origin: center; }
.la-bring-to-front:hover .la-bring-to-front__card, .la-bring-to-front.la-on .la-bring-to-front__card { animation: la-bring-to-front-card 1.15s both; }
.la-bring-to-front:hover .la-bring-to-front__fx-corners, .la-bring-to-front.la-on .la-bring-to-front__fx-corners { animation: la-bring-to-front-corners 1.15s both; }
.la-bring-to-front:hover .la-bring-to-front__a, .la-bring-to-front.la-on .la-bring-to-front__a { animation: la-bring-to-front-a 1.15s both; }
.la-bring-to-front:hover .la-bring-to-front__b, .la-bring-to-front.la-on .la-bring-to-front__b { animation: la-bring-to-front-b 1.15s both; }
.la-bring-to-front:hover .la-bring-to-front__fx-under, .la-bring-to-front.la-on .la-bring-to-front__fx-under { animation: la-bring-to-front-under 1.15s both; }
.la-bring-to-front:hover .la-bring-to-front__fx-top, .la-bring-to-front.la-on .la-bring-to-front__fx-top { animation: la-bring-to-front-top 1.15s both; }
.la-bring-to-front:hover .la-bring-to-front__face, .la-bring-to-front.la-on .la-bring-to-front__face { animation: la-bring-to-front-face 1.15s both; }
@keyframes la-bring-to-front-card {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.57% { opacity: 0; animation-timing-function: steps(1, end); }
  95.65%, 100% { opacity: 1; }
}
@keyframes la-bring-to-front-corners {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  2.61% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.43%, 46% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  62% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  62.5%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.1; }
}
@keyframes la-bring-to-front-a {
  0%, 58% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67% { transform: translate(-.8px, -.8px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-bring-to-front-b {
  0%, 58% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67% { transform: translate(.8px, .8px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-bring-to-front-under {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.57% { opacity: 1; animation-timing-function: steps(1, end); }
  41.74%, 100% { opacity: 0; }
}
@keyframes la-bring-to-front-top {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.87% { opacity: 1; transform: none; }
  23.48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { opacity: 1; transform: translate(7px, -7px); }
  46% { opacity: 1; transform: translate(7px, -7px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  66% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.65%, 100% { opacity: 0; transform: none; }
}
@keyframes la-bring-to-front-face {
  0% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.57% { transform: scale(0); }
  76.52% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.78%, 100% { transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) { .la-bring-to-front .la-bring-to-front__card, .la-bring-to-front .la-bring-to-front__fx-corners, .la-bring-to-front .la-bring-to-front__a, .la-bring-to-front .la-bring-to-front__b, .la-bring-to-front .la-bring-to-front__fx-under, .la-bring-to-front .la-bring-to-front__fx-top, .la-bring-to-front .la-bring-to-front__face { animation: none !important; } }
`

export function BringToFrontIcon({ size = 24, animate, className, ...props }: BringToFrontIconProps) {
  const id = `la-bring-to-front-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-bring-to-front${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-pile`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-bring-to-front__fx-under" d="M4 2h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM16 14h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" fill="#000" stroke="#000" strokeWidth={3} />
        </mask>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="6" y="6" width="12" height="12">
          <rect x="6" y="6" width="12" height="12" fill="#fff" stroke="none" />
          <rect className="la-bring-to-front__face" x="9" y="9" width="6" height="6" rx="1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-bring-to-front__a">
        <path d="M4 10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2" />
        <path className="la-bring-to-front__fx-corners" pathLength={1} d="M10 4v4a2 2 0 0 1-2 2H4" />
      </g>
      <g className="la-bring-to-front__b">
        <path d="M14 20a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2" />
        <path className="la-bring-to-front__fx-corners" pathLength={1} d="M14 20v-4a2 2 0 0 1 2-2h4" />
      </g>
      <rect className="la-bring-to-front__card" x="8" y="8" width="8" height="8" rx="2" />
      <g mask={`url(#${id}-pile)`}>
        <g className="la-bring-to-front__fx-top">
          <rect className="la-bring-to-front__fx-top-card" mask={`url(#${id}-face)`} x="8" y="8" width="8" height="8" rx="2" fill="currentColor" />
        </g>
      </g>
    </svg>
  )
}

export default BringToFrontIcon
