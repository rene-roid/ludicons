import type { SVGProps } from 'react'

export interface SprayCanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Street art: the can is given two hard shakes, its cap is pressed and it sprays a fat solid heart on the wall, with the
// wet paint running down in drips; then the heart bursts back into the specks of spray.
const css = `
.la-spray-can .la-spray-can__fx-heart { opacity: 0; transform-box: view-box; transform-origin: 5px 7.6px; }
.la-spray-can .la-spray-can__fx-drip-1, .la-spray-can .la-spray-can__fx-drip-2, .la-spray-can .la-spray-can__fx-speck-1, .la-spray-can .la-spray-can__fx-speck-2, .la-spray-can .la-spray-can__fx-speck-3 { opacity: 0; }
.la-spray-can:hover .la-spray-can__can, .la-spray-can.la-on .la-spray-can__can { animation: la-spray-can-can 1.2s both; }
.la-spray-can:hover .la-spray-can__cap, .la-spray-can.la-on .la-spray-can__cap { animation: la-spray-can-cap 1.2s both; }
.la-spray-can:hover .la-spray-can__dot-1, .la-spray-can.la-on .la-spray-can__dot-1 { animation: la-spray-can-dot-1 1.2s both; }
.la-spray-can:hover .la-spray-can__dot-2, .la-spray-can.la-on .la-spray-can__dot-2 { animation: la-spray-can-dot-2 1.2s both; }
.la-spray-can:hover .la-spray-can__dot-3, .la-spray-can.la-on .la-spray-can__dot-3 { animation: la-spray-can-dot-3 1.2s both; }
.la-spray-can:hover .la-spray-can__dot-4, .la-spray-can.la-on .la-spray-can__dot-4 { animation: la-spray-can-dot-4 1.2s both; }
.la-spray-can:hover .la-spray-can__dot-5, .la-spray-can.la-on .la-spray-can__dot-5 { animation: la-spray-can-dot-5 1.2s both; }
.la-spray-can:hover .la-spray-can__fx-speck-1, .la-spray-can.la-on .la-spray-can__fx-speck-1 { animation: la-spray-can-speck-1 1.2s both; }
.la-spray-can:hover .la-spray-can__fx-speck-2, .la-spray-can.la-on .la-spray-can__fx-speck-2 { animation: la-spray-can-speck-2 1.2s both; }
.la-spray-can:hover .la-spray-can__fx-speck-3, .la-spray-can.la-on .la-spray-can__fx-speck-3 { animation: la-spray-can-speck-3 1.2s both; }
.la-spray-can:hover .la-spray-can__fx-heart, .la-spray-can.la-on .la-spray-can__fx-heart { animation: la-spray-can-heart 1.2s both; }
.la-spray-can:hover .la-spray-can__fx-drip-1, .la-spray-can.la-on .la-spray-can__fx-drip-1 { animation: la-spray-can-drip-1 1.2s both; }
.la-spray-can:hover .la-spray-can__fx-drip-2, .la-spray-can.la-on .la-spray-can__fx-drip-2 { animation: la-spray-can-drip-2 1.2s both; }
@keyframes la-spray-can-can {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  10.4% { transform: translateY(1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  15.8% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21.3% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.8% { transform: none; }
  100% { transform: none; }
}
@keyframes la-spray-can-cap {
  0% { transform: none; }
  25% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.5% { transform: translateY(1.3px); animation-timing-function: steps(1, end); }
  53.3% { transform: translateY(1.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.8% { transform: none; }
  100% { transform: none; }
}
@keyframes la-spray-can-dot-1 {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: none; stroke-width: 0px; animation-timing-function: steps(1, end); }
  79.1% { transform: none; stroke-width: 0px; animation-timing-function: steps(1, end); }
  79.2% { transform: translate(0.6px, -1.44px); stroke-width: 3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95% { transform: none; stroke-width: 2px; }
  100% { transform: none; stroke-width: 2px; }
}
@keyframes la-spray-can-dot-2 {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: none; stroke-width: 0px; animation-timing-function: steps(1, end); }
  79.1% { transform: none; stroke-width: 0px; animation-timing-function: steps(1, end); }
  79.2% { transform: translate(0.6px, 3.36px); stroke-width: 3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95% { transform: none; stroke-width: 2px; }
  100% { transform: none; stroke-width: 2px; }
}
@keyframes la-spray-can-dot-3 {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: none; stroke-width: 0px; animation-timing-function: steps(1, end); }
  79.1% { transform: none; stroke-width: 0px; animation-timing-function: steps(1, end); }
  79.2% { transform: translate(0.6px, 0.96px); stroke-width: 3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95% { transform: none; stroke-width: 2px; }
  100% { transform: none; stroke-width: 2px; }
}
@keyframes la-spray-can-dot-4 {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: none; stroke-width: 0px; animation-timing-function: steps(1, end); }
  79.1% { transform: none; stroke-width: 0px; animation-timing-function: steps(1, end); }
  79.2% { transform: translate(-1.8px, 2.16px); stroke-width: 3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95% { transform: none; stroke-width: 2px; }
  100% { transform: none; stroke-width: 2px; }
}
@keyframes la-spray-can-dot-5 {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: none; stroke-width: 0px; animation-timing-function: steps(1, end); }
  79.1% { transform: none; stroke-width: 0px; animation-timing-function: steps(1, end); }
  79.2% { transform: translate(-1.8px, -0.24px); stroke-width: 3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95% { transform: none; stroke-width: 2px; }
  100% { transform: none; stroke-width: 2px; }
}
@keyframes la-spray-can-speck-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.8% { opacity: 1; transform: translate(-3.5px, -2.5px); animation-timing-function: steps(1, end); }
  36.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  38.3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.7% { opacity: 1; transform: translate(-3.5px, -2.5px); animation-timing-function: steps(1, end); }
  46.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-spray-can-speck-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  29.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.9% { opacity: 1; transform: translate(-3.5px, 2.8px); animation-timing-function: steps(1, end); }
  38.2% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  40.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.8% { opacity: 1; transform: translate(-3.5px, 2.8px); animation-timing-function: steps(1, end); }
  49% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-spray-can-speck-3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  31.7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1; transform: translate(-4px, 0.2px); animation-timing-function: steps(1, end); }
  40.3% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  42.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.8% { opacity: 1; transform: translate(-4px, 0.2px); animation-timing-function: steps(1, end); }
  51.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-spray-can-heart {
  0% { opacity: 0; transform: scale(.15); animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; transform: scale(.15); animation-timing-function: cubic-bezier(.3, .3, .4, 1); }
  53.3% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  74.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.2% { opacity: 1; transform: scale(.5); animation-timing-function: steps(1, end); }
  79.3% { opacity: 0; transform: scale(.5); }
  100% { opacity: 0; transform: scale(.5); }
}
@keyframes la-spray-can-drip-1 {
  0% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  48.3% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  70% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.5% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  77.9% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.1; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.1; }
}
@keyframes la-spray-can-drip-2 {
  0% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  42.5% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  70% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.5% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  77.9% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.1; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-spray-can .la-spray-can__can, .la-spray-can .la-spray-can__cap, .la-spray-can .la-spray-can__dot-1, .la-spray-can .la-spray-can__dot-2, .la-spray-can .la-spray-can__dot-3, .la-spray-can .la-spray-can__dot-4, .la-spray-can .la-spray-can__dot-5, .la-spray-can .la-spray-can__fx-speck-1, .la-spray-can .la-spray-can__fx-speck-2, .la-spray-can .la-spray-can__fx-speck-3, .la-spray-can .la-spray-can__fx-heart, .la-spray-can .la-spray-can__fx-drip-1, .la-spray-can .la-spray-can__fx-drip-2 { animation: none !important; } }
`

