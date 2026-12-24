import type { SVGProps } from 'react'

export interface PhoneOutgoingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Calling out: the arrow is drawn down into the phone, which winds back with it and sends it off to the corner again.
const css = `
.la-phone-outgoing .la-phone-outgoing__phone { transform-box: view-box; transform-origin: 12px 12px; }
.la-phone-outgoing .la-phone-outgoing__arrow { transform-box: view-box; transform-origin: 16px 8px; }
.la-phone-outgoing:hover .la-phone-outgoing__phone, .la-phone-outgoing.la-on .la-phone-outgoing__phone { animation: la-phone-outgoing-phone 0.82s both; }
.la-phone-outgoing:hover .la-phone-outgoing__arrow, .la-phone-outgoing.la-on .la-phone-outgoing__arrow { animation: la-phone-outgoing-arrow 0.82s both; }
@keyframes la-phone-outgoing-phone {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26.83% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32.93% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  52.44% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96.34%, 100% { transform: none; }
}
@keyframes la-phone-outgoing-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, .9); }
  28.05% { transform: translate(-3px, 3px) scale(0); animation-timing-function: steps(1, end); }
  32.93% { transform: translate(-3px, 3px) scale(0); animation-timing-function: cubic-bezier(.3, .2, .1, 1); }
  96.34%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-phone-outgoing .la-phone-outgoing__phone, .la-phone-outgoing .la-phone-outgoing__arrow { animation: none !important; } }
`

export function PhoneOutgoingIcon({ size = 24, animate, className, ...props }: PhoneOutgoingIconProps) {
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
      className={`la-phone-outgoing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-phone-outgoing__arrow">
        <path d="m16 8 6-6" />
        <path d="M22 8V2h-6" />
      </g>
      <path className="la-phone-outgoing__phone" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
    </svg>
  )
}

export default PhoneOutgoingIcon
