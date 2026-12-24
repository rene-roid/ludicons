import { type SVGProps } from 'react'

export interface LambdaPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A lambda is an arrow function: its short leg falls flat and splits in two to make the = while the long stroke runs on into the
// head of the arrow, so for a beat it reads =>, then it all folds back into the lambda.
const css = `
.la-lambda-playful__leg, .la-lambda-playful__fx-leg { transform-box: view-box; transform-origin: 8.19px 15px; }
.la-lambda-playful__fx-leg, .la-lambda-playful__fx-head { opacity: 0; }
.la-lambda-playful:hover .la-lambda-playful__leg, .la-lambda-playful.la-on .la-lambda-playful__leg { animation: la-lambda-playful-flat 1.2s both; }
.la-lambda-playful:hover .la-lambda-playful__fx-leg, .la-lambda-playful.la-on .la-lambda-playful__fx-leg { animation: la-lambda-playful-split 1.2s both; }
.la-lambda-playful:hover .la-lambda-playful__body, .la-lambda-playful.la-on .la-lambda-playful__body { animation: la-lambda-playful-run 1.2s both; }
.la-lambda-playful:hover .la-lambda-playful__fx-head, .la-lambda-playful.la-on .la-lambda-playful__fx-head { animation: la-lambda-playful-head 1.2s both; }
@keyframes la-lambda-playful-flat {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  34%, 60% { transform: rotate(57.46deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-lambda-playful-split {
  0%, 5.9% { opacity: 0; transform: translateY(0) rotate(0); animation-timing-function: steps(1, start); }
  6% { opacity: 1; transform: translateY(0) rotate(0); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  34%, 60% { opacity: 1; transform: translateY(-6px) rotate(57.46deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  92% { opacity: 1; transform: translateY(0) rotate(0); animation-timing-function: steps(1, start); }
  92.1%, 100% { opacity: 0; transform: translateY(0) rotate(0); }
}
@keyframes la-lambda-playful-run {
  0%, 4% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  24% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  24.1%, 70% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .97; animation-timing-function: steps(1, start); }
  70.1% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.3, .2, .2, 1); }
  94%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-lambda-playful-head {
  0%, 21% { opacity: 0; stroke-dasharray: .05 2; animation-timing-function: steps(1, start); }
  21.1% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: cubic-bezier(.2, .5, .3, 1); }
  38%, 60% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  72% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: steps(1, start); }
  72.1%, 100% { opacity: 0; stroke-dasharray: .05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-lambda-playful .la-lambda-playful__leg, .la-lambda-playful .la-lambda-playful__fx-leg, .la-lambda-playful .la-lambda-playful__body, .la-lambda-playful .la-lambda-playful__fx-head { animation: none !important; } }
`

export function LambdaPlayfulIcon({ size = 24, animate, className, ...props }: LambdaPlayfulIconProps) {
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
      className={`la-lambda-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-lambda-playful__leg" d="M11.38 10 5 20" />
      <path className="la-lambda-playful__fx-leg" d="M11.38 10 5 20" />
      <path className="la-lambda-playful__body" pathLength={1} d="M19 18a2 2 0 0 1-2 2c-4.87-.003-5.052-16-10-16a2 2 0 0 0-2 2" />
      <path className="la-lambda-playful__fx-head" pathLength={1} d="m15.5 18 6-6-6-6" />
    </svg>
  )
}

export default LambdaPlayfulIcon
