import { type SVGProps, useId } from 'react'

export interface MailsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two new messages: ding, the one at the back fills with ink, ding, the one in front does too, solid black and
// unread; then they are read, front one first, and the ink runs out of them.
const css = `
.la-mails .la-mails__fx-back, .la-mails .la-mails__fx-front { opacity: 0; }
.la-mails:hover .la-mails__back, .la-mails.la-on .la-mails__back { animation: la-mails-back 1.2s both; }
.la-mails:hover .la-mails__front, .la-mails.la-on .la-mails__front { animation: la-mails-front 1.2s both; }
.la-mails:hover .la-mails__level-back, .la-mails.la-on .la-mails__level-back { animation: la-mails-level-back 1.2s both; }
.la-mails:hover .la-mails__level-front, .la-mails.la-on .la-mails__level-front { animation: la-mails-level-front 1.2s both; }
.la-mails:hover .la-mails__fx-back, .la-mails.la-on .la-mails__fx-back { animation: la-mails-show-back 1.2s both; }
.la-mails:hover .la-mails__fx-front, .la-mails.la-on .la-mails__fx-front { animation: la-mails-show-front 1.2s both; }
.la-mails:hover .la-mails__fold, .la-mails.la-on .la-mails__fold { animation: la-mails-fold 1.2s both; }
@keyframes la-mails-back {
  0% { transform: none; animation-timing-function: linear; }
  10.833% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.833% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.167%, 100% { transform: none; }
}
@keyframes la-mails-front {
  0% { transform: none; animation-timing-function: linear; }
  30% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.333%, 100% { transform: none; }
}
@keyframes la-mails-level-back {
  0% { transform: translateY(-14px); animation-timing-function: linear; }
  2.5% { transform: translateY(-14px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.333% { transform: none; animation-timing-function: linear; }
  73.333% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.167% { transform: translateY(14px); animation-timing-function: steps(1, end); }
  92.5%, 100% { transform: none; }
}
@keyframes la-mails-level-front {
  0% { transform: translateY(-14px); animation-timing-function: linear; }
  21.667% { transform: translateY(-14px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.5% { transform: none; animation-timing-function: linear; }
  56.667% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.5% { transform: translateY(14px); animation-timing-function: steps(1, end); }
  75.833%, 100% { transform: none; }
}
@keyframes la-mails-show-back {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; animation-timing-function: steps(1, end); }
  89.167%, 100% { opacity: 0; }
}
@keyframes la-mails-show-front {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.667% { opacity: 1; animation-timing-function: steps(1, end); }
  72.5%, 100% { opacity: 0; }
}
@keyframes la-mails-fold {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  27.5% { opacity: 0; animation-timing-function: steps(1, end); }
  65.833%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-mails .la-mails__back, .la-mails .la-mails__front, .la-mails .la-mails__level-back, .la-mails .la-mails__level-front, .la-mails .la-mails__fx-back, .la-mails .la-mails__fx-front, .la-mails .la-mails__fold { animation: none !important; } }
`

export function MailsIcon({ size = 24, animate, className, ...props }: MailsIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-mails${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-mails-level-back-${uid}`}>
          <path className="la-mails__level-back" d="M0 8h24v14H0z" />
        </clipPath>
        <clipPath id={`la-mails-level-front-${uid}`}>
          <path className="la-mails__level-front" d="M0 2h24v14H0z" />
        </clipPath>
        <mask id={`la-mails-gap-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-mails__front">
            <path fill="#000" stroke="#000" strokeWidth="4.6" d="M9 3h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
          </g>
        </mask>
        <mask id={`la-mails-crease-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="1.9" d="m22 5.5-6.419 4.179a2 2 0 0 1-2.162 0L7 5.5" />
        </mask>
      </defs>
      <g className="la-mails__back">
        <path d="M17 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 1-1.732" />
      </g>
      <g mask={`url(#la-mails-gap-${uid})`}>
        <g className="la-mails__back">
          <g clipPath={`url(#la-mails-level-back-${uid})`}>
            <path className="la-mails__fx-back" fill="currentColor" d="M4 9h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" />
          </g>
        </g>
      </g>
      <g className="la-mails__front">
        <path className="la-mails__fold" d="m22 5.5-6.419 4.179a2 2 0 0 1-2.162 0L7 5.5" />
        <rect x="7" y="3" width="15" height="12" rx="2" />
        <g mask={`url(#la-mails-crease-${uid})`}>
          <g clipPath={`url(#la-mails-level-front-${uid})`}>
            <path className="la-mails__fx-front" fill="currentColor" d="M9 3h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default MailsIcon
