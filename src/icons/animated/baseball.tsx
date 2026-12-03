import type { SVGProps } from 'react'

export interface BaseballIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing catch: the ball is wound back and lobbed off to the pitcher, shrinking into the distance in a lazy
// arc; the pitcher winds up and fires it straight back, spinning hard on its seams, and it smacks into your mitt,
// recoils and settles.
const css = `
.la-baseball__ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-baseball:hover .la-baseball__ball, .la-baseball.la-on .la-baseball__ball { animation: la-baseball-catch 1.15s both; }
@keyframes la-baseball-catch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  9% { transform: scale(1.05) rotate(-10deg); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  20% { transform: translate(1.6px, -3.4px) scale(.68) rotate(40deg); animation-timing-function: ease-out; }
  34% { transform: translate(2.8px, -3px) scale(.48) rotate(70deg); animation-timing-function: ease-in-out; }
  44% { transform: translate(3.4px, -3.6px) scale(.44) rotate(40deg); animation-timing-function: cubic-bezier(.55, 0, .9, .5); }
  60% { transform: scale(1.08) rotate(-330deg); animation-timing-function: ease-out; }
  66% { transform: scale(.9) rotate(-352deg); animation-timing-function: ease-in-out; }
  76% { transform: scale(1.04) rotate(-363deg); animation-timing-function: ease-in-out; }
  86% { transform: scale(.99) rotate(-359deg); animation-timing-function: ease-in-out; }
  95% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-baseball .la-baseball__ball { animation: none !important; } }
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
    </svg>
  )
}

export default BaseballIcon
