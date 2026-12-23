import { useId, type SVGProps } from 'react'

export interface ArrowBigLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded and fired: ink runs into the hollow arrow from its tail as it is drawn back, and the moment it is full to the
// tip it fires left as one solid arrow; then the ink runs on out through the tip and leaves it hollow again on its way
// home.
const css = `
.la-arrow-big-left .la-arrow-big-left__fx-full { opacity: 0; }
.la-arrow-big-left:hover .la-arrow-big-left__arrow, .la-arrow-big-left.la-on .la-arrow-big-left__arrow { animation: la-arrow-big-left-shot .95s both; }
.la-arrow-big-left:hover .la-arrow-big-left__fx-full, .la-arrow-big-left.la-on .la-arrow-big-left__fx-full { animation: la-arrow-big-left-show .95s steps(1, end) both; }
.la-arrow-big-left:hover .la-arrow-big-left__ink, .la-arrow-big-left.la-on .la-arrow-big-left__ink { animation: la-arrow-big-left-ink .95s both; }
@keyframes la-arrow-big-left-shot {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  36%, 43% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51%, 63% { transform: translateX(-2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-arrow-big-left-show {
  0% { opacity: 0; }
  .1% { opacity: 1; }
  95%, 100% { opacity: 0; }
}
@keyframes la-arrow-big-left-ink {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  37%, 60% { transform: translateX(-19px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  90%, 95.5% { transform: translateX(-38px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-big-left .la-arrow-big-left__arrow, .la-arrow-big-left .la-arrow-big-left__fx-full, .la-arrow-big-left .la-arrow-big-left__ink { animation: none !important; } }
`

export function ArrowBigLeftIcon({ size = 24, animate, className, ...props }: ArrowBigLeftIconProps) {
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
      className={`la-arrow-big-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-arrow-big-left-${uid}`}>
          <rect className="la-arrow-big-left__ink" x="21.5" y="0" width="18" height="24" />
        </clipPath>
      </defs>
      <g className="la-arrow-big-left__arrow">
        <path d="M10.793 19.793a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-6a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707z" />
        {/* the ink inside: the same outline, filled, seen through a level that runs from tail to tip */}
        <g clipPath={`url(#la-arrow-big-left-${uid})`}>
          <path className="la-arrow-big-left__fx-full" fill="currentColor" stroke="none" d="M10.793 19.793a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-6a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707z" />
        </g>
      </g>
    </svg>
  )
}

export default ArrowBigLeftIcon
