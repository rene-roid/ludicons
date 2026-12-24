import { type SVGProps, useId } from 'react'

export interface MonitorOffPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off: the slash pulls out, the monitor heals and the screensaver comes on like in monitor, the logo bouncing about on the
// black screen, but the slash strikes down through it, the picture dies on the spot and the blow knocks the monitor.
const css = `
.la-monitor-off-playful .la-monitor-off-playful__fx-whole { opacity: 0; }
.la-monitor-off-playful .la-monitor-off-playful__fx-off { opacity: 0; transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-off-playful .la-monitor-off-playful__fx-logo { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-monitor-off-playful:hover .la-monitor-off-playful__knock, .la-monitor-off-playful.la-on .la-monitor-off-playful__knock { animation: la-monitor-off-playful-knock 1.13s both; }
.la-monitor-off-playful:hover .la-monitor-off-playful__cut, .la-monitor-off-playful.la-on .la-monitor-off-playful__cut { animation: la-monitor-off-playful-cut 1.13s both; }
.la-monitor-off-playful:hover .la-monitor-off-playful__fx-whole, .la-monitor-off-playful.la-on .la-monitor-off-playful__fx-whole { animation: la-monitor-off-playful-whole 1.13s both; }
.la-monitor-off-playful:hover .la-monitor-off-playful__fx-off, .la-monitor-off-playful.la-on .la-monitor-off-playful__fx-off { animation: la-monitor-off-playful-off 1.13s both; }
.la-monitor-off-playful:hover .la-monitor-off-playful__fx-logo, .la-monitor-off-playful.la-on .la-monitor-off-playful__fx-logo { animation: la-monitor-off-playful-logo 1.13s both; }
.la-monitor-off-playful:hover .la-monitor-off-playful__slash, .la-monitor-off-playful.la-on .la-monitor-off-playful__slash { animation: la-monitor-off-playful-slash 1.13s both; }
@keyframes la-monitor-off-playful-knock {
  0%, 70.71% { transform: none; animation-timing-function: steps(1, end); }
  70.8% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.61%, 100% { transform: none; }
}
@keyframes la-monitor-off-playful-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.73% { opacity: 0; animation-timing-function: steps(1, end); }
  68.14%, 100% { opacity: 1; }
}
@keyframes la-monitor-off-playful-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.73% { opacity: 1; animation-timing-function: steps(1, end); }
  68.14%, 100% { opacity: 0; }
}
@keyframes la-monitor-off-playful-off {
  0% { opacity: 0; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  13.27% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.01%, 67.26% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  67.35%, 100% { opacity: 0; transform: none; }
}
@keyframes la-monitor-off-playful-logo {
  0%, 22.12% { opacity: 1; transform: translate(9px, 12px); animation-timing-function: linear; }
  26.73% { opacity: 1; transform: translate(11.1px, 14.1px); animation-timing-function: linear; }
  41.59% { opacity: 1; transform: translate(17.8px, 7.4px); animation-timing-function: linear; }
  44.96% { opacity: 1; transform: translate(16.3px, 5.9px); animation-timing-function: linear; }
  61.06%, 100% { opacity: 1; transform: translate(9px, 13.2px); }
}
@keyframes la-monitor-off-playful-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  11.59% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  61.06% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  70.8%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-off-playful .la-monitor-off-playful__knock, .la-monitor-off-playful .la-monitor-off-playful__cut, .la-monitor-off-playful .la-monitor-off-playful__fx-whole, .la-monitor-off-playful .la-monitor-off-playful__fx-off, .la-monitor-off-playful .la-monitor-off-playful__fx-logo, .la-monitor-off-playful .la-monitor-off-playful__slash { animation: none !important; } }
`

export function MonitorOffPlayfulIcon({ size = 24, animate, className, ...props }: MonitorOffPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const saverId = `la-monitor-off-playful-saver-${uid}`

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
      className={`la-monitor-off-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={saverId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <ellipse className="la-monitor-off-playful__fx-logo" rx="2.8" ry="1.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-monitor-off-playful__knock">
        <g mask={`url(#${saverId})`}>
          <rect className="la-monitor-off-playful__fx-off" x="2" y="3" width="20" height="14" rx="2" fill="currentColor" stroke="none" />
        </g>
        <rect className="la-monitor-off-playful__fx-whole" x="2" y="3" width="20" height="14" rx="2" />
        <g className="la-monitor-off-playful__cut">
          <path d="M17 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 1.184-1.826" />
          <path d="M8.656 3H20a2 2 0 0 1 2 2v10a2 2 0 0 1-.293 1.042" />
        </g>
        <path d="M12 17v4" />
        <path d="M8 21h8" />
        <path className="la-monitor-off-playful__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default MonitorOffPlayfulIcon
