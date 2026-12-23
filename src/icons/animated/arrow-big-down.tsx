import { useId, type SVGProps } from 'react'

export interface ArrowBigDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded and fired: ink runs into the hollow arrow from its tail as it is drawn back, and the moment it is full to the
// tip it fires down as one solid arrow; then the ink runs on out through the tip and leaves it hollow again on its way
// home.
const css = `
.la-arrow-big-down .la-arrow-big-down__fx-full { opacity: 0; }
.la-arrow-big-down:hover .la-arrow-big-down__arrow, .la-arrow-big-down.la-on .la-arrow-big-down__arrow { animation: la-arrow-big-down-shot .95s both; }
.la-arrow-big-down:hover .la-arrow-big-down__fx-full, .la-arrow-big-down.la-on .la-arrow-big-down__fx-full { animation: la-arrow-big-down-show .95s steps(1, end) both; }
.la-arrow-big-down:hover .la-arrow-big-down__ink, .la-arrow-big-down.la-on .la-arrow-big-down__ink { animation: la-arrow-big-down-ink .95s both; }
@keyframes la-arrow-big-down-shot {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  36%, 43% { transform: translateY(-2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51%, 63% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-arrow-big-down-show {
  0% { opacity: 0; }
  .1% { opacity: 1; }
  95%, 100% { opacity: 0; }
}
@keyframes la-arrow-big-down-ink {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  37%, 60% { transform: translateY(19px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  90%, 95.5% { transform: translateY(38px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-big-down .la-arrow-big-down__arrow, .la-arrow-big-down .la-arrow-big-down__fx-full, .la-arrow-big-down .la-arrow-big-down__ink { animation: none !important; } }
`

export function ArrowBigDownIcon({ size = 24, animate, className, ...props }: ArrowBigDownIconProps) {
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
      className={`la-arrow-big-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-arrow-big-down-${uid}`}>
          <rect className="la-arrow-big-down__ink" x="0" y="-15.5" width="24" height="18" />
        </clipPath>
      </defs>
      <g className="la-arrow-big-down__arrow">
        <path d="M9 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-7.086 7.086a1 1 0 0 1-1.414 0l-7.086-7.086a.707.707 0 0 1 .5-1.207H8a1 1 0 0 0 1-1z" />
        {/* the ink inside: the same outline, filled, seen through a level that runs from tail to tip */}
        <g clipPath={`url(#la-arrow-big-down-${uid})`}>
          <path className="la-arrow-big-down__fx-full" fill="currentColor" stroke="none" d="M9 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-7.086 7.086a1 1 0 0 1-1.414 0l-7.086-7.086a.707.707 0 0 1 .5-1.207H8a1 1 0 0 0 1-1z" />
        </g>
      </g>
    </svg>
  )
}

export default ArrowBigDownIcon
