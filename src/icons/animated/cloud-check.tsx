import type { SVGProps } from 'react'

export interface CloudCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saved, ticked with a flick (check's motion under the cloud): the long stroke is pulled back into the corner while
// the tick presses down like a pen at the bottom of the mark; then it is flicked out fast, the tick kicking up and to
// the right with the flick, and eases back. The cloud holds still, like circle-check's ring.
// The path starts at the long stroke's tip, so a negative dash offset pulls that stroke back into the corner.
const css = `
.la-cloud-check .la-cloud-check__tick { transform-box: view-box; transform-origin: 11.5px 20.5px; }
.la-cloud-check:hover .la-cloud-check__tick, .la-cloud-check.la-on .la-cloud-check__tick { animation: la-cloud-check-tick .9s both; }
.la-cloud-check:hover .la-cloud-check__mark, .la-cloud-check.la-on .la-cloud-check__mark { animation: la-cloud-check-flick .9s both; }
@keyframes la-cloud-check-tick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30%, 34% { transform: translate(-.3px, 1.6px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { transform: translate(.7px, -1.3px) rotate(-6deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@keyframes la-cloud-check-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-check .la-cloud-check__tick, .la-cloud-check .la-cloud-check__mark { animation: none !important; } }
`

export function CloudCheckIcon({ size = 24, animate, className, ...props }: CloudCheckIconProps) {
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
      className={`la-cloud-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cloud-check__tick">
        <path className="la-cloud-check__mark" pathLength={1} d="m17 15-5.5 5.5L9 18" />
      </g>
      <path d="M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327" />
    </svg>
  )
}

export default CloudCheckIcon
