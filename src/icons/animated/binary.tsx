import type { SVGProps } from 'react'

export interface BinaryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bits shuffled like a dial: the four digits wind back, then orbit the centre half a turn together, each staying upright
// and ducking small as it travels, overshoot and click into place. A half turn maps every digit onto its twin (the two 0s
// and the two 1s are translations of each other), so a steps(1,end) jump at the overshoot hands back to the rest image.
const css = `
.la-binary__dial { transform-box: view-box; transform-origin: 12px 12px; }
.la-binary__digit { transform-box: view-box; }
.la-binary__digit--a { transform-origin: 8px 7px; }
.la-binary__digit--b { transform-origin: 16px 7px; }
.la-binary__digit--c { transform-origin: 8px 17px; }
.la-binary__digit--d { transform-origin: 16px 17px; }
.la-binary__bit { transform-box: fill-box; transform-origin: center; }
.la-binary:hover .la-binary__dial, .la-binary.la-on .la-binary__dial { animation: la-binary-orbit 1.05s both; }
.la-binary:hover .la-binary__digit, .la-binary.la-on .la-binary__digit { animation: la-binary-upright 1.05s both; }
.la-binary:hover .la-binary__bit, .la-binary.la-on .la-binary__bit { animation: la-binary-duck 1.05s both; }
@keyframes la-binary-orbit {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  17%  { transform: rotate(24deg); animation-timing-function: cubic-bezier(.55, 0, .2, 1); }
  47%  { transform: rotate(-198deg); animation-timing-function: steps(1, end); }
  47.1% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56%  { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  64%  { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  72%  { transform: rotate(.6deg); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
/* the exact negation of the orbit, same stops and easings, so every digit stays upright */
@keyframes la-binary-upright {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  17%  { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.55, 0, .2, 1); }
  47%  { transform: rotate(198deg); animation-timing-function: steps(1, end); }
  47.1% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56%  { transform: rotate(-5deg); animation-timing-function: ease-in-out; }
  64%  { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  72%  { transform: rotate(-.6deg); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
/* each digit ducks small while it travels (so neighbours never touch), then pops as it clicks home */
@keyframes la-binary-duck {
  0%, 15% { transform: none; animation-timing-function: ease-in-out; }
  30%  { transform: scale(.78); animation-timing-function: ease-in-out; }
  50%  { transform: scale(.92); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56%  { transform: scale(1.12); animation-timing-function: ease-out; }
  66%  { transform: scale(.96); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-binary .la-binary__dial, .la-binary .la-binary__digit, .la-binary .la-binary__bit { animation: none !important; } }
`

export function BinaryIcon({ size = 24, animate, className, ...props }: BinaryIconProps) {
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
      className={`la-binary${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-binary__dial">
        <g className="la-binary__digit la-binary__digit--a">
          <g className="la-binary__bit">
            <rect x="6" y="4" width="4" height="6" rx="2" />
          </g>
        </g>
        <g className="la-binary__digit la-binary__digit--b">
          <g className="la-binary__bit">
            <path d="M14 10h4" />
            <path d="M14 4h2v6" />
          </g>
        </g>
        <g className="la-binary__digit la-binary__digit--c">
          <g className="la-binary__bit">
            <path d="M6 20h4" />
            <path d="M6 14h2v6" />
          </g>
        </g>
        <g className="la-binary__digit la-binary__digit--d">
          <g className="la-binary__bit">
            <rect x="14" y="14" width="4" height="6" rx="2" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BinaryIcon
