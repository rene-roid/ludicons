import type { SVGProps } from 'react'

export interface PlaneTakeoffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cleared for takeoff: the plane climbs away out of the frame along its own heading; the next one rolls in along
// the runway from the left, level, picks up speed, lifts its nose and climbs into place.
const css = `
.la-plane-takeoff { overflow: visible; }
.la-plane-takeoff__fly { transform-box: view-box; transform-origin: 8px 14px; }
.la-plane-takeoff:hover .la-plane-takeoff__fly, .la-plane-takeoff.la-on .la-plane-takeoff__fly { animation: la-plane-takeoff-fly 1.25s both; }
@keyframes la-plane-takeoff-fly {
  0% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  22% { transform: translate(9px, -4.8px) rotate(-3deg); opacity: 1; animation-timing-function: linear; }
  31% { transform: translate(21px, -11.5px) rotate(-5deg); opacity: 0; animation-timing-function: steps(1, end); }
  38% { transform: translate(-24px, 3.6px) rotate(26deg); opacity: 0; animation-timing-function: linear; }
  46% { transform: translate(-14px, 3.6px) rotate(26deg); opacity: 1; animation-timing-function: linear; }
  62% { transform: translate(-1px, 3.6px) rotate(26deg); opacity: 1; animation-timing-function: cubic-bezier(.3, .3, .4, 1); }
  76% { transform: translate(2px, 2.4px) rotate(4deg); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-plane-takeoff .la-plane-takeoff__fly { animation: none !important; } }
`

export function PlaneTakeoffIcon({ size = 24, animate, className, ...props }: PlaneTakeoffIconProps) {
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
      className={`la-plane-takeoff${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 22h20" />
      <path className="la-plane-takeoff__fly" d="M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.4 2.4 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z" />
    </svg>
  )
}

export default PlaneTakeoffIcon
