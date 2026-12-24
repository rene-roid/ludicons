import { type SVGProps, useId } from 'react'

export interface SunMoonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Day to night and back: the rays draw in and the edge of the sun goes with them while the moon fills with light from
// its rim; it shines alone for a moment, then the moon opens up again and the sun comes back out round it.
const css = `
.la-sun-moon .la-sun-moon__hole { transform-box: view-box; transform-origin: 14px 10px; }
.la-sun-moon .la-sun-moon__fx-ink { opacity: 0; }
.la-sun-moon:hover .la-sun-moon__ray-0, .la-sun-moon.la-on .la-sun-moon__ray-0 { animation: la-sun-moon-ray-0 1s both; }
.la-sun-moon:hover .la-sun-moon__ray-1, .la-sun-moon.la-on .la-sun-moon__ray-1 { animation: la-sun-moon-ray-1 1s both; }
.la-sun-moon:hover .la-sun-moon__ray-2, .la-sun-moon.la-on .la-sun-moon__ray-2 { animation: la-sun-moon-ray-2 1s both; }
.la-sun-moon:hover .la-sun-moon__arc, .la-sun-moon.la-on .la-sun-moon__arc { animation: la-sun-moon-arc 1s both; }
.la-sun-moon:hover .la-sun-moon__hole, .la-sun-moon.la-on .la-sun-moon__hole { animation: la-sun-moon-hole 1s both; }
.la-sun-moon:hover .la-sun-moon__fx-ink, .la-sun-moon.la-on .la-sun-moon__fx-ink { animation: la-sun-moon-fx-ink 1s both; }
@keyframes la-sun-moon-ray-0 {
  0% { stroke-dasharray: 2 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  15% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.99; stroke-width: 2px; animation-timing-function: linear; }
  20%, 74% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.99; stroke-width: 0px; animation-timing-function: linear; }
  79% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.99; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  97%, 100% { stroke-dasharray: 3 60; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-sun-moon-ray-1 {
  0%, 4% { stroke-dasharray: 1.776 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.766; stroke-width: 2px; animation-timing-function: linear; }
  24%, 70% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.766; stroke-width: 0px; animation-timing-function: linear; }
  75% { stroke-dasharray: 0.01 60; stroke-dashoffset: -1.766; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  93%, 100% { stroke-dasharray: 2.776 60; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-sun-moon-ray-2 {
  0%, 8% { stroke-dasharray: 2 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  23% { stroke-dasharray: 0.01 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: linear; }
  28%, 66% { stroke-dasharray: 0.01 60; stroke-dashoffset: 0; stroke-width: 0px; animation-timing-function: linear; }
  71% { stroke-dasharray: 0.01 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  89%, 100% { stroke-dasharray: 3 60; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-sun-moon-arc {
  0%, 6% { stroke-dasharray: 6.283 60; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29% { stroke-dasharray: 0.01 60; stroke-dashoffset: -6.273; stroke-width: 2px; animation-timing-function: linear; }
  34%, 56% { stroke-dasharray: 0.01 60; stroke-dashoffset: -6.273; stroke-width: 0px; animation-timing-function: linear; }
  61% { stroke-dasharray: 0.01 60; stroke-dashoffset: -6.273; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  79%, 100% { stroke-dasharray: 7.283 60; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-sun-moon-hole {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44%, 56% { transform: scale(.4); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-sun-moon-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  91%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sun-moon .la-sun-moon__ray-0, .la-sun-moon .la-sun-moon__ray-1, .la-sun-moon .la-sun-moon__ray-2, .la-sun-moon .la-sun-moon__arc, .la-sun-moon .la-sun-moon__hole, .la-sun-moon .la-sun-moon__fx-ink { animation: none !important; } }
`

export function SunMoonIcon({ size = 24, animate, className, ...props }: SunMoonIconProps) {
  const id = `la-sun-moon-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-sun-moon${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-light`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-sun-moon__hole" cx="14" cy="10" r="14.5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-sun-moon__ray-0" d="M12 2v2" />
      <path className="la-sun-moon__ray-1" d="m19 5-1.256 1.256" />
      <path className="la-sun-moon__ray-2" d="M20 12h2" />
      <path className="la-sun-moon__arc" d="M16 12a4 4 0 0 0-4-4" />
      <g mask={`url(#${id}-light)`}>
        <path className="la-sun-moon__fx-ink" fill="currentColor" stroke="none" d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715" />
      </g>
      <path d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715" />
    </svg>
  )
}

export default SunMoonIcon
