import type { SVGProps } from 'react'

export interface SwordIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fruit ninja: the sword is drawn back, an apple is tossed up, and the blade runs clean through its core. The two
// halves drop away on either side.
const css = `
.la-sword { overflow: visible; }
.la-sword .la-sword__fx-apple { opacity: 0; }
.la-sword:hover .la-sword__fx-apple, .la-sword.la-on .la-sword__fx-apple { opacity: 1; }
.la-sword .la-sword__fx-half-l, .la-sword .la-sword__fx-half-r { opacity: 0; transform-box: view-box; transform-origin: 18px 6px; }
.la-sword:hover .la-sword__sword, .la-sword.la-on .la-sword__sword { animation: la-sword-sword 1.2s both; }
.la-sword:hover .la-sword__fx-half-l, .la-sword.la-on .la-sword__fx-half-l { animation: la-sword-half-l 1.2s both; }
.la-sword:hover .la-sword__fx-half-r, .la-sword.la-on .la-sword__fx-half-r { animation: la-sword-half-r 1.2s both; }
@keyframes la-sword-sword {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 38% { transform: translate(-7px, 7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 74% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-sword-half-l {
  0% { opacity: 0; transform: translate(3px, 22px) rotate(-120deg); animation-timing-function: steps(1, end); }
  6% { opacity: 1; transform: translate(3px, 22px) rotate(-120deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 41% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: translate(-4.25px, -1.25px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { opacity: 1; transform: translate(-8.5px, -2.5px) rotate(-36.0deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: translate(-16px, 14px) rotate(-90deg); animation-timing-function: steps(1, end); }
  80.5%, 100% { opacity: 0; transform: translate(-16px, 14px) rotate(-90deg); }
}
@keyframes la-sword-half-r {
  0% { opacity: 0; transform: translate(3px, 22px) rotate(-120deg); animation-timing-function: steps(1, end); }
  6% { opacity: 1; transform: translate(3px, 22px) rotate(-120deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 41% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: translate(1.75px, 4.25px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { opacity: 1; transform: translate(3.5px, 8.5px) rotate(32.0deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: translate(5px, 24px) rotate(80deg); animation-timing-function: steps(1, end); }
  80.5%, 100% { opacity: 0; transform: translate(5px, 24px) rotate(80deg); }
}
@media (prefers-reduced-motion: reduce) { .la-sword .la-sword__sword, .la-sword .la-sword__fx-half-l, .la-sword .la-sword__fx-half-r { animation: none !important; } }
`

export function SwordIcon({ size = 24, animate, className, ...props }: SwordIconProps) {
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
      className={`la-sword${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sword__sword">
        <path d="m11 19-6-6" />
        <path d="m5 21-2-2" />
        <path d="m8 16-4 4" />
        <path d="M9.5 17.5 20.414 6.586A2 2 0 0 0 21 5.172V3h-2.172a2 2 0 0 0-1.414.586L6.5 14.5" />
      </g>
      {/* the apple, in two halves that fly as one until the cut */}
      <g className="la-sword__fx-half-l">
        <path transform="translate(18 6) rotate(45)" className="la-sword__fx-apple" fill="currentColor" stroke="none" d="M.1-3.1C-1-4.5-4.7-4.6-4.7-.6-4.7 3-2.5 4.9-1.2 4.9-.7 4.9-.4 4.6.1 4.6z" />
      </g>
      <g className="la-sword__fx-half-r">
        <path transform="translate(18 6) rotate(45)" className="la-sword__fx-apple" fill="currentColor" stroke="none" d="M0-3.1C1-4.5 4.7-4.6 4.7-.6 4.7 3 2.5 4.9 1.2 4.9.7 4.9.4 4.6 0 4.6zM.2-4.2C.2-6.2 1.6-7 3.4-6.9 3.4-5 2-4.1.2-4.2z" />
      </g>
    </svg>
  )
}

export default SwordIcon
