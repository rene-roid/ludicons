import { useId, type SVGProps } from 'react'

export interface ContactPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Who shall I call? The address book is flicked through, one contact at a time: them, then mum with her long hair,
// then the cat, and round to them again.
const css = `
.la-contact-playful .la-contact-playful__fx-mum, .la-contact-playful .la-contact-playful__fx-cat, .la-contact-playful .la-contact-playful__fx-again { opacity: 0; }
.la-contact-playful:hover .la-contact-playful__reel, .la-contact-playful.la-on .la-contact-playful__reel { animation: la-contact-playful-reel 1.2s both; }
.la-contact-playful:hover .la-contact-playful__fx-mum, .la-contact-playful.la-on .la-contact-playful__fx-mum { animation: la-contact-playful-fx-mum 1.2s both; }
.la-contact-playful:hover .la-contact-playful__fx-cat, .la-contact-playful.la-on .la-contact-playful__fx-cat { animation: la-contact-playful-fx-cat 1.2s both; }
.la-contact-playful:hover .la-contact-playful__fx-again, .la-contact-playful.la-on .la-contact-playful__fx-again { animation: la-contact-playful-fx-again 1.2s both; }
@keyframes la-contact-playful-reel {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.67% { transform: translateY(1px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  22.5% { transform: translateY(-19px); animation-timing-function: linear; }
  41.67% { transform: translateY(-19px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  55.83% { transform: translateY(-38px); animation-timing-function: linear; }
  75% { transform: translateY(-38px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  92.5% { transform: translateY(-57px); animation-timing-function: steps(1, end); }
  95.83% { transform: none; }
  100% { transform: none; }
}
@keyframes la-contact-playful-fx-mum {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  95% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-contact-playful-fx-cat {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  95% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-contact-playful-fx-again {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  95.83% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-contact-playful .la-contact-playful__reel, .la-contact-playful .la-contact-playful__fx-mum, .la-contact-playful .la-contact-playful__fx-cat, .la-contact-playful .la-contact-playful__fx-again { animation: none !important; } }
`

export function ContactPlayfulIcon({ size = 24, animate, className, ...props }: ContactPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-contact-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-contact-playful-page-${uid}`}><path d="M3 4h18v17H3z" /></clipPath>
        <mask id={`la-contact-playful-eyes-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="70">
          <rect width="24" height="70" fill="#fff" stroke="none" />
          <path d="M10.1 48.9v.6M13.9 48.9v.6" stroke="#000" strokeWidth={1.5} />
        </mask>
      </defs>
      <path d="M16 2v2" />
      <path d="M8 2v2" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <g clipPath={`url(#la-contact-playful-page-${uid})`}>
        <g className="la-contact-playful__reel">
          <path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
          <circle cx="12" cy="10" r="3" />
          <g className="la-contact-playful__fx-mum">
            <circle className="la-contact-playful__fx-mum-head" cx="12" cy="29.4" r="3" />
            <path className="la-contact-playful__fx-mum-hair" fill="currentColor" stroke="none" transform="translate(2.4 22.9) scale(.8)" d="M12 .8A6.2 6.2 0 0 0 5.8 7c0 2.9-.4 4.6-1.6 6.1-.5.6-.1 1.4.7 1.4 1.7 0 3.2-.5 4.1-1.5V7.4c2.6-.2 4.3-1.2 5-2.6.1 1.3.5 2.1 1 2.7V13c.9 1 2.4 1.5 4.1 1.5.8 0 1.2-.8.7-1.4C18.6 11.6 18.2 9.9 18.2 7A6.2 6.2 0 0 0 12 .8z" />
            <path className="la-contact-playful__fx-mum-body" fill="currentColor" d="M7 41v-1.6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2V41z" />
          </g>
          <g className="la-contact-playful__fx-cat">
            <path className="la-contact-playful__fx-cat-head" mask={`url(#la-contact-playful-eyes-${uid})`} fill="currentColor" stroke="none" d="M7 44.9c0-.9 1-1.2 1.6-.6l1.7 1.6a7 7 0 0 1 3.4 0l1.7-1.6c.6-.6 1.6-.3 1.6.6v4.6a5 4.6 0 0 1-10 0z" />
            <path className="la-contact-playful__fx-cat-body" fill="currentColor" d="M8.2 60v-.4a3 3 0 0 1 3-3h1.6a3 3 0 0 1 3 3V60z" />
          </g>
          <g className="la-contact-playful__fx-again">
            <path className="la-contact-playful__fx-again-body" d="M7 78v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
            <circle className="la-contact-playful__fx-again-head" cx="12" cy="67" r="3" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ContactPlayfulIcon
