import { type SVGProps, useId } from 'react'

export interface MonitorPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The screensaver everybody has stared at: the screen goes black and the logo drifts across it, bounces off the floor, the ceiling and
// the wall, and then it lands dead in the corner. Yes! The set gives a little nod, and the logo swells out of its corner until the whole
// screen is light again. The logo is cut out of the black screen with a mask.
const css = `
.la-monitor-playful .la-monitor-playful__fx-off { opacity: 0; transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-playful .la-monitor-playful__fx-logo { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-monitor-playful:hover .la-monitor-playful__fx-off, .la-monitor-playful.la-on .la-monitor-playful__fx-off { animation: la-monitor-playful-off 1.45s both; }
.la-monitor-playful:hover .la-monitor-playful__fx-logo, .la-monitor-playful.la-on .la-monitor-playful__fx-logo { animation: la-monitor-playful-logo 1.45s both; }
.la-monitor-playful:hover .la-monitor-playful__knock, .la-monitor-playful.la-on .la-monitor-playful__knock { animation: la-monitor-playful-knock 1.45s both; }
@keyframes la-monitor-playful-off {
  0% { opacity: 0; transform: scaleY(0); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11%, 98% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  98.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-monitor-playful-logo {
  0%, 11.72% { opacity: 1; transform: translate(12px, 10px); animation-timing-function: linear; }
  21.72% { opacity: 1; transform: translate(17.8px, 14.1px); animation-timing-function: linear; }
  35.86% { opacity: 1; transform: translate(12px, 5.9px); animation-timing-function: linear; }
  45.86% { opacity: 1; transform: translate(6.2px, 10px); animation-timing-function: linear; }
  55.72% { opacity: 1; transform: translate(11.9px, 14.1px); animation-timing-function: linear; }
  69.79%, 76% { opacity: 1; transform: translate(17.8px, 5.9px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  98%, 100% { opacity: 1; transform: translate(17.8px, 5.9px) scale(9); }
}
@keyframes la-monitor-playful-knock {
  0%, 68.5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  72% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-playful .la-monitor-playful__fx-off, .la-monitor-playful .la-monitor-playful__fx-logo, .la-monitor-playful .la-monitor-playful__knock { animation: none !important; } }
`

export function MonitorPlayfulIcon({ size = 24, animate, className, ...props }: MonitorPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const saverId = `la-monitor-playful-saver-${uid}`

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
      className={`la-monitor-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={saverId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <ellipse className="la-monitor-playful__fx-logo" rx="2.8" ry="1.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-monitor-playful__knock">
        <g mask={`url(#${saverId})`}>
          <rect className="la-monitor-playful__fx-off" x="2" y="3" width="20" height="14" rx="2" fill="currentColor" stroke="none" />
        </g>
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <line x1="8" x2="16" y1="21" y2="21" />
        <line x1="12" x2="12" y1="17" y2="21" />
      </g>
    </svg>
  )
}

export default MonitorPlayfulIcon
