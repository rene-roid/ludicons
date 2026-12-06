import type { SVGProps } from 'react'

export interface BoxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heavy parcel: the box is hoisted off the floor, tilting as it rises (shrinking a little, line weight kept, so
// it clears the top edge), and hangs a beat; a short shadow on the floor under it, narrowing as it rises, shows
// the height. Then it is dropped flat: it lands hard, squashing down from its bottom corner, and dust puffs out
// on both sides (each puff erased outward along its path) before it eases back.
const css = `
.la-box__lift { transform-box: view-box; transform-origin: 12px 23px; }
.la-box__land { transform-box: view-box; transform-origin: 12px 23px; }
.la-box__fx-dust-l, .la-box__fx-dust-r, .la-box__fx-shadow { opacity: 0; }
.la-box__fx-shadow { transform-box: fill-box; transform-origin: center; }
.la-box:hover .la-box__fx-shadow, .la-box.la-on .la-box__fx-shadow { animation: la-box-shadow 1s both; }
.la-box:hover .la-box__lift, .la-box.la-on .la-box__lift { animation: la-box-lift 1s both; }
.la-box:hover .la-box__land, .la-box.la-on .la-box__land { animation: la-box-land 1s both; }
.la-box:hover .la-box__fx-dust-l, .la-box.la-on .la-box__fx-dust-l { animation: la-box-dust .45s .43s ease-out both; }
.la-box:hover .la-box__fx-dust-r, .la-box.la-on .la-box__fx-dust-r { animation: la-box-dust .45s .45s ease-out both; }
@keyframes la-box-lift {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  26% { transform: translateY(-2.4px) rotate(-6deg) scale(.86); stroke-width: 2.33px; animation-timing-function: ease-in-out; }
  33% { transform: translateY(-2.6px) rotate(-6.5deg) scale(.86); stroke-width: 2.33px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-box-land {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.5% { transform: scale(1.04, .93); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-box-dust {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  10% { opacity: 1; }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, 1, 1); }
  78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
  78.5%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@keyframes la-box-shadow {
  0%, 4% { opacity: 0; transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  8% { opacity: 1; }
  26%, 33% { opacity: 1; transform: scaleX(.6); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.5% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  42%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-box .la-box__lift, .la-box .la-box__land, .la-box .la-box__fx-dust-l, .la-box .la-box__fx-dust-r, .la-box .la-box__fx-shadow { animation: none !important; } }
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
      <path className="la-box__fx-shadow" strokeWidth={1.5} d="M8 23h8" />
      <path className="la-box__fx-dust-l" pathLength={1} strokeWidth={1.5} d="M7.8 22.4c-1.6.2-3.3-.2-4.6-1.2" />
      <path className="la-box__fx-dust-r" pathLength={1} strokeWidth={1.5} d="M16.2 22.4c1.6.2 3.3-.2 4.6-1.2" />
    </svg>
  )
}

export default BoxIcon
