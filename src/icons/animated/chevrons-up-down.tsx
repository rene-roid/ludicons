import type { SVGProps } from 'react'

export interface ChevronsUpDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Expand, then collapse: like a toggle button, both chevrons wind back a little, then each swings round half a turn in its
// own place, mirrored and a beat apart, so the expand icon turns into chevrons-down-up while it is pressed; it holds, and both swing
// back.
// Turning each chevron 180 degrees about its own box centre lands exactly on chevrons-down-up's chevrons.
const css = `
.la-chevrons-up-down .la-chevrons-up-down__a { transform-box: view-box; transform-origin: 12px 6.5px; }
.la-chevrons-up-down .la-chevrons-up-down__b { transform-box: view-box; transform-origin: 12px 17.5px; }
.la-chevrons-up-down:hover .la-chevrons-up-down__a, .la-chevrons-up-down.la-on .la-chevrons-up-down__a { animation: la-chevrons-up-down-turn-a 1s both; }
.la-chevrons-up-down:hover .la-chevrons-up-down__b, .la-chevrons-up-down.la-on .la-chevrons-up-down__b { animation: la-chevrons-up-down-turn-b 1s .05s both; }
.la-chevrons-up-down:hover .la-chevrons-up-down__lift-a, .la-chevrons-up-down.la-on .la-chevrons-up-down__lift-a { animation: la-chevrons-up-down-lift-a 1s both; }
.la-chevrons-up-down:hover .la-chevrons-up-down__lift-b, .la-chevrons-up-down.la-on .la-chevrons-up-down__lift-b { animation: la-chevrons-up-down-lift-b 1s .05s both; }
@keyframes la-chevrons-up-down-turn-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-up-down-turn-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(-180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-up-down-lift-a {
  0%, 18.3% { transform: none; animation-timing-function: ease-in-out; }
  21.3% { transform: translateY(.6px); animation-timing-function: ease-in-out; }
  24.3%, 67.5% { transform: none; animation-timing-function: ease-in-out; }
  70.5% { transform: translateY(.6px); animation-timing-function: ease-in-out; }
  73.5%, 100% { transform: none; }
}
@keyframes la-chevrons-up-down-lift-b {
  0%, 18.3% { transform: none; animation-timing-function: ease-in-out; }
  21.3% { transform: translateY(-.6px); animation-timing-function: ease-in-out; }
  24.3%, 67.5% { transform: none; animation-timing-function: ease-in-out; }
  70.5% { transform: translateY(-.6px); animation-timing-function: ease-in-out; }
  73.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-up-down .la-chevrons-up-down__a, .la-chevrons-up-down .la-chevrons-up-down__b, .la-chevrons-up-down .la-chevrons-up-down__lift-a, .la-chevrons-up-down .la-chevrons-up-down__lift-b { animation: none !important; } }
`

export function ChevronsUpDownIcon({ size = 24, animate, className, ...props }: ChevronsUpDownIconProps) {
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
      className={`la-chevrons-up-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-chevrons-up-down__lift-a">
        <path className="la-chevrons-up-down__a" d="m7 9 5-5 5 5" />
      </g>
      <g className="la-chevrons-up-down__lift-b">
        <path className="la-chevrons-up-down__b" d="m7 15 5 5 5-5" />
      </g>
    </svg>
  )
}

export default ChevronsUpDownIcon
