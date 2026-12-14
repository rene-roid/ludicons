import type { SVGProps } from 'react'

export interface ChevronsRightLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Collapse, then expand: like a toggle button, both chevrons wind back a little, then each swings round half a turn in its
// own place, mirrored and a beat apart, so the collapse icon turns into chevrons-left-right while it is pressed; it holds, and both swing
// back.
// Turning each chevron 180 degrees about its own box centre lands exactly on chevrons-left-right's chevrons.
const css = `
.la-chevrons-right-left .la-chevrons-right-left__a { transform-box: view-box; transform-origin: 6.5px 12px; }
.la-chevrons-right-left .la-chevrons-right-left__b { transform-box: view-box; transform-origin: 17.5px 12px; }
.la-chevrons-right-left:hover .la-chevrons-right-left__a, .la-chevrons-right-left.la-on .la-chevrons-right-left__a { animation: la-chevrons-right-left-turn-a 1s both; }
.la-chevrons-right-left:hover .la-chevrons-right-left__b, .la-chevrons-right-left.la-on .la-chevrons-right-left__b { animation: la-chevrons-right-left-turn-b 1s .05s both; }
.la-chevrons-right-left:hover .la-chevrons-right-left__lift-a, .la-chevrons-right-left.la-on .la-chevrons-right-left__lift-a { animation: la-chevrons-right-left-lift-a 1s both; }
.la-chevrons-right-left:hover .la-chevrons-right-left__lift-b, .la-chevrons-right-left.la-on .la-chevrons-right-left__lift-b { animation: la-chevrons-right-left-lift-b 1s .05s both; }
@keyframes la-chevrons-right-left-turn-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(-180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-right-left-turn-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-right-left-lift-a {
  0%, 18.3% { transform: none; animation-timing-function: ease-in-out; }
  21.3% { transform: translateX(.6px); animation-timing-function: ease-in-out; }
  24.3%, 67.5% { transform: none; animation-timing-function: ease-in-out; }
  70.5% { transform: translateX(.6px); animation-timing-function: ease-in-out; }
  73.5%, 100% { transform: none; }
}
@keyframes la-chevrons-right-left-lift-b {
  0%, 18.3% { transform: none; animation-timing-function: ease-in-out; }
  21.3% { transform: translateX(-.6px); animation-timing-function: ease-in-out; }
  24.3%, 67.5% { transform: none; animation-timing-function: ease-in-out; }
  70.5% { transform: translateX(-.6px); animation-timing-function: ease-in-out; }
  73.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-right-left .la-chevrons-right-left__a, .la-chevrons-right-left .la-chevrons-right-left__b, .la-chevrons-right-left .la-chevrons-right-left__lift-a, .la-chevrons-right-left .la-chevrons-right-left__lift-b { animation: none !important; } }
`

export function ChevronsRightLeftIcon({ size = 24, animate, className, ...props }: ChevronsRightLeftIconProps) {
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
      className={`la-chevrons-right-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-chevrons-right-left__lift-a">
        <path className="la-chevrons-right-left__a" d="m4 17 5-5-5-5" />
      </g>
      <g className="la-chevrons-right-left__lift-b">
        <path className="la-chevrons-right-left__b" d="m20 17-5-5 5-5" />
      </g>
    </svg>
  )
}

export default ChevronsRightLeftIcon
