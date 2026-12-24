import { type SVGProps, useId } from 'react'

export interface ThumbsUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Love it: the thumb folds down onto the fist, then flicks up; the whole hand lights up solid, sparks fly off the
// thumb and a heart pops out beside it and floats off.
const css = `
.la-thumbs-up .la-thumbs-up__hand { transform-box: view-box; transform-origin: 12px 16px; }
.la-thumbs-up .la-thumbs-up__fx-fist { opacity: 0; }
.la-thumbs-up .la-thumbs-up__thumb { transform-box: view-box; transform-origin: 8px 10px; }
.la-thumbs-up .la-thumbs-up__fx-thumb { opacity: 0; }
.la-thumbs-up .la-thumbs-up__fx-solid { opacity: 0; }
.la-thumbs-up .la-thumbs-up__fx-heart { opacity: 0; transform-box: view-box; transform-origin: 19.9px 4.6px; }
.la-thumbs-up .la-thumbs-up__fx-spark { opacity: 0; transform-box: view-box; transform-origin: 10px 6px; }
.la-thumbs-up:hover .la-thumbs-up__hand, .la-thumbs-up.la-on .la-thumbs-up__hand { animation: la-thumbs-up-hand 1.15s both; }
.la-thumbs-up:hover .la-thumbs-up__real, .la-thumbs-up.la-on .la-thumbs-up__real { animation: la-thumbs-up-hide-real 1.15s steps(1, end) both; }
.la-thumbs-up:hover .la-thumbs-up__cuff, .la-thumbs-up.la-on .la-thumbs-up__cuff { animation: la-thumbs-up-hide-cuff 1.15s steps(1, end) both; }
.la-thumbs-up:hover .la-thumbs-up__fx-fist, .la-thumbs-up.la-on .la-thumbs-up__fx-fist { animation: la-thumbs-up-show-fist 1.15s steps(1, end) both; }
.la-thumbs-up:hover .la-thumbs-up__thumb, .la-thumbs-up.la-on .la-thumbs-up__thumb { animation: la-thumbs-up-thumb 1.15s both; }
.la-thumbs-up:hover .la-thumbs-up__fx-thumb, .la-thumbs-up.la-on .la-thumbs-up__fx-thumb { animation: la-thumbs-up-show-thumb 1.15s steps(1, end) both; }
.la-thumbs-up:hover .la-thumbs-up__fx-solid, .la-thumbs-up.la-on .la-thumbs-up__fx-solid { animation: la-thumbs-up-show-solid 1.15s steps(1, end) both; }
.la-thumbs-up:hover .la-thumbs-up__fx-heart, .la-thumbs-up.la-on .la-thumbs-up__fx-heart { animation: la-thumbs-up-heart 1.15s both, la-thumbs-up-show-heart 1.15s steps(1, end) both; }
.la-thumbs-up:hover .la-thumbs-up__fx-spark, .la-thumbs-up.la-on .la-thumbs-up__fx-spark { animation: la-thumbs-up-spark 1.15s both, la-thumbs-up-show-spark 1.15s steps(1, end) both; }
@keyframes la-thumbs-up-hand {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.26%, 25.22% { transform: translateY(0.8px) rotate(3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.17%, 69.57% { transform: translateY(-0.4px) rotate(-3deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.7%, 100% { transform: none; }
}
@keyframes la-thumbs-up-hide-real {
  0% { opacity: 1; }
  .43% { opacity: 0; }
  32.17% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-thumbs-up-hide-cuff {
  0% { opacity: 1; }
  32.17% { opacity: 0; }
  78.26% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-thumbs-up-show-fist {
  0% { opacity: 0; }
  .43% { opacity: 1; }
  32.17% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-thumbs-up-thumb {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.26%, 26.09% { transform: rotate(33deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.17%, 100% { transform: none; }
}
@keyframes la-thumbs-up-show-thumb {
  0% { opacity: 0; }
  .43% { opacity: 1; }
  32.17% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-thumbs-up-show-solid {
  0% { opacity: 0; }
  32.17% { opacity: 1; }
  78.26% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-thumbs-up-heart {
  0%, 32.17% { transform: translate(-2px, 3px) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.48% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.7% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.48%, 100% { transform: translateY(-2px) scale(.2); }
}
@keyframes la-thumbs-up-show-heart {
  0% { opacity: 0; }
  32.17% { opacity: 1; }
  83.48% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-thumbs-up-spark {
  0%, 32.17% { transform: translate(1.4px, 1px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.74%, 100% { transform: none; }
}
@keyframes la-thumbs-up-show-spark {
  0% { opacity: 0; }
  32.17% { opacity: 1; }
  52.17% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-thumbs-up .la-thumbs-up__hand, .la-thumbs-up .la-thumbs-up__real, .la-thumbs-up .la-thumbs-up__cuff, .la-thumbs-up .la-thumbs-up__fx-fist, .la-thumbs-up .la-thumbs-up__thumb, .la-thumbs-up .la-thumbs-up__fx-thumb, .la-thumbs-up .la-thumbs-up__fx-solid, .la-thumbs-up .la-thumbs-up__fx-heart, .la-thumbs-up .la-thumbs-up__fx-spark { animation: none !important; } }
`

export function ThumbsUpIcon({ size = 24, animate, className, ...props }: ThumbsUpIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const foldId = `la-thumbs-up-fold-${uid}`
  const cuffgapId = `la-thumbs-up-cuffgap-${uid}`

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
        <mask id={cuffgapId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="white" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="black" strokeWidth={1.6} strokeLinecap="butt" d="M7 8v16" />
        </mask>
      </defs>
      <g className="la-thumbs-up__hand">
        <path className="la-thumbs-up__real" d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88" />
        <path className="la-thumbs-up__cuff" d="M7 10v12" />
        <path className="la-thumbs-up__fx-fist" d="M6.76 10H19.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" />
        <g clipPath={`url(#${foldId})`}>
          <g className="la-thumbs-up__thumb">
            <path className="la-thumbs-up__fx-thumb" d="M6.76 10a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88L14 10" />
          </g>
        </g>
        <g mask={`url(#${cuffgapId})`}>
          <path className="la-thumbs-up__fx-solid" fill="currentColor" d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88" />
        </g>
      </g>
      <path className="la-thumbs-up__fx-heart" fill="currentColor" stroke="none" d="M19.9 7.6 16.8 4.4a2.1 2.1 0 0 1 3.1-2.9 2.1 2.1 0 0 1 3.1 2.9z" />
      <path className="la-thumbs-up__fx-spark" d="M7.4 4.2 5.4 2.4M6 7H3.4" />
    </svg>
  )
}

export default ThumbsUpIcon
