import { type SVGProps, useId } from 'react'

export interface MessageCircleExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// SHOUTING: the bubble draws breath and bursts into the spiky balloon of a comic-book yell with the exclamation mark fat inside it,
// then yells again, louder, white on solid ink, before it calms down.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-circle-exclamation-point .la-message-circle-exclamation-point__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-exclamation-point .la-message-circle-exclamation-point__fx-yell, .la-message-circle-exclamation-point .la-message-circle-exclamation-point__fx-fat, .la-message-circle-exclamation-point .la-message-circle-exclamation-point__fx-loud { opacity: 0; }
.la-message-circle-exclamation-point:hover .la-message-circle-exclamation-point__bubble, .la-message-circle-exclamation-point.la-on .la-message-circle-exclamation-point__bubble { animation: la-message-circle-exclamation-point-bubble 1.2s both; }
.la-message-circle-exclamation-point:hover .la-message-circle-exclamation-point__calm, .la-message-circle-exclamation-point.la-on .la-message-circle-exclamation-point__calm, .la-message-circle-exclamation-point:hover .la-message-circle-exclamation-point__mark, .la-message-circle-exclamation-point.la-on .la-message-circle-exclamation-point__mark { animation: la-message-circle-exclamation-point-calm 1.2s both; }
.la-message-circle-exclamation-point:hover .la-message-circle-exclamation-point__fx-yell, .la-message-circle-exclamation-point.la-on .la-message-circle-exclamation-point__fx-yell { animation: la-message-circle-exclamation-point-yell 1.2s both; }
.la-message-circle-exclamation-point:hover .la-message-circle-exclamation-point__fx-fat, .la-message-circle-exclamation-point.la-on .la-message-circle-exclamation-point__fx-fat { animation: la-message-circle-exclamation-point-fat 1.2s both; }
.la-message-circle-exclamation-point:hover .la-message-circle-exclamation-point__fx-loud, .la-message-circle-exclamation-point.la-on .la-message-circle-exclamation-point__fx-loud { animation: la-message-circle-exclamation-point-loud 1.2s both; }
@keyframes la-message-circle-exclamation-point-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 35% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.67% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-message-circle-exclamation-point-calm {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.5% { opacity: 0; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 1; }
}
@keyframes la-message-circle-exclamation-point-yell {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-message-circle-exclamation-point-fat {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; animation-timing-function: steps(1, end); }
  41.67%, 100% { opacity: 0; }
}
@keyframes la-message-circle-exclamation-point-loud {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  41.67% { opacity: 1; animation-timing-function: steps(1, end); }
  76.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-exclamation-point .la-message-circle-exclamation-point__bubble, .la-message-circle-exclamation-point .la-message-circle-exclamation-point__calm, .la-message-circle-exclamation-point .la-message-circle-exclamation-point__mark, .la-message-circle-exclamation-point .la-message-circle-exclamation-point__fx-yell, .la-message-circle-exclamation-point .la-message-circle-exclamation-point__fx-fat, .la-message-circle-exclamation-point .la-message-circle-exclamation-point__fx-loud { animation: none !important; } }
`

export function MessageCircleExclamationPointIcon({ size = 24, animate, className, ...props }: MessageCircleExclamationPointIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const markId = `la-message-circle-exclamation-point-mark-${uid}`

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
        <mask id={markId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path d="M12.1 7v5.2M12.1 16.4h.01" stroke="black" strokeWidth={3} />
        </mask>
      </defs>
      <g className="la-message-circle-exclamation-point__bubble">
        <path className="la-message-circle-exclamation-point__calm" d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        <g className="la-message-circle-exclamation-point__mark">
          <path d="M12 8v4" />
          <path d="M12 16h.01" />
        </g>
        <path className="la-message-circle-exclamation-point__fx-yell" d="M22.4 14.6 19.2 15.9 19.7 19.4 16.2 18.9 14.9 22.1 12.1 20.0 9.3 22.1 8.0 18.9 2.1 21.9 5.0 15.9 1.8 14.6 3.9 11.8 1.8 9.0 5.0 7.7 4.5 4.2 8.0 4.7 9.3 1.5 12.1 3.6 14.9 1.5 16.2 4.7 19.7 4.2 19.2 7.7 22.4 9.0 20.3 11.8z" />
        <path className="la-message-circle-exclamation-point__fx-fat" strokeWidth={2.9} d="M12.1 7.6v4.8M12.1 16h.01" />
        <g mask={`url(#${markId})`}>
          <path className="la-message-circle-exclamation-point__fx-loud" fill="currentColor" d="M22.4 14.6 19.2 15.9 19.7 19.4 16.2 18.9 14.9 22.1 12.1 20.0 9.3 22.1 8.0 18.9 2.1 21.9 5.0 15.9 1.8 14.6 3.9 11.8 1.8 9.0 5.0 7.7 4.5 4.2 8.0 4.7 9.3 1.5 12.1 3.6 14.9 1.5 16.2 4.7 19.7 4.2 19.2 7.7 22.4 9.0 20.3 11.8z" />
        </g>
      </g>
    </svg>
  )
}

export default MessageCircleExclamationPointIcon
