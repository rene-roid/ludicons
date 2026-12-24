import { type SVGProps, useId } from 'react'

export interface LecternIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Set up for the speaker: the desk is let down on its column with the microphone on it and raised to the right height, and there
// the microphone comes on.
const css = `
.la-lectern .la-lectern__fx-mic { opacity: 0; }
.la-lectern:hover .la-lectern__desk, .la-lectern.la-on .la-lectern__desk { animation: la-lectern-desk 1.05s both; }
.la-lectern:hover .la-lectern__fx-mic, .la-lectern.la-on .la-lectern__fx-mic { animation: la-lectern-mic 1.05s both; }
@keyframes la-lectern-desk {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 32% { transform: translateY(6px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-lectern-mic {
  0%, 50% { opacity: 1; stroke-width: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 76% { opacity: 1; stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; stroke-width: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-lectern .la-lectern__desk, .la-lectern .la-lectern__fx-mic { animation: none !important; } }
`

export function LecternIcon({ size = 24, animate, className, ...props }: LecternIconProps) {
  const id = `la-lectern-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-lectern${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-floor`}>
          <path d="M-1-1h26v23H-1z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-floor)`}>
        <g className="la-lectern__desk">
          <path d="M15 13h4a2 2 0 0 0 1.901-1.38l1.057-4.333A1 1 0 0 0 21 6H3a1 1 0 0 0-.958 1.287L3.1 11.621A2 2 0 0 0 5.001 13h4" />
          <path d="M15 22V11a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11" />
          <path d="M18 6V3a1 1 0 0 0-1-1h-3" />
          <path className="la-lectern__fx-mic" d="M14 2h.6" />
        </g>
      </g>
      <path d="M18 22H6" />
    </svg>
  )
}

export default LecternIcon
