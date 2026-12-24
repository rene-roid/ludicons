import { type SVGProps, useId } from 'react'

export interface MonitorUpPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lift-off: the arrow ducks down on the floor of the screen, its engine lights with a flame and two clouds of smoke
// roll away on either side, and it blasts off up through the top of the screen, pressing the monitor down a pixel;
// the next one rises into its place.
const css = `
.la-monitor-up-playful .la-monitor-up-playful__fx-flame { opacity: 0; }
.la-monitor-up-playful .la-monitor-up-playful__fx-flame { transform-box: view-box; transform-origin: 12px 14px; }
.la-monitor-up-playful .la-monitor-up-playful__fx-smoke-l { opacity: 0; transform-box: fill-box; transform-origin: center bottom; }
.la-monitor-up-playful .la-monitor-up-playful__fx-smoke-r { opacity: 0; transform-box: fill-box; transform-origin: center bottom; }
.la-monitor-up-playful:hover .la-monitor-up-playful__rocket, .la-monitor-up-playful.la-on .la-monitor-up-playful__rocket { animation: la-monitor-up-playful-launch 1.25s both; }
.la-monitor-up-playful:hover .la-monitor-up-playful__fx-flame, .la-monitor-up-playful.la-on .la-monitor-up-playful__fx-flame { animation: la-monitor-up-playful-flame-show 1.25s both, la-monitor-up-playful-burn 1.25s both; }
.la-monitor-up-playful:hover .la-monitor-up-playful__set, .la-monitor-up-playful.la-on .la-monitor-up-playful__set { animation: la-monitor-up-playful-knock 1.25s both; }
.la-monitor-up-playful:hover .la-monitor-up-playful__fx-smoke-l, .la-monitor-up-playful.la-on .la-monitor-up-playful__fx-smoke-l { animation: la-monitor-up-playful-smoke-l 1.25s both; }
.la-monitor-up-playful:hover .la-monitor-up-playful__fx-smoke-r, .la-monitor-up-playful.la-on .la-monitor-up-playful__fx-smoke-r { animation: la-monitor-up-playful-smoke-r 1.25s both; }
@keyframes la-monitor-up-playful-launch {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.2% { transform: translate(0px, 1.4px); animation-timing-function: linear; }
  18.4% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.7, 0, .9, .6); }
  44.8% { transform: translate(0px, -18px); animation-timing-function: steps(1, end); }
  56% { transform: translate(0px, 13px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  86.4%, 100% { transform: none; }
}
@keyframes la-monitor-up-playful-flame-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.2% { opacity: 1; animation-timing-function: steps(1, end); }
  46.4%, 100% { opacity: 0; }
}
@keyframes la-monitor-up-playful-burn {
  0% { transform: scale(.7); animation-timing-function: steps(1, end); }
  17.2% { transform: scale(.7); animation-timing-function: steps(1, end); }
  21.2% { transform: scale(1); animation-timing-function: steps(1, end); }
  25.2% { transform: scale(.8); animation-timing-function: steps(1, end); }
  29.2% { transform: scale(1.1); animation-timing-function: steps(1, end); }
  33.2% { transform: scale(.9); animation-timing-function: steps(1, end); }
  37.2%, 100% { transform: scale(1.15); }
}
@keyframes la-monitor-up-playful-knock {
  0% { transform: none; animation-timing-function: steps(1, end); }
  17.2% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  26.4%, 100% { transform: none; }
}
@keyframes la-monitor-up-playful-smoke-l {
  0% { opacity: 0; transform: translateX(3px) scale(.5); animation-timing-function: steps(1, end); }
  19.2% { opacity: 1; transform: translateX(3px) scale(.5); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  38.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56% { opacity: 1; transform: translateX(-1.2px) scale(0); animation-timing-function: steps(1, end); }
  57.6%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-monitor-up-playful-smoke-r {
  0% { opacity: 0; transform: translateX(-3px) scale(.5); animation-timing-function: steps(1, end); }
  19.2% { opacity: 1; transform: translateX(-3px) scale(.5); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  38.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56% { opacity: 1; transform: translateX(1.2px) scale(0); animation-timing-function: steps(1, end); }
  57.6%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-up-playful .la-monitor-up-playful__rocket, .la-monitor-up-playful .la-monitor-up-playful__fx-flame, .la-monitor-up-playful .la-monitor-up-playful__set, .la-monitor-up-playful .la-monitor-up-playful__fx-smoke-l, .la-monitor-up-playful .la-monitor-up-playful__fx-smoke-r { animation: none !important; } }
`

export function MonitorUpPlayfulIcon({ size = 24, animate, className, ...props }: MonitorUpPlayfulIconProps) {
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
      className={`la-monitor-up-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-monitor-up-playful-screen-${uid}`}>
          <path d="M3 3h18v14H3z" />
        </clipPath>
      </defs>
      <g className="la-monitor-up-playful__set">
        <g clipPath={`url(#la-monitor-up-playful-screen-${uid})`}>
          <path className="la-monitor-up-playful__fx-smoke-l" fill="currentColor" stroke="none" d="M4.4 16.2a1.6 1.6 0 0 1 .4-3 2 2 0 0 1 3.7-.6 1.9 1.9 0 0 1 .5 3.6z" />
          <path className="la-monitor-up-playful__fx-smoke-r" fill="currentColor" stroke="none" d="M19.6 16.2a1.6 1.6 0 0 0-.4-3 2 2 0 0 0-3.7-.6 1.9 1.9 0 0 0-.5 3.6z" />
          <g className="la-monitor-up-playful__rocket">
            <path className="la-monitor-up-playful__fx-flame" fill="currentColor" stroke="none" d="M10 14.8h4c.3 1.9-.9 3.5-2 5-1.1-1.5-2.3-3.1-2-5z" />
            <path d="m9 10 3-3 3 3" />
            <path d="M12 13V7" />
          </g>
        </g>
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <path d="M12 17v4" />
        <path d="M8 21h8" />
      </g>
    </svg>
  )
}

export default MonitorUpPlayfulIcon
