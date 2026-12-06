import type { SVGProps } from 'react'

export interface BoxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heavy parcel: the box is hoisted, tilting as it comes off the floor, hangs a beat, then is dropped flat: it
// lands hard, squashing down from its bottom corner, and dust puffs out on both sides before it eases back.
const css = `
.la-box__lift { transform-box: view-box; transform-origin: 12px 12px; }
.la-box__land { transform-box: view-box; transform-origin: 12px 23px; }
.la-box__fx-dust-l, .la-box__fx-dust-r { opacity: 0; }
.la-box:hover .la-box__lift, .la-box.la-on .la-box__lift { animation: la-box-lift 1s both; }
.la-box:hover .la-box__land, .la-box.la-on .la-box__land { animation: la-box-land 1s both; }
.la-box:hover .la-box__fx-dust-l, .la-box.la-on .la-box__fx-dust-l { animation: la-box-dust .45s .43s ease-out both; }
.la-box:hover .la-box__fx-dust-r, .la-box.la-on .la-box__fx-dust-r { animation: la-box-dust .45s .45s ease-out both; }
@keyframes la-box-lift {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  26% { transform: translateY(-.6px) rotate(-7deg) scale(.95); animation-timing-function: ease-in-out; }
  33% { transform: translateY(-.7px) rotate(-7.5deg) scale(.95); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42%, 100% { transform: none; }
}
@keyframes la-box-land {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47% { transform: scale(1.06, .9); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-box-dust {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  10% { opacity: 1; }
  45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-box .la-box__lift, .la-box .la-box__land, .la-box .la-box__fx-dust-l, .la-box .la-box__fx-dust-r { animation: none !important; } }
`

export function BoxIcon({ size = 24, animate, className, ...props }: BoxIconProps) {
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
      className={`la-box${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-box__land">
        <g className="la-box__lift">
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </g>
      </g>
      {/* dust kicked out from under the bottom corners by the landing */}
      <path className="la-box__fx-dust-l" pathLength={1} strokeWidth={1.5} d="M7.5 22.5c-2 .2-4-.3-5.6-1.6" />
      <path className="la-box__fx-dust-r" pathLength={1} strokeWidth={1.5} d="M16.5 22.5c2 .2 4-.3 5.6-1.6" />
    </svg>
  )
}

export default BoxIcon
