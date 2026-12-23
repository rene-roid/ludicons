import { useId } from 'react'
import type { SVGProps } from 'react'

export interface HeaterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the heater glows, solid heat climbing from its feet to the top with the knobs and slats left as bright
// slots, and hot air streams off the top in waves until it cools back down.
const css = `
.la-heater { overflow: visible; }
.la-heater .la-heater__fx-glow, .la-heater .la-heater__fx-air-1, .la-heater .la-heater__fx-air-2 { opacity: 0; }
.la-heater:hover .la-heater__fx-glow, .la-heater.la-on .la-heater__fx-glow { animation: la-heater-glow 1.3s both; }
.la-heater:hover .la-heater__level, .la-heater.la-on .la-heater__level { animation: la-heater-level 1.3s both; }
.la-heater:hover .la-heater__waves, .la-heater.la-on .la-heater__waves { animation: la-heater-waves 1.3s both; }
.la-heater:hover .la-heater__fx-air-1, .la-heater.la-on .la-heater__fx-air-1 { animation: la-heater-air-1 1.3s both; }
.la-heater:hover .la-heater__fx-air-2, .la-heater.la-on .la-heater__fx-air-2 { animation: la-heater-air-2 1.3s both; }
@keyframes la-heater-glow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@keyframes la-heater-level {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { transform: translateY(-17px); animation-timing-function: linear; }
  72% { transform: translateY(-17px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-heater-waves {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.9% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.96; animation-timing-function: steps(1, end); }
  18% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  80% { opacity: 1; stroke-dasharray: .12 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-heater-air-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 1; transform: translateY(-2.6px); stroke-dasharray: .15 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { opacity: 1; transform: translateY(-4.8px); stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  42% { opacity: 1; transform: translateY(-5.4px); stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49% { opacity: 1; transform: translateY(-6.4px); stroke-dasharray: 1.05 2; stroke-dashoffset: -.55; animation-timing-function: steps(1, end); }
  49.1%, 100% { opacity: 0; }
}
@keyframes la-heater-air-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  49% { opacity: 1; transform: translateY(-2.6px); stroke-dasharray: .15 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { opacity: 1; transform: translateY(-4.8px); stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  69% { opacity: 1; transform: translateY(-5.4px); stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { opacity: 1; transform: translateY(-6.4px); stroke-dasharray: 1.05 2; stroke-dashoffset: -.55; animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-heater .la-heater__fx-glow, .la-heater .la-heater__level, .la-heater .la-heater__waves, .la-heater .la-heater__fx-air-1, .la-heater .la-heater__fx-air-2 { animation: none !important; } }
`

export function HeaterIcon({ size = 24, animate, className, ...props }: HeaterIconProps) {
  const id = `la-heater-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-heater${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-level`}><rect className="la-heater__level" x="0" y="21" width="24" height="18" /></clipPath>
        <mask id={`${id}-slots`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path d="M6 10h.01M6 14h.01M10 16v-4M14 16v-4M18 16v-4" />
          </g>
        </mask>
        <mask id={`${id}-cold`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-heater__level" x="0" y="21" width="24" height="18" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-heater__waves" pathLength={1} d="M11 8c2-3-2-3 0-6" />
      <path className="la-heater__waves" pathLength={1} d="M15.5 8c2-3-2-3 0-6" />
      <g mask={`url(#${id}-cold)`}>
        <path d="M6 10h.01" />
        <path d="M6 14h.01" />
        <path d="M10 16v-4" />
        <path d="M14 16v-4" />
        <path d="M18 16v-4" />
      </g>
      <path d="M20 6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3" />
      <path d="M5 20v2" />
      <path d="M19 20v2" />
      <g clipPath={`url(#${id}-level)`}>
        <g mask={`url(#${id}-slots)`}>
          <rect className="la-heater__fx-glow" x="2" y="6" width="20" height="14" rx="2" fill="currentColor" />
        </g>
      </g>
      <path className="la-heater__fx-air-1" pathLength={1} d="M8 8c2-3-2-3 0-6" />
      <path className="la-heater__fx-air-1" pathLength={1} d="M12.5 8c2-3-2-3 0-6" />
      <path className="la-heater__fx-air-1" pathLength={1} d="M17 8c2-3-2-3 0-6" />
      <path className="la-heater__fx-air-2" pathLength={1} d="M8 8c2-3-2-3 0-6" />
      <path className="la-heater__fx-air-2" pathLength={1} d="M12.5 8c2-3-2-3 0-6" />
      <path className="la-heater__fx-air-2" pathLength={1} d="M17 8c2-3-2-3 0-6" />
    </svg>
  )
}

export default HeaterIcon
