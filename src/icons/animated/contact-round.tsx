import { type SVGProps, useId } from 'react'

export interface ContactRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Next contact: a new page comes down over the person, and behind it the next one is there, a solid avatar; then their
// outline opens up, shoulders first and the head just behind.
const css = `
.la-contact-round .la-contact-round__fx-page { opacity: 0; }
.la-contact-round .la-contact-round__wipe { transform: translateY(-19px); }
.la-contact-round .la-contact-round__fx-solid { opacity: 0; }
.la-contact-round .la-contact-round__hollow-body { transform-box: view-box; transform-origin: 12px 21px; }
.la-contact-round .la-contact-round__hollow-head { transform-box: view-box; transform-origin: 12px 11px; }
.la-contact-round:hover .la-contact-round__fx-solid, .la-contact-round.la-on .la-contact-round__fx-solid { animation: la-contact-round-fx-solid 0.85s both; }
.la-contact-round:hover .la-contact-round__fx-page, .la-contact-round.la-on .la-contact-round__fx-page { animation: la-contact-round-fx-page 0.85s both; }
.la-contact-round:hover .la-contact-round__wipe, .la-contact-round.la-on .la-contact-round__wipe { animation: la-contact-round-wipe 0.85s both; }
.la-contact-round:hover .la-contact-round__hollow-body, .la-contact-round.la-on .la-contact-round__hollow-body { animation: la-contact-round-hollow-body 0.85s both; }
.la-contact-round:hover .la-contact-round__hollow-head, .la-contact-round.la-on .la-contact-round__hollow-head { animation: la-contact-round-hollow-head 0.85s both; }
@keyframes la-contact-round-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.12% { opacity: 1; animation-timing-function: steps(1, end); }
  99.88% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-contact-round-fx-page {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { opacity: 1; transform: translateY(18px); animation-timing-function: steps(1, end); }
  40.12%, 100% { opacity: 0; transform: translateY(18px); }
}
@keyframes la-contact-round-wipe {
  0% { transform: translateY(-18px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-contact-round-hollow-body {
  0%, 55.29% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90.59%, 99.88% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-contact-round-hollow-head {
  0%, 63.53% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98.82%, 99.88% { transform: scale(0.81); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-contact-round .la-contact-round__fx-solid, .la-contact-round .la-contact-round__fx-page, .la-contact-round .la-contact-round__wipe, .la-contact-round .la-contact-round__hollow-body, .la-contact-round .la-contact-round__hollow-head { animation: none !important; } }
`

export function ContactRoundIcon({ size = 24, animate, className, ...props }: ContactRoundIconProps) {
  const id = `la-contact-round-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-contact-round__hollow-body" d="M17.915 21a6 6 0 1 0-12 0z" />
            <circle className="la-contact-round__hollow-head" cx="12" cy="11" r="4" />
          </g>
        </mask>
        <clipPath id={`${id}-page`}>
          <path className="la-contact-round__wipe" d="M3 3h18v18H3z" />
        </clipPath>
      </defs>
      <path d="M17.915 21a6 6 0 1 0-12 0" />
      <circle cx="12" cy="11" r="4" />
      <g clipPath={`url(#${id}-page)`}>
        <g className="la-contact-round__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
          <path className="la-contact-round__fx-solid-body" d="M17.915 21a6 6 0 1 0-12 0z" />
          <circle className="la-contact-round__fx-solid-head" cx="12" cy="11" r="4" />
        </g>
      </g>
      <path className="la-contact-round__fx-page" d="M5 3h14" />
      <path d="M8 2v2" />
      <path d="M16 2v2" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  )
}

export default ContactRoundIcon
