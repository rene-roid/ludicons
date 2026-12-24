import { type SVGProps, useId } from 'react'

export interface ThumbsDownPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heartbreaker: the thumb folds up onto the fist while a heart appears below it, then it is jabbed down, the hand
// goes solid, and the heart cracks in two and falls apart.
const css = `
.la-thumbs-down-playful .la-thumbs-down-playful__hand { transform-box: view-box; transform-origin: 12px 8px; }
.la-thumbs-down-playful .la-thumbs-down-playful__fx-fist { opacity: 0; }
.la-thumbs-down-playful .la-thumbs-down-playful__thumb { transform-box: view-box; transform-origin: 16px 14px; }
.la-thumbs-down-playful .la-thumbs-down-playful__fx-thumb { opacity: 0; }
.la-thumbs-down-playful .la-thumbs-down-playful__fx-solid { opacity: 0; }
.la-thumbs-down-playful .la-thumbs-down-playful__fx-heart { opacity: 0; transform-box: view-box; transform-origin: 4px 19.4px; }
.la-thumbs-down-playful .la-thumbs-down-playful__fx-left { opacity: 0; transform-box: view-box; transform-origin: 4px 22.2px; }
.la-thumbs-down-playful .la-thumbs-down-playful__fx-right { opacity: 0; transform-box: view-box; transform-origin: 4px 22.2px; }
.la-thumbs-down-playful .la-thumbs-down-playful__fx-level { opacity: 0; transform: translateY(26px); }
.la-thumbs-down-playful:hover .la-thumbs-down-playful__fx-level, .la-thumbs-down-playful.la-on .la-thumbs-down-playful__fx-level { animation: la-thumbs-down-playful-level 1.15s both; }
.la-thumbs-down-playful:hover .la-thumbs-down-playful__hand, .la-thumbs-down-playful.la-on .la-thumbs-down-playful__hand { animation: la-thumbs-down-playful-hand 1.15s both; }
.la-thumbs-down-playful:hover .la-thumbs-down-playful__real, .la-thumbs-down-playful.la-on .la-thumbs-down-playful__real { animation: la-thumbs-down-playful-hide-real 1.15s steps(1, end) both; }
.la-thumbs-down-playful:hover .la-thumbs-down-playful__fx-fist, .la-thumbs-down-playful.la-on .la-thumbs-down-playful__fx-fist { animation: la-thumbs-down-playful-show-fist 1.15s steps(1, end) both; }
.la-thumbs-down-playful:hover .la-thumbs-down-playful__thumb, .la-thumbs-down-playful.la-on .la-thumbs-down-playful__thumb { animation: la-thumbs-down-playful-thumb 1.15s both; }
.la-thumbs-down-playful:hover .la-thumbs-down-playful__fx-thumb, .la-thumbs-down-playful.la-on .la-thumbs-down-playful__fx-thumb { animation: la-thumbs-down-playful-show-thumb 1.15s steps(1, end) both; }
.la-thumbs-down-playful:hover .la-thumbs-down-playful__fx-solid, .la-thumbs-down-playful.la-on .la-thumbs-down-playful__fx-solid { animation: la-thumbs-down-playful-show-solid 1.15s steps(1, end) both; }
.la-thumbs-down-playful:hover .la-thumbs-down-playful__fx-heart, .la-thumbs-down-playful.la-on .la-thumbs-down-playful__fx-heart { animation: la-thumbs-down-playful-heart 1.15s both, la-thumbs-down-playful-show-heart 1.15s steps(1, end) both; }
.la-thumbs-down-playful:hover .la-thumbs-down-playful__fx-left, .la-thumbs-down-playful.la-on .la-thumbs-down-playful__fx-left { animation: la-thumbs-down-playful-left 1.15s both, la-thumbs-down-playful-show-left 1.15s steps(1, end) both; }
.la-thumbs-down-playful:hover .la-thumbs-down-playful__fx-right, .la-thumbs-down-playful.la-on .la-thumbs-down-playful__fx-right { animation: la-thumbs-down-playful-right 1.15s both, la-thumbs-down-playful-show-right 1.15s steps(1, end) both; }
@keyframes la-thumbs-down-playful-hand {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.26%, 25.22% { transform: translateY(-0.8px) rotate(3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.17%, 69.57% { transform: translateY(0.4px) rotate(-3deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.7%, 100% { transform: none; }
}
@keyframes la-thumbs-down-playful-hide-real {
  0% { opacity: 1; }
  .43% { opacity: 0; }
  32.17% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-thumbs-down-playful-show-fist {
  0% { opacity: 0; }
  .43% { opacity: 1; }
  32.17% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-thumbs-down-playful-thumb {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.26%, 26.09% { transform: rotate(33deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.17%, 100% { transform: none; }
}
@keyframes la-thumbs-down-playful-show-thumb {
  0% { opacity: 0; }
  .43% { opacity: 1; }
  32.17% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-thumbs-down-playful-show-solid {
  0% { opacity: 0; }
  32.17% { opacity: 1; }
  94%, 100% { opacity: 0; }
}
@keyframes la-thumbs-down-playful-heart {
  0%, 7.83% { transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 100% { transform: none; }
}
@keyframes la-thumbs-down-playful-show-heart {
  0% { opacity: 0; }
  7.83% { opacity: 1; }
  32.17% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-thumbs-down-playful-left {
  0%, 32.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.48%, 66.09% { transform: translate(-.5px, .2px) rotate(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { transform: translate(-.6px, 1px) rotate(-30deg) scale(0); }
}
@keyframes la-thumbs-down-playful-show-left {
  0% { opacity: 0; }
  32.17% { opacity: 1; }
  84%, 100% { opacity: 0; }
}
@keyframes la-thumbs-down-playful-right {
  0%, 32.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.48%, 66.09% { transform: translate(.6px, .2px) rotate(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { transform: translate(.6px, 1px) rotate(30deg) scale(0); }
}
@keyframes la-thumbs-down-playful-show-right {
  0% { opacity: 0; }
  32.17% { opacity: 1; }
  84%, 100% { opacity: 0; }
}
@keyframes la-thumbs-down-playful-level {
  0% { opacity: 1; transform: translateY(26px); animation-timing-function: steps(1, end); }
  32.17%, 70% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { opacity: 1; transform: translateY(26px); }
}
@media (prefers-reduced-motion: reduce) { .la-thumbs-down-playful .la-thumbs-down-playful__fx-level, .la-thumbs-down-playful .la-thumbs-down-playful__hand, .la-thumbs-down-playful .la-thumbs-down-playful__real, .la-thumbs-down-playful .la-thumbs-down-playful__fx-fist, .la-thumbs-down-playful .la-thumbs-down-playful__thumb, .la-thumbs-down-playful .la-thumbs-down-playful__fx-thumb, .la-thumbs-down-playful .la-thumbs-down-playful__fx-solid, .la-thumbs-down-playful .la-thumbs-down-playful__fx-heart, .la-thumbs-down-playful .la-thumbs-down-playful__fx-left, .la-thumbs-down-playful .la-thumbs-down-playful__fx-right { animation: none !important; } }
`

