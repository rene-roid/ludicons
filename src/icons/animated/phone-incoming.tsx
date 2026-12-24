import type { SVGProps } from 'react'

export interface PhoneIncomingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A call comes in: the arrow draws back into the corner, comes shooting in at the phone, and the phone rings as it is hit.
const css = `
.la-phone-incoming .la-phone-incoming__phone { transform-box: view-box; transform-origin: 12px 12px; }
.la-phone-incoming .la-phone-incoming__arrow { transform-box: view-box; transform-origin: 22px 2px; }
.la-phone-incoming:hover .la-phone-incoming__phone, .la-phone-incoming.la-on .la-phone-incoming__phone { animation: la-phone-incoming-phone 0.8s both; }
.la-phone-incoming:hover .la-phone-incoming__arrow, .la-phone-incoming.la-on .la-phone-incoming__arrow { animation: la-phone-incoming-arrow 0.8s both; }
@keyframes la-phone-incoming-phone {
  0% { transform: none; animation-timing-function: steps(1, end); }
  49.38% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52.98% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61.38% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  67.38% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  73.38% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  79.38%, 100% { transform: none; }
}
@keyframes la-phone-incoming-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  21.25% { transform: translate(0, 0) scale(0); animation-timing-function: cubic-bezier(.3, .2, .7, .9); }
  50% { transform: translate(-1.3px, 1.3px) scale(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-phone-incoming .la-phone-incoming__phone, .la-phone-incoming .la-phone-incoming__arrow { animation: none !important; } }
`

export function PhoneIncomingIcon({ size = 24, animate, className, ...props }: PhoneIncomingIconProps) {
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
      className={`la-phone-incoming${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-phone-incoming__arrow">
        <path d="M16 2v6h6" />
        <path d="m22 2-6 6" />
      </g>
      <path className="la-phone-incoming__phone" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
    </svg>
  )
}

export default PhoneIncomingIcon
