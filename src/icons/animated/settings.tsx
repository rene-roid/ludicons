import type { SVGProps } from 'react'

export interface SettingsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Put into gear: a small solid pinion pops up in the corner, the gear makes room and meshes with it, and the two drive
// each other round, tooth by tooth, half a turn before the pinion drops out again.
const css = `
.la-settings .la-settings__fx-pinion { opacity: 0; }
.la-settings .la-settings__fx-drive { opacity: 0; }
.la-settings:hover .la-settings__fx-drive, .la-settings.la-on .la-settings__fx-drive { opacity: 1; }
.la-settings .la-settings__gear, .la-settings .la-settings__wheel { transform-box: view-box; transform-origin: 12px 12px; }
.la-settings .la-settings__fx-pinion, .la-settings .la-settings__fx-drive { transform-box: view-box; transform-origin: 0 0; }
.la-settings:hover .la-settings__gear, .la-settings.la-on .la-settings__gear { animation: la-settings-gear 1.2s both; }
.la-settings:hover .la-settings__wheel, .la-settings.la-on .la-settings__wheel { animation: la-settings-wheel 1.2s both; }
.la-settings:hover .la-settings__fx-pinion, .la-settings.la-on .la-settings__fx-pinion { animation: la-settings-fx-pinion 1.2s both; }
.la-settings:hover .la-settings__fx-drive, .la-settings.la-on .la-settings__fx-drive { animation: la-settings-fx-drive 1.2s both; }
@keyframes la-settings-gear {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  16%, 80% { transform: translate(-3.1px, -3.1px) scale(0.72); stroke-width: 2.7; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-settings-wheel {
  0%, 12% { transform: none; animation-timing-function: ease-in-out; }
  86% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  86.1%, 100% { transform: none; }
}
@keyframes la-settings-fx-pinion {
  0% { opacity: 0; transform: translate(20.5px, 20.5px) scale(.2); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translate(20.5px, 20.5px) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17%, 80% { opacity: 1; transform: translate(18px, 18px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; transform: translate(20.5px, 20.5px) scale(.2); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: translate(20.5px, 20.5px) scale(.2); }
}
@keyframes la-settings-fx-drive {
  0%, 12% { transform: rotate(22.5deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: rotate(-247.5deg); }
}
@media (prefers-reduced-motion: reduce) { .la-settings .la-settings__gear, .la-settings .la-settings__wheel, .la-settings .la-settings__fx-pinion, .la-settings .la-settings__fx-drive { animation: none !important; } }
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
        <g className="la-settings__wheel">
          <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
          <circle cx="12" cy="12" r="3" />
        </g>
      </g>
      <g className="la-settings__fx-pinion">
        <path className="la-settings__fx-drive" strokeWidth={1} fill="currentColor" fillRule="evenodd" d="M4.24 -1.16 4.24 1.16 2.39 1.26 1.26 2.39 1.16 4.24 -1.16 4.24 -1.26 2.39 -2.39 1.26 -4.24 1.16 -4.24 -1.16 -2.39 -1.26 -1.26 -2.39 -1.16 -4.24 1.16 -4.24 1.26 -2.39 2.39 -1.26zM1.7 0a1.7 1.7 0 1 0-3.4 0a1.7 1.7 0 1 0 3.4 0z" />
      </g>
    </svg>
  )
}

export default SettingsIcon
