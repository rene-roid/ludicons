import { type SVGProps, useId } from 'react'

export interface ThumbsUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Helpful: the thumb folds down onto the fist, then is thrust up hard, and with it ink runs up through the
// whole hand to the tip of the thumb: liked. It holds, then the ink runs out the same way.
const css = `
.la-thumbs-up .la-thumbs-up__fx-fist, .la-thumbs-up .la-thumbs-up__fx-thumb, .la-thumbs-up .la-thumbs-up__fx-solid { opacity: 0; }
.la-thumbs-up .la-thumbs-up__hand { transform-box: view-box; transform-origin: 12px 16px; }
.la-thumbs-up .la-thumbs-up__fx-thumb { opacity: 0; transform-box: view-box; transform-origin: 8px 10px; }
.la-thumbs-up:hover .la-thumbs-up__hand, .la-thumbs-up.la-on .la-thumbs-up__hand { animation: la-thumbs-up-hand 1s both; }
.la-thumbs-up:hover .la-thumbs-up__real, .la-thumbs-up.la-on .la-thumbs-up__real { animation: la-thumbs-up-real 1s both; }
.la-thumbs-up:hover .la-thumbs-up__cuff, .la-thumbs-up.la-on .la-thumbs-up__cuff { animation: la-thumbs-up-cuff 1s both; }
.la-thumbs-up:hover .la-thumbs-up__fx-fist, .la-thumbs-up.la-on .la-thumbs-up__fx-fist { animation: la-thumbs-up-fist 1s both; }
.la-thumbs-up:hover .la-thumbs-up__fx-thumb, .la-thumbs-up.la-on .la-thumbs-up__fx-thumb { animation: la-thumbs-up-thumb 1s both; }
.la-thumbs-up:hover .la-thumbs-up__fx-solid, .la-thumbs-up.la-on .la-thumbs-up__fx-solid { animation: la-thumbs-up-solid 1s both; }
.la-thumbs-up:hover .la-thumbs-up__level, .la-thumbs-up.la-on .la-thumbs-up__level { animation: la-thumbs-up-level 1s both; }
@keyframes la-thumbs-up-hand {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 28% { transform: translateY(.8px) rotate(3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35%, 66% { transform: translateY(-.4px) rotate(-3deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-thumbs-up-real {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3% { opacity: 0; animation-timing-function: steps(1, end); }
  35%, 100% { opacity: 1; }
}
@keyframes la-thumbs-up-cuff {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  37% { opacity: 0; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 1; }
}
@keyframes la-thumbs-up-fist {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; animation-timing-function: steps(1, end); }
  35%, 100% { opacity: 0; }
}
@keyframes la-thumbs-up-thumb {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 28.5% { opacity: 1; transform: rotate(33deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  35%, 100% { opacity: 0; transform: none; }
}
@keyframes la-thumbs-up-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29% { opacity: 1; animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; }
}
@keyframes la-thumbs-up-level {
  0% { transform: translate(0px, 24px); animation-timing-function: linear; }
  30% { transform: translate(0px, 24px); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  43%, 66% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: translate(0px, -24px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-thumbs-up .la-thumbs-up__hand, .la-thumbs-up .la-thumbs-up__real, .la-thumbs-up .la-thumbs-up__cuff, .la-thumbs-up .la-thumbs-up__fx-fist, .la-thumbs-up .la-thumbs-up__fx-thumb, .la-thumbs-up .la-thumbs-up__fx-solid, .la-thumbs-up .la-thumbs-up__level { animation: none !important; } }
`

export function ThumbsUpIcon({ size = 24, animate, className, ...props }: ThumbsUpIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const foldId = `la-thumbs-up-fold-${uid}`
  const runId = `la-thumbs-up-run-${uid}`
  const gapId = `la-thumbs-up-gap-${uid}`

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
      className={`la-thumbs-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={foldId}>
          <path d="M-2-2h28v12H-2z" />
        </clipPath>
        <clipPath id={runId}>
          <path className="la-thumbs-up__level" d="M0 0h24v24H0z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={gapId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={1.6} strokeLinecap="butt" d="M7 8v16" />
        </mask>
      </defs>
      <g className="la-thumbs-up__hand">
        <path className="la-thumbs-up__real" d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88" />
        <path className="la-thumbs-up__cuff" d="M7 10v12" />
        <path className="la-thumbs-up__fx-fist" d="M6.76 10h13.07a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" />
        <g clipPath={`url(#${foldId})`}>
          <path className="la-thumbs-up__fx-thumb" d="M6.76 10a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88L14 10" />
        </g>
        <g clipPath={`url(#${runId})`}>
          <path className="la-thumbs-up__fx-solid" mask={`url(#${gapId})`} fill="currentColor" d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88" />
        </g>
      </g>
    </svg>
  )
}

export default ThumbsUpIcon
