import { useId, type SVGProps } from 'react'

export interface PhoneMissedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Nobody picks up: it rings, and rings, and rings, and the badge beside it counts the missed calls, 1, 2, 3; then the
// caller gives up and the cross is slammed down.
const css = `
.la-phone-missed .la-phone-missed__handset { transform-box: view-box; transform-origin: 12px 12px; }
.la-phone-missed .la-phone-missed__cross { transform-box: view-box; transform-origin: 19px 5px; }
.la-phone-missed .la-phone-missed__fx-badge, .la-phone-missed .la-phone-missed__fx-one, .la-phone-missed .la-phone-missed__fx-two, .la-phone-missed .la-phone-missed__fx-three { opacity: 0; }
.la-phone-missed .la-phone-missed__fx-badge-in { transform-box: view-box; transform-origin: 17.6px 6.4px; }
.la-phone-missed:hover .la-phone-missed__handset, .la-phone-missed.la-on .la-phone-missed__handset { animation: la-phone-missed-handset 1.2s both; }
.la-phone-missed:hover .la-phone-missed__cross-in, .la-phone-missed.la-on .la-phone-missed__cross-in { animation: la-phone-missed-cross-in 1.2s steps(1, end) both; }
.la-phone-missed:hover .la-phone-missed__cross, .la-phone-missed.la-on .la-phone-missed__cross { animation: la-phone-missed-cross 1.2s both; }
.la-phone-missed:hover .la-phone-missed__fx-badge, .la-phone-missed.la-on .la-phone-missed__fx-badge { animation: la-phone-missed-fx-badge 1.2s steps(1, end) both; }
.la-phone-missed:hover .la-phone-missed__fx-badge-in, .la-phone-missed.la-on .la-phone-missed__fx-badge-in { animation: la-phone-missed-fx-badge-in 1.2s both; }
.la-phone-missed:hover .la-phone-missed__fx-one, .la-phone-missed.la-on .la-phone-missed__fx-one { animation: la-phone-missed-fx-one 1.2s steps(1, end) both; }
.la-phone-missed:hover .la-phone-missed__fx-two, .la-phone-missed.la-on .la-phone-missed__fx-two { animation: la-phone-missed-fx-two 1.2s steps(1, end) both; }
.la-phone-missed:hover .la-phone-missed__fx-three, .la-phone-missed.la-on .la-phone-missed__fx-three { animation: la-phone-missed-fx-three 1.2s steps(1, end) both; }
@keyframes la-phone-missed-handset {
  0% { transform: none; animation-timing-function: steps(1, end); }
  7.5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.5% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.5% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.5% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { transform: none; animation-timing-function: steps(1, end); }
  29.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.17% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.17% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.17% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.67% { transform: none; animation-timing-function: steps(1, end); }
  50.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.83% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.83% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.83% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.33% { transform: none; animation-timing-function: steps(1, end); }
  80% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82.5% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17%, 100% { transform: none; }
}
@keyframes la-phone-missed-cross-in {
  0% { opacity: 1; }
  7.5% { opacity: 0; }
  75%, 100% { opacity: 1; }
}
@keyframes la-phone-missed-cross {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7.5% { transform: rotate(40deg) scale(.4); animation-timing-function: steps(1, end); }
  75% { transform: translate(-1.6px, 1.6px) rotate(-14deg) scale(1.3); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80%, 100% { transform: none; }
}
@keyframes la-phone-missed-fx-badge {
  0% { opacity: 0; }
  7.5% { opacity: 1; }
  75%, 100% { opacity: 0; }
}
@keyframes la-phone-missed-fx-badge-in {
  0% { transform: scale(.4); animation-timing-function: steps(1, end); }
  7.5% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.83% { transform: none; animation-timing-function: steps(1, end); }
  29.17% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.5% { transform: none; animation-timing-function: steps(1, end); }
  50.83% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.17% { transform: none; animation-timing-function: steps(1, end); }
  70.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75%, 100% { transform: scale(.4); }
}
@keyframes la-phone-missed-fx-one {
  0% { opacity: 0; }
  7.5% { opacity: 1; }
  29.17%, 100% { opacity: 0; }
}
@keyframes la-phone-missed-fx-two {
  0% { opacity: 0; }
  29.17% { opacity: 1; }
  50.83%, 100% { opacity: 0; }
}
@keyframes la-phone-missed-fx-three {
  0% { opacity: 0; }
  50.83% { opacity: 1; }
  75%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-phone-missed .la-phone-missed__handset, .la-phone-missed .la-phone-missed__cross-in, .la-phone-missed .la-phone-missed__cross, .la-phone-missed .la-phone-missed__fx-badge, .la-phone-missed .la-phone-missed__fx-badge-in, .la-phone-missed .la-phone-missed__fx-one, .la-phone-missed .la-phone-missed__fx-two, .la-phone-missed .la-phone-missed__fx-three { animation: none !important; } }
`

export function PhoneMissedIcon({ size = 24, animate, className, ...props }: PhoneMissedIconProps) {
  const id = `la-phone-missed-${useId().replace(/\W/g, '')}`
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
      className={`la-phone-missed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-count`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g stroke="#000" strokeWidth={1.8}>
            <path className="la-phone-missed__fx-one" d="M16.1 4.7 18 3.4v6" />
            <path className="la-phone-missed__fx-two" d="M15.6 4.8a2 2 0 0 1 3.9.6c0 1.6-3.9 2.3-3.9 4h4.1" />
            <path className="la-phone-missed__fx-three" d="M15.6 3.4h3.8l-2.2 2.5a1.8 1.8 0 1 1-1.8 2.8" />
          </g>
        </mask>
      </defs>
      <g className="la-phone-missed__cross-in">
        <g className="la-phone-missed__cross">
          <path d="m16 2 6 6" />
          <path d="m22 2-6 6" />
        </g>
      </g>
      <g className="la-phone-missed__handset">
        <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
      </g>
      <g className="la-phone-missed__fx-badge" fill="currentColor" stroke="none">
        <circle className="la-phone-missed__fx-badge-in" mask={`url(#${id}-count)`} cx="17.6" cy="6.4" r="5.7" />
      </g>
    </svg>
  )
}

export default PhoneMissedIcon