export function ThumbsDownPlayfulIcon({ size = 24, animate, className, ...props }: ThumbsDownPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const foldId = `la-thumbs-down-playful-fold-${uid}`
  const cuffgapId = `la-thumbs-down-playful-cuffgap-${uid}`
  const inkId = `la-thumbs-down-playful-ink-${uid}`
  const bareId = `la-thumbs-down-playful-bare-${uid}`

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
      className={`la-thumbs-down-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={foldId}>
          <path d="M-2 14h28v12H-2z" />
        </clipPath>
        <mask id={cuffgapId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="white" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="black" strokeWidth={1.6} strokeLinecap="butt" d="M17 0v16" />
        </mask>
        <clipPath id={inkId}>
          <path className="la-thumbs-down-playful__fx-level" d="M-2-1h28v26H-2z" />
        </clipPath>
        <mask id={bareId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <path fill="white" stroke="none" d="M-2-2h28v28H-2z" />
          <path className="la-thumbs-down-playful__fx-level" fill="black" stroke="none" d="M-2-1h28v26H-2z" />
        </mask>
      </defs>
      <g className="la-thumbs-down-playful__hand">
        <path className="la-thumbs-down-playful__real" d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88" />
        <g mask={`url(#${bareId})`}>
          <path d="M17 14V2" />
        </g>
        <path className="la-thumbs-down-playful__fx-fist" transform="rotate(180 12 12)" d="M6.76 10H19.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" />
        <g clipPath={`url(#${foldId})`}>
          <g className="la-thumbs-down-playful__thumb">
            <path className="la-thumbs-down-playful__fx-thumb" transform="rotate(180 12 12)" d="M6.76 10a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88L14 10" />
          </g>
        </g>
        <g clipPath={`url(#${inkId})`}>
        <g mask={`url(#${cuffgapId})`}>
          <path className="la-thumbs-down-playful__fx-solid" transform="rotate(180 12 12)" fill="currentColor" d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88" />
        </g>
        </g>
      </g>
      <path className="la-thumbs-down-playful__fx-heart" fill="currentColor" stroke="none" d="M4.2 23 1.2 19.8a2.05 2.05 0 0 1 3-2.9 2.05 2.05 0 0 1 3 2.9z" />
      <path className="la-thumbs-down-playful__fx-left" fill="currentColor" stroke="none" d="M4.2 23 1.2 19.8a2.05 2.05 0 0 1 3-2.9L3.3 18.7l1.7 1.3z" />
      <path className="la-thumbs-down-playful__fx-right" fill="currentColor" stroke="none" d="M4.2 23 5 20 3.3 18.7l.9-1.8a2.05 2.05 0 0 1 3 2.9z" />
    </svg>
  )
}

export default ThumbsDownPlayfulIcon
