import { type SVGProps, useId } from 'react'

export interface LifeBuoyPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Man overboard, saved: the ring is thrown and comes in spinning, its bands going solid; a head pops up through the hole
// with a gasp, breaks into a big smile, winks, and slips out again.
const css = `
.la-life-buoy-playful .la-life-buoy-playful__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-life-buoy-playful .la-life-buoy-playful__fx-bands { opacity: 0; }
.la-life-buoy-playful .la-life-buoy-playful__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-life-buoy-playful .la-life-buoy-playful__fx-face { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-life-buoy-playful .la-life-buoy-playful__wink { transform-box: view-box; transform-origin: 14.5px 10.4px; }
.la-life-buoy-playful:hover .la-life-buoy-playful__ring, .la-life-buoy-playful.la-on .la-life-buoy-playful__ring { animation: la-life-buoy-playful-ring 1.18s both; }
.la-life-buoy-playful:hover .la-life-buoy-playful__line, .la-life-buoy-playful.la-on .la-life-buoy-playful__line { animation: la-life-buoy-playful-line 1.18s both; }
.la-life-buoy-playful:hover .la-life-buoy-playful__fx-bands, .la-life-buoy-playful.la-on .la-life-buoy-playful__fx-bands { animation: la-life-buoy-playful-bands 1.18s both; }
.la-life-buoy-playful:hover .la-life-buoy-playful__hole, .la-life-buoy-playful.la-on .la-life-buoy-playful__hole { animation: la-life-buoy-playful-hole 1.18s both; }
.la-life-buoy-playful:hover .la-life-buoy-playful__fx-face, .la-life-buoy-playful.la-on .la-life-buoy-playful__fx-face { animation: la-life-buoy-playful-face 1.18s both; }
.la-life-buoy-playful:hover .la-life-buoy-playful__wink, .la-life-buoy-playful.la-on .la-life-buoy-playful__wink { animation: la-life-buoy-playful-wink 1.18s both; }
.la-life-buoy-playful:hover .la-life-buoy-playful__gasp, .la-life-buoy-playful.la-on .la-life-buoy-playful__gasp { animation: la-life-buoy-playful-gasp 1.18s both; }
.la-life-buoy-playful:hover .la-life-buoy-playful__smile, .la-life-buoy-playful.la-on .la-life-buoy-playful__smile { animation: la-life-buoy-playful-smile 1.18s both; }
@keyframes la-life-buoy-playful-ring {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.81% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  28.9% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-life-buoy-playful-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.32% { opacity: 0; animation-timing-function: steps(1, end); }
  90.68% { opacity: 1; animation-timing-function: linear; }
  100% { opacity: 1; }
}
@keyframes la-life-buoy-playful-bands {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.32% { opacity: 1; animation-timing-function: steps(1, end); }
  90.68% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-life-buoy-playful-hole {
  0% { transform: scale(.43); animation-timing-function: linear; }
  27.12% { transform: scale(.43); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.14% { transform: none; animation-timing-function: linear; }
  78.81% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  89.83% { transform: scale(.43); animation-timing-function: steps(1, end); }
  99.92% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-life-buoy-playful-face {
  0% { opacity: 0; transform: translateY(2px) scale(.4); animation-timing-function: steps(1, end); }
  27.97% { opacity: 1; transform: translateY(2px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.98% { opacity: 1; transform: none; animation-timing-function: linear; }
  78.81% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.14% { opacity: 1; transform: translateY(2px) scale(.4); animation-timing-function: steps(1, end); }
  88.22% { opacity: 0; transform: translateY(2px) scale(.4); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(2px) scale(.4); }
}
@keyframes la-life-buoy-playful-wink {
  0% { transform: none; animation-timing-function: linear; }
  61.02% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.41% { transform: scaleY(.35); animation-timing-function: linear; }
  71.19% { transform: scaleY(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75.42% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-life-buoy-playful-gasp {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  47.46% { opacity: 0; animation-timing-function: steps(1, end); }
  99.92% { opacity: 1; animation-timing-function: linear; }
  100% { opacity: 1; }
}
@keyframes la-life-buoy-playful-smile {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  47.46% { opacity: 1; animation-timing-function: linear; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-life-buoy-playful .la-life-buoy-playful__ring, .la-life-buoy-playful .la-life-buoy-playful__line, .la-life-buoy-playful .la-life-buoy-playful__fx-bands, .la-life-buoy-playful .la-life-buoy-playful__hole, .la-life-buoy-playful .la-life-buoy-playful__fx-face, .la-life-buoy-playful .la-life-buoy-playful__wink, .la-life-buoy-playful .la-life-buoy-playful__gasp, .la-life-buoy-playful .la-life-buoy-playful__smile { animation: none !important; } }
`

export function LifeBuoyPlayfulIcon({ size = 24, animate, className, ...props }: LifeBuoyPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bandsId = `la-life-buoy-playful-bands-${uid}`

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
      className={`la-life-buoy-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={bandsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path stroke="black" strokeWidth={2.4} strokeLinecap="butt" d="m5.5 5.5 13 13m0-13-13 13" />
          <circle className="la-life-buoy-playful__hole" cx="12" cy="12" r="7" fill="black" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g className="la-life-buoy-playful__ring">
        <g className="la-life-buoy-playful__line">
          <path d="m4.93 4.93 4.24 4.24" />
          <path d="m14.83 9.17 4.24-4.24" />
          <path d="m14.83 14.83 4.24 4.24" />
          <path d="m9.17 14.83-4.24 4.24" />
        </g>
        <circle className="la-life-buoy-playful__fx-bands" cx="12" cy="12" r="10.5" fill="currentColor" stroke="none" mask={`url(#${bandsId})`} />
      </g>
      <circle className="la-life-buoy-playful__line" cx="12" cy="12" r="4" />
      <g className="la-life-buoy-playful__fx-face" fill="currentColor" stroke="none">
        <circle className="la-life-buoy-playful__fx-face-eye" cx="9.5" cy="10.4" r="1.4" />
        <g className="la-life-buoy-playful__wink">
          <circle className="la-life-buoy-playful__fx-face-eye" cx="14.5" cy="10.4" r="1.4" />
        </g>
        <g className="la-life-buoy-playful__gasp">
          <circle className="la-life-buoy-playful__fx-face-mouth" cx="12" cy="14.6" r="1.5" />
        </g>
        <g className="la-life-buoy-playful__smile">
          <path className="la-life-buoy-playful__fx-face-mouth" d="M8.4 13.2h7.2a3.6 3.6 0 0 1-7.2 0z" />
        </g>
      </g>
    </svg>
  )
}

export default LifeBuoyPlayfulIcon
