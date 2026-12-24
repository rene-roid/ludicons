import { type SVGProps, useId } from 'react'

export interface LetterYPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Y is for yummy: the Y opens wide into a cocktail glass with a rim and a foot, the drink is poured in to the brim
// and an olive on a stick drops in; then it is drunk to the bottom and the glass is a Y again.
const css = `
.la-letter-y-playful { overflow: visible; }
.la-letter-y-playful .la-letter-y-playful__fx-foot { transform-box: view-box; transform-origin: 12px 21px; }
.la-letter-y-playful .la-letter-y-playful__fx-foot { opacity: 0; }
.la-letter-y-playful .la-letter-y-playful__fx-drink { opacity: 0; }
.la-letter-y-playful .la-letter-y-playful__fx-olive { opacity: 0; }
.la-letter-y-playful .la-letter-y-playful__fx-glass { opacity: 0; }
.la-letter-y-playful .la-letter-y-playful__fx-glass-l, .la-letter-y-playful .la-letter-y-playful__fx-glass-r { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-y-playful:hover .la-letter-y-playful__fx-foot, .la-letter-y-playful.la-on .la-letter-y-playful__fx-foot { animation: la-letter-y-playful-foot 1.25s both; }
.la-letter-y-playful:hover .la-letter-y-playful__level, .la-letter-y-playful.la-on .la-letter-y-playful__level { animation: la-letter-y-playful-pour 1.25s both; }
.la-letter-y-playful:hover .la-letter-y-playful__fx-drink, .la-letter-y-playful.la-on .la-letter-y-playful__fx-drink { animation: la-letter-y-playful-drink-show 1.25s both; }
.la-letter-y-playful:hover .la-letter-y-playful__fx-olive, .la-letter-y-playful.la-on .la-letter-y-playful__fx-olive { animation: la-letter-y-playful-olive 1.25s both; }
.la-letter-y-playful:hover .la-letter-y-playful__arms, .la-letter-y-playful.la-on .la-letter-y-playful__arms { animation: la-letter-y-playful-arms 1.25s steps(1, end) both; }
.la-letter-y-playful:hover .la-letter-y-playful__fx-glass, .la-letter-y-playful.la-on .la-letter-y-playful__fx-glass { animation: la-letter-y-playful-glass 1.25s steps(1, end) both; }
.la-letter-y-playful:hover .la-letter-y-playful__stem, .la-letter-y-playful.la-on .la-letter-y-playful__stem { animation: la-letter-y-playful-stem 1.25s both; }
.la-letter-y-playful:hover .la-letter-y-playful__fx-glass-l, .la-letter-y-playful.la-on .la-letter-y-playful__fx-glass-l { animation: la-letter-y-playful-left 1.25s both; }
.la-letter-y-playful:hover .la-letter-y-playful__fx-glass-r, .la-letter-y-playful.la-on .la-letter-y-playful__fx-glass-r { animation: la-letter-y-playful-right 1.25s both; }
@keyframes la-letter-y-playful-foot {
  0% { opacity: 0; transform: scaleX(0.1); animation-timing-function: steps(1, end); }
  8.8% { opacity: 1; transform: scaleX(0.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2% { opacity: 1; transform: scaleX(1); animation-timing-function: linear; }
  78.4% { opacity: 1; transform: scaleX(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.4% { opacity: 1; transform: scaleX(0.1); animation-timing-function: steps(1, end); }
  86.48%, 100% { opacity: 0; transform: scaleX(0.1); }
}
@keyframes la-letter-y-playful-pour {
  0% { transform: translate(0px, 9.5px); animation-timing-function: linear; }
  18.4% { transform: translate(0px, 9.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.4% { transform: none; animation-timing-function: linear; }
  64% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: translate(0px, 9.5px); animation-timing-function: steps(1, end); }
  83.2%, 100% { transform: none; }
}
@keyframes la-letter-y-playful-drink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-letter-y-playful-olive {
  0% { opacity: 0; transform: translate(5px, -10px); animation-timing-function: steps(1, end); }
  33.6% { opacity: 1; transform: translate(5px, -10px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.8% { opacity: 1; transform: none; animation-timing-function: linear; }
  64.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.6% { opacity: 1; transform: translate(5px, -10px); animation-timing-function: steps(1, end); }
  73.68%, 100% { opacity: 0; transform: translate(5px, -10px); }
}
@keyframes la-letter-y-playful-arms {
  0% { opacity: 1; }
  .8% { opacity: 0; }
  97.6%, 100% { opacity: 1; }
}
@keyframes la-letter-y-playful-glass {
  0% { opacity: 0; }
  .8% { opacity: 1; }
  97.6%, 100% { opacity: 0; }
}
@keyframes la-letter-y-playful-stem {
  0% { transform: none; stroke-dasharray: 8.1 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 80.8% { transform: translateY(2px); stroke-dasharray: 7 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.6%, 100% { transform: none; stroke-dasharray: 8.1 20; }
}
@keyframes la-letter-y-playful-left {
  0% { transform: none; stroke-dasharray: 10 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 80.8% { transform: translateY(2px) rotate(-8.8deg); stroke-dasharray: 12.87 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.6%, 100% { transform: none; stroke-dasharray: 10 30; }
}
@keyframes la-letter-y-playful-right {
  0% { transform: none; stroke-dasharray: 10 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 80.8% { transform: translateY(2px) rotate(8.8deg); stroke-dasharray: 12.87 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.6%, 100% { transform: none; stroke-dasharray: 10 30; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-y-playful .la-letter-y-playful__fx-foot, .la-letter-y-playful .la-letter-y-playful__level, .la-letter-y-playful .la-letter-y-playful__fx-drink, .la-letter-y-playful .la-letter-y-playful__fx-olive, .la-letter-y-playful .la-letter-y-playful__arms, .la-letter-y-playful .la-letter-y-playful__fx-glass, .la-letter-y-playful .la-letter-y-playful__stem, .la-letter-y-playful .la-letter-y-playful__fx-glass-l, .la-letter-y-playful .la-letter-y-playful__fx-glass-r { animation: none !important; } }
`

export function LetterYPlayfulIcon({ size = 24, animate, className, ...props }: LetterYPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-letter-y-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-letter-y-playful-bowl-${uid}`}>
          <path d="M2.8 5h18.4L12 14z" />
        </clipPath>
        <mask id={`la-letter-y-playful-olive-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g className="la-letter-y-playful__fx-olive">
            <circle cx="11.6" cy="8.6" r="2.2" fill="#000" stroke="none" />
            <path stroke="#000" strokeWidth={1.5} d="M11.6 8.6 18.5 1.7" />
          </g>
        </mask>
      </defs>
      <path className="la-letter-y-playful__stem" d="M12 12v8" />
      <path className="la-letter-y-playful__arms" d="m6 4 6 8 6-8" />
      <g className="la-letter-y-playful__fx-glass">
        <path className="la-letter-y-playful__fx-glass-l" d="M12 12 3 0" />
        <path className="la-letter-y-playful__fx-glass-r" d="m12 12 9-12" />
      </g>
      <path className="la-letter-y-playful__fx-foot" d="M7.5 21h9" />
      <path className="la-letter-y-playful__fx-olive" strokeWidth={1.5} d="M15.7 4.5 18.5 1.7" />
      <g clipPath={`url(#la-letter-y-playful-bowl-${uid})`}>
        <g mask={`url(#la-letter-y-playful-olive-${uid})`}>
          <g className="la-letter-y-playful__level">
            <path className="la-letter-y-playful__fx-drink" fill="currentColor" stroke="none" d="M0 5h24v12H0z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LetterYPlayfulIcon
