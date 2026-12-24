import { type SVGProps, useId } from 'react'

export interface LetterYIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Y is for yummy: the Y opens wide into a cocktail glass with a rim and a foot, the drink is poured in to the brim
// and an olive on a stick drops in; then it is drunk to the bottom and the glass is a Y again.
const css = `
.la-letter-y { overflow: visible; }
.la-letter-y .la-letter-y__fx-foot { transform-box: view-box; transform-origin: 12px 21px; }
.la-letter-y .la-letter-y__fx-foot { opacity: 0; }
.la-letter-y .la-letter-y__fx-drink { opacity: 0; }
.la-letter-y .la-letter-y__fx-olive { opacity: 0; }
.la-letter-y:hover .la-letter-y__arms, .la-letter-y.la-on .la-letter-y__arms { animation: la-letter-y-glass 1.25s both; }
.la-letter-y:hover .la-letter-y__stem, .la-letter-y.la-on .la-letter-y__stem { animation: la-letter-y-stem 1.25s both; }
.la-letter-y:hover .la-letter-y__fx-foot, .la-letter-y.la-on .la-letter-y__fx-foot { animation: la-letter-y-foot 1.25s both; }
.la-letter-y:hover .la-letter-y__level, .la-letter-y.la-on .la-letter-y__level { animation: la-letter-y-pour 1.25s both; }
.la-letter-y:hover .la-letter-y__fx-drink, .la-letter-y.la-on .la-letter-y__fx-drink { animation: la-letter-y-drink-show 1.25s both; }
.la-letter-y:hover .la-letter-y__fx-olive, .la-letter-y.la-on .la-letter-y__fx-olive { animation: la-letter-y-olive 1.25s both; }
@keyframes la-letter-y-glass {
  0% { d: path("m6 4 6 8 6-8"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { d: path("m2.8 5 9.2 9 9.2-9"); animation-timing-function: linear; }
  80.8% { d: path("m2.8 5 9.2 9 9.2-9"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.6%, 100% { d: path("m6 4 6 8 6-8"); }
}
@keyframes la-letter-y-stem {
  0% { d: path("M12 12v8"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { d: path("M12 14v7"); animation-timing-function: linear; }
  80.8% { d: path("M12 14v7"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.6%, 100% { d: path("M12 12v8"); }
}
@keyframes la-letter-y-foot {
  0% { opacity: 0; transform: scaleX(0.1); animation-timing-function: steps(1, end); }
  8.8% { opacity: 1; transform: scaleX(0.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2% { opacity: 1; transform: scaleX(1); animation-timing-function: linear; }
  78.4% { opacity: 1; transform: scaleX(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.4% { opacity: 1; transform: scaleX(0.1); animation-timing-function: steps(1, end); }
  86.48%, 100% { opacity: 0; transform: scaleX(0.1); }
}
@keyframes la-letter-y-pour {
  0% { transform: translate(0px, 9.5px); animation-timing-function: linear; }
  18.4% { transform: translate(0px, 9.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.4% { transform: none; animation-timing-function: linear; }
  64% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: translate(0px, 9.5px); animation-timing-function: steps(1, end); }
  83.2%, 100% { transform: none; }
}
@keyframes la-letter-y-drink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-letter-y-olive {
  0% { opacity: 0; transform: translate(5px, -10px); animation-timing-function: steps(1, end); }
  33.6% { opacity: 1; transform: translate(5px, -10px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.8% { opacity: 1; transform: none; animation-timing-function: linear; }
  64.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.6% { opacity: 1; transform: translate(5px, -10px); animation-timing-function: steps(1, end); }
  73.68%, 100% { opacity: 0; transform: translate(5px, -10px); }
}
@media (prefers-reduced-motion: reduce) { .la-letter-y .la-letter-y__arms, .la-letter-y .la-letter-y__stem, .la-letter-y .la-letter-y__fx-foot, .la-letter-y .la-letter-y__level, .la-letter-y .la-letter-y__fx-drink, .la-letter-y .la-letter-y__fx-olive { animation: none !important; } }
`

export function LetterYIcon({ size = 24, animate, className, ...props }: LetterYIconProps) {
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
      className={`la-letter-y${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-letter-y-bowl-${uid}`}>
          <path d="M2.8 5h18.4L12 14z" />
        </clipPath>
        <mask id={`la-letter-y-olive-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g className="la-letter-y__fx-olive">
            <circle cx="11.6" cy="8.6" r="2.2" fill="#000" stroke="none" />
            <path stroke="#000" strokeWidth={1.5} d="M11.6 8.6 18.5 1.7" />
          </g>
        </mask>
      </defs>
      <path className="la-letter-y__stem" d="M12 12v8" />
      <path className="la-letter-y__arms" d="m6 4 6 8 6-8" />
      <path className="la-letter-y__fx-foot" d="M7.5 21h9" />
      <path className="la-letter-y__fx-olive" strokeWidth={1.5} d="M15.7 4.5 18.5 1.7" />
      <g clipPath={`url(#la-letter-y-bowl-${uid})`}>
        <g mask={`url(#la-letter-y-olive-${uid})`}>
          <g className="la-letter-y__level">
            <path className="la-letter-y__fx-drink" fill="currentColor" stroke="none" d="M0 5h24v12H0z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LetterYIcon
