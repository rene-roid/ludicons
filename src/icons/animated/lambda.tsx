import type { SVGProps } from 'react'

export interface LambdaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is written over in bold, one stroke after the other in the order a hand would write it, stands there
// bold for a beat, and slims back down to its normal weight. The thin line stays whole underneath all the time.
const css = `
.la-lambda .la-lambda__fx-ink1, .la-lambda .la-lambda__fx-ink2 { opacity: 0; }
.la-lambda:hover .la-lambda__fx-ink1, .la-lambda.la-on .la-lambda__fx-ink1 { animation: la-lambda-write1 0.94s both, la-lambda-weight1 0.94s both; }
.la-lambda:hover .la-lambda__fx-ink2, .la-lambda.la-on .la-lambda__fx-ink2 { animation: la-lambda-write2 0.94s both, la-lambda-weight2 0.94s both; }
@keyframes la-lambda-write1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.26% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.999; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  30.85%, 95.74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.76%, 100% { opacity: 0; }
}
@keyframes la-lambda-weight1 {
  0%, 4.26% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.83%, 65.96% { stroke-width: 3.6; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.74%, 100% { stroke-width: 1.7; }
}
@keyframes la-lambda-write2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30.85% { opacity: 1; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  47.87%, 95.74% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.76%, 100% { opacity: 0; }
}
@keyframes la-lambda-weight2 {
  0%, 30.85% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.43%, 65.96% { stroke-width: 3.6; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.74%, 100% { stroke-width: 1.7; }
}
@media (prefers-reduced-motion: reduce) { .la-lambda .la-lambda__fx-ink1, .la-lambda .la-lambda__fx-ink2 { animation: none !important; } }
`

export function LambdaIcon({ size = 24, animate, className, ...props }: LambdaIconProps) {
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
      className={`la-lambda${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M11.38 10 5 20" />
      <path d="M19 18a2 2 0 0 1-2 2c-4.87-.003-5.052-16-10-16a2 2 0 0 0-2 2" />
      <path className="la-lambda__fx-ink1" pathLength={1} d="M19 18a2 2 0 0 1-2 2c-4.87-.003-5.052-16-10-16a2 2 0 0 0-2 2" />
      <path className="la-lambda__fx-ink2" pathLength={1} d="M11.38 10 5 20" />
    </svg>
  )
}

export default LambdaIcon
