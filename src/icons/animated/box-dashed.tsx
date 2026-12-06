import type { SVGProps } from 'react'

export interface BoxDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heavy parcel (shared with box): the box is hoisted well off the floor, tilting as it rises (shrinking a
// little, line weight kept, so it clears the top edge), hangs a beat, then is dropped flat: it lands hard, squashing down from its bottom corner, and dust puffs out on both sides.
// Made real: while it is hoisted, the placeholder's dashes stretch forward along the outline until they join into
// a solid box, which is the one that thuds down; afterwards the dashes shrink back to a placeholder.
// The solid box is drawn by stand-ins on box's own paths, with dash patterns that match the dashed pieces; they
// hand back to Lucide's pieces as soon as the dashes are back in place.
const css = `
.la-box-dashed__lift { transform-box: view-box; transform-origin: 12px 23px; }
.la-box-dashed__land { transform-box: view-box; transform-origin: 12px 23px; }
.la-box-dashed__fx-dust-l, .la-box-dashed__fx-dust-r, .la-box-dashed__fx-hex, .la-box-dashed__fx-y, .la-box-dashed__fx-v { opacity: 0; }
.la-box-dashed:hover .la-box-dashed__lift, .la-box-dashed.la-on .la-box-dashed__lift { animation: la-box-dashed-lift 1.1s both; }
.la-box-dashed:hover .la-box-dashed__land, .la-box-dashed.la-on .la-box-dashed__land { animation: la-box-dashed-land 1.1s both; }
.la-box-dashed:hover .la-box-dashed__dashes, .la-box-dashed.la-on .la-box-dashed__dashes { animation: la-box-dashed-hide 1.1s steps(1, end) both; }
.la-box-dashed:hover .la-box-dashed__fx-hex, .la-box-dashed.la-on .la-box-dashed__fx-hex { animation: la-box-dashed-show 1.1s steps(1, end) both, la-box-dashed-join-hex 1.1s both; }
.la-box-dashed:hover .la-box-dashed__fx-y, .la-box-dashed.la-on .la-box-dashed__fx-y { animation: la-box-dashed-show 1.1s steps(1, end) both, la-box-dashed-join-y 1.1s both; }
.la-box-dashed:hover .la-box-dashed__fx-v, .la-box-dashed.la-on .la-box-dashed__fx-v { animation: la-box-dashed-show 1.1s steps(1, end) both, la-box-dashed-join-v 1.1s both; }
.la-box-dashed:hover .la-box-dashed__fx-dust-l, .la-box-dashed.la-on .la-box-dashed__fx-dust-l { animation: la-box-dashed-dust .45s .43s ease-out both; }
.la-box-dashed:hover .la-box-dashed__fx-dust-r, .la-box-dashed.la-on .la-box-dashed__fx-dust-r { animation: la-box-dashed-dust .45s .45s ease-out both; }
@keyframes la-box-dashed-hide {
  0% { opacity: 1; }
  0.5%, 85.45% { opacity: 0; }
  86%, 100% { opacity: 1; }
}
@keyframes la-box-dashed-show {
  0% { opacity: 0; }
  0.5%, 85.45% { opacity: 1; }
  86%, 100% { opacity: 0; }
}
@keyframes la-box-dashed-join-hex {
  0%, 0.5% { stroke-dasharray: 4.094 4.062 6.094 4.062 6.094 4 6.094 4.062 6.094 4.062 6.094 4 2 12; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  21.82%, 58.18% { stroke-dasharray: 8.157 0 10.157 0 10.094 0 10.157 0 10.157 0 10.094 0 2 12; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  85.45%, 100% { stroke-dasharray: 4.094 4.062 6.094 4.062 6.094 4 6.094 4.062 6.094 4.062 6.094 4 2 12; }
}
@keyframes la-box-dashed-join-y {
  0%, 0.5% { stroke-dasharray: 3.114 3.997 5.849 3.997 3.114 4; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  21.82%, 58.18% { stroke-dasharray: 7.112 0 9.847 0 3.114 4; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  85.45%, 100% { stroke-dasharray: 3.114 3.997 5.849 3.997 3.114 4; }
}
@keyframes la-box-dashed-join-v {
  0%, 0.5% { stroke-dasharray: 3 4 3 4; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  21.82%, 58.18% { stroke-dasharray: 7 0 3 4; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  85.45%, 100% { stroke-dasharray: 3 4 3 4; }
}
@keyframes la-box-dashed-lift {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  23.64% { transform: translateY(-2.4px) rotate(-6deg) scale(.86); stroke-width: 2.33px; animation-timing-function: ease-in-out; }
  30% { transform: translateY(-2.6px) rotate(-6.5deg) scale(.86); stroke-width: 2.33px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.18%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-box-dashed-land {
  0%, 38.18% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.27% { transform: scale(1.04, .93); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  61.82%, 100% { transform: none; }
}
@keyframes la-box-dashed-dust {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  10% { opacity: 1; }
  45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-box-dashed .la-box-dashed__lift, .la-box-dashed .la-box-dashed__land, .la-box-dashed .la-box-dashed__dashes, .la-box-dashed .la-box-dashed__fx-hex, .la-box-dashed .la-box-dashed__fx-y, .la-box-dashed .la-box-dashed__fx-v, .la-box-dashed .la-box-dashed__fx-dust-l, .la-box-dashed .la-box-dashed__fx-dust-r { animation: none !important; } }
`

export function BoxDashedIcon({ size = 24, animate, className, ...props }: BoxDashedIconProps) {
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
      className={`la-box-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-box-dashed__land">
        <g className="la-box-dashed__lift">
          <g className="la-box-dashed__dashes">
            <path d="M12 12v3" />
            <path d="M12 22v-3" />
            <path d="m18.268 18.732 1.732-1a2 2 0 0 0 1-1.733V14" />
            <path d="M20.7 7 18 8.552" />
            <path d="M21 10V8a2 2 0 0 0-1-1.73l-1.732-1" />
            <path d="M3 10V8a2 2 0 0 1 1-1.73l1.732-1" />
            <path d="M3.3 7 6 8.552" />
            <path d="m5.732 18.732-1.732-1A2 2 0 0 1 3 16v-2" />
            <path d="m9.268 20.732 1.732 1a2 2 0 0 0 2-.002l1.732-.998" />
            <path d="m9.268 3.27 1.732-1a2 2 0 0 1 2 0l1.732 1" />
            <path d="m9.468 10.54 2.533 1.462 2.533-1.463" />
          </g>
          <path className="la-box-dashed__fx-hex" d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path className="la-box-dashed__fx-y" d="m3.3 7 8.7 5 8.7-5" />
          <path className="la-box-dashed__fx-v" d="M12 22V12" />
        </g>
      </g>
      {/* dust kicked out from under the bottom corners by the landing */}
      <path className="la-box-dashed__fx-dust-l" pathLength={1} strokeWidth={1.5} d="M7.8 22.4c-1.6.2-3.3-.2-4.6-1.2" />
      <path className="la-box-dashed__fx-dust-r" pathLength={1} strokeWidth={1.5} d="M16.2 22.4c1.6.2 3.3-.2 4.6-1.2" />
    </svg>
  )
}

export default BoxDashedIcon
