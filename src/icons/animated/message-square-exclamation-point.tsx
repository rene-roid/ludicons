import { type SVGProps, useId } from 'react'

export interface MessageSquareExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// SHOUTING: the bubble draws breath and bursts into the spiky balloon of a comic-book yell with the exclamation mark fat inside it,
// then yells again, louder, white on solid ink, before it calms down.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-square-exclamation-point .la-message-square-exclamation-point__bubble { transform-box: view-box; transform-origin: 2.4px 21.6px; }
.la-message-square-exclamation-point .la-message-square-exclamation-point__fx-yell, .la-message-square-exclamation-point .la-message-square-exclamation-point__fx-fat, .la-message-square-exclamation-point .la-message-square-exclamation-point__fx-loud { opacity: 0; }
.la-message-square-exclamation-point:hover .la-message-square-exclamation-point__bubble, .la-message-square-exclamation-point.la-on .la-message-square-exclamation-point__bubble { animation: la-message-square-exclamation-point-bubble 1.2s both; }
.la-message-square-exclamation-point:hover .la-message-square-exclamation-point__calm, .la-message-square-exclamation-point.la-on .la-message-square-exclamation-point__calm, .la-message-square-exclamation-point:hover .la-message-square-exclamation-point__mark, .la-message-square-exclamation-point.la-on .la-message-square-exclamation-point__mark { animation: la-message-square-exclamation-point-calm 1.2s both; }
.la-message-square-exclamation-point:hover .la-message-square-exclamation-point__fx-yell, .la-message-square-exclamation-point.la-on .la-message-square-exclamation-point__fx-yell { animation: la-message-square-exclamation-point-yell 1.2s both; }
.la-message-square-exclamation-point:hover .la-message-square-exclamation-point__fx-fat, .la-message-square-exclamation-point.la-on .la-message-square-exclamation-point__fx-fat { animation: la-message-square-exclamation-point-fat 1.2s both; }
.la-message-square-exclamation-point:hover .la-message-square-exclamation-point__fx-loud, .la-message-square-exclamation-point.la-on .la-message-square-exclamation-point__fx-loud { animation: la-message-square-exclamation-point-loud 1.2s both; }
@keyframes la-message-square-exclamation-point-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 35% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.67% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-message-square-exclamation-point-calm {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.5% { opacity: 0; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 1; }
}
@keyframes la-message-square-exclamation-point-yell {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-message-square-exclamation-point-fat {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; animation-timing-function: steps(1, end); }
  41.67%, 100% { opacity: 0; }
}
@keyframes la-message-square-exclamation-point-loud {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  41.67% { opacity: 1; animation-timing-function: steps(1, end); }
  76.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-exclamation-point .la-message-square-exclamation-point__bubble, .la-message-square-exclamation-point .la-message-square-exclamation-point__calm, .la-message-square-exclamation-point .la-message-square-exclamation-point__mark, .la-message-square-exclamation-point .la-message-square-exclamation-point__fx-yell, .la-message-square-exclamation-point .la-message-square-exclamation-point__fx-fat, .la-message-square-exclamation-point .la-message-square-exclamation-point__fx-loud { animation: none !important; } }
`

export function MessageSquareExclamationPointIcon({ size = 24, animate, className, ...props }: MessageSquareExclamationPointIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const markId = `la-message-square-exclamation-point-mark-${uid}`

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
      className={`la-message-square-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={markId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path d="M12 6v5M12 14.9h.01" stroke="black" strokeWidth={3} />
        </mask>
      </defs>
      <g className="la-message-square-exclamation-point__bubble">
        <path className="la-message-square-exclamation-point__calm" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        <g className="la-message-square-exclamation-point__mark">
          <path d="M12 15h.01" />
          <path d="M12 7v4" />
        </g>
        <path className="la-message-square-exclamation-point__fx-yell" d="M22.6 10.6 20.0 12.5 22.0 15.6 18.4 16.1 17.8 19.3 14.1 17.5 12.0 19.8 9.9 17.5 6.2 19.3 5.6 16.1 2.2 21.8 4.0 12.5 1.4 10.6 4.0 8.7 2.0 5.6 5.6 5.1 6.2 1.9 9.9 3.7 12.0 1.4 14.1 3.7 17.8 1.9 18.4 5.1 22.0 5.6 20.0 8.7z" />
        <path className="la-message-square-exclamation-point__fx-fat" strokeWidth={2.9} d="M12 6.6v4.6M12 14.8h.01" />
        <g mask={`url(#${markId})`}>
          <path className="la-message-square-exclamation-point__fx-loud" fill="currentColor" d="M22.6 10.6 20.0 12.5 22.0 15.6 18.4 16.1 17.8 19.3 14.1 17.5 12.0 19.8 9.9 17.5 6.2 19.3 5.6 16.1 2.2 21.8 4.0 12.5 1.4 10.6 4.0 8.7 2.0 5.6 5.6 5.1 6.2 1.9 9.9 3.7 12.0 1.4 14.1 3.7 17.8 1.9 18.4 5.1 22.0 5.6 20.0 8.7z" />
        </g>
      </g>
    </svg>
  )
}

export default MessageSquareExclamationPointIcon
