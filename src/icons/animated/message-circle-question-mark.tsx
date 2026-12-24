import { type SVGProps } from 'react'

export interface MessageCircleQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Asking: the hook of the question mark reels down into its dot, which swells with it, and runs back out in one
// sweep, bigger, before it settles in the bubble.
const css = `
.la-message-circle-question-mark .la-message-circle-question-mark__mark { transform-box: view-box; transform-origin: 12px 12px; }
.la-message-circle-question-mark:hover .la-message-circle-question-mark__mark, .la-message-circle-question-mark.la-on .la-message-circle-question-mark__mark { animation: la-message-circle-question-mark-mark 0.85s both; }
.la-message-circle-question-mark:hover .la-message-circle-question-mark__hook, .la-message-circle-question-mark.la-on .la-message-circle-question-mark__hook { animation: la-message-circle-question-mark-hook 0.85s both; }
.la-message-circle-question-mark:hover .la-message-circle-question-mark__dot, .la-message-circle-question-mark.la-on .la-message-circle-question-mark__dot { animation: la-message-circle-question-mark-dot 0.85s both; }
@keyframes la-message-circle-question-mark-mark {
  0% { transform: none; animation-timing-function: linear; }
  28.24% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  49.41% { transform: scale(1.3); animation-timing-function: linear; }
  68.24% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.47%, 100% { transform: none; }
}
@keyframes la-message-circle-question-mark-hook {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  23.53% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  23.65% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  28.24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  58.82%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-circle-question-mark-dot {
  0% { stroke-width: 2px; transform: none; animation-timing-function: linear; }
  10.59% { stroke-width: 2px; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.71% { stroke-width: 5px; transform: translateY(-4px); animation-timing-function: linear; }
  27.06% { stroke-width: 5px; transform: translateY(-4px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  45.88%, 100% { stroke-width: 2px; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-question-mark .la-message-circle-question-mark__mark, .la-message-circle-question-mark .la-message-circle-question-mark__hook, .la-message-circle-question-mark .la-message-circle-question-mark__dot { animation: none !important; } }
`

export function MessageCircleQuestionMarkIcon({ size = 24, animate, className, ...props }: MessageCircleQuestionMarkIconProps) {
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
      className={`la-message-circle-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
      <g className="la-message-circle-question-mark__mark">
        <path className="la-message-circle-question-mark__hook" pathLength={1} d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
        <path className="la-message-circle-question-mark__dot" d="M12 17h.01" />
      </g>
    </svg>
  )
}

export default MessageCircleQuestionMarkIcon
