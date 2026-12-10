import type { SVGProps } from 'react'

export interface CanSodaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shaken up: the can is shaken hard from side to side, three even shakes; when it stops, the fizz bursts out of
// the top (allowed out of the frame): a jet straight up and drops flung up and out, and the spray pushes the
// can down a little before it settles.
const css = `
.la-can-soda { overflow: visible; }
.la-can-soda__can { transform-box: view-box; transform-origin: 12px 12px; }
.la-can-soda__fx-jet, .la-can-soda__fx-drop { opacity: 0; }
.la-can-soda__fx-drop { transform-box: view-box; }
.la-can-soda__fx-drop-1 { --dx: -2.6px; --dy: -2.6px; }
.la-can-soda__fx-drop-2 { --dx: -3.4px; --dy: -1.2px; }
.la-can-soda__fx-drop-3 { --dx: 3.4px; --dy: -1.2px; }
.la-can-soda__fx-drop-4 { --dx: 2.6px; --dy: -2.6px; }
.la-can-soda:hover .la-can-soda__can, .la-can-soda.la-on .la-can-soda__can { animation: la-can-soda-shake 1.1s both; }
.la-can-soda:hover .la-can-soda__fx-jet, .la-can-soda.la-on .la-can-soda__fx-jet { animation: la-can-soda-jet 1.1s ease-out both; }
.la-can-soda:hover .la-can-soda__fx-drop, .la-can-soda.la-on .la-can-soda__fx-drop { animation: la-can-soda-drop 1.1s both; }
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
@keyframes la-can-soda-drop {
  0%, 52% { opacity: 0; transform: none; }
  53% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  70% { opacity: 1; }
  82%, 100% { opacity: 0; transform: translate(var(--dx), var(--dy)); }
}
@media (prefers-reduced-motion: reduce) { .la-can-soda .la-can-soda__can, .la-can-soda .la-can-soda__fx-jet, .la-can-soda .la-can-soda__fx-drop { animation: none !important; } }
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
      {/* the fizz: a jet straight up out of the lid and four drops flung up and out, once the shaking stops */}
      <path className="la-can-soda__fx-jet" pathLength={1} strokeWidth={1.5} d="M12 -.4V-3.4" />
      <path className="la-can-soda__fx-drop la-can-soda__fx-drop-1" strokeWidth={1.75} d="M11.2 -.9l-.8-.9" />
      <path className="la-can-soda__fx-drop la-can-soda__fx-drop-2" strokeWidth={1.75} d="M10.7 -.4l-1.1-.4" />
      <path className="la-can-soda__fx-drop la-can-soda__fx-drop-3" strokeWidth={1.75} d="M13.3 -.4l1.1-.4" />
      <path className="la-can-soda__fx-drop la-can-soda__fx-drop-4" strokeWidth={1.75} d="M12.8 -.9l.8-.9" />
    </svg>
  )
}

export default CanSodaIcon
