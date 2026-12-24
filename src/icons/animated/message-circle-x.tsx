import { type SVGProps, useId } from 'react'

export interface MessageCircleXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rejected: ink closes in from the outline until the message is one solid bubble, the X is struck across it in
// white with two strokes, one after the other, and the bubble opens up again from the middle.
const css = `
.la-message-circle-x .la-message-circle-x__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-message-circle-x .la-message-circle-x__fx-ink, .la-message-circle-x .la-message-circle-x__fx-cut-1, .la-message-circle-x .la-message-circle-x__fx-cut-2 { opacity: 0; }
.la-message-circle-x:hover .la-message-circle-x__hole, .la-message-circle-x.la-on .la-message-circle-x__hole { animation: la-message-circle-x-hole 1.05s both; }
.la-message-circle-x:hover .la-message-circle-x__fx-ink, .la-message-circle-x.la-on .la-message-circle-x__fx-ink { animation: la-message-circle-x-ink 1.05s both; }
.la-message-circle-x:hover .la-message-circle-x__fx-cut-1, .la-message-circle-x.la-on .la-message-circle-x__fx-cut-1 { animation: la-message-circle-x-cut-1 1.05s both; }
.la-message-circle-x:hover .la-message-circle-x__fx-cut-2, .la-message-circle-x.la-on .la-message-circle-x__fx-cut-2 { animation: la-message-circle-x-cut-2 1.05s both; }
@keyframes la-message-circle-x-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16.19% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.95%, 100% { transform: none; }
}
@keyframes la-message-circle-x-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.05%, 100% { opacity: 0; }
}
@keyframes la-message-circle-x-cut-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  24%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-circle-x-cut-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  26% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  37%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-x .la-message-circle-x__hole, .la-message-circle-x .la-message-circle-x__fx-ink, .la-message-circle-x .la-message-circle-x__fx-cut-1, .la-message-circle-x .la-message-circle-x__fx-cut-2 { animation: none !important; } }
`

export function MessageCircleXIcon({ size = 24, animate, className, ...props }: MessageCircleXIconProps) {
  const id = `la-message-circle-x-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-message-circle-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-message-circle-x__fx-cut-1" pathLength={1} d="m15 9-6 6" />
            <path className="la-message-circle-x__fx-cut-2" pathLength={1} d="m9 9 6 6" />
            <path className="la-message-circle-x__hole" fill="#000" d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <path className="la-message-circle-x__hole" fill="#fff" stroke="#fff" d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z" />
        </mask>
      </defs>
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
      <g mask={`url(#${id}-bare)`}>
        <path d="m15 9-6 6" />
        <path d="m9 9 6 6" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-message-circle-x__fx-ink" fill="currentColor" stroke="none" d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z" />
      </g>
    </svg>
  )
}

export default MessageCircleXIcon
