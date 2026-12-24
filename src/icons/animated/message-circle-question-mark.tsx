import { type SVGProps, useId } from 'react'

export interface MessageCircleQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hmm... got it! The bubble goes dark while it thinks, a white question mark left alone in it; its hook closes up into a light bulb,
// which flickers once and shines out white with rays all round; then day comes back with the next question.
// The bulb is cut out of the solid bubble with a mask.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-circle-question-mark .la-message-circle-question-mark__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-question-mark .la-message-circle-question-mark__fx-dark, .la-message-circle-question-mark .la-message-circle-question-mark__fx-lit, .la-message-circle-question-mark .la-message-circle-question-mark__fx-glow { opacity: 0; }
.la-message-circle-question-mark .la-message-circle-question-mark__fx-ask { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-message-circle-question-mark .la-message-circle-question-mark__fx-bulb { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-message-circle-question-mark:hover .la-message-circle-question-mark__bubble, .la-message-circle-question-mark.la-on .la-message-circle-question-mark__bubble { animation: la-message-circle-question-mark-bubble 1.3s both; }
.la-message-circle-question-mark:hover .la-message-circle-question-mark__mark, .la-message-circle-question-mark.la-on .la-message-circle-question-mark__mark { animation: la-message-circle-question-mark-mark 1.3s both; }
.la-message-circle-question-mark:hover .la-message-circle-question-mark__fx-dark, .la-message-circle-question-mark.la-on .la-message-circle-question-mark__fx-dark { animation: la-message-circle-question-mark-dark 1.3s both; }
.la-message-circle-question-mark:hover .la-message-circle-question-mark__fx-ask, .la-message-circle-question-mark.la-on .la-message-circle-question-mark__fx-ask { animation: la-message-circle-question-mark-ask 1.3s both; }
.la-message-circle-question-mark:hover .la-message-circle-question-mark__fx-bulb, .la-message-circle-question-mark.la-on .la-message-circle-question-mark__fx-bulb { animation: la-message-circle-question-mark-bulb 1.3s both; }
.la-message-circle-question-mark:hover .la-message-circle-question-mark__fx-lit, .la-message-circle-question-mark.la-on .la-message-circle-question-mark__fx-lit { animation: la-message-circle-question-mark-lit 1.3s both; }
.la-message-circle-question-mark:hover .la-message-circle-question-mark__fx-glow, .la-message-circle-question-mark.la-on .la-message-circle-question-mark__fx-glow { animation: la-message-circle-question-mark-glow 1.3s both; }
@keyframes la-message-circle-question-mark-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.92% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.46%, 100% { transform: none; }
}
@keyframes la-message-circle-question-mark-mark {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6.92% { opacity: 0; animation-timing-function: steps(1, end); }
  83.85%, 100% { opacity: 1; }
}
@keyframes la-message-circle-question-mark-dark {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.92% { opacity: 1; animation-timing-function: steps(1, end); }
  83.85%, 100% { opacity: 0; }
}
@keyframes la-message-circle-question-mark-ask {
  0%, 20.77% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.77% { opacity: 1; transform: translateY(1px) scale(.8); animation-timing-function: steps(1, end); }
  30.85%, 100% { opacity: 0; transform: none; }
}
@keyframes la-message-circle-question-mark-bulb {
  0% { opacity: 0; transform: scale(.75); animation-timing-function: steps(1, end); }
  30.77% { opacity: 1; transform: scale(.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 83.77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  83.85%, 100% { opacity: 0; transform: none; }
}
@keyframes la-message-circle-question-mark-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43.08% { opacity: 1; animation-timing-function: steps(1, end); }
  47.69% { opacity: 0; animation-timing-function: steps(1, end); }
  53.08% { opacity: 1; animation-timing-function: steps(1, end); }
  83.85%, 100% { opacity: 0; }
}
@keyframes la-message-circle-question-mark-glow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  53.08% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-question-mark .la-message-circle-question-mark__bubble, .la-message-circle-question-mark .la-message-circle-question-mark__mark, .la-message-circle-question-mark .la-message-circle-question-mark__fx-dark, .la-message-circle-question-mark .la-message-circle-question-mark__fx-ask, .la-message-circle-question-mark .la-message-circle-question-mark__fx-bulb, .la-message-circle-question-mark .la-message-circle-question-mark__fx-lit, .la-message-circle-question-mark .la-message-circle-question-mark__fx-glow { animation: none !important; } }
`

export function MessageCircleQuestionMarkIcon({ size = 24, animate, className, ...props }: MessageCircleQuestionMarkIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ideaId = `la-message-circle-question-mark-idea-${uid}`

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
      <defs>
        <mask id={ideaId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g stroke="black">
            <path className="la-message-circle-question-mark__fx-ask" d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5M12 17h.01" />
            <g className="la-message-circle-question-mark__fx-bulb" strokeWidth={1.6}>
              <path d="M10.6 14.2c0-1.4-2.4-2-2.4-4.6a3.8 3.8 0 0 1 7.6 0c0 2.6-2.4 3.2-2.4 4.6z" />
              <path d="M10.9 17.2h2.2" />
              <path className="la-message-circle-question-mark__fx-lit" fill="black" d="M10.6 14.2c0-1.4-2.4-2-2.4-4.6a3.8 3.8 0 0 1 7.6 0c0 2.6-2.4 3.2-2.4 4.6z" />
            </g>
            <g className="la-message-circle-question-mark__fx-glow" strokeWidth={1.5}>
              <path d="M12 3.9v-.4M6.6 6.5l-.5-.4M17.4 6.5l.5-.4M5.6 11.4 5 11.6M18.4 11.4l.6.2" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-message-circle-question-mark__bubble">
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        <g className="la-message-circle-question-mark__mark">
          <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
          <path d="M12 17h.01" />
        </g>
        <g mask={`url(#${ideaId})`}>
          <path className="la-message-circle-question-mark__fx-dark" fill="currentColor" d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z" />
        </g>
      </g>
    </svg>
  )
}

export default MessageCircleQuestionMarkIcon
