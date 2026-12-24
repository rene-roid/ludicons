import { type SVGProps, useId } from 'react'

export interface MessageCircleExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Attention: ink closes in from the outline until the message is one solid bubble, the stem of the exclamation
// mark shoots down it in white and its dot lands under it, and after a beat the bubble opens up again from the
// middle.
const css = `
.la-message-circle-exclamation-point .la-message-circle-exclamation-point__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-message-circle-exclamation-point .la-message-circle-exclamation-point__fx-ink, .la-message-circle-exclamation-point .la-message-circle-exclamation-point__fx-stem, .la-message-circle-exclamation-point .la-message-circle-exclamation-point__fx-dot { opacity: 0; }
.la-message-circle-exclamation-point:hover .la-message-circle-exclamation-point__hole, .la-message-circle-exclamation-point.la-on .la-message-circle-exclamation-point__hole { animation: la-message-circle-exclamation-point-hole 1.05s both; }
.la-message-circle-exclamation-point:hover .la-message-circle-exclamation-point__fx-ink, .la-message-circle-exclamation-point.la-on .la-message-circle-exclamation-point__fx-ink { animation: la-message-circle-exclamation-point-ink 1.05s both; }
.la-message-circle-exclamation-point:hover .la-message-circle-exclamation-point__fx-stem, .la-message-circle-exclamation-point.la-on .la-message-circle-exclamation-point__fx-stem { animation: la-message-circle-exclamation-point-stem 1.05s both; }
.la-message-circle-exclamation-point:hover .la-message-circle-exclamation-point__fx-dot, .la-message-circle-exclamation-point.la-on .la-message-circle-exclamation-point__fx-dot { animation: la-message-circle-exclamation-point-dot 1.05s both; }
@keyframes la-message-circle-exclamation-point-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16.19% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.95%, 100% { transform: none; }
}
@keyframes la-message-circle-exclamation-point-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.05%, 100% { opacity: 0; }
}
@keyframes la-message-circle-exclamation-point-stem {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 2.4px; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 2.4px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  25% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-message-circle-exclamation-point-dot {
  0% { opacity: 0; transform: translateY(-3px); stroke-width: 0px; animation-timing-function: steps(1, end); }
  23% { opacity: 1; transform: translateY(-3px); stroke-width: 0px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  34.5% { opacity: 1; transform: none; stroke-width: 2.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-exclamation-point .la-message-circle-exclamation-point__hole, .la-message-circle-exclamation-point .la-message-circle-exclamation-point__fx-ink, .la-message-circle-exclamation-point .la-message-circle-exclamation-point__fx-stem, .la-message-circle-exclamation-point .la-message-circle-exclamation-point__fx-dot { animation: none !important; } }
`

export function MessageCircleExclamationPointIcon({ size = 24, animate, className, ...props }: MessageCircleExclamationPointIconProps) {
  const id = `la-message-circle-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-message-circle-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-message-circle-exclamation-point__fx-stem" pathLength={1} d="M12 8v4" />
            <path className="la-message-circle-exclamation-point__fx-dot" d="M12 16h.01" />
            <path className="la-message-circle-exclamation-point__hole" fill="#000" d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <path className="la-message-circle-exclamation-point__hole" fill="#fff" stroke="#fff" d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z" />
        </mask>
      </defs>
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M12 8v4" />
        <path d="M12 16h.01" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-message-circle-exclamation-point__fx-ink" fill="currentColor" stroke="none" d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z" />
      </g>
    </svg>
  )
}

export default MessageCircleExclamationPointIcon
