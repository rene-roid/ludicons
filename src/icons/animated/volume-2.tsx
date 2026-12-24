import { type SVGProps } from 'react'

export interface Volume2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Full volume: twice, a new wave comes out of the speaker and the whole train rolls on one place, the front one dying away at the edge.
// Shared by the volumes: the louder the setting, the further the waves get. The stroke width is counter-scaled, so a wave
// keeps its line weight as it grows.
const css = `
.la-volume-2 .la-volume-2__fx-new { opacity: 0; }
.la-volume-2 .la-volume-2__near { transform-box: view-box; transform-origin: 12px 12px; }
.la-volume-2 .la-volume-2__fx-new { transform-box: view-box; transform-origin: 12px 12px; }
.la-volume-2 .la-volume-2__far { transform-box: view-box; transform-origin: 13px 12px; }
.la-volume-2:hover .la-volume-2__far, .la-volume-2.la-on .la-volume-2__far { animation: la-volume-2-far 0.8s both; }
.la-volume-2:hover .la-volume-2__near, .la-volume-2.la-on .la-volume-2__near { animation: la-volume-2-near 0.8s both; }
.la-volume-2:hover .la-volume-2__fx-new, .la-volume-2.la-on .la-volume-2__fx-new { animation: la-volume-2-new 0.8s both; }
@keyframes la-volume-2-far {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, .2, .8, 1); }
  16.25% { opacity: 1; transform: scale(1.12); stroke-width: 0px; animation-timing-function: steps(1, end); }
  47.5% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, .2, .8, 1); }
  63.75% { opacity: 1; transform: scale(1.12); stroke-width: 0px; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-volume-2-near {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  13.38% { opacity: 1; transform: translate(-1.32px, 0px) scale(1.68, 1.46); stroke-width: 1.27px; animation-timing-function: linear; }
  21.75% { opacity: 1; transform: translate(-2.25px, 0px) scale(2.16, 1.79); stroke-width: 1.01px; animation-timing-function: linear; }
  30.13% { opacity: 1; transform: translate(-2.83px, 0px) scale(2.45, 2); stroke-width: 0.9px; animation-timing-function: linear; }
  38.5% { opacity: 1; transform: translate(-3.11px, 0px) scale(2.6, 2.1); stroke-width: 0.85px; animation-timing-function: linear; }
  46.88% { opacity: 1; transform: translate(-3.18px, 0px) scale(2.64, 2.12); stroke-width: 0.84px; animation-timing-function: steps(1, end); }
  47.5% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  52.5% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  60.88% { opacity: 1; transform: translate(-1.32px, 0px) scale(1.68, 1.46); stroke-width: 1.27px; animation-timing-function: linear; }
  69.25% { opacity: 1; transform: translate(-2.25px, 0px) scale(2.16, 1.79); stroke-width: 1.01px; animation-timing-function: linear; }
  77.63% { opacity: 1; transform: translate(-2.83px, 0px) scale(2.45, 2); stroke-width: 0.9px; animation-timing-function: linear; }
  86% { opacity: 1; transform: translate(-3.11px, 0px) scale(2.6, 2.1); stroke-width: 0.85px; animation-timing-function: linear; }
  94.38% { opacity: 1; transform: translate(-3.18px, 0px) scale(2.64, 2.12); stroke-width: 0.84px; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-volume-2-new {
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
@media (prefers-reduced-motion: reduce) { .la-volume-2 .la-volume-2__far, .la-volume-2 .la-volume-2__near, .la-volume-2 .la-volume-2__fx-new { animation: none !important; } }
`

export function Volume2Icon({ size = 24, animate, className, ...props }: Volume2IconProps) {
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
      className={`la-volume-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
      <path className="la-volume-2__near" d="M16 9a5 5 0 0 1 0 6" />
      <path className="la-volume-2__far" d="M19.364 18.364a9 9 0 0 0 0-12.728" />
      <path className="la-volume-2__fx-new" d="M16 9a5 5 0 0 1 0 6" />
    </svg>
  )
}

export default Volume2Icon
