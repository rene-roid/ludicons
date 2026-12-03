import { type SVGProps } from 'react'

export interface AsteriskIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Firework: the asterisk twists back and curls up tight like a fuse burning down, then bursts open with a flourish, flinging sparks out between its spokes, and spins to rest.
const css = `
.la-asterisk__star { transform-box: view-box; transform-origin: 12px 12px; }
.la-asterisk__fx-spark { opacity: 0; }
.la-asterisk:hover .la-asterisk__star, .la-asterisk.la-on .la-asterisk__star { animation: la-asterisk-burst 1s both; }
.la-asterisk:hover .la-asterisk__fx-spark, .la-asterisk.la-on .la-asterisk__fx-spark { animation: la-asterisk-spark .5s .36s ease-out both; }
@keyframes la-asterisk-burst {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: rotate(-35deg) scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { transform: rotate(20deg) scale(1.12); animation-timing-function: ease-in-out; }
  46% { transform: rotate(-9deg) scale(.95); animation-timing-function: ease-in-out; }
  58% { transform: rotate(4deg) scale(1.03); animation-timing-function: ease-in-out; }
  70% { transform: rotate(-1.5deg) scale(.99); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@keyframes la-asterisk-spark {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  8% { opacity: 1; }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-asterisk .la-asterisk__fx-spark, .la-asterisk .la-asterisk__star { animation: none !important; } }
`

export function AsteriskIcon({ size = 24, animate, className, ...props }: AsteriskIconProps) {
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
      className={`la-asterisk${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-asterisk__fx-spark" pathLength={1} strokeWidth={1.5} d="M20.20 12.00L22.60 12.00" />
      <path className="la-asterisk__fx-spark" pathLength={1} strokeWidth={1.5} d="M16.10 19.10L17.30 21.18" />
      <path className="la-asterisk__fx-spark" pathLength={1} strokeWidth={1.5} d="M7.90 19.10L6.70 21.18" />
      <path className="la-asterisk__fx-spark" pathLength={1} strokeWidth={1.5} d="M3.80 12.00L1.40 12.00" />
      <path className="la-asterisk__fx-spark" pathLength={1} strokeWidth={1.5} d="M7.90 4.90L6.70 2.82" />
      <path className="la-asterisk__fx-spark" pathLength={1} strokeWidth={1.5} d="M16.10 4.90L17.30 2.82" />
      <g className="la-asterisk__star">
        <path d="M12 5v14" />
        <path d="m18.065 8.496-12.125 7" />
        <path d="m5.94 8.504 12.125 7" />
      </g>
    </svg>
  )
}

export default AsteriskIcon
