import { type SVGProps, useId } from 'react'

export interface BigWaveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A wave breaks: it draws back to the shore line on the left, swells up again, throws its lip over the top, curls under and
// runs out over the water, while the swell below rolls on by one whole wave.
const css = `
.la-big-wave .la-big-wave__fx-sea { opacity: 0; }
.la-big-wave .la-big-wave__wave { transform-box: view-box; transform-origin: 2px 15px; }
.la-big-wave:hover .la-big-wave__wave, .la-big-wave.la-on .la-big-wave__wave { animation: la-big-wave-wave 1s both; }
.la-big-wave:hover .la-big-wave__swell, .la-big-wave.la-on .la-big-wave__swell { animation: la-big-wave-swell 1s both; }
.la-big-wave:hover .la-big-wave__fx-sea, .la-big-wave.la-on .la-big-wave__fx-sea { animation: la-big-wave-sea 1s both; }
@keyframes la-big-wave-wave {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; stroke-width: 2; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .8; stroke-width: 2; transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .8; stroke-width: 2; transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  70% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; stroke-width: 2.8; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; stroke-width: 2; transform: none; }
}
@keyframes la-big-wave-swell {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4% { opacity: 0; animation-timing-function: steps(1, end); }
  93%, 100% { opacity: 1; }
}
@keyframes la-big-wave-sea {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  92% { opacity: 1; transform: translate(10px, 0px); animation-timing-function: steps(1, end); }
  93%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-big-wave .la-big-wave__wave, .la-big-wave .la-big-wave__swell, .la-big-wave .la-big-wave__fx-sea { animation: none !important; } }
`

export function BigWaveIcon({ size = 24, animate, className, ...props }: BigWaveIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const seaId = `la-big-wave-sea-${uid}`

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
      className={`la-big-wave${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={seaId}>
          <rect width="21.6" height="7" x="1.2" y="17" />
        </clipPath>
      </defs>
      <path d="M2 14c.6.5 1.2 1 2.5 1 .633 0 1.106-.128 1.5-.32" />
      <path className="la-big-wave__swell" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path className="la-big-wave__wave" pathLength={1} d="M2 7.383C4.583 5.313 6.397 3 10 3c1.984 0 3.63 1.083 3.946 2.504.06.27-.17.496-.446.496a1 1 0 1 0 0 9c3 0 3-2 6-2 1.3 0 1.9.5 2.5 1" />
      <g clipPath={`url(#${seaId})`}>
        <path className="la-big-wave__fx-sea" d="M-10.5 19c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      </g>
    </svg>
  )
}

export default BigWaveIcon
