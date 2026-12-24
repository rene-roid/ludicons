import { type SVGProps, useId } from 'react'

export interface MessagesSquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Question and answer: the first bubble pops up and asks, and the second one jumps in front of it with the answer, in white on solid
// ink; then it steps back behind the first.
// The whole second bubble, drawn fatter in a mask, cuts the first one while it is in front.
const css = `
.la-messages-square .la-messages-square__first { transform-box: view-box; transform-origin: 2.4px 14.6px; }
.la-messages-square .la-messages-square__fx-ask { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-messages-square .la-messages-square__fx-front { opacity: 0; transform-box: view-box; transform-origin: 21.6px 21.6px; }
.la-messages-square .la-messages-square__fx-ink { opacity: 0; }
.la-messages-square:hover .la-messages-square__first, .la-messages-square.la-on .la-messages-square__first { animation: la-messages-square-first 1.2s both; }
.la-messages-square:hover .la-messages-square__fx-ask, .la-messages-square.la-on .la-messages-square__fx-ask { animation: la-messages-square-ask 1.2s both; }
.la-messages-square:hover .la-messages-square__second, .la-messages-square.la-on .la-messages-square__second { animation: la-messages-square-second 1.2s both; }
.la-messages-square:hover .la-messages-square__fx-front, .la-messages-square.la-on .la-messages-square__fx-front { animation: la-messages-square-front 1.2s both; }
.la-messages-square:hover .la-messages-square__fx-ink, .la-messages-square.la-on .la-messages-square__fx-ink { animation: la-messages-square-ink 1.2s both; }
@keyframes la-messages-square-first {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 100% { transform: none; }
}
@keyframes la-messages-square-ask {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.67%, 43.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  43.42%, 100% { opacity: 0; transform: none; }
}
@keyframes la-messages-square-second {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  43.33% { opacity: 0; animation-timing-function: steps(1, end); }
  83.42%, 100% { opacity: 1; }
}
@keyframes la-messages-square-front {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  43.33% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.67%, 83.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  83.42%, 100% { opacity: 0; transform: none; }
}
@keyframes la-messages-square-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43.33% { opacity: 1; animation-timing-function: steps(1, end); }
  76.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-messages-square .la-messages-square__first, .la-messages-square .la-messages-square__fx-ask, .la-messages-square .la-messages-square__second, .la-messages-square .la-messages-square__fx-front, .la-messages-square .la-messages-square__fx-ink { animation: none !important; } }
`

export function MessagesSquareIcon({ size = 24, animate, className, ...props }: MessagesSquareIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frontId = `la-messages-square-front-${uid}`
  const answerId = `la-messages-square-answer-${uid}`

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
      className={`la-messages-square${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={frontId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-messages-square__fx-front">
            <path fill="black" stroke="black" strokeWidth={5} d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z" />
          </g>
        </mask>
        <mask id={answerId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path d="M15 11v2.7M15 16.7h.01" stroke="black" strokeWidth={2.5} />
        </mask>
      </defs>
      <g mask={`url(#${frontId})`}>
        <g className="la-messages-square__first">
          <path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          <path className="la-messages-square__fx-ask" strokeWidth={1.7} d="M7.3 5.6a1.8 1.5 0 0 1 3.5 0c0 1.1-1.7 1.2-1.7 2M9.1 9.6h.01" />
        </g>
      </g>
      <path className="la-messages-square__second" d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" />
      <g className="la-messages-square__fx-front">
        <path className="la-messages-square__fx-front-bubble" d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z" />
        <g mask={`url(#${answerId})`}>
          <path className="la-messages-square__fx-ink" fill="currentColor" d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z" />
        </g>
      </g>
    </svg>
  )
}

export default MessagesSquareIcon
