import { type SVGProps, useId } from 'react'

export interface ContactRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Next contact: a new page comes down from the rings and pushes the person out at the bottom, and then the next person
// comes up on it, head first and shoulders just behind.
const css = `
.la-contact-round .la-contact-round__fx-page { opacity: 0; }
.la-contact-round:hover .la-contact-round__head, .la-contact-round.la-on .la-contact-round__head { animation: la-contact-round-head .75s both; }
.la-contact-round:hover .la-contact-round__shoulders, .la-contact-round.la-on .la-contact-round__shoulders { animation: la-contact-round-shoulders .75s both; }
.la-contact-round:hover .la-contact-round__fx-page, .la-contact-round.la-on .la-contact-round__fx-page { animation: la-contact-round-fx-page .75s both; }
@keyframes la-contact-round-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { transform: translateY(17px); animation-timing-function: steps(1, end); }
  34.667% { transform: translateY(17px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.667%, 100% { transform: none; }
}
@keyframes la-contact-round-shoulders {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { transform: translateY(17px); animation-timing-function: steps(1, end); }
  41.333% { transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.667%, 100% { transform: none; }
}
@keyframes la-contact-round-fx-page {
  0% { opacity: 0; transform: translateY(3.5px); animation-timing-function: steps(1, end); }
  6.667% { opacity: 1; transform: translateY(3.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.667% { opacity: 1; transform: translateY(18px); animation-timing-function: steps(1, end); }
  28.8%, 100% { opacity: 0; transform: translateY(18px); }
}
@media (prefers-reduced-motion: reduce) { .la-contact-round .la-contact-round__head, .la-contact-round .la-contact-round__shoulders, .la-contact-round .la-contact-round__fx-page { animation: none !important; } }
`

export function ContactRoundIcon({ size = 24, animate, className, ...props }: ContactRoundIconProps) {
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
      className={`la-contact-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-contact-round-page-${uid}`}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-contact-round-page-${uid})`}>
        <path className="la-contact-round__shoulders" d="M17.915 21a6 6 0 1 0-12 0" />
        <circle className="la-contact-round__head" cx="12" cy="11" r="4" />
      </g>
      <path d="M8 2v2" />
      <path d="M16 2v2" />
      <path className="la-contact-round__fx-page" d="M4 3h16" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  )
}

export default ContactRoundIcon
