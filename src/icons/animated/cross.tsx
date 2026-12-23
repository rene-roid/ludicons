import { useId, type SVGProps } from 'react'

export interface CrossIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A pulse: the cross fills up solid from its heart and a heartbeat trace runs through it in white, flat, up, down and
// flat again, before the cross empties back to its outline.
const css = `
.la-cross .la-cross__fx-solid, .la-cross .la-cross__fx-flood, .la-cross .la-cross__fx-trace { opacity: 0; }
.la-cross .la-cross__fx-flood { transform-box: view-box; transform-origin: 12px 12px; }
.la-cross:hover .la-cross__fx-solid, .la-cross.la-on .la-cross__fx-solid { animation: la-cross-solid 1.2s both; }
.la-cross:hover .la-cross__fx-flood, .la-cross.la-on .la-cross__fx-flood { animation: la-cross-flood 1.2s both; }
.la-cross:hover .la-cross__fx-trace, .la-cross.la-on .la-cross__fx-trace { animation: la-cross-trace 1.2s both; }
@keyframes la-cross-solid {
  0% { opacity:0; animation-timing-function: steps(1, end); }
  4% { opacity:1; animation-timing-function: steps(1, end); }
  91.5%, 100% { opacity:0; }
}
@keyframes la-cross-flood {
  0% { transform:scale(.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 75% { transform:none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform:scale(.16); }
}
@keyframes la-cross-trace {
  0% { opacity:0; stroke-dashoffset:.95; animation-timing-function: steps(1, end); }
  22% { opacity:1; stroke-dashoffset:.95; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  50%, 56% { opacity:1; stroke-dashoffset:0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  75.9% { opacity:1; stroke-dashoffset:-.95; animation-timing-function: steps(1, end); }
  76% { opacity:0; stroke-dashoffset:-.95; animation-timing-function: steps(1, end); }
  100% { opacity:0; stroke-dashoffset:-.95; }
}
@media (prefers-reduced-motion: reduce) { .la-cross .la-cross__fx-solid, .la-cross .la-cross__fx-flood, .la-cross .la-cross__fx-trace { animation: none !important; } }
`

export function CrossIcon({ size = 24, animate, className, ...props }: CrossIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-cross${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${uid}-flood`}>
          <circle className="la-cross__fx-flood" cx="12" cy="12" r="12.5" />
        </clipPath>
        <mask id={`${uid}-trace`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-cross__fx-trace" pathLength={1} stroke="#000" strokeDasharray="1 3" d="M4 12h4.6l2-5.4 2.8 10.8 2-5.4H20" />
        </mask>
      </defs>
      <path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z" />
      <g clipPath={`url(#${uid}-flood)`}>
        <path className="la-cross__fx-solid" fill="currentColor" mask={`url(#${uid}-trace)`} d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z" />
      </g>
    </svg>
  )
}

export default CrossIcon
