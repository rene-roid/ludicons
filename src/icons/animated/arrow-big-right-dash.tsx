import { useId, type SVGProps } from 'react'

export interface ArrowBigRightDashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pumped up: the dash is the handle of a pump. It is pulled out and rammed home twice, and each stroke pushes ink into
// the hollow arrow, half full, then full to the tip; the second one sends it off right solid and kicks the handle
// back, and the ink runs out through the tip as both come home.
const css = `
.la-arrow-big-right-dash .la-arrow-big-right-dash__fx-full { opacity: 0; }
.la-arrow-big-right-dash:hover .la-arrow-big-right-dash__arrow, .la-arrow-big-right-dash.la-on .la-arrow-big-right-dash__arrow { animation: la-arrow-big-right-dash-shot 1.15s both; }
.la-arrow-big-right-dash:hover .la-arrow-big-right-dash__dash, .la-arrow-big-right-dash.la-on .la-arrow-big-right-dash__dash { animation: la-arrow-big-right-dash-pump 1.15s both; }
.la-arrow-big-right-dash:hover .la-arrow-big-right-dash__fx-full, .la-arrow-big-right-dash.la-on .la-arrow-big-right-dash__fx-full { animation: la-arrow-big-right-dash-show 1.15s steps(1, end) both; }
.la-arrow-big-right-dash:hover .la-arrow-big-right-dash__ink, .la-arrow-big-right-dash.la-on .la-arrow-big-right-dash__ink { animation: la-arrow-big-right-dash-ink 1.15s both; }
@keyframes la-arrow-big-right-dash-pump {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  13%, 15% { transform: translateX(-1.9px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  22%, 26% { transform: translateX(2px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  38%, 40% { transform: translateX(-1.9px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  47%, 54% { transform: translateX(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 70% { transform: translateX(-1.9px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-arrow-big-right-dash-shot {
  0%, 54% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61%, 70% { transform: translateX(2.1px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-arrow-big-right-dash-show {
  0% { opacity: 0; }
  14% { opacity: 1; }
  95%, 100% { opacity: 0; }
}
@keyframes la-arrow-big-right-dash-ink {
  0%, 16% { transform: translateX(3px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24%, 41% { transform: translateX(11.5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  49%, 66% { transform: translateX(19px); animation-timing-function: linear; }
  93%, 95.5% { transform: translateX(38px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-big-right-dash .la-arrow-big-right-dash__arrow, .la-arrow-big-right-dash .la-arrow-big-right-dash__dash, .la-arrow-big-right-dash .la-arrow-big-right-dash__fx-full, .la-arrow-big-right-dash .la-arrow-big-right-dash__ink { animation: none !important; } }
`

export function ArrowBigRightDashIcon({ size = 24, animate, className, ...props }: ArrowBigRightDashIconProps) {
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
      className={`la-arrow-big-right-dash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-arrow-big-right-dash-${uid}`}>
          <rect className="la-arrow-big-right-dash__ink" x="-15.5" y="0" width="18" height="24" />
        </clipPath>
      </defs>
      <g className="la-arrow-big-right-dash__arrow">
        <path d="M11 9a1 1 0 0 0 1-1V4.707a.707.707 0 0 1 1.207-.5l6.94 6.94a1.207 1.207 0 0 1 0 1.707l-6.94 6.94a.707.707 0 0 1-1.207-.5V16a1 1 0 0 0-1-1H9a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" />
        {/* the ink inside: the same outline, filled, seen through a level that runs from tail to tip */}
        <g clipPath={`url(#la-arrow-big-right-dash-${uid})`}>
          <path className="la-arrow-big-right-dash__fx-full" fill="currentColor" stroke="none" d="M11 9a1 1 0 0 0 1-1V4.707a.707.707 0 0 1 1.207-.5l6.94 6.94a1.207 1.207 0 0 1 0 1.707l-6.94 6.94a.707.707 0 0 1-1.207-.5V16a1 1 0 0 0-1-1H9a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" />
        </g>
      </g>
      <path className="la-arrow-big-right-dash__dash" d="M4 9v6" />
    </svg>
  )
}

export default ArrowBigRightDashIcon
