import { type SVGProps } from 'react'

export interface Volume1IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Half volume: twice, a new wave comes out of the speaker and takes the place of the one that was there, which travels on and dies away.
// Shared by the volumes: the louder the setting, the further the waves get. The stroke width is counter-scaled, so a wave keeps
// its line weight as it grows.
const css = `
.la-volume-1 .la-volume-1__fx-new { opacity: 0; }
.la-volume-1 .la-volume-1__wave { transform-box: view-box; transform-origin: 12px 12px; }
.la-volume-1 .la-volume-1__fx-new { transform-box: view-box; transform-origin: 12px 12px; }
.la-volume-1:hover .la-volume-1__wave, .la-volume-1.la-on .la-volume-1__wave { animation: la-volume-1-wave 0.8s both; }
.la-volume-1:hover .la-volume-1__fx-new, .la-volume-1.la-on .la-volume-1__fx-new { animation: la-volume-1-new 0.8s both; }
@keyframes la-volume-1-wave {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .2, .6, 1); }
  41.25% { opacity: 1; transform: translate(-2.39px, 0px) scale(2.23, 1.84); stroke-width: 0px; animation-timing-function: steps(1, end); }
  47.5% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .2, .6, 1); }
  88.75% { opacity: 1; transform: translate(-2.39px, 0px) scale(2.23, 1.84); stroke-width: 0px; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-volume-1-new {
  0% { opacity: 0; transform: scale(.45); stroke-width: 4.4px; animation-timing-function: steps(1, end); }
  16.25% { opacity: 1; transform: scale(0.45); stroke-width: 4.44px; animation-timing-function: linear; }
  22.38% { opacity: 1; transform: scale(0.68); stroke-width: 2.95px; animation-timing-function: linear; }
  28.5% { opacity: 1; transform: scale(0.84); stroke-width: 2.38px; animation-timing-function: linear; }
  34.63% { opacity: 1; transform: scale(0.94); stroke-width: 2.13px; animation-timing-function: linear; }
  40.75% { opacity: 1; transform: scale(0.99); stroke-width: 2.02px; animation-timing-function: linear; }
  46.88% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  47.5% { opacity: 0; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  63.75% { opacity: 1; transform: scale(0.45); stroke-width: 4.44px; animation-timing-function: linear; }
  69.88% { opacity: 1; transform: scale(0.68); stroke-width: 2.95px; animation-timing-function: linear; }
  76% { opacity: 1; transform: scale(0.84); stroke-width: 2.38px; animation-timing-function: linear; }
  82.13% { opacity: 1; transform: scale(0.94); stroke-width: 2.13px; animation-timing-function: linear; }
  88.25% { opacity: 1; transform: scale(0.99); stroke-width: 2.02px; animation-timing-function: linear; }
  94.38% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  95.25%, 100% { opacity: 0; transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-volume-1 .la-volume-1__wave, .la-volume-1 .la-volume-1__fx-new { animation: none !important; } }
`

export function Volume1Icon({ size = 24, animate, className, ...props }: Volume1IconProps) {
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
      className={`la-volume-1${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
      <path className="la-volume-1__wave" d="M16 9a5 5 0 0 1 0 6" />
      <path className="la-volume-1__fx-new" d="M16 9a5 5 0 0 1 0 6" />
    </svg>
  )
}

export default Volume1Icon
