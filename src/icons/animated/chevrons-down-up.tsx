import type { SVGProps } from 'react'

export interface ChevronsDownUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Collapse, then expand: like a toggle button, both chevrons wind back a little, then each swings round half a turn in its
// own place, mirrored and a beat apart, so the collapse icon turns into chevrons-up-down while it is pressed; it holds, and both swing
// back.
// Turning each chevron 180 degrees about its own box centre lands exactly on chevrons-up-down's chevrons.
const css = `
.la-chevrons-down-up .la-chevrons-down-up__a { transform-box: view-box; transform-origin: 12px 6.5px; }
.la-chevrons-down-up .la-chevrons-down-up__b { transform-box: view-box; transform-origin: 12px 17.5px; }
.la-chevrons-down-up:hover .la-chevrons-down-up__a, .la-chevrons-down-up.la-on .la-chevrons-down-up__a { animation: la-chevrons-down-up-turn-a 1s both; }
.la-chevrons-down-up:hover .la-chevrons-down-up__b, .la-chevrons-down-up.la-on .la-chevrons-down-up__b { animation: la-chevrons-down-up-turn-b 1s .05s both; }
.la-chevrons-down-up:hover .la-chevrons-down-up__lift-a, .la-chevrons-down-up.la-on .la-chevrons-down-up__lift-a { animation: la-chevrons-down-up-lift-a 1s both; }
.la-chevrons-down-up:hover .la-chevrons-down-up__lift-b, .la-chevrons-down-up.la-on .la-chevrons-down-up__lift-b { animation: la-chevrons-down-up-lift-b 1s .05s both; }
@keyframes la-chevrons-down-up-turn-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-down-up-turn-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(-180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-down-up-lift-a {
  0%, 18.3% { transform: none; animation-timing-function: ease-in-out; }
  21.3% { transform: translateY(.6px); animation-timing-function: ease-in-out; }
  24.3%, 67.5% { transform: none; animation-timing-function: ease-in-out; }
  70.5% { transform: translateY(.6px); animation-timing-function: ease-in-out; }
  73.5%, 100% { transform: none; }
}
@keyframes la-chevrons-down-up-lift-b {
  0%, 18.3% { transform: none; animation-timing-function: ease-in-out; }
  21.3% { transform: translateY(-.6px); animation-timing-function: ease-in-out; }
  24.3%, 67.5% { transform: none; animation-timing-function: ease-in-out; }
  70.5% { transform: translateY(-.6px); animation-timing-function: ease-in-out; }
  73.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-down-up .la-chevrons-down-up__a, .la-chevrons-down-up .la-chevrons-down-up__b, .la-chevrons-down-up .la-chevrons-down-up__lift-a, .la-chevrons-down-up .la-chevrons-down-up__lift-b { animation: none !important; } }
`

export function ChevronsDownUpIcon({ size = 24, animate, className, ...props }: ChevronsDownUpIconProps) {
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
      className={`la-chevrons-down-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-chevrons-down-up__lift-a">
        <path className="la-chevrons-down-up__a" d="m7 4 5 5 5-5" />
      </g>
      <g className="la-chevrons-down-up__lift-b">
        <path className="la-chevrons-down-up__b" d="m7 20 5-5 5 5" />
      </g>
    </svg>
  )
}

export default ChevronsDownUpIcon
