import { type SVGProps, useId } from 'react'

export interface MessageSquareCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent, delivered, read: the tick is flicked in as the message goes out, a second tick joins it, and then the bubble floods with
// ink round the two of them, white on solid: they have seen it. The ink opens from the middle and only the one tick is left.
// Two masks hand the ticks over from ink to cut-out exactly where the flood has reached.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-square-check .la-message-square-check__bubble { transform-box: view-box; transform-origin: 2.4px 21.6px; }
.la-message-square-check .la-message-square-check__fx-ink, .la-message-square-check .la-message-square-check__fx-two { opacity: 0; }
.la-message-square-check .la-message-square-check__fx-in, .la-message-square-check .la-message-square-check__fx-out { transform: scale(0); transform-box: view-box; transform-origin: 12px 11px; }
.la-message-square-check:hover .la-message-square-check__bubble, .la-message-square-check.la-on .la-message-square-check__bubble { animation: la-message-square-check-bubble 1.25s both; }
.la-message-square-check:hover .la-message-square-check__pair, .la-message-square-check.la-on .la-message-square-check__pair { animation: la-message-square-check-pair 1.25s both; }
.la-message-square-check:hover .la-message-square-check__tick, .la-message-square-check.la-on .la-message-square-check__tick { animation: la-message-square-check-tick 1.25s both; }
.la-message-square-check:hover .la-message-square-check__fx-ink, .la-message-square-check.la-on .la-message-square-check__fx-ink { animation: la-message-square-check-ink 1.25s both; }
.la-message-square-check:hover .la-message-square-check__fx-two, .la-message-square-check.la-on .la-message-square-check__fx-two { animation: la-message-square-check-two 1.25s both; }
.la-message-square-check:hover .la-message-square-check__fx-in, .la-message-square-check.la-on .la-message-square-check__fx-in { animation: la-message-square-check-in 1.25s both; }
.la-message-square-check:hover .la-message-square-check__fx-out, .la-message-square-check.la-on .la-message-square-check__fx-out { animation: la-message-square-check-out 1.25s both; }
@keyframes la-message-square-check-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2%, 100% { transform: none; }
}
@keyframes la-message-square-check-pair {
  0%, 30.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 81.6% { transform: translateX(-2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.8%, 100% { transform: none; }
}
@keyframes la-message-square-check-tick {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.4%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-square-check-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48% { opacity: 1; animation-timing-function: steps(1, end); }
  85.68%, 100% { opacity: 0; }
}
@keyframes la-message-square-check-two {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: steps(1, end); }
  34.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.2%, 81.52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  81.6%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-square-check-in {
  0%, 51.2% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  62.4%, 85.52% { transform: scale(1); animation-timing-function: steps(1, end); }
  85.6%, 100% { transform: scale(0); }
}
@keyframes la-message-square-check-out {
  0%, 76.8% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  85.44%, 85.52% { transform: scale(1); animation-timing-function: steps(1, end); }
  85.6%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-check .la-message-square-check__bubble, .la-message-square-check .la-message-square-check__pair, .la-message-square-check .la-message-square-check__tick, .la-message-square-check .la-message-square-check__fx-ink, .la-message-square-check .la-message-square-check__fx-two, .la-message-square-check .la-message-square-check__fx-in, .la-message-square-check .la-message-square-check__fx-out { animation: none !important; } }
`

export function MessageSquareCheckIcon({ size = 24, animate, className, ...props }: MessageSquareCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const dryId = `la-message-square-check-dry-${uid}`
  const inkId = `la-message-square-check-ink-${uid}`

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
      className={`la-message-square-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={dryId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-message-square-check__fx-in" cx="12" cy="11" r="16" fill="black" stroke="none" />
          <circle className="la-message-square-check__fx-out" cx="12" cy="11" r="16" fill="white" stroke="none" />
        </mask>
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-message-square-check__fx-in" cx="12" cy="11" r="16" fill="white" stroke="none" />
          <g stroke="black">
            <path className="la-message-square-check__pair" d="m9 11 2 2 4-4" />
            <path d="m13.1 12.6.4.4 4-4" />
          </g>
          <circle className="la-message-square-check__fx-out" cx="12" cy="11" r="16" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-message-square-check__bubble">
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        <g mask={`url(#${dryId})`}>
          <g className="la-message-square-check__pair">
            <path className="la-message-square-check__tick" pathLength={1} d="m9 11 2 2 4-4" />
          </g>
          <path className="la-message-square-check__fx-two" pathLength={1} d="m13.1 12.6.4.4 4-4" />
        </g>
        <g mask={`url(#${inkId})`}>
          <path className="la-message-square-check__fx-ink" fill="currentColor" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        </g>
      </g>
    </svg>
  )
}

export default MessageSquareCheckIcon
