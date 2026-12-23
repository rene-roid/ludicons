import { useId, type SVGProps } from 'react'

export interface ArrowBigDownDashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pumped up: the dash is the handle of a pump. It is pulled out and rammed home twice, and each stroke pushes ink into
// the hollow arrow, half full, then full to the tip; the second one sends it off down solid and kicks the handle back,
// and the ink runs out through the tip as both come home.
const css = `
.la-arrow-big-down-dash .la-arrow-big-down-dash__fx-full { opacity: 0; }
.la-arrow-big-down-dash:hover .la-arrow-big-down-dash__arrow, .la-arrow-big-down-dash.la-on .la-arrow-big-down-dash__arrow { animation: la-arrow-big-down-dash-shot 1.15s both; }
.la-arrow-big-down-dash:hover .la-arrow-big-down-dash__dash, .la-arrow-big-down-dash.la-on .la-arrow-big-down-dash__dash { animation: la-arrow-big-down-dash-pump 1.15s both; }
.la-arrow-big-down-dash:hover .la-arrow-big-down-dash__fx-full, .la-arrow-big-down-dash.la-on .la-arrow-big-down-dash__fx-full { animation: la-arrow-big-down-dash-show 1.15s steps(1, end) both; }
.la-arrow-big-down-dash:hover .la-arrow-big-down-dash__ink, .la-arrow-big-down-dash.la-on .la-arrow-big-down-dash__ink { animation: la-arrow-big-down-dash-ink 1.15s both; }
@keyframes la-arrow-big-down-dash-pump {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  13%, 15% { transform: translateY(-1.9px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  22%, 26% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  38%, 40% { transform: translateY(-1.9px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  47%, 54% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 70% { transform: translateY(-1.9px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-arrow-big-down-dash-shot {
  0%, 54% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61%, 70% { transform: translateY(2.1px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-arrow-big-down-dash-show {
  0% { opacity: 0; }
  14% { opacity: 1; }
  95%, 100% { opacity: 0; }
}
@keyframes la-arrow-big-down-dash-ink {
  0%, 16% { transform: translateY(3px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24%, 41% { transform: translateY(11.5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  49%, 66% { transform: translateY(19px); animation-timing-function: linear; }
  93%, 95.5% { transform: translateY(38px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-big-down-dash .la-arrow-big-down-dash__arrow, .la-arrow-big-down-dash .la-arrow-big-down-dash__dash, .la-arrow-big-down-dash .la-arrow-big-down-dash__fx-full, .la-arrow-big-down-dash .la-arrow-big-down-dash__ink { animation: none !important; } }
`

export function ArrowBigDownDashIcon({ size = 24, animate, className, ...props }: ArrowBigDownDashIconProps) {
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
      className={`la-arrow-big-down-dash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-arrow-big-down-dash-${uid}`}>
          <rect className="la-arrow-big-down-dash__ink" x="0" y="-15.5" width="24" height="18" />
        </clipPath>
      </defs>
      <g className="la-arrow-big-down-dash__arrow">
        <path d="M14 8a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-6.939 6.939a1.207 1.207 0 0 1-1.708 0l-6.94-6.94a.707.707 0 0 1 .5-1.206H8a1 1 0 0 0 1-1V9a1 1 0 0 1 1-1z" />
        {/* the ink inside: the same outline, filled, seen through a level that runs from tail to tip */}
        <g clipPath={`url(#la-arrow-big-down-dash-${uid})`}>
          <path className="la-arrow-big-down-dash__fx-full" fill="currentColor" stroke="none" d="M14 8a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-6.939 6.939a1.207 1.207 0 0 1-1.708 0l-6.94-6.94a.707.707 0 0 1 .5-1.206H8a1 1 0 0 0 1-1V9a1 1 0 0 1 1-1z" />
        </g>
      </g>
      <path className="la-arrow-big-down-dash__dash" d="M9 4h6" />
    </svg>
  )
}

export default ArrowBigDownDashIcon
