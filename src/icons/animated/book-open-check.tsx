import { useId, type SVGProps } from 'react'

export interface BookOpenCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Finished: the last page lifts with its edge curling up, swings over the spine and flops onto the left page, the
// book bumps, and the check ticks: its long stroke pulls back to the short leg and is flicked out again with a pop.
// The turning page is a whole stand-in page (it passes under the check: a mask cuts it around the check, as Lucide's outline is cut) that
// ends exactly on the left page.
const css = `
.la-book-open-check__fx-page { opacity: 0; }
.la-book-open-check__fx-page-leaf { transform-box: view-box; transform-origin: 12px 13px; }
.la-book-open-check__tick { transform-box: view-box; transform-origin: 18px 14px; }
.la-book-open-check:hover .la-book-open-check__body, .la-book-open-check.la-on .la-book-open-check__body { animation: la-book-open-check-thud 1.1s both; }
.la-book-open-check:hover .la-book-open-check__fx-page, .la-book-open-check.la-on .la-book-open-check__fx-page { animation: la-book-open-check-show 1.1s linear both; }
.la-book-open-check:hover .la-book-open-check__fx-page-leaf, .la-book-open-check.la-on .la-book-open-check__fx-page-leaf { animation: la-book-open-check-turn 1.1s both; }
.la-book-open-check:hover .la-book-open-check__check, .la-book-open-check.la-on .la-book-open-check__check { animation: la-book-open-check-flick 1.1s both; }
.la-book-open-check:hover .la-book-open-check__tick, .la-book-open-check.la-on .la-book-open-check__tick { animation: la-book-open-check-pop 1.1s both; }
@keyframes la-book-open-check-thud {
  0% { transform: none; }
  33.64% { transform: none; animation-timing-function: ease-in; }
  40% { transform: translateY(0.7px); animation-timing-function: ease-out; }
  48.18% { transform: translateY(-0.24px); animation-timing-function: ease-in-out; }
  57.27%, 100% { transform: none; }
}
@keyframes la-book-open-check-show {
  0%, 0.73% { opacity: 0; }
  0.83%, 54.55% { opacity: 1; }
  54.65%, 100% { opacity: 0; }
}
@keyframes la-book-open-check-turn {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  8% { transform: skewY(-9deg) scaleX(.8); animation-timing-function: cubic-bezier(.55, 0, .8, .5); }
  22% { transform: skewY(-5deg) scaleX(.04); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  40% { transform: skewY(2.5deg) scaleX(-1.02); animation-timing-function: ease-in-out; }
  47.27% { transform: skewY(-1deg) scaleX(-.99); animation-timing-function: ease-in-out; }
  54.55%, 100% { transform: scaleX(-1); }
}
@keyframes la-book-open-check-flick {
  0%, 50.91% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  61.82% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .7; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.73%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-book-open-check-pop {
  0%, 50.91% { transform: none; animation-timing-function: ease-in-out; }
  61.82% { transform: scale(.9) rotate(8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.73% { transform: scale(1.18) rotate(-6deg); animation-timing-function: ease-in-out; }
  81.82% { transform: scale(.96) rotate(2deg); animation-timing-function: ease-in-out; }
  90.91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-open-check .la-book-open-check__body, .la-book-open-check .la-book-open-check__fx-page, .la-book-open-check .la-book-open-check__fx-page-leaf, .la-book-open-check .la-book-open-check__check, .la-book-open-check .la-book-open-check__tick { animation: none !important; } }
`

export function BookOpenCheckIcon({ size = 24, animate, className, ...props }: BookOpenCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gapId = `la-book-open-check-gap-${uid}`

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
      className={`la-book-open-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={gapId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect x="21" y="5.9" width="3" height="9.85" fill="black" stroke="none" />
          <path d="m16 12 2 2 4-4" fill="none" stroke="black" strokeWidth={5} />
        </mask>
      </defs>
      <g className="la-book-open-check__body">
        <path d="M12 5v16" />
        <path d="M22 6V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2h4.001A2 2 0 0 0 22 17v-1.344" />
        <g className="la-book-open-check__fx-page" mask={`url(#${gapId})`}>
          <path className="la-book-open-check__fx-page-leaf" d="M12 5A5 5 0 0 1 16 3.002L20.001 3A2 2 0 0 1 22 5V17A2 2 0 0 1 20.001 19H16A5 5 0 0 0 12 21" />
        </g>
        <g className="la-book-open-check__tick">
          <path className="la-book-open-check__check" pathLength={1} d="m16 12 2 2 4-4" />
        </g>
      </g>
    </svg>
  )
}

export default BookOpenCheckIcon
