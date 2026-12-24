import { type SVGProps, useId } from 'react'

export interface LuggageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ready to go: the pull-out handle is pushed down into the case, and drawn up again to its full length.
const css = `
.la-luggage:hover .la-luggage__handle, .la-luggage.la-on .la-luggage__handle { animation: la-luggage-handle 0.85s both; }
@keyframes la-luggage-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28%, 42% { transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .15, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-luggage .la-luggage__handle { animation: none !important; } }
`

export function LuggageIcon({ size = 24, animate, className, ...props }: LuggageIconProps) {
  const id = `la-luggage-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-luggage${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-case`}>
          <path d="M0 0h24v19H0z" />
        </clipPath>
      </defs>
      <path d="M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2" />
      <g clipPath={`url(#${id}-case)`}>
        <path className="la-luggage__handle" d="M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14" />
      </g>
      <path d="M10 20h4" />
      <circle cx="16" cy="20" r="2" />
      <circle cx="8" cy="20" r="2" />
    </svg>
  )
}

export default LuggageIcon
