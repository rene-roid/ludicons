import type { SVGProps } from 'react'

export interface MonitorOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off: the slash pulls back up into its corner and the monitor heals whole behind it; the screensaver's logo comes on and
// drifts across the screen, until the slash strikes down again: the picture dies, each cut opens as the slash reaches it, and the
// blow knocks the whole monitor a pixel along the slash. The slash is gated while it is shorter than its caps.
const css = `
.la-monitor-off__fx-tl, .la-monitor-off__fx-br, .la-monitor-off__fx-logo { opacity: 0; }
.la-monitor-off:hover .la-monitor-off__set, .la-monitor-off.la-on .la-monitor-off__set { animation: la-monitor-off-knock 1.15s steps(1, end) both; }
.la-monitor-off:hover .la-monitor-off__gate, .la-monitor-off.la-on .la-monitor-off__gate { animation: la-monitor-off-gate 1.15s steps(1, end) both; }
.la-monitor-off:hover .la-monitor-off__slash, .la-monitor-off.la-on .la-monitor-off__slash { animation: la-monitor-off-slash 1.15s both; }
.la-monitor-off:hover .la-monitor-off__fx-br, .la-monitor-off.la-on .la-monitor-off__fx-br { animation: la-monitor-off-heal-br 1.15s steps(1, end) both; }
.la-monitor-off:hover .la-monitor-off__fx-tl, .la-monitor-off.la-on .la-monitor-off__fx-tl { animation: la-monitor-off-heal-tl 1.15s steps(1, end) both; }
.la-monitor-off:hover .la-monitor-off__fx-logo, .la-monitor-off.la-on .la-monitor-off__fx-logo { animation: la-monitor-off-drift 1.15s both, la-monitor-off-picture 1.15s steps(1, end) both; }
@keyframes la-monitor-off-knock {
  0% { transform: none; }
  63% { transform: translate(1px, 1px); }
  73%, 100% { transform: none; }
}
@keyframes la-monitor-off-gate {
  0% { opacity: 1; }
  13.5% { opacity: 0; }
  56%, 100% { opacity: 1; }
}
@keyframes la-monitor-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  14%, 54% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-monitor-off-heal-br {
  0% { opacity: 0; }
  7% { opacity: 1; }
  61.5%, 100% { opacity: 0; }
}
@keyframes la-monitor-off-heal-tl {
  0% { opacity: 0; }
  13% { opacity: 1; }
  58%, 100% { opacity: 0; }
}
@keyframes la-monitor-off-drift {
  0%, 17% { transform: translate(7px, 13px); animation-timing-function: linear; }
  38% { transform: translate(13px, 7px); animation-timing-function: linear; }
  52%, 100% { transform: translate(17px, 11px); }
}
@keyframes la-monitor-off-picture {
  0% { opacity: 0; }
  17% { opacity: 1; }
  59%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-off .la-monitor-off__set, .la-monitor-off .la-monitor-off__gate, .la-monitor-off .la-monitor-off__slash, .la-monitor-off .la-monitor-off__fx-br, .la-monitor-off .la-monitor-off__fx-tl, .la-monitor-off .la-monitor-off__fx-logo { animation: none !important; } }
`

export function MonitorOffIcon({ size = 24, animate, className, ...props }: MonitorOffIconProps) {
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
      className={`la-monitor-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-monitor-off__set">
        <path d="M12 17v4" />
        <path d="M17 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 1.184-1.826" />
        <path d="M8 21h8" />
        <path d="M8.656 3H20a2 2 0 0 1 2 2v10a2 2 0 0 1-.293 1.042" />
        <path className="la-monitor-off__fx-tl" d="M3.184 3.174A2 2 0 0 1 4 3h4.656" />
        <path className="la-monitor-off__fx-br" d="M17 17h3a2 2 0 0 0 1.707-.958" />
        <rect className="la-monitor-off__fx-logo" x="-3" y="-2" width="6" height="4" rx="1.6" fill="currentColor" stroke="none" />
        <g className="la-monitor-off__gate">
          <path className="la-monitor-off__slash" pathLength={1} d="m2 2 20 20" />
        </g>
      </g>
    </svg>
  )
}

export default MonitorOffIcon
