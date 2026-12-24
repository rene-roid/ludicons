import { type SVGProps, useId } from 'react'

export interface MessageCircleCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent, delivered, read: the tick is flicked in as the message goes out, a second tick joins it, and then the bubble floods with
// ink round the two of them, white on solid: they have seen it. The ink opens from the middle and only the one tick is left.
// Two masks hand the ticks over from ink to cut-out exactly where the flood has reached.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-circle-check .la-message-circle-check__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-check .la-message-circle-check__fx-ink, .la-message-circle-check .la-message-circle-check__fx-two { opacity: 0; }
.la-message-circle-check .la-message-circle-check__fx-in, .la-message-circle-check .la-message-circle-check__fx-out { transform: scale(0); transform-box: view-box; transform-origin: 12px 12px; }
.la-message-circle-check:hover .la-message-circle-check__bubble, .la-message-circle-check.la-on .la-message-circle-check__bubble { animation: la-message-circle-check-bubble 1.25s both; }
.la-message-circle-check:hover .la-message-circle-check__pair, .la-message-circle-check.la-on .la-message-circle-check__pair { animation: la-message-circle-check-pair 1.25s both; }
.la-message-circle-check:hover .la-message-circle-check__tick, .la-message-circle-check.la-on .la-message-circle-check__tick { animation: la-message-circle-check-tick 1.25s both; }
.la-message-circle-check:hover .la-message-circle-check__fx-ink, .la-message-circle-check.la-on .la-message-circle-check__fx-ink { animation: la-message-circle-check-ink 1.25s both; }
.la-message-circle-check:hover .la-message-circle-check__fx-two, .la-message-circle-check.la-on .la-message-circle-check__fx-two { animation: la-message-circle-check-two 1.25s both; }
.la-message-circle-check:hover .la-message-circle-check__fx-in, .la-message-circle-check.la-on .la-message-circle-check__fx-in { animation: la-message-circle-check-in 1.25s both; }
.la-message-circle-check:hover .la-message-circle-check__fx-out, .la-message-circle-check.la-on .la-message-circle-check__fx-out { animation: la-message-circle-check-out 1.25s both; }
@keyframes la-message-circle-check-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2%, 100% { transform: none; }
}
@keyframes la-message-circle-check-pair {
  0%, 30.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 81.6% { transform: translateX(-2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.8%, 100% { transform: none; }
}
@keyframes la-message-circle-check-tick {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.4%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-circle-check-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48% { opacity: 1; animation-timing-function: steps(1, end); }
  85.68%, 100% { opacity: 0; }
}
@keyframes la-message-circle-check-two {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: steps(1, end); }
  34.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.2%, 81.52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  81.6%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-circle-check-in {
  0%, 51.2% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  62.4%, 85.52% { transform: scale(1); animation-timing-function: steps(1, end); }
  85.6%, 100% { transform: scale(0); }
}
@keyframes la-message-circle-check-out {
  0%, 76.8% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  85.44%, 85.52% { transform: scale(1); animation-timing-function: steps(1, end); }
  85.6%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-check .la-message-circle-check__bubble, .la-message-circle-check .la-message-circle-check__pair, .la-message-circle-check .la-message-circle-check__tick, .la-message-circle-check .la-message-circle-check__fx-ink, .la-message-circle-check .la-message-circle-check__fx-two, .la-message-circle-check .la-message-circle-check__fx-in, .la-message-circle-check .la-message-circle-check__fx-out { animation: none !important; } }
`

export function MessageCircleCheckIcon({ size = 24, animate, className, ...props }: MessageCircleCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const dryId = `la-message-circle-check-dry-${uid}`
  const inkId = `la-message-circle-check-ink-${uid}`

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
      className={`la-message-circle-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={dryId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-message-circle-check__fx-in" cx="12" cy="12" r="16" fill="black" stroke="none" />
          <circle className="la-message-circle-check__fx-out" cx="12" cy="12" r="16" fill="white" stroke="none" />
        </mask>
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-message-circle-check__fx-in" cx="12" cy="12" r="16" fill="white" stroke="none" />
          <g stroke="black">
            <path className="la-message-circle-check__pair" d="m16 9-5.5 5.5L8 12" />
            <path d="m12.6 14.1.4.4 5.5-5.5" />
          </g>
          <circle className="la-message-circle-check__fx-out" cx="12" cy="12" r="16" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-message-circle-check__bubble">
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        <g mask={`url(#${dryId})`}>
          <g className="la-message-circle-check__pair">
            <path className="la-message-circle-check__tick" pathLength={1} d="m16 9-5.5 5.5L8 12" />
          </g>
          <path className="la-message-circle-check__fx-two" pathLength={1} d="m12.6 14.1.4.4 5.5-5.5" />
        </g>
        <g mask={`url(#${inkId})`}>
          <path className="la-message-circle-check__fx-ink" fill="currentColor" d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z" />
        </g>
      </g>
    </svg>
  )
}

export default MessageCircleCheckIcon
