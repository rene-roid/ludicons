import type { SVGProps } from 'react'

export interface PlaneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Away it goes: the plane draws off along its own nose with three streaks of air streaming back from its tail and wings, and comes
// gliding back up close.
const css = `
.la-plane .la-plane__plane { transform-box: view-box; transform-origin: 21px 3px; }
.la-plane .la-plane__fx-tail, .la-plane .la-plane__fx-wing-l, .la-plane .la-plane__fx-wing-r { opacity: 0; }
.la-plane:hover .la-plane__plane, .la-plane.la-on .la-plane__plane { animation: la-plane-plane 0.95s both; }
.la-plane:hover .la-plane__fx-tail, .la-plane.la-on .la-plane__fx-tail { animation: la-plane-fx-tail 0.95s both; }
.la-plane:hover .la-plane__fx-wing-l, .la-plane.la-on .la-plane__fx-wing-l { animation: la-plane-fx-wing-l 0.95s both; }
.la-plane:hover .la-plane__fx-wing-r, .la-plane.la-on .la-plane__fx-wing-r { animation: la-plane-fx-wing-r 0.95s both; }
@keyframes la-plane-plane {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  31.58% { transform: scale(.74); stroke-width: 2.7; animation-timing-function: steps(1, end); }
  56.84% { transform: scale(.74); stroke-width: 2.7; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-plane-fx-tail {
  0% { opacity: 0; stroke-dasharray: 0.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 0.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  40% { opacity: 1; stroke-dasharray: 0.8 3; stroke-dashoffset: -0.12; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  60% { opacity: 1; stroke-dasharray: 0.04 3; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  60.11%, 100% { opacity: 0; stroke-dasharray: 0.04 3; stroke-dashoffset: -0.97; }
}
@keyframes la-plane-fx-wing-l {
  0% { opacity: 0; stroke-dasharray: 0.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.74% { opacity: 1; stroke-dasharray: 0.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  33.68% { opacity: 1; stroke-dasharray: 0.8 3; stroke-dashoffset: -0.12; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  52.63% { opacity: 1; stroke-dasharray: 0.04 3; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  52.74%, 100% { opacity: 0; stroke-dasharray: 0.04 3; stroke-dashoffset: -0.97; }
}
@keyframes la-plane-fx-wing-r {
  0% { opacity: 0; stroke-dasharray: 0.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  24.21% { opacity: 1; stroke-dasharray: 0.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  43.16% { opacity: 1; stroke-dasharray: 0.8 3; stroke-dashoffset: -0.12; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  62.11% { opacity: 1; stroke-dasharray: 0.04 3; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  62.21%, 100% { opacity: 0; stroke-dasharray: 0.04 3; stroke-dashoffset: -0.97; }
}
@media (prefers-reduced-motion: reduce) { .la-plane .la-plane__plane, .la-plane .la-plane__fx-tail, .la-plane .la-plane__fx-wing-l, .la-plane .la-plane__fx-wing-r { animation: none !important; } }
`

export function PlaneIcon({ size = 24, animate, className, ...props }: PlaneIconProps) {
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
      className={`la-plane${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-plane__fx-tail" pathLength={1} d="M7.6 16.4 2.4 21.6" />
      <path className="la-plane__fx-wing-l" pathLength={1} d="M5.6 9.6 1.8 13.4" />
      <path className="la-plane__fx-wing-r" pathLength={1} d="M14.4 18.4 10.6 22.2" />
      <path className="la-plane__plane" d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2" />
    </svg>
  )
}

export default PlaneIcon
