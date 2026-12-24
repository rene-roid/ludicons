import { type SVGProps, useId } from 'react'

export interface PhoneOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Do not ring: the slash is drawn back and the phone starts to ring, until the slash comes down through it again and it is silent.
// The healed phone is a copy; a gap in its mask travels with the slash.
const css = `
.la-phone-off .la-phone-off__phone { transform-box: view-box; transform-origin: 12px 12px; }
.la-phone-off .la-phone-off__fx-whole { opacity: 0; }
.la-phone-off:hover .la-phone-off__phone, .la-phone-off.la-on .la-phone-off__phone { animation: la-phone-off-phone 0.8s both; }
.la-phone-off:hover .la-phone-off__slash, .la-phone-off.la-on .la-phone-off__slash { animation: la-phone-off-slash 0.8s both; }
.la-phone-off:hover .la-phone-off__gap, .la-phone-off.la-on .la-phone-off__gap { animation: la-phone-off-gap 0.8s both; }
.la-phone-off:hover .la-phone-off__cut, .la-phone-off.la-on .la-phone-off__cut { animation: la-phone-off-cut 0.8s both; }
.la-phone-off:hover .la-phone-off__fx-whole, .la-phone-off.la-on .la-phone-off__fx-whole { animation: la-phone-off-fx-whole 0.8s both; }
@keyframes la-phone-off-phone {
  0% { transform: none; animation-timing-function: steps(1, end); }
  18.75% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22.5% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31.25% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.5% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.75% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56.25%, 100% { transform: none; }
}
@keyframes la-phone-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  21.25% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21.38% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  65% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  83.75%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-phone-off-gap {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  21.25% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21.38% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  65% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  83.75%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-phone-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  21.38% { opacity: 0; animation-timing-function: steps(1, end); }
  65%, 100% { opacity: 1; }
}
@keyframes la-phone-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  98.75%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-phone-off .la-phone-off__phone, .la-phone-off .la-phone-off__slash, .la-phone-off .la-phone-off__gap, .la-phone-off .la-phone-off__cut, .la-phone-off .la-phone-off__fx-whole { animation: none !important; } }
`

export function PhoneOffIcon({ size = 24, animate, className, ...props }: PhoneOffIconProps) {
  const id = `la-phone-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-phone-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-phone-off__gap" pathLength={1} d="M20.23.23.23 20.23" stroke="#000" strokeWidth={5} />
        </mask>
      </defs>
      <g className="la-phone-off__cut">
        <path d="M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272" />
        <path d="M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473" />
      </g>
      <g mask={`url(#${id}-cut)`}>
        <g className="la-phone-off__fx-whole">
          <path className="la-phone-off__fx-whole-s la-phone-off__phone" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
        </g>
      </g>
      <path className="la-phone-off__slash" pathLength={1} d="M22 2 2 22" />
    </svg>
  )
}

export default PhoneOffIcon
