import type { SVGProps } from 'react'

export interface PhoneForwardedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Passed on: the handset makes room for a second one; the first rings with the call on it, the arrow fires it across,
// and now it is the other phone that rings while the first has gone quiet.
const css = `
.la-phone-forwarded .la-phone-forwarded__handset, .la-phone-forwarded .la-phone-forwarded__fx-other-in, .la-phone-forwarded .la-phone-forwarded__arrow { transform-box: view-box; transform-origin: 12px 12px; }
.la-phone-forwarded .la-phone-forwarded__fx-live, .la-phone-forwarded .la-phone-forwarded__fx-other, .la-phone-forwarded .la-phone-forwarded__fx-live2 { opacity: 0; }
.la-phone-forwarded:hover .la-phone-forwarded__handset, .la-phone-forwarded.la-on .la-phone-forwarded__handset { animation: la-phone-forwarded-handset 1.2s both; }
.la-phone-forwarded:hover .la-phone-forwarded__arrow, .la-phone-forwarded.la-on .la-phone-forwarded__arrow { animation: la-phone-forwarded-arrow 1.2s both; }
.la-phone-forwarded:hover .la-phone-forwarded__fx-live, .la-phone-forwarded.la-on .la-phone-forwarded__fx-live { animation: la-phone-forwarded-fx-live 1.2s steps(1, end) both; }
.la-phone-forwarded:hover .la-phone-forwarded__fx-other, .la-phone-forwarded.la-on .la-phone-forwarded__fx-other { animation: la-phone-forwarded-fx-other 1.2s steps(1, end) both; }
.la-phone-forwarded:hover .la-phone-forwarded__fx-other-in, .la-phone-forwarded.la-on .la-phone-forwarded__fx-other-in { animation: la-phone-forwarded-fx-other-in 1.2s both; }
.la-phone-forwarded:hover .la-phone-forwarded__fx-live2, .la-phone-forwarded.la-on .la-phone-forwarded__fx-live2 { animation: la-phone-forwarded-fx-live2 1.2s steps(1, end) both; }
@keyframes la-phone-forwarded-handset {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.5% { transform: translate(-5.5px, 5.2px) scale(.5); stroke-width: 2.7px; animation-timing-function: steps(1, end); }
  15.83% { transform: translate(-5.5px, 5.2px) scale(.5); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.33% { transform: translate(-5.5px, 5.2px) scale(.5) rotate(8deg); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.5% { transform: translate(-5.5px, 5.2px) scale(.5) rotate(-8deg); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: translate(-5.5px, 5.2px) scale(.5) rotate(8deg); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.83% { transform: translate(-5.5px, 5.2px) scale(.5) rotate(-8deg); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.75% { transform: translate(-5.5px, 5.2px) scale(.5); stroke-width: 2.7px; animation-timing-function: steps(1, end); }
  81.67% { transform: translate(-5.5px, 5.2px) scale(.5); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-phone-forwarded-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.5% { transform: translate(-6px, -.8px); animation-timing-function: steps(1, end); }
  27.5% { transform: translate(-6px, -.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.83% { transform: translate(-9px, -.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.33% { transform: translate(-2px, -.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: translate(-1.5px, -.8px); animation-timing-function: steps(1, end); }
  81.67% { transform: translate(-1.5px, -.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17%, 100% { transform: none; }
}
@keyframes la-phone-forwarded-fx-live {
  0% { opacity: 0; }
  15% { opacity: 1; }
  42.5%, 100% { opacity: 0; }
}
@keyframes la-phone-forwarded-fx-other {
  0% { opacity: 0; }
  12.5% { opacity: 1; }
  82.08%, 100% { opacity: 0; }
}
@keyframes la-phone-forwarded-fx-other-in {
  0% { transform: translate(5.5px, 5.2px) scale(.3); stroke-width: 2.7px; animation-timing-function: steps(1, end); }
  12.5% { transform: translate(5.5px, 5.2px) scale(.3); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17% { transform: translate(5.5px, 5.2px) scale(.5); stroke-width: 2.7px; animation-timing-function: steps(1, end); }
  44.17% { transform: translate(5.5px, 5.2px) scale(.5); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.67% { transform: translate(5.5px, 5.2px) scale(.5) rotate(8deg); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.83% { transform: translate(5.5px, 5.2px) scale(.5) rotate(-8deg); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55% { transform: translate(5.5px, 5.2px) scale(.5) rotate(8deg); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.17% { transform: translate(5.5px, 5.2px) scale(.5) rotate(-8deg); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.08% { transform: translate(5.5px, 5.2px) scale(.5); stroke-width: 2.7px; animation-timing-function: steps(1, end); }
  63.33% { transform: translate(5.5px, 5.2px) scale(.5); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.83% { transform: translate(5.5px, 5.2px) scale(.5) rotate(8deg); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { transform: translate(5.5px, 5.2px) scale(.5) rotate(-8deg); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.92% { transform: translate(5.5px, 5.2px) scale(.5); stroke-width: 2.7px; animation-timing-function: steps(1, end); }
  75.83% { transform: translate(5.5px, 5.2px) scale(.5); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.67%, 100% { transform: translate(5.5px, 5.2px) scale(.3); stroke-width: 2.7px; }
}
@keyframes la-phone-forwarded-fx-live2 {
  0% { opacity: 0; }
  43.33% { opacity: 1; }
  81.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-phone-forwarded .la-phone-forwarded__handset, .la-phone-forwarded .la-phone-forwarded__arrow, .la-phone-forwarded .la-phone-forwarded__fx-live, .la-phone-forwarded .la-phone-forwarded__fx-other, .la-phone-forwarded .la-phone-forwarded__fx-other-in, .la-phone-forwarded .la-phone-forwarded__fx-live2 { animation: none !important; } }
`

export function PhoneForwardedIcon({ size = 24, animate, className, ...props }: PhoneForwardedIconProps) {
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
      className={`la-phone-forwarded${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-phone-forwarded__arrow">
        <path d="M14 6h8" />
        <path d="m18 2 4 4-4 4" />
      </g>
      <g className="la-phone-forwarded__handset">
        <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
        <path className="la-phone-forwarded__fx-live" fill="currentColor" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
      </g>
      <g className="la-phone-forwarded__fx-other">
        <g className="la-phone-forwarded__fx-other-in">
          <path className="la-phone-forwarded__fx-other-in-art" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
          <path className="la-phone-forwarded__fx-live2" fill="currentColor" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
        </g>
      </g>
    </svg>
  )
}

export default PhoneForwardedIcon
