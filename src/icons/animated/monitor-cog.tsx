import { type SVGProps, useId } from 'react'

export interface MonitorCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Adjusted: the cog winds back and turns two hard clicks, and each one brings the light of the screen up a
// step, half way, then full; the cog runs back and the light goes down with it.
const css = `
.la-monitor-cog .la-monitor-cog__fx-light { opacity: 0; }
.la-monitor-cog .la-monitor-cog__cog { transform-box: view-box; transform-origin: 18px 6px; }
.la-monitor-cog:hover .la-monitor-cog__cog, .la-monitor-cog.la-on .la-monitor-cog__cog { animation: la-monitor-cog-cog 1s both; }
.la-monitor-cog:hover .la-monitor-cog__fx-light, .la-monitor-cog.la-on .la-monitor-cog__fx-light { animation: la-monitor-cog-light 1s both; }
@keyframes la-monitor-cog-cog {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14%, 17% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  34%, 40% { transform: rotate(60deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  58%, 69% { transform: rotate(150deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-monitor-cog-light {
  0% { opacity: 0; transform: translate(0px, 13px); animation-timing-function: steps(1, end); }
  17% { opacity: 1; transform: translate(0px, 13px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  34%, 40% { opacity: 1; transform: translate(0px, 6px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  58%, 69% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 1; transform: translate(0px, 13px); animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; transform: translate(0px, 13px); }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-cog .la-monitor-cog__cog, .la-monitor-cog .la-monitor-cog__fx-light { animation: none !important; } }
`

export function MonitorCogIcon({ size = 24, animate, className, ...props }: MonitorCogIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const glassId = `la-monitor-cog-glass-${uid}`
  const clearId = `la-monitor-cog-clear-${uid}`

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
      <defs>
        <clipPath id={glassId}>
          <path d="M2 3h20v13H2z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={clearId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <circle cx="18" cy="6" r="6.2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g clipPath={`url(#${glassId})`} mask={`url(#${clearId})`}>
        <path className="la-monitor-cog__fx-light" fill="currentColor" stroke="none" d="M2 3h20v14H2z" />
      </g>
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
    </svg>
  )
}

export default MonitorCogIcon
