import type { SVGProps } from 'react'

export interface MonitorCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The works: a second cog appears on the screen, meshed with the one on the corner, which drives it: they turn against
// each other in two strong clicks, and wind back as it goes away again.
const css = `
.la-monitor-cog .la-monitor-cog__cog { transform-box: view-box; transform-origin: 18px 6px; }
.la-monitor-cog .la-monitor-cog__fx-cog { transform-box: view-box; transform-origin: 9.4px 9.6px; transform: scale(0); }
.la-monitor-cog:hover .la-monitor-cog__cog, .la-monitor-cog.la-on .la-monitor-cog__cog { animation: la-monitor-cog-drive 1.2s both; }
.la-monitor-cog:hover .la-monitor-cog__fx-cog, .la-monitor-cog.la-on .la-monitor-cog__fx-cog { animation: la-monitor-cog-driven 1.2s both; }
@keyframes la-monitor-cog-drive {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 42% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62%, 70% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-monitor-cog-driven {
  0%, 2% { transform: rotate(-22.5deg) scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16% { transform: rotate(22.5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 42% { transform: rotate(-67.5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62%, 72% { transform: rotate(-157.5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: rotate(-22.5deg) scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-cog .la-monitor-cog__cog, .la-monitor-cog .la-monitor-cog__fx-cog { animation: none !important; } }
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
      <path d="M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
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
      <path className="la-monitor-cog__fx-cog" d="M12 9.6a2.6 2.6 0 0 1-5.2 0 2.6 2.6 0 0 1 5.2 0zM12.4 9.6h.6M11.52 11.72l.42.42M9.4 12.6v.6M7.28 11.72l-.42.42M6.4 9.6h-.6M7.28 7.48l-.42-.42M9.4 6.6V6M11.52 7.48l.42-.42" />
    </svg>
  )
}

export default MonitorCogIcon
