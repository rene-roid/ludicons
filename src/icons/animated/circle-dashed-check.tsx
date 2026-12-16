import type { SVGProps } from 'react'

export interface CircleDashedCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Done: the dashes of the pending ring stretch forward until they meet and the ring is whole; while it closes the
// tick's long stroke is pulled part way back toward its corner (never down to a speck) and the tick presses down,
// and once the ring is solid it is
// flicked out fast, kicking up and to the right (circle-check's tick). The ring holds, then breaks back into dashes.
// The tick's path starts at the long stroke's tip, so a negative dash offset pulls that stroke back.
// The join is drawn by eight stand-in arcs, one per gap, from the end of one dash to the start of the next on the
// same circle; each starts hidden inside its dash's round cap, so nothing shows until it grows.
const css = `
.la-circle-dashed-check .la-circle-dashed-check__fx-gap { opacity: 0; }
.la-circle-dashed-check:hover .la-circle-dashed-check__fx-gap, .la-circle-dashed-check.la-on .la-circle-dashed-check__fx-gap { animation: la-circle-dashed-check-join 1.1s both; }
@keyframes la-circle-dashed-check-join {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  1% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.55, 0, .35, 1); }
  30%, 62% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  91% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
.la-circle-dashed-check .la-circle-dashed-check__tick { transform-box: view-box; transform-origin: 10.5px 14.5px; }
.la-circle-dashed-check:hover .la-circle-dashed-check__tick, .la-circle-dashed-check.la-on .la-circle-dashed-check__tick { animation: la-circle-dashed-check-tick 1.1s both; }
.la-circle-dashed-check:hover .la-circle-dashed-check__mark, .la-circle-dashed-check.la-on .la-circle-dashed-check__mark { animation: la-circle-dashed-check-flick 1.1s both; }
@keyframes la-circle-dashed-check-tick {
  0%, 8% { transform: none; animation-timing-function: ease-in-out; }
  30%, 33% { transform: translate(-.3px, 1.6px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translate(.7px, -1.3px) rotate(-6deg); animation-timing-function: ease-in-out; }
  78%, 100% { transform: none; }
}
@keyframes la-circle-dashed-check-flick {
  0%, 8% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30%, 33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-dashed-check .la-circle-dashed-check__fx-gap, .la-circle-dashed-check .la-circle-dashed-check__tick, .la-circle-dashed-check .la-circle-dashed-check__mark { animation: none !important; } }
`

export function CircleDashedCheckIcon({ size = 24, animate, className, ...props }: CircleDashedCheckIconProps) {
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
      className={`la-circle-dashed-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10.1 2.182a10 10 0 0 1 3.8 0" />
      <path d="M13.9 21.818a10 10 0 0 1-3.8 0" />
      <g className="la-circle-dashed-check__tick">
        <path className="la-circle-dashed-check__mark" pathLength={1} d="m16 9-5.5 5.5L8 12" />
      </g>
      <path d="M17.609 3.721a10 10 0 0 1 2.69 2.7" />
      <path d="M2.182 13.9a10 10 0 0 1 0-3.8" />
      <path d="M20.279 17.609a10 10 0 0 1-2.7 2.69" />
      <path d="M21.818 10.1a10 10 0 0 1 0 3.8" />
      <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" />
      <path d="M6.391 20.279a10 10 0 0 1-2.69-2.7" />
      <g>
        <path className="la-circle-dashed-check__fx-gap" pathLength={1} d="M6.421 3.701A10 10 0 0 1 10.1 2.182" />
        <path className="la-circle-dashed-check__fx-gap" pathLength={1} d="M13.9 2.182A10 10 0 0 1 17.609 3.721" />
        <path className="la-circle-dashed-check__fx-gap" pathLength={1} d="M20.299 6.421A10 10 0 0 1 21.818 10.1" />
        <path className="la-circle-dashed-check__fx-gap" pathLength={1} d="M21.818 13.9A10 10 0 0 1 20.279 17.609" />
        <path className="la-circle-dashed-check__fx-gap" pathLength={1} d="M17.579 20.299A10 10 0 0 1 13.9 21.818" />
        <path className="la-circle-dashed-check__fx-gap" pathLength={1} d="M10.1 21.818A10 10 0 0 1 6.391 20.279" />
        <path className="la-circle-dashed-check__fx-gap" pathLength={1} d="M3.701 17.579A10 10 0 0 1 2.182 13.9" />
        <path className="la-circle-dashed-check__fx-gap" pathLength={1} d="M2.182 10.1A10 10 0 0 1 3.721 6.391" />
      </g>
    </svg>
  )
}

export default CircleDashedCheckIcon
