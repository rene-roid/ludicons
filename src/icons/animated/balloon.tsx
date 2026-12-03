import type { SVGProps } from 'react'

export interface BalloonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Caught by a gust: a puff of wind streaks in from the left, the balloon dips into it, then is blown over
// on its string (pivoting where the string is held), swings back past upright and bobs to rest. The balloon
// lags behind its string, tilting about the knot, so it reads as light and floaty.
const css = `
.la-balloon .la-balloon__whole { transform-box: view-box; transform-origin: 17px 22px; }
.la-balloon .la-balloon__body { transform-box: view-box; transform-origin: 12px 16px; }
.la-balloon .la-balloon__fx-gust-1, .la-balloon .la-balloon__fx-gust-2 { opacity: 0; }
.la-balloon:hover .la-balloon__whole, .la-balloon.la-on .la-balloon__whole { animation: la-balloon-sway 1.2s both; }
.la-balloon:hover .la-balloon__body, .la-balloon.la-on .la-balloon__body { animation: la-balloon-lag 1.2s both; }
.la-balloon:hover .la-balloon__fx-gust-1, .la-balloon.la-on .la-balloon__fx-gust-1 { animation: la-balloon-gust-1 1.2s ease-out both; }
.la-balloon:hover .la-balloon__fx-gust-2, .la-balloon.la-on .la-balloon__fx-gust-2 { animation: la-balloon-gust-2 1.2s ease-out both; }
@keyframes la-balloon-sway {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.3, .7, .4, 1); }
  28% { transform: rotate(13deg); animation-timing-function: ease-in-out; }
  46% { transform: rotate(-9deg); animation-timing-function: ease-in-out; }
  62% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  76% { transform: rotate(-2.5deg); animation-timing-function: ease-in-out; }
  88% { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-balloon-lag {
  0%, 12% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: rotate(-9deg); animation-timing-function: ease-in-out; }
  36% { transform: rotate(8deg); animation-timing-function: ease-in-out; }
  52% { transform: rotate(-6deg); animation-timing-function: ease-in-out; }
  68% { transform: rotate(3deg); animation-timing-function: ease-in-out; }
  82% { transform: rotate(-1deg); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-balloon-gust-1 {
  0%, 4% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; transform: none; }
  7% { opacity: 1; }
  16% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translateX(.6px); }
  28%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; transform: translateX(1.4px); }
}
@keyframes la-balloon-gust-2 {
  0%, 8% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; transform: none; }
  11% { opacity: 1; }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translateX(.6px); }
  32%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; transform: translateX(1.4px); }
}
@media (prefers-reduced-motion: reduce) { .la-balloon .la-balloon__whole, .la-balloon .la-balloon__body, .la-balloon .la-balloon__fx-gust-1, .la-balloon .la-balloon__fx-gust-2 { animation: none !important; } }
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
      <g className="la-balloon__whole">
        <path d="M12 16v1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v1" />
        <g className="la-balloon__body">
          <path d="M18 8c0 4-3.5 8-6 8s-6-4-6-8a6 6 0 0 1 12 0" />
          <path d="M12 6a2 2 0 0 1 2 2" />
        </g>
      </g>
      <path className="la-balloon__fx-gust-1" pathLength={1} strokeWidth={1.5} d="M1.2 11.5h2.3c.8 0 1.2-.5 1.2-1.1" />
      <path className="la-balloon__fx-gust-2" pathLength={1} strokeWidth={1.5} d="M1.2 15h2.6" />
    </svg>
  )
}

export default BalloonIcon