export function SprayCanIcon({ size = 24, animate, className, ...props }: SprayCanIconProps) {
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
      className={`la-spray-can${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-spray-can__fx-drip-1" pathLength={1} d="M2.9 9.5V16" />
      <path className="la-spray-can__fx-drip-2" pathLength={1} d="M6.6 10V21" />
      <path className="la-spray-can__fx-heart" fill="currentColor" d="M5 11.6L1.9 8.3A2 2 0 0 1 5 5.6A2 2 0 0 1 8.1 8.3Z" />
      <path className="la-spray-can__fx-speck-1" d="M9.6 6h.01" />
      <path className="la-spray-can__fx-speck-2" d="M9.6 6h.01" />
      <path className="la-spray-can__fx-speck-3" d="M9.6 6h.01" />
      <path className="la-spray-can__dot-1" d="M4 10h.01" />
      <path className="la-spray-can__dot-2" d="M4 2h.01" />
      <path className="la-spray-can__dot-3" d="M4 6h.01" />
      <path className="la-spray-can__dot-4" d="M8 4h.01" />
      <path className="la-spray-can__dot-5" d="M8 8h.01" />
      <g className="la-spray-can__can">
        <g className="la-spray-can__cap">
          <path d="M14 6h-2" />
          <path d="M18 8.172V5a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.172" />
        </g>
        <path d="m12 19 8-3" />
        <path d="m20 11-8 3" />
        <path d="M20 20a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3z" />
      </g>
    </svg>
  )
}

export default SprayCanIcon
