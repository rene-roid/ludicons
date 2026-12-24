import { useId, type SVGProps } from 'react'

export interface MailsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two unread: the envelope at the back fills with ink from the top, then the one in front, and there they are, solid;
// then they are read, the front one first, and the ink runs out of them.
const css = `
.la-mails .la-mails__fx-level-back, .la-mails .la-mails__fx-level-front, .la-mails .la-mails__fx-back, .la-mails .la-mails__fx-front { opacity: 0; }
.la-mails:hover .la-mails__fx-back, .la-mails.la-on .la-mails__fx-back { animation: la-mails-back 1.1s both; }
.la-mails:hover .la-mails__fx-front, .la-mails.la-on .la-mails__fx-front { animation: la-mails-back 1.1s both; }
.la-mails:hover .la-mails__fx-level-back, .la-mails.la-on .la-mails__fx-level-back { animation: la-mails-level-back 1.1s both; }
.la-mails:hover .la-mails__fx-level-front, .la-mails.la-on .la-mails__fx-level-front { animation: la-mails-level-front 1.1s both; }
@keyframes la-mails-back {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.18%, 100% { opacity: 0; }
}
@keyframes la-mails-level-back {
  0%, 0% { opacity: 1; transform: translateY(-14px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20.91%, 58.18% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86.36% { opacity: 1; transform: translateY(14px); animation-timing-function: steps(1, end); }
  99.09%, 100% { opacity: 0; transform: none; }
}
@keyframes la-mails-level-front {
  0%, 11.82% { opacity: 1; transform: translateY(-14px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32.73%, 49.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  77.27% { opacity: 1; transform: translateY(14px); animation-timing-function: steps(1, end); }
  99.09%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mails .la-mails__fx-back, .la-mails .la-mails__fx-front, .la-mails .la-mails__fx-level-back, .la-mails .la-mails__fx-level-front { animation: none !important; } }
`

export function MailsIcon({ size = 24, animate, className, ...props }: MailsIconProps) {
  const id = `la-mails-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-back`}>
          <path className="la-mails__fx-level-back" d="M0 8h24v14H0z" />
        </clipPath>
        <clipPath id={`${id}-front`}>
          <path className="la-mails__fx-level-front" d="M0 2h24v14H0z" />
        </clipPath>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-mails__fx-level-front" d="M0 2h24v14H0z" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path fill="#000" stroke="#000" strokeWidth="4.6" d="M9 3h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
        </mask>
        <mask id={`${id}-crease`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth="1.9" d="m22 5.5-6.419 4.179a2 2 0 0 1-2.162 0L7 5.5" />
        </mask>
      </defs>
      <path d="M17 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 1-1.732" />
      <g mask={`url(#${id}-gap)`}>
        <g clipPath={`url(#${id}-back)`}>
          <path className="la-mails__fx-back" fill="currentColor" d="M4 9h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" />
        </g>
      </g>
      <g mask={`url(#${id}-dry)`}>
        <path d="m22 5.5-6.419 4.179a2 2 0 0 1-2.162 0L7 5.5" />
      </g>
      <rect x="7" y="3" width="15" height="12" rx="2" />
      <g mask={`url(#${id}-crease)`}>
        <g clipPath={`url(#${id}-front)`}>
          <path className="la-mails__fx-front" fill="currentColor" d="M9 3h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
        </g>
      </g>
    </svg>
  )
}

export default MailsIcon
