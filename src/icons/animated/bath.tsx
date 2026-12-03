import type { SVGProps } from 'react'

export interface BathIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Running a bath: the tap coughs and splutters, then pours a stream of drops into the tub, which settles
// under the weight of the water, and big bubbles foam up over the rim one after another, swell and pop.
const css = `
.la-bath__tub { transform-box: view-box; transform-origin: 12px 21px; }
.la-bath__spout { transform-box: fill-box; transform-origin: center; }
.la-bath__fx-stream { opacity: 0; }
.la-bath__fx-bubble-0, .la-bath__fx-bubble-1, .la-bath__fx-bubble-2 { opacity: 0; transform-box: fill-box; transform-origin: 50% 100%; }
.la-bath:hover .la-bath__tub, .la-bath.la-on .la-bath__tub { animation: la-bath-fill 1.15s ease-in-out both; }
.la-bath:hover .la-bath__spout, .la-bath.la-on .la-bath__spout { animation: la-bath-cough 1.15s ease-in-out both; }
.la-bath:hover .la-bath__fx-stream, .la-bath.la-on .la-bath__fx-stream { animation: la-bath-pour 1.15s linear both; }
.la-bath:hover .la-bath__fx-bubble-0, .la-bath.la-on .la-bath__fx-bubble-0 { animation: la-bath-foam .6s 0.3s both; }
.la-bath:hover .la-bath__fx-bubble-1, .la-bath.la-on .la-bath__fx-bubble-1 { animation: la-bath-foam .6s 0.4s both; }
.la-bath:hover .la-bath__fx-bubble-2, .la-bath.la-on .la-bath__fx-bubble-2 { animation: la-bath-foam .6s 0.5s both; }
@keyframes la-bath-fill {
  0%, 18% { transform: none; }
  25% { transform: scale(1.015, .95); }
  33% { transform: scale(.995, 1.02); }
  41% { transform: scale(1.01, .97); }
  50% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bath-cough {
  0% { transform: none; }
  4% { transform: rotate(-30deg); }
  9% { transform: rotate(20deg); }
  14% { transform: rotate(-14deg); }
  19% { transform: rotate(6deg); }
  24%, 100% { transform: none; }
}
@keyframes la-bath-pour {
  0%, 9% { opacity: 0; stroke-dasharray: .1 .3; stroke-dashoffset: 0; }
  12% { opacity: 1; }
  62% { opacity: 1; }
  70%, 100% { opacity: 0; stroke-dasharray: .1 .3; stroke-dashoffset: -1.6; }
}
@keyframes la-bath-foam {
  0% { opacity: 0; transform: translateY(2.4px) scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8% { opacity: 1; }
  38% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  58% { opacity: 1; transform: translateY(-.8px) scale(1.08, .94); animation-timing-function: ease-in-out; }
  76% { opacity: 1; transform: translateY(-1.2px); animation-timing-function: ease-in; }
  86% { opacity: 1; transform: translateY(-1.2px) scale(1.35); animation-timing-function: steps(1, end); }
  87%, 100% { opacity: 0; transform: translateY(-1.2px) scale(1.35); }
}
@media (prefers-reduced-motion: reduce) { .la-bath .la-bath__tub, .la-bath .la-bath__spout, .la-bath .la-bath__fx-stream, .la-bath .la-bath__fx-bubble-0, .la-bath .la-bath__fx-bubble-1, .la-bath .la-bath__fx-bubble-2 { animation: none !important; } }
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
      <g className="la-bath__tub">
        <path className="la-bath__spout" d="M10 4 8 6" />
        <path d="M17 19v2" />
        <path d="M2 12h20" />
        <path d="M7 19v2" />
        <path d="M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
      </g>
      {/* water and bubbles: only exist while the bath runs */}
      <path className="la-bath__fx-stream" pathLength={1} strokeWidth={1.25} d="M10.6 6.8c.9.9 1.3 2.2 1.3 3.8" />
      <circle className="la-bath__fx-bubble-0" strokeWidth={1.25} cx="14.8" cy="8.1" r="1.7" />
      <circle className="la-bath__fx-bubble-1" strokeWidth={1.25} cx="18.5" cy="6.4" r="1.4" />
      <circle className="la-bath__fx-bubble-2" strokeWidth={1.25} cx="20.6" cy="9.2" r="1.1" />
    </svg>
  )
}

export default BathIcon
