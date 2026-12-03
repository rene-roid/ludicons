import type { SVGProps } from 'react'

export interface BalloonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Let go before it was tied: the balloon swells a hair, then the air rushes out of the neck in two farts
// and it sputters about, shrinking, while the string whips. It hangs limp a beat, then is blown back up in
// three big breaths, the last one stretching it past its size, and it wobbles into shape.
const css = `
.la-balloon .la-balloon__body, .la-balloon .la-balloon__string { transform-box: view-box; transform-origin: 12px 16px; }
.la-balloon .la-balloon__fx-puff { opacity: 0; }
.la-balloon:hover .la-balloon__body, .la-balloon.la-on .la-balloon__body { animation: la-balloon-sputter 1.2s both; }
.la-balloon:hover .la-balloon__string, .la-balloon.la-on .la-balloon__string { animation: la-balloon-whip 1.2s both; }
.la-balloon:hover .la-balloon__fx-puff-1, .la-balloon.la-on .la-balloon__fx-puff-1 { animation: la-balloon-puff-1 1.2s ease-out both; }
.la-balloon:hover .la-balloon__fx-puff-2, .la-balloon.la-on .la-balloon__fx-puff-2 { animation: la-balloon-puff-2 1.2s ease-out both; }
@keyframes la-balloon-sputter {
  0% { transform: none; animation-timing-function: ease-in-out; }
  7% { transform: scale(1.04); animation-timing-function: ease-in; }
  10% { transform: rotate(9deg) scale(.92); animation-timing-function: ease-in-out; }
  13% { transform: rotate(-11deg) scale(.84); animation-timing-function: ease-in-out; }
  16% { transform: rotate(10deg) scale(.77); animation-timing-function: ease-in-out; }
  19% { transform: rotate(-8deg) scale(.71); animation-timing-function: ease-in-out; }
  22% { transform: rotate(6deg) scale(.67); animation-timing-function: ease-in-out; }
  25% { transform: rotate(-3deg) scale(.65); animation-timing-function: ease-out; }
  29%, 36% { transform: rotate(4deg) scale(.64); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43% { transform: scale(.8); animation-timing-function: ease-in-out; }
  48%, 51% { transform: scale(.77); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58% { transform: scale(.93); animation-timing-function: ease-in-out; }
  63%, 66% { transform: scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74% { transform: scale(1.07, 1.04); animation-timing-function: ease-in-out; }
  81% { transform: scale(.97, 1); animation-timing-function: ease-in-out; }
  88% { transform: scale(1.02, .99); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-balloon-whip {
  0%, 7% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: rotate(-8deg); animation-timing-function: ease-in-out; }
  13% { transform: rotate(9deg); animation-timing-function: ease-in-out; }
  16% { transform: rotate(-8deg); animation-timing-function: ease-in-out; }
  19% { transform: rotate(6deg); animation-timing-function: ease-in-out; }
  22% { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  25% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  29%, 100% { transform: none; }
}
@keyframes la-balloon-puff-1 {
  0%, 8% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  10% { opacity: 1; }
  16% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  26%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-balloon-puff-2 {
  0%, 14% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  16% { opacity: 1; }
  22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  33%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-balloon .la-balloon__body, .la-balloon .la-balloon__string, .la-balloon .la-balloon__fx-puff-1, .la-balloon .la-balloon__fx-puff-2 { animation: none !important; } }
`

export function BalloonIcon({ size = 24, animate, className, ...props }: BalloonIconProps) {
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
      className={`la-balloon${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-balloon__string" d="M12 16v1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v1" />
      <g className="la-balloon__body">
        <path d="M18 8c0 4-3.5 8-6 8s-6-4-6-8a6 6 0 0 1 12 0" />
        <path d="M12 6a2 2 0 0 1 2 2" />
      </g>
      <path className="la-balloon__fx-puff la-balloon__fx-puff-1" pathLength={1} strokeWidth={1.5} d="M10.5 17.3c-.6.6-1.5.5-2.1 1.3" />
      <path className="la-balloon__fx-puff la-balloon__fx-puff-2" pathLength={1} strokeWidth={1.5} d="M10.6 19.4c-.6.5-1.4.3-2 1.1" />
    </svg>
  )
}

export default BalloonIcon
