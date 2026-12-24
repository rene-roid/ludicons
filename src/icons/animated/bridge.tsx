import type { SVGProps } from 'react'

export interface BridgeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The bridge is built: it is taken down to its two towers, then the cable is strung across from one to the other, the hangers
// drop from it one after the other, and the two halves of the deck shoot out from the banks and lock together in the middle.
const css = `
.la-bridge .la-bridge__fx-deck-w, .la-bridge .la-bridge__fx-deck-e { opacity: 0; }
.la-bridge:hover .la-bridge__cable, .la-bridge.la-on .la-bridge__cable { animation: la-bridge-cable 1s both; }
.la-bridge:hover .la-bridge__deck, .la-bridge.la-on .la-bridge__deck { animation: la-bridge-deck 1s both; }
.la-bridge:hover .la-bridge__fx-deck-w, .la-bridge.la-on .la-bridge__fx-deck-w { animation: la-bridge-deck-w 1s both; }
.la-bridge:hover .la-bridge__fx-deck-e, .la-bridge.la-on .la-bridge__fx-deck-e { animation: la-bridge-deck-w 1s both; }
.la-bridge:hover .la-bridge__hang-e, .la-bridge.la-on .la-bridge__hang-e { animation: la-bridge-hang-e 1s both; }
.la-bridge:hover .la-bridge__hang-w, .la-bridge.la-on .la-bridge__hang-w { animation: la-bridge-hang-w 1s both; }
@keyframes la-bridge-cable {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 27% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .84; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-bridge-deck {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  73% { opacity: 1; stroke-width: 3.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { opacity: 1; stroke-width: 2; }
}
@keyframes la-bridge-deck-w {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 58% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .88; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  73.5%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-bridge-hang-e {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .9; animation-timing-function: steps(1, end); }
  12.1% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .9; animation-timing-function: steps(1, end); }
  43% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-bridge-hang-w {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .9; animation-timing-function: steps(1, end); }
  12.1% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .9; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bridge .la-bridge__cable, .la-bridge .la-bridge__deck, .la-bridge .la-bridge__fx-deck-w, .la-bridge .la-bridge__fx-deck-e, .la-bridge .la-bridge__hang-e, .la-bridge .la-bridge__hang-w { animation: none !important; } }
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
      <path className="la-bridge__hang-w" pathLength={1} d="M10 9.728V16" />
      <path className="la-bridge__hang-e" pathLength={1} d="M14 9.728V16" />
      <path d="M18 20V4" />
      <path className="la-bridge__cable" pathLength={1} d="m22 11-4-4A7.5 7.5 0 0 1 6 7l-4 4" />
      <path className="la-bridge__deck" d="M22 16H2" />
      <path className="la-bridge__fx-deck-w" pathLength={1} d="M2 16h10" />
      <path className="la-bridge__fx-deck-e" pathLength={1} d="M22 16H12" />
      <path d="M6 20V4" />
    </svg>
  )
}

export default BridgeIcon
