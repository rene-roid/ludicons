import type { SVGProps } from 'react'

export interface BaseballIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing catch: the ball is wound back and lobbed off to the pitcher, shrinking into the distance in a lazy
// arc; the pitcher winds up and fires it straight back, spinning hard on its seams, and it smacks into your mitt
// with a burst of impact lines,
// recoils and settles.
const css = `
.la-baseball__ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-baseball:hover .la-baseball__ball, .la-baseball.la-on .la-baseball__ball { animation: la-baseball-catch 1.15s both; }
.la-baseball:hover .la-baseball__fx-smack-0, .la-baseball.la-on .la-baseball__fx-smack-0 { animation: la-baseball-smack 1.15s both; }
.la-baseball:hover .la-baseball__fx-smack-1, .la-baseball.la-on .la-baseball__fx-smack-1 { animation: la-baseball-smack 1.15s both; }
.la-baseball:hover .la-baseball__fx-smack-2, .la-baseball.la-on .la-baseball__fx-smack-2 { animation: la-baseball-smack 1.15s both; }
.la-baseball:hover .la-baseball__fx-smack-3, .la-baseball.la-on .la-baseball__fx-smack-3 { animation: la-baseball-smack 1.15s both; }
.la-baseball__fx-smack-0, .la-baseball__fx-smack-1, .la-baseball__fx-smack-2, .la-baseball__fx-smack-3 { opacity: 0; }
@keyframes la-baseball-catch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  9% { transform: scale(1.05) rotate(-10deg); animation-timing-function: cubic-bezier(.3, .7, .5, 1); }
  22% { transform: translate(1.6px, -4px) scale(.66) rotate(40deg); animation-timing-function: ease-out; }
  36% { transform: translate(5px, -5px) scale(.44) rotate(80deg); animation-timing-function: ease-in-out; }
  44% { transform: translate(5.4px, -5.4px) scale(.42) rotate(60deg); animation-timing-function: cubic-bezier(.55, 0, .9, .5); }
  56% { transform: translate(2.6px, -1.6px) scale(.74) rotate(-200deg); animation-timing-function: cubic-bezier(.4, 0, .9, .6); }
  62% { transform: scale(1.08) rotate(-330deg); animation-timing-function: ease-out; }
  68% { transform: scale(.88) rotate(-352deg); animation-timing-function: ease-in-out; }
  77% { transform: scale(1.04) rotate(-363deg); animation-timing-function: ease-in-out; }
  87% { transform: scale(.99) rotate(-359deg); animation-timing-function: ease-in-out; }
  95% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@keyframes la-baseball-smack {
  0%, 61% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: ease-out; }
  63% { opacity: 1; }
  70% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  80%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-baseball .la-baseball__ball, .la-baseball .la-baseball__fx-smack-0, .la-baseball .la-baseball__fx-smack-1, .la-baseball .la-baseball__fx-smack-2, .la-baseball .la-baseball__fx-smack-3 { animation: none !important; } }
`

export function BaseballIcon({ size = 24, animate, className, ...props }: BaseballIconProps) {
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
      className={`la-baseball${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-baseball__ball">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12A10 10 0 0 0 12 2" />
        <path d="M22 12a10 10 0 0 0-10 10" />
        <path d="m11.5 8.5-2-2" />
        <path d="m14.5 17.5-2-2" />
        <path d="m17.5 14.5-2-2" />
        <path d="m8.5 11.5-2-2" />
      </g>
      {/* smack lines as it lands in the mitt */}
      <path className="la-baseball__fx-smack-0" pathLength={1} strokeWidth={1.5} d="M3.3 3.3 1.8 1.8" />
      <path className="la-baseball__fx-smack-1" pathLength={1} strokeWidth={1.5} d="M20.7 3.3l1.5-1.5" />
      <path className="la-baseball__fx-smack-2" pathLength={1} strokeWidth={1.5} d="M3.3 20.7l-1.5 1.5" />
      <path className="la-baseball__fx-smack-3" pathLength={1} strokeWidth={1.5} d="M20.7 20.7l1.5 1.5" />
    </svg>
  )
}

export default BaseballIcon
