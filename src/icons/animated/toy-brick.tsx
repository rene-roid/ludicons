import { type SVGProps, useId } from 'react'

export interface ToyBrickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Building: the brick turns out to be two flat ones, the top one is lifted off the studs of the one below, clicked back
// onto it, and the joint between them closes.
const css = `
.la-toy-brick { overflow: visible; }
.la-toy-brick .la-toy-brick__fx-upper, .la-toy-brick .la-toy-brick__fx-lower, .la-toy-brick .la-toy-brick__fx-joint, .la-toy-brick .la-toy-brick__fx-studs { opacity: 0; }
.la-toy-brick:hover .la-toy-brick__top, .la-toy-brick.la-on .la-toy-brick__top, .la-toy-brick:hover .la-toy-brick__hole, .la-toy-brick.la-on .la-toy-brick__hole { animation: la-toy-brick-top 1s both; }
.la-toy-brick:hover .la-toy-brick__base, .la-toy-brick.la-on .la-toy-brick__base { animation: la-toy-brick-base 1s both; }
.la-toy-brick:hover .la-toy-brick__fx-joint, .la-toy-brick.la-on .la-toy-brick__fx-joint { animation: la-toy-brick-fx-joint 1s both; }
.la-toy-brick:hover .la-toy-brick__fx-studs, .la-toy-brick.la-on .la-toy-brick__fx-studs { animation: la-toy-brick-fx-studs 1s both; }
.la-toy-brick:hover .la-toy-brick__whole, .la-toy-brick.la-on .la-toy-brick__whole { animation: la-toy-brick-whole 1s both; }
.la-toy-brick:hover .la-toy-brick__fx-upper, .la-toy-brick.la-on .la-toy-brick__fx-upper, .la-toy-brick:hover .la-toy-brick__fx-lower, .la-toy-brick.la-on .la-toy-brick__fx-lower { animation: la-toy-brick-fx-halves 1s both; }
@keyframes la-toy-brick-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14% { opacity: 0; animation-timing-function: steps(1, end); }
  62%, 100% { opacity: 1; }
}
@keyframes la-toy-brick-fx-halves {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; animation-timing-function: steps(1, end); }
  62.1%, 100% { opacity: 0; }
}
@keyframes la-toy-brick-top {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 48% { transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  62%, 100% { transform: none; }
}
@keyframes la-toy-brick-base {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 48% { transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  62%, 100% { transform: none; }
}
@keyframes la-toy-brick-fx-joint {
  0% { opacity: 1; stroke-dasharray: 0.01 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14%, 68% { opacity: 1; stroke-dasharray: 1.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  95% { opacity: 1; stroke-dasharray: 1.02 3; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  95.1%, 100% { opacity: 0; stroke-dasharray: 1.02 3; stroke-dashoffset: -1.01; }
}
@keyframes la-toy-brick-fx-studs {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.1% { opacity: 1; animation-timing-function: steps(1, end); }
  61.9%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-toy-brick .la-toy-brick__whole, .la-toy-brick .la-toy-brick__fx-upper, .la-toy-brick .la-toy-brick__fx-lower, .la-toy-brick .la-toy-brick__top, .la-toy-brick .la-toy-brick__hole, .la-toy-brick .la-toy-brick__base, .la-toy-brick .la-toy-brick__fx-joint, .la-toy-brick .la-toy-brick__fx-studs { animation: none !important; } }
`

export function ToyBrickIcon({ size = 24, animate, className, ...props }: ToyBrickIconProps) {
  const id = `la-toy-brick-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-toy-brick${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-under`}>
          <path className="la-toy-brick__hole" d="M0 14h24v24H0z" />
        </clipPath>
      </defs>
      <rect className="la-toy-brick__whole" width="18" height="12" x="3" y="8" rx="1" />
      <g className="la-toy-brick__top">
        <path d="M10 8V5c0-.6-.4-1-1-1H6a1 1 0 0 0-1 1v3" />
        <path d="M19 8V5c0-.6-.4-1-1-1h-3a1 1 0 0 0-1 1v3" />
        <path className="la-toy-brick__fx-upper" d="M3 14V9a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v5" />
        <path className="la-toy-brick__fx-joint" pathLength={1} d="M3 14h18" />
      </g>
      <g clipPath={`url(#${id}-under)`}>
        <g className="la-toy-brick__base">
          <path className="la-toy-brick__fx-studs" d="M10 14v-2c0-.6-.4-1-1-1H6a1 1 0 0 0-1 1v2M19 14v-2c0-.6-.4-1-1-1h-3a1 1 0 0 0-1 1v2" />
        </g>
      </g>
      <g className="la-toy-brick__base">
        <path className="la-toy-brick__fx-lower" d="M3 14v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-5" />
        <path className="la-toy-brick__fx-joint" pathLength={1} d="M3 14h18" />
      </g>
    </svg>
  )
}

export default ToyBrickIcon
