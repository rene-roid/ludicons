import { type SVGProps } from 'react'

export interface SettingsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Adjusting: the gear winds back a little, then turns half way round in one smooth sweep and slows to a stop on
// its teeth.
const css = `
.la-settings .la-settings__gear { transform-box: view-box; transform-origin: 12px 12px; }
.la-settings:hover .la-settings__gear, .la-settings.la-on .la-settings__gear { animation: la-settings-gear 1s both; }
@keyframes la-settings-gear {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19% { transform: rotate(-28deg); animation-timing-function: cubic-bezier(.45, 0, .15, 1); }
  96% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-settings .la-settings__gear { animation: none !important; } }
`

export function SettingsIcon({ size = 24, animate, className, ...props }: SettingsIconProps) {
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
      className={`la-settings${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-settings__gear">
        <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
        <circle cx="12" cy="12" r="3" />
      </g>
    </svg>
  )
}

export default SettingsIcon
