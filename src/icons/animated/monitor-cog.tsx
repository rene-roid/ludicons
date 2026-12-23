import type { SVGProps } from 'react'

export interface MonitorCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Being adjusted: the cog turns in two hard clicks and each one cranks the screen a notch further over on its stand, geared the
// other way; it holds, then unwinds and lets the screen back level.
const css = `
.la-monitor-cog__screen { transform-box: view-box; transform-origin: 12px 17px; }
.la-monitor-cog__cog { transform-box: view-box; transform-origin: 18px 6px; }
.la-monitor-cog:hover .la-monitor-cog__screen, .la-monitor-cog.la-on .la-monitor-cog__screen { animation: la-monitor-cog-crank 1.2s both; }
.la-monitor-cog:hover .la-monitor-cog__cog, .la-monitor-cog.la-on .la-monitor-cog__cog { animation: la-monitor-cog-click 1.2s both; }
@keyframes la-monitor-cog-crank {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 27% { transform: rotate(-2.5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41%, 54% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-monitor-cog-click {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 27% { transform: rotate(67.5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41%, 54% { transform: rotate(135deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-cog .la-monitor-cog__screen, .la-monitor-cog .la-monitor-cog__cog { animation: none !important; } }
`

export function MonitorCogIcon({ size = 24, animate, className, ...props }: MonitorCogIconProps) {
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
      className={`la-monitor-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-monitor-cog__screen">
        <path d="M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
        <g className="la-monitor-cog__cog">
          <path d="m14.305 7.53.923-.382" />
          <path d="m15.228 4.852-.923-.383" />
          <path d="m16.852 3.228-.383-.924" />
          <path d="m16.852 8.772-.383.923" />
          <path d="m19.148 3.228.383-.924" />
          <path d="m19.53 9.696-.382-.924" />
          <path d="m20.772 4.852.924-.383" />
          <path d="m20.772 7.148.924.383" />
          <circle cx="18" cy="6" r="3" />
        </g>
      </g>
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  )
}

export default MonitorCogIcon
