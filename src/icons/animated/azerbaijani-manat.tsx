import type { SVGProps } from 'react'

export interface AzerbaijaniManatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hand bell: the arch is the bell and the stem its handle and clapper. Rung from the handle, the bell
// swings back and forth while the clapper hangs nearly plumb inside it, so the walls knock into it,
// right then left (each knock rings out a little sound curl), and the swing dies away.
const css = `
.la-azerbaijani-manat .la-azerbaijani-manat__bell, .la-azerbaijani-manat .la-azerbaijani-manat__clapper { transform-box: view-box; transform-origin: 12px 4px; }
.la-azerbaijani-manat .la-azerbaijani-manat__fx-ding-r, .la-azerbaijani-manat .la-azerbaijani-manat__fx-ding-l { transform-box: fill-box; transform-origin: center; opacity: 0; }
.la-azerbaijani-manat:hover .la-azerbaijani-manat__bell, .la-azerbaijani-manat.la-on .la-azerbaijani-manat__bell { animation: la-azerbaijani-manat-swing 1.1s both; }
.la-azerbaijani-manat:hover .la-azerbaijani-manat__clapper, .la-azerbaijani-manat.la-on .la-azerbaijani-manat__clapper { animation: la-azerbaijani-manat-hang 1.1s both; }
.la-azerbaijani-manat:hover .la-azerbaijani-manat__fx-ding-r, .la-azerbaijani-manat.la-on .la-azerbaijani-manat__fx-ding-r { animation: la-azerbaijani-manat-ding-r 1.1s ease-out both; }
.la-azerbaijani-manat:hover .la-azerbaijani-manat__fx-ding-l, .la-azerbaijani-manat.la-on .la-azerbaijani-manat__fx-ding-l { animation: la-azerbaijani-manat-ding-l 1.1s ease-out both; }
@keyframes la-azerbaijani-manat-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: rotate(-8deg); animation-timing-function: ease-in-out; }
  30% { transform: rotate(14deg); animation-timing-function: ease-in-out; }
  48% { transform: rotate(-14deg); animation-timing-function: ease-in-out; }
  64% { transform: rotate(7deg); animation-timing-function: ease-in-out; }
  78% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  90% { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-azerbaijani-manat-hang {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  38% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  56% { transform: rotate(-1.5deg); animation-timing-function: ease-in-out; }
  72% { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-azerbaijani-manat-ding-r {
  0%, 27% { opacity: 0; transform: translateX(-.6px) scale(.7); }
  31% { opacity: 1; transform: none; }
  44%, 100% { opacity: 0; transform: translateX(1.2px) scale(1.15); }
}
@keyframes la-azerbaijani-manat-ding-l {
  0%, 45% { opacity: 0; transform: translateX(.6px) scale(.7); }
  49% { opacity: 1; transform: none; }
  62%, 100% { opacity: 0; transform: translateX(-1.2px) scale(1.15); }
}
@media (prefers-reduced-motion: reduce) { .la-azerbaijani-manat .la-azerbaijani-manat__bell, .la-azerbaijani-manat .la-azerbaijani-manat__clapper, .la-azerbaijani-manat .la-azerbaijani-manat__fx-ding-r, .la-azerbaijani-manat .la-azerbaijani-manat__fx-ding-l { animation: none !important; } }
`

export function AzerbaijaniManatIcon({ size = 24, animate, className, ...props }: AzerbaijaniManatIconProps) {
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
      className={`la-azerbaijani-manat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-azerbaijani-manat__clapper" d="M12 4v16" />
      <g className="la-azerbaijani-manat__bell">
        <path d="M18 20v-8a6 6 0 0 0-12 0v8" />
        <path className="la-azerbaijani-manat__fx-ding-r" strokeWidth={1.5} d="M20.6 14.2q1 1.8 0 3.6" />
        <path className="la-azerbaijani-manat__fx-ding-l" strokeWidth={1.5} d="M3.4 14.2q-1 1.8 0 3.6" />
      </g>
    </svg>
  )
}

export default AzerbaijaniManatIcon
