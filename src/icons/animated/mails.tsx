import type { SVGProps } from 'react'

export interface MailsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two letters: the front one drops square onto the one behind with a thud, so the two are a single envelope, and
// after a beat it is dealt back off the pile.
const css = `
.la-mails:hover .la-mails__pile, .la-mails.la-on .la-mails__pile { animation: la-mails-jolt .9s both; }
.la-mails:hover .la-mails__front, .la-mails.la-on .la-mails__front { animation: la-mails-deal .9s both; }
@keyframes la-mails-deal {
  0% { transform: none; animation-timing-function: ease-out; }
  16% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30% { transform: translate(-2px, 2.4px); animation-timing-function: steps(1, end); }
  30.1%, 54% { transform: translate(-5px, 6px); animation-timing-function: steps(1, end); }
  54.1% { transform: translate(-2px, 2.4px); animation-timing-function: cubic-bezier(.3, .2, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-mails-jolt {
  0%, 30% { transform: none; animation-timing-function: steps(1, end); }
  30.1%, 36% { transform: translateY(1.8px); animation-timing-function: ease-out; }
  52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mails .la-mails__pile, .la-mails .la-mails__front { animation: none !important; } }
`

export function MailsIcon({ size = 24, animate, className, ...props }: MailsIconProps) {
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
      <g className="la-mails__pile">
        <path d="M17 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 1-1.732" />
        <g className="la-mails__front">
          <path d="m22 5.5-6.419 4.179a2 2 0 0 1-2.162 0L7 5.5" />
          <rect x="7" y="3" width="15" height="12" rx="2" />
        </g>
      </g>
    </svg>
  )
}

export default MailsIcon
