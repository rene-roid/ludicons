import { type SVGProps, useId } from 'react'

export interface ContactIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Next contact: a new page comes down from the rings and pushes the person out at the bottom, and then the next person
// comes up on it, head first and shoulders just behind.
const css = `
.la-contact .la-contact__fx-page { opacity: 0; }
.la-contact:hover .la-contact__head, .la-contact.la-on .la-contact__head { animation: la-contact-head .75s both; }
.la-contact:hover .la-contact__shoulders, .la-contact.la-on .la-contact__shoulders { animation: la-contact-shoulders .75s both; }
.la-contact:hover .la-contact__fx-page, .la-contact.la-on .la-contact__fx-page { animation: la-contact-fx-page .75s both; }
@keyframes la-contact-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { transform: translateY(17px); animation-timing-function: steps(1, end); }
  34.667% { transform: translateY(17px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.667%, 100% { transform: none; }
}
@keyframes la-contact-shoulders {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { transform: translateY(17px); animation-timing-function: steps(1, end); }
  41.333% { transform: translateY(6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.667%, 100% { transform: none; }
}
@keyframes la-contact-fx-page {
  0% { opacity: 0; transform: translateY(3.5px); animation-timing-function: steps(1, end); }
  6.667% { opacity: 1; transform: translateY(3.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.667% { opacity: 1; transform: translateY(18px); animation-timing-function: steps(1, end); }
  28.8%, 100% { opacity: 0; transform: translateY(18px); }
}
@media (prefers-reduced-motion: reduce) { .la-contact .la-contact__head, .la-contact .la-contact__shoulders, .la-contact .la-contact__fx-page { animation: none !important; } }
`

export function ContactIcon({ size = 24, animate, className, ...props }: ContactIconProps) {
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
      className={`la-contact${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-contact-page-${uid}`}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-contact-page-${uid})`}>
        <path className="la-contact__shoulders" d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
        <circle className="la-contact__head" cx="12" cy="10" r="3" />
      </g>
      <path d="M8 2v2" />
      <path d="M16 2v2" />
      <path className="la-contact__fx-page" d="M4 3h16" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  )
}

export default ContactIcon
