import { useId, type SVGProps } from 'react'

export interface PhoneIncomingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Someone is calling: the arrow dives into the handset, which jolts and starts to ring with the caller's picture up beside
// it; on the second ring it is answered, the handset goes solid, and the next call comes in from the corner.
const css = `
.la-phone-incoming .la-phone-incoming__handset { transform-box: view-box; transform-origin: 12px 12px; }
.la-phone-incoming .la-phone-incoming__arrow { transform-box: view-box; transform-origin: 16px 8px; }
.la-phone-incoming .la-phone-incoming__fx-live, .la-phone-incoming .la-phone-incoming__fx-who { opacity: 0; }
.la-phone-incoming .la-phone-incoming__fx-who-in { transform-box: view-box; transform-origin: 12px 12px; }
.la-phone-incoming:hover .la-phone-incoming__handset, .la-phone-incoming.la-on .la-phone-incoming__handset { animation: la-phone-incoming-handset 1.2s both; }
.la-phone-incoming:hover .la-phone-incoming__arrow-in, .la-phone-incoming.la-on .la-phone-incoming__arrow-in { animation: la-phone-incoming-arrow-in 1.2s steps(1, end) both; }
.la-phone-incoming:hover .la-phone-incoming__arrow, .la-phone-incoming.la-on .la-phone-incoming__arrow { animation: la-phone-incoming-arrow 1.2s both; }
.la-phone-incoming:hover .la-phone-incoming__fx-who, .la-phone-incoming.la-on .la-phone-incoming__fx-who { animation: la-phone-incoming-fx-who 1.2s steps(1, end) both; }
.la-phone-incoming:hover .la-phone-incoming__fx-who-in, .la-phone-incoming.la-on .la-phone-incoming__fx-who-in { animation: la-phone-incoming-fx-who-in 1.2s both; }
.la-phone-incoming:hover .la-phone-incoming__fx-live, .la-phone-incoming.la-on .la-phone-incoming__fx-live { animation: la-phone-incoming-fx-live 1.2s steps(1, end) both; }
@keyframes la-phone-incoming-handset {
  0% { transform: none; animation-timing-function: steps(1, end); }
  10% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.5% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.42% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.58% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.17% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.38% { transform: none; animation-timing-function: steps(1, end); }
  43.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.08% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.67% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.25% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.83% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.04%, 100% { transform: none; }
}
@keyframes la-phone-incoming-arrow-in {
  0% { opacity: 1; }
  10.83% { opacity: 0; }
  80%, 100% { opacity: 1; }
}
@keyframes la-phone-incoming-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.83% { transform: translate(-4px, 4px); animation-timing-function: steps(1, end); }
  79.17% { transform: translate(5px, -5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.17%, 100% { transform: none; }
}
@keyframes la-phone-incoming-fx-who {
  0% { opacity: 0; }
  12.5% { opacity: 1; }
  78.33%, 100% { opacity: 0; }
}
@keyframes la-phone-incoming-fx-who-in {
  0% { transform: scale(0.3); animation-timing-function: steps(1, end); }
  12.5% { transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.67% { transform: none; animation-timing-function: steps(1, end); }
  70.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.33%, 100% { transform: scale(0.3); }
}
@keyframes la-phone-incoming-fx-live {
  0% { opacity: 0; }
  64.17% { opacity: 1; }
  84.17%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-phone-incoming .la-phone-incoming__handset, .la-phone-incoming .la-phone-incoming__arrow-in, .la-phone-incoming .la-phone-incoming__arrow, .la-phone-incoming .la-phone-incoming__fx-who, .la-phone-incoming .la-phone-incoming__fx-who-in, .la-phone-incoming .la-phone-incoming__fx-live { animation: none !important; } }
`

export function PhoneIncomingIcon({ size = 24, animate, className, ...props }: PhoneIncomingIconProps) {
  const id = `la-phone-incoming-${useId().replace(/\W/g, '')}`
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
      <defs>
        <mask id={`${id}-caller`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g fill="#000" stroke="none">
            <circle cx="17.6" cy="4.7" r="1.9" />
            <path d="M13.9 9.8a3.7 3.7 0 0 1 7.4 0z" />
          </g>
        </mask>
      </defs>
      <g className="la-phone-incoming__arrow-in">
        <g className="la-phone-incoming__arrow">
          <path d="M16 2v6h6" />
          <path d="m22 2-6 6" />
        </g>
      </g>
      <g className="la-phone-incoming__handset">
        <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
        <path className="la-phone-incoming__fx-live" fill="currentColor" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
      </g>
      <g className="la-phone-incoming__fx-who" fill="currentColor" stroke="none">
        <circle className="la-phone-incoming__fx-who-in" mask={`url(#${id}-caller)`} cx="17.6" cy="6.4" r="5.6" />
      </g>
    </svg>
  )
}

export default PhoneIncomingIcon
