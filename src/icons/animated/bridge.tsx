import type { SVGProps } from 'react'

export interface BridgeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Built to meet in the middle: the hangers are pulled up into the cable and the deck between the towers is pulled
// back into them (__fx halves stand in for the one-path road); then both halves are pushed out again, faster and
// faster, until their tips meet in the middle with a clunk, and only then do the hangers drop back down onto the
// finished road.
const css = `
.la-bridge__fx-stub, .la-bridge__fx-arm { opacity: 0; }
.la-bridge:hover .la-bridge__deck, .la-bridge.la-on .la-bridge__deck { animation: la-bridge-hide 1.15s steps(1, end) both; }
.la-bridge:hover .la-bridge__fx-stub, .la-bridge.la-on .la-bridge__fx-stub { animation: la-bridge-show 1.15s steps(1, end) both; }
.la-bridge:hover .la-bridge__fx-arm, .la-bridge.la-on .la-bridge__fx-arm { animation: la-bridge-show 1.15s steps(1, end) both, la-bridge-extend 1.15s both; }
.la-bridge:hover .la-bridge__hanger, .la-bridge.la-on .la-bridge__hanger { animation: la-bridge-hang 1.15s both; }
@keyframes la-bridge-hide {
  0% { opacity: 1; }
  1%, 52% { opacity: 0; }
  52.5%, 100% { opacity: 1; }
}
@keyframes la-bridge-show {
  0% { opacity: 0; }
  1%, 52% { opacity: 1; }
  52.5%, 100% { opacity: 0; }
}
@keyframes la-bridge-hang {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12%, 54% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  66%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bridge-extend {
  0%, 8% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  26%, 32% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.45, 0, .85, .6); }
  52%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bridge .la-bridge__deck, .la-bridge .la-bridge__fx-stub, .la-bridge .la-bridge__fx-arm, .la-bridge .la-bridge__hanger { animation: none !important; } }
`

export function BridgeIcon({ size = 24, animate, className, ...props }: BridgeIconProps) {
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
      className={`la-bridge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-bridge__hanger" pathLength={1} d="M10 9.728V16" />
      <path className="la-bridge__hanger" pathLength={1} d="M14 9.728V16" />
      <path d="M18 20V4" />
      <path d="m22 11-4-4A7.5 7.5 0 0 1 6 7l-4 4" />
      <path className="la-bridge__deck" d="M22 16H2" />
      <path d="M6 20V4" />
      {/* the road in four pieces: the banks stay, the two halves between the towers move */}
      <path className="la-bridge__fx-stub" d="M2 16h4" />
      <path className="la-bridge__fx-stub" d="M22 16h-4" />
      <path className="la-bridge__fx-arm" pathLength={1} d="M6 16h6" />
      <path className="la-bridge__fx-arm" pathLength={1} d="M18 16h-6" />
    </svg>
  )
}

export default BridgeIcon
