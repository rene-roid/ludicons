import { useId, type SVGProps } from 'react'

export interface ThumbsDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not helpful: the thumb folds up onto the fist, then is jabbed down hard, and with it ink runs down through
// the whole hand to the tip of the thumb: voted. It holds, then the ink runs out the same way.
const css = `
.la-thumbs-down .la-thumbs-down__hand { transform-box: view-box; transform-origin: 12px 8px; }
.la-thumbs-down .la-thumbs-down__fx-thumb { opacity: 0; transform-box: view-box; transform-origin: 16px 14px; }
.la-thumbs-down .la-thumbs-down__fx-fist, .la-thumbs-down .la-thumbs-down__fx-solid { opacity: 0; }
.la-thumbs-down:hover .la-thumbs-down__hand, .la-thumbs-down.la-on .la-thumbs-down__hand { animation: la-thumbs-down-hand 1s both; }
.la-thumbs-down:hover .la-thumbs-down__real, .la-thumbs-down.la-on .la-thumbs-down__real { animation: la-thumbs-down-real 1s both; }
.la-thumbs-down:hover .la-thumbs-down__cuff, .la-thumbs-down.la-on .la-thumbs-down__cuff { animation: la-thumbs-down-cuff 1s both; }
.la-thumbs-down:hover .la-thumbs-down__fx-fist, .la-thumbs-down.la-on .la-thumbs-down__fx-fist { animation: la-thumbs-down-fist 1s both; }
.la-thumbs-down:hover .la-thumbs-down__fx-thumb, .la-thumbs-down.la-on .la-thumbs-down__fx-thumb { animation: la-thumbs-down-thumb 1s both; }
.la-thumbs-down:hover .la-thumbs-down__fx-solid, .la-thumbs-down.la-on .la-thumbs-down__fx-solid { animation: la-thumbs-down-solid 1s both; }
.la-thumbs-down:hover .la-thumbs-down__level, .la-thumbs-down.la-on .la-thumbs-down__level { animation: la-thumbs-down-level 1s both; }
@keyframes la-thumbs-down-hand {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 28% { transform: translateY(-.8px) rotate(3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35%, 66% { transform: translateY(.4px) rotate(-3deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-thumbs-down-real {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3% { opacity: 0; animation-timing-function: steps(1, end); }
  35%, 100% { opacity: 1; }
}
@keyframes la-thumbs-down-cuff {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  37% { opacity: 0; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 1; }
}
@keyframes la-thumbs-down-fist {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; animation-timing-function: steps(1, end); }
  35%, 100% { opacity: 0; }
}
@keyframes la-thumbs-down-thumb {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 28.5% { opacity: 1; transform: rotate(33deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  35%, 100% { opacity: 0; transform: none; }
}
@keyframes la-thumbs-down-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29% { opacity: 1; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; }
}
@keyframes la-thumbs-down-level {
  0% { transform: translateY(-24px); animation-timing-function: linear; }
  30% { transform: translateY(-24px); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  43%, 66% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-thumbs-down .la-thumbs-down__hand, .la-thumbs-down .la-thumbs-down__real, .la-thumbs-down .la-thumbs-down__cuff, .la-thumbs-down .la-thumbs-down__fx-fist, .la-thumbs-down .la-thumbs-down__fx-thumb, .la-thumbs-down .la-thumbs-down__fx-solid, .la-thumbs-down .la-thumbs-down__level { animation: none !important; } }
`

export function ThumbsDownIcon({ size = 24, animate, className, ...props }: ThumbsDownIconProps) {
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
      className={`la-thumbs-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-thumbs-down-fold-${uid}`}>
          <path d="M-2 14h28v12H-2z" />
        </clipPath>
        <clipPath id={`la-thumbs-down-run-${uid}`}>
          <path className="la-thumbs-down__level" d="M0 0h24v24H0z" />
        </clipPath>
        <mask id={`la-thumbs-down-gap-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth={1.6} strokeLinecap="butt" d="M17 16V0" />
        </mask>
      </defs>
      <g className="la-thumbs-down__hand">
        <path className="la-thumbs-down__real" d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88" />
        <path className="la-thumbs-down__cuff" d="M17 14V2" />
        <path className="la-thumbs-down__fx-fist" d="M17.24 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2z" />
        <g clipPath={`url(#la-thumbs-down-fold-${uid})`}>
          <path className="la-thumbs-down__fx-thumb" d="M17.24 14a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88L10 14" />
        </g>
        <g clipPath={`url(#la-thumbs-down-run-${uid})`}>
          <path className="la-thumbs-down__fx-solid" mask={`url(#la-thumbs-down-gap-${uid})`} fill="currentColor" d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88" />
        </g>
      </g>
    </svg>
  )
}

export default ThumbsDownIcon
