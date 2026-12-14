import type { SVGProps } from 'react'

export interface ChevronsLeftRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Expand, then collapse: like a toggle button, both chevrons wind back a little, then each swings round half a turn in its
// own place, mirrored and a beat apart, so the expand icon turns into chevrons-right-left while it is pressed; it holds, and both swing
// back.
// Turning each chevron 180 degrees about its own box centre lands exactly on chevrons-right-left's chevrons.
const css = `
.la-chevrons-left-right .la-chevrons-left-right__a { transform-box: view-box; transform-origin: 6.5px 12px; }
.la-chevrons-left-right .la-chevrons-left-right__b { transform-box: view-box; transform-origin: 17.5px 12px; }
.la-chevrons-left-right:hover .la-chevrons-left-right__a, .la-chevrons-left-right.la-on .la-chevrons-left-right__a { animation: la-chevrons-left-right-turn-a 1s both; }
.la-chevrons-left-right:hover .la-chevrons-left-right__b, .la-chevrons-left-right.la-on .la-chevrons-left-right__b { animation: la-chevrons-left-right-turn-b 1s .05s both; }
.la-chevrons-left-right:hover .la-chevrons-left-right__lift-a, .la-chevrons-left-right.la-on .la-chevrons-left-right__lift-a { animation: la-chevrons-left-right-lift-a 1s both; }
.la-chevrons-left-right:hover .la-chevrons-left-right__lift-b, .la-chevrons-left-right.la-on .la-chevrons-left-right__lift-b { animation: la-chevrons-left-right-lift-b 1s .05s both; }
@keyframes la-chevrons-left-right-turn-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(-180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-left-right-turn-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-left-right-lift-a {
  0%, 21% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: translateX(.6px); animation-timing-function: ease-in-out; }
  27%, 64.5% { transform: none; animation-timing-function: ease-in-out; }
  67.5% { transform: translateX(.6px); animation-timing-function: ease-in-out; }
  70.5%, 100% { transform: none; }
}
@keyframes la-chevrons-left-right-lift-b {
  0%, 21% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: translateX(-.6px); animation-timing-function: ease-in-out; }
  27%, 64.5% { transform: none; animation-timing-function: ease-in-out; }
  67.5% { transform: translateX(-.6px); animation-timing-function: ease-in-out; }
  70.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-left-right .la-chevrons-left-right__a, .la-chevrons-left-right .la-chevrons-left-right__b, .la-chevrons-left-right .la-chevrons-left-right__lift-a, .la-chevrons-left-right .la-chevrons-left-right__lift-b { animation: none !important; } }
`

export function ChevronsLeftRightIcon({ size = 24, animate, className, ...props }: ChevronsLeftRightIconProps) {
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
      className={`la-chevrons-left-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-chevrons-left-right__lift-a">
        <path className="la-chevrons-left-right__a" d="m9 7-5 5 5 5" />
      </g>
      <g className="la-chevrons-left-right__lift-b">
        <path className="la-chevrons-left-right__b" d="m15 7 5 5-5 5" />
      </g>
    </svg>
  )
}

export default ChevronsLeftRightIcon
