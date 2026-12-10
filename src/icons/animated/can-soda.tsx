import type { SVGProps } from 'react'

export interface CanSodaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shaken up: the can is shaken hard from side to side, three even shakes; when it stops, the fizz bursts out of
// the top (allowed out of the frame) and spills over and down both sides, and the spray pushes the can down
// a little before it settles.
const css = `
.la-can-soda { overflow: visible; }
.la-can-soda__can { transform-box: view-box; transform-origin: 12px 12px; }
.la-can-soda__fx-jet { opacity: 0; }
.la-can-soda:hover .la-can-soda__can, .la-can-soda.la-on .la-can-soda__can { animation: la-can-soda-shake 1.1s both; }
.la-can-soda:hover .la-can-soda__fx-jet, .la-can-soda.la-on .la-can-soda__fx-jet { animation: la-can-soda-jet 1.1s ease-out both; }
.la-can-soda:hover .la-can-soda__fx-jet-mid, .la-can-soda.la-on .la-can-soda__fx-jet-mid { animation-delay: .03s; }
@keyframes la-can-soda-shake {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: rotate(-5deg); animation-timing-function: ease-in-out; }
  16% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  25% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  34% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  43% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  51% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { transform: translateY(.8px); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@keyframes la-can-soda-jet {
  0%, 51% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  72% { opacity: 1; }
  88%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.8; }
}
@media (prefers-reduced-motion: reduce) { .la-can-soda .la-can-soda__can, .la-can-soda .la-can-soda__fx-jet { animation: none !important; } }
`

export function CanSodaIcon({ size = 24, animate, className, ...props }: CanSodaIconProps) {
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
      className={`la-can-soda${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-can-soda__can">
        <path d="m17 22 1.664-2.496a2 2 0 0 0 .336-1.11V5.606a2 2 0 0 0-.336-1.11L17 2" />
        <path d="M18 22H6" />
        <path d="M18 2H6" />
        <path d="M5 17h14" />
        <path d="M5 7h14" />
        <path d="m7 22-1.664-2.496A2 2 0 0 1 5 18.394V5.606a2 2 0 0 1 .336-1.11L7 2" />
      </g>
      {/* the fizz: a jet up out of the top and two that spill over and down the sides once the shaking stops */}
      <path className="la-can-soda__fx-jet la-can-soda__fx-jet-mid" pathLength={1} strokeWidth={1.5} d="M12 -.4V-3.4" />
      <path className="la-can-soda__fx-jet" pathLength={1} strokeWidth={1.5} d="M10.4 -.3C9.6-2.6 4.2-2.8 3.2 3.6" />
      <path className="la-can-soda__fx-jet" pathLength={1} strokeWidth={1.5} d="M13.6 -.3c.8-2.3 6.2-2.5 7.2 3.9" />
    </svg>
  )
}

export default CanSodaIcon
