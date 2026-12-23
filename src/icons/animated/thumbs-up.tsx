import { useId, type SVGProps } from 'react'

export interface ThumbsUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Nice one: the thumb folds down onto the fist, then flicks up as the whole hand is jabbed up with it, and is held there
// before it relaxes. While it moves, the fist and the thumb are __fx stand-ins, the thumb clipped at the top of the fist.
const css = `
.la-thumbs-up .la-thumbs-up__hand { transform-box: view-box; transform-origin: 12px 16px; }
.la-thumbs-up .la-thumbs-up__thumb { transform-box: view-box; transform-origin: 8px 10px; }
.la-thumbs-up .la-thumbs-up__fx-fist, .la-thumbs-up .la-thumbs-up__fx-thumb { opacity: 0; }
.la-thumbs-up:hover .la-thumbs-up__hand, .la-thumbs-up.la-on .la-thumbs-up__hand { animation: la-thumbs-up-jab 1s both; }
.la-thumbs-up:hover .la-thumbs-up__real, .la-thumbs-up.la-on .la-thumbs-up__real { animation: la-thumbs-up-hide 1s steps(1, end) both; }
.la-thumbs-up:hover .la-thumbs-up__fx-fist, .la-thumbs-up.la-on .la-thumbs-up__fx-fist { animation: la-thumbs-up-show 1s steps(1, end) both; }
.la-thumbs-up:hover .la-thumbs-up__thumb, .la-thumbs-up.la-on .la-thumbs-up__thumb { animation: la-thumbs-up-flick 1s both; }
.la-thumbs-up:hover .la-thumbs-up__fx-thumb, .la-thumbs-up.la-on .la-thumbs-up__fx-thumb { animation: la-thumbs-up-show 1s steps(1, end) both; }
@keyframes la-thumbs-up-jab {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24%, 33% { transform: translateY(.8px) rotate(4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43%, 58% { transform: translateY(-1px) rotate(-4deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-thumbs-up-flick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 34% { transform: rotate(33deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43%, 100% { transform: none; }
}
@keyframes la-thumbs-up-hide {
  0% { opacity: 1; }
  .5% { opacity: 0; }
  43%, 100% { opacity: 1; }
}
@keyframes la-thumbs-up-show {
  0% { opacity: 0; }
  .5% { opacity: 1; }
  43%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-thumbs-up .la-thumbs-up__hand, .la-thumbs-up .la-thumbs-up__real, .la-thumbs-up .la-thumbs-up__fx-fist, .la-thumbs-up .la-thumbs-up__thumb, .la-thumbs-up .la-thumbs-up__fx-thumb { animation: none !important; } }
`

export function ThumbsUpIcon({ size = 24, animate, className, ...props }: ThumbsUpIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-thumbs-up-clip-${uid}`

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
        <clipPath id={clipId}>
          <path d="M-2-2h28v12H-2z" />
        </clipPath>
      </defs>
      <g className="la-thumbs-up__hand">
        <path className="la-thumbs-up__real" d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88" />
        <path d="M7 10v12" />
        <path className="la-thumbs-up__fx-fist" d="M6.76 10H19.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" />
        <g clipPath={`url(#${clipId})`}>
          <g className="la-thumbs-up__thumb">
            <path className="la-thumbs-up__fx-thumb" d="M6.76 10a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88L14 10" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ThumbsUpIcon
