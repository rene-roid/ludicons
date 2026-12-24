import { type SVGProps, useId } from 'react'

export interface SquarePiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Three point one four: the box is the window of a slot machine; the reel winds back, then rolls down and stops on 3., on 1 and on 4,
// one after another, and comes round to pi again. The reel is cut off behind the frame, which is drawn on top.
const css = `
.la-square-pi .la-square-pi__fx-digits { opacity: 0; }
.la-square-pi:hover .la-square-pi__reel, .la-square-pi.la-on .la-square-pi__reel { animation: la-square-pi-reel 1.3s both; }
.la-square-pi:hover .la-square-pi__fx-digits, .la-square-pi.la-on .la-square-pi__fx-digits { animation: la-square-pi-digits 1.3s both; }
@keyframes la-square-pi-reel {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.15% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.15%, 29.23% { transform: translateY(14px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.46%, 50.77% { transform: translateY(28px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 73.85% { transform: translateY(42px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.23% { transform: translateY(56px); animation-timing-function: steps(1, end); }
  89.31%, 100% { transform: none; }
}
@keyframes la-square-pi-digits {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; animation-timing-function: steps(1, end); }
  89.31%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-pi .la-square-pi__reel, .la-square-pi .la-square-pi__fx-digits { animation: none !important; } }
`

export function SquarePiIcon({ size = 24, animate, className, ...props }: SquarePiIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const windowId = `la-square-pi-window-${uid}`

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
      className={`la-square-pi${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={windowId}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${windowId})`}>
        <g className="la-square-pi__reel">
          <path d="M7 7h10" />
          <path d="M10 7v10" />
          <path d="M16 17a2 2 0 0 1-2-2V7" />
          <path className="la-square-pi__fx-digits" d="M8-7h5.8l-3.2 4c1.9 0 3.2 1.2 3.2 2.9C13.8 1.7 12.4 3 10.6 3c-1.2 0-2.1-.5-2.7-1.3M17.5 3h.01" />
          <path className="la-square-pi__fx-digits" d="M9.2-18.8 12.5-21v10M9.2-11h6.6" />
          <path className="la-square-pi__fx-digits" d="M14.5-25v-10L8-28h9" />
          <path className="la-square-pi__fx-digits" d="M7-49h10M10-49v10M16-39a2 2 0 0 1-2-2v-8" />
        </g>
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquarePiIcon
