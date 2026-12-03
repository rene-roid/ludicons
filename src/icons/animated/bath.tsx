import type { SVGProps } from 'react'

export interface BathIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Running a bath: the tap coughs and splutters, then pours a stream into the tub, and bubbles foam up over
// the rim one after another and pop.
const css = `
.la-bath__spout { transform-box: fill-box; transform-origin: center; }
.la-bath__fx-stream { opacity: 0; }
.la-bath__fx-bubble-0, .la-bath__fx-bubble-1, .la-bath__fx-bubble-2 { opacity: 0; transform-box: fill-box; transform-origin: 50% 100%; }
.la-bath:hover .la-bath__spout, .la-bath.la-on .la-bath__spout { animation: la-bath-cough 1.2s ease-in-out both; }
.la-bath:hover .la-bath__fx-stream, .la-bath.la-on .la-bath__fx-stream { animation: la-bath-pour 1.2s linear both; }
.la-bath:hover .la-bath__fx-bubble-0, .la-bath.la-on .la-bath__fx-bubble-0 { animation: la-bath-foam .55s 0.45s both; }
.la-bath:hover .la-bath__fx-bubble-1, .la-bath.la-on .la-bath__fx-bubble-1 { animation: la-bath-foam .55s 0.54s both; }
.la-bath:hover .la-bath__fx-bubble-2, .la-bath.la-on .la-bath__fx-bubble-2 { animation: la-bath-foam .55s 0.62s both; }
@keyframes la-bath-cough {
  0% { transform: none; }
  6% { transform: rotate(-22deg); }
  12% { transform: rotate(14deg); }
  18% { transform: rotate(-10deg); }
  24% { transform: rotate(5deg); }
  30%, 100% { transform: none; }
}
@keyframes la-bath-pour {
  0%, 20% { opacity: 0; stroke-dasharray: .1 .3; stroke-dashoffset: 0; }
  24% { opacity: 1; }
  70% { opacity: 1; }
  78%, 100% { opacity: 0; stroke-dasharray: .1 .3; stroke-dashoffset: -1.6; }
}
@keyframes la-bath-foam {
  0% { opacity: 0; transform: translateY(1.4px) scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { opacity: 1; }
  55% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  80% { opacity: 1; transform: translateY(-.6px) scale(1.12, .92); animation-timing-function: ease-out; }
  100% { opacity: 0; transform: translateY(-1px) scale(1.35); }
}
@media (prefers-reduced-motion: reduce) { .la-bath .la-bath__spout, .la-bath .la-bath__fx-stream, .la-bath .la-bath__fx-bubble-0, .la-bath .la-bath__fx-bubble-1, .la-bath .la-bath__fx-bubble-2 { animation: none !important; } }
`

export function BathIcon({ size = 24, animate, className, ...props }: BathIconProps) {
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
      className={`la-bath${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-bath__spout" d="M10 4 8 6" />
      <path d="M17 19v2" />
      <path d="M2 12h20" />
      <path d="M7 19v2" />
      <path d="M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
      {/* water and bubbles: only exist while the bath runs */}
      <path className="la-bath__fx-stream" pathLength={1} strokeWidth={1.25} d="M10.6 6.8c.9.9 1.3 2.2 1.3 3.8" />
      <circle className="la-bath__fx-bubble-0" strokeWidth={1.25} cx="14.6" cy="9" r="1.3" />
      <circle className="la-bath__fx-bubble-1" strokeWidth={1.25} cx="17.8" cy="8.1" r="1.15" />
      <circle className="la-bath__fx-bubble-2" strokeWidth={1.25} cx="20.3" cy="9.6" r="1" />
    </svg>
  )
}

export default BathIcon
