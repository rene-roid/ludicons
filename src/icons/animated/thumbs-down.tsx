import { useId, type SVGProps } from 'react'

export interface ThumbsDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Boo: the thumb folds up onto the fist, then flicks down as the whole hand is jabbed down with it, and is held there
// before it relaxes. The __fx fist and thumb are thumbs-up's, turned half round, as Lucide draws the icon.
const css = `
.la-thumbs-down .la-thumbs-down__hand { transform-box: view-box; transform-origin: 12px 8px; }
.la-thumbs-down .la-thumbs-down__thumb { transform-box: view-box; transform-origin: 8px 10px; }
.la-thumbs-down .la-thumbs-down__fx-fist, .la-thumbs-down .la-thumbs-down__fx-thumb { opacity: 0; }
.la-thumbs-down:hover .la-thumbs-down__hand, .la-thumbs-down.la-on .la-thumbs-down__hand { animation: la-thumbs-down-jab 1s both; }
.la-thumbs-down:hover .la-thumbs-down__real, .la-thumbs-down.la-on .la-thumbs-down__real { animation: la-thumbs-down-hide 1s steps(1, end) both; }
.la-thumbs-down:hover .la-thumbs-down__fx-fist, .la-thumbs-down.la-on .la-thumbs-down__fx-fist { animation: la-thumbs-down-show 1s steps(1, end) both; }
.la-thumbs-down:hover .la-thumbs-down__thumb, .la-thumbs-down.la-on .la-thumbs-down__thumb { animation: la-thumbs-down-flick 1s both; }
.la-thumbs-down:hover .la-thumbs-down__fx-thumb, .la-thumbs-down.la-on .la-thumbs-down__fx-thumb { animation: la-thumbs-down-show 1s steps(1, end) both; }
@keyframes la-thumbs-down-jab {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24%, 33% { transform: translateY(-.8px) rotate(4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43%, 58% { transform: translateY(1px) rotate(-4deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-thumbs-down-flick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 34% { transform: rotate(33deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43%, 100% { transform: none; }
}
@keyframes la-thumbs-down-hide {
  0% { opacity: 1; }
  .5% { opacity: 0; }
  43%, 100% { opacity: 1; }
}
@keyframes la-thumbs-down-show {
  0% { opacity: 0; }
  .5% { opacity: 1; }
  43%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-thumbs-down .la-thumbs-down__hand, .la-thumbs-down .la-thumbs-down__real, .la-thumbs-down .la-thumbs-down__fx-fist, .la-thumbs-down .la-thumbs-down__thumb, .la-thumbs-down .la-thumbs-down__fx-thumb { animation: none !important; } }
`

export function ThumbsDownIcon({ size = 24, animate, className, ...props }: ThumbsDownIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-thumbs-down-clip-${uid}`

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
        <clipPath id={clipId}>
          <path d="M-2-2h28v12H-2z" />
        </clipPath>
      </defs>
      <g className="la-thumbs-down__hand">
        <path className="la-thumbs-down__real" d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88" />
        <path d="M17 14V2" />
        <g transform="rotate(180 12 12)">
          <path className="la-thumbs-down__fx-fist" d="M6.76 10H19.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" />
          <g clipPath={`url(#${clipId})`}>
            <g className="la-thumbs-down__thumb">
              <path className="la-thumbs-down__fx-thumb" d="M6.76 10a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88L14 10" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ThumbsDownIcon
