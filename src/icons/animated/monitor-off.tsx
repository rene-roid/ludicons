import { useId, type SVGProps } from 'react'

export interface MonitorOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off: the slash pulls back into its corner, the monitor heals and its screen lights up solid; then
// the slash strikes through the light, which goes out from the cut to the corners.
const css = `
.la-monitor-off .la-monitor-off__fx-top, .la-monitor-off .la-monitor-off__fx-corner, .la-monitor-off .la-monitor-off__fx-light { opacity: 0; }
.la-monitor-off .la-monitor-off__fx-light { transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-off:hover .la-monitor-off__monitor, .la-monitor-off.la-on .la-monitor-off__monitor { animation: la-monitor-off-thud 1s both; }
.la-monitor-off:hover .la-monitor-off__slash, .la-monitor-off.la-on .la-monitor-off__slash { animation: la-monitor-off-slash 1s both; }
.la-monitor-off:hover .la-monitor-off__fx-light, .la-monitor-off.la-on .la-monitor-off__fx-light { animation: la-monitor-off-light 1s both; }
.la-monitor-off:hover .la-monitor-off__cut, .la-monitor-off.la-on .la-monitor-off__cut { animation: la-monitor-off-cut 1s both; }
.la-monitor-off:hover .la-monitor-off__fx-corner, .la-monitor-off.la-on .la-monitor-off__fx-corner { animation: la-monitor-off-corner 1s both; }
.la-monitor-off:hover .la-monitor-off__fx-top, .la-monitor-off.la-on .la-monitor-off__fx-top { animation: la-monitor-off-top 1s both; }
@keyframes la-monitor-off-thud {
  0% { transform: none; animation-timing-function: linear; }
  59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-monitor-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  49% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-monitor-off-light {
  0% { opacity: 0; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; transform: none; }
}
@keyframes la-monitor-off-cut {
  0% { opacity: 0; stroke-width: 6px; animation-timing-function: steps(1, end); }
  54% { opacity: 1; stroke-width: 6px; animation-timing-function: linear; }
  67% { opacity: 1; stroke-width: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { opacity: 1; stroke-width: 24px; }
}
@keyframes la-monitor-off-corner {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; animation-timing-function: steps(1, end); }
  56.5%, 100% { opacity: 0; }
}
@keyframes la-monitor-off-top {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.5% { opacity: 1; animation-timing-function: steps(1, end); }
  51%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-off .la-monitor-off__monitor, .la-monitor-off .la-monitor-off__slash, .la-monitor-off .la-monitor-off__fx-light, .la-monitor-off .la-monitor-off__cut, .la-monitor-off .la-monitor-off__fx-corner, .la-monitor-off .la-monitor-off__fx-top { animation: none !important; } }
`

export function MonitorOffIcon({ size = 24, animate, className, ...props }: MonitorOffIconProps) {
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
      className={`la-monitor-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-monitor-off-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-monitor-off__cut" stroke="#000" strokeWidth={6} d="m0 0 24 24" />
        </mask>
      </defs>
      <g className="la-monitor-off__monitor">
        <path d="M17 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 1.184-1.826" />
        <path d="M8.656 3H20a2 2 0 0 1 2 2v10a2 2 0 0 1-.293 1.042" />
        <path className="la-monitor-off__fx-top" d="M3.184 3.174A2 2 0 0 1 4 3h4.656" />
        <path className="la-monitor-off__fx-corner" d="M21.707 16.042A2 2 0 0 1 20 17h-3" />
        <g mask={`url(#la-monitor-off-lit-${uid})`}>
          <path className="la-monitor-off__fx-light" fill="currentColor" stroke="none" d="M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
        </g>
        <path className="la-monitor-off__slash" pathLength={1} d="m2 2 20 20" />
        <path d="M12 17v4" />
        <path d="M8 21h8" />
      </g>
    </svg>
  )
}

export default MonitorOffIcon
