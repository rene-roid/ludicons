import { useId, type SVGProps } from 'react'

export interface ArrowBigLeftDashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One stroke of the pump: the dash is pulled out and pushed home, driving ink into the hollow arrow until it is full to
// the tip; the push carries the arrow left, and the ink runs out through the tip as both ease back.
const css = `
.la-arrow-big-left-dash .la-arrow-big-left-dash__fx-full { opacity: 0; }
.la-arrow-big-left-dash:hover .la-arrow-big-left-dash__arrow, .la-arrow-big-left-dash.la-on .la-arrow-big-left-dash__arrow { animation: la-arrow-big-left-dash-shot 1s both; }
.la-arrow-big-left-dash:hover .la-arrow-big-left-dash__dash, .la-arrow-big-left-dash.la-on .la-arrow-big-left-dash__dash { animation: la-arrow-big-left-dash-pump 1s both; }
.la-arrow-big-left-dash:hover .la-arrow-big-left-dash__fx-full, .la-arrow-big-left-dash.la-on .la-arrow-big-left-dash__fx-full { animation: la-arrow-big-left-dash-show 1s steps(1, end) both; }
.la-arrow-big-left-dash:hover .la-arrow-big-left-dash__ink, .la-arrow-big-left-dash.la-on .la-arrow-big-left-dash__ink { animation: la-arrow-big-left-dash-ink 1s both; }
@keyframes la-arrow-big-left-dash-pump {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  18% { transform: translateX(1.9px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  34%, 42% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-arrow-big-left-dash-shot {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52%, 58% { transform: translateX(-2.1px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-arrow-big-left-dash-show {
  0% { opacity: 0; }
  14% { opacity: 1; }
  95%, 100% { opacity: 0; }
}
@keyframes la-arrow-big-left-dash-ink {
  0%, 20% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  46%, 56% { transform: translateX(-19px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  90%, 95.5% { transform: translateX(-38px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-big-left-dash .la-arrow-big-left-dash__arrow, .la-arrow-big-left-dash .la-arrow-big-left-dash__dash, .la-arrow-big-left-dash .la-arrow-big-left-dash__fx-full, .la-arrow-big-left-dash .la-arrow-big-left-dash__ink { animation: none !important; } }
`

export function ArrowBigLeftDashIcon({ size = 24, animate, className, ...props }: ArrowBigLeftDashIconProps) {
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
      className={`la-arrow-big-left-dash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-arrow-big-left-dash-${uid}`}>
          <rect className="la-arrow-big-left-dash__ink" x="21.5" y="0" width="18" height="24" />
        </clipPath>
      </defs>
      <g className="la-arrow-big-left-dash__arrow">
        <path d="M13 9a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707l6.94 6.94a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h2a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z" />
        {/* the ink inside: the same outline, filled, seen through a level that runs from tail to tip */}
        <g clipPath={`url(#la-arrow-big-left-dash-${uid})`}>
          <path className="la-arrow-big-left-dash__fx-full" fill="currentColor" stroke="none" d="M13 9a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707l6.94 6.94a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h2a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z" />
        </g>
      </g>
      <path className="la-arrow-big-left-dash__dash" d="M20 9v6" />
    </svg>
  )
}

export default ArrowBigLeftDashIcon
