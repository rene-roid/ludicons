import { useId, type SVGProps } from 'react'

export interface PhoneCallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A call, start to end: the phone rings twice, brrr, throwing its waves out each time; then it is answered, the handset
// goes solid, the line is open, and a voice comes through in a speech bubble until the call is over.
const css = `
.la-phone-call .la-phone-call__handset { transform-box: view-box; transform-origin: 12px 12px; }
.la-phone-call .la-phone-call__in, .la-phone-call .la-phone-call__out { transform-box: view-box; transform-origin: 13px 11px; }
.la-phone-call .la-phone-call__fx-live { opacity: 0; }
.la-phone-call .la-phone-call__fx-say { opacity: 0; }
.la-phone-call .la-phone-call__fx-say-in { transform-box: view-box; transform-origin: 12px 12px; }
.la-phone-call .la-phone-call__bar1, .la-phone-call .la-phone-call__bar2, .la-phone-call .la-phone-call__bar3 { transform-box: view-box; transform-origin: 12px 5.6px; }
.la-phone-call:hover .la-phone-call__handset, .la-phone-call.la-on .la-phone-call__handset { animation: la-phone-call-handset 1.2s both; }
.la-phone-call:hover .la-phone-call__in, .la-phone-call.la-on .la-phone-call__in { animation: la-phone-call-in 1.2s both; }
.la-phone-call:hover .la-phone-call__out, .la-phone-call.la-on .la-phone-call__out { animation: la-phone-call-out 1.2s both; }
.la-phone-call:hover .la-phone-call__waves-in, .la-phone-call.la-on .la-phone-call__waves-in { animation: la-phone-call-waves-in 1.2s steps(1, end) both; }
.la-phone-call:hover .la-phone-call__waves-out, .la-phone-call.la-on .la-phone-call__waves-out { animation: la-phone-call-waves-out 1.2s steps(1, end) both; }
.la-phone-call:hover .la-phone-call__fx-live, .la-phone-call.la-on .la-phone-call__fx-live { animation: la-phone-call-fx-live 1.2s steps(1, end) both; }
.la-phone-call:hover .la-phone-call__fx-say, .la-phone-call.la-on .la-phone-call__fx-say { animation: la-phone-call-fx-say 1.2s steps(1, end) both; }
.la-phone-call:hover .la-phone-call__fx-say-in, .la-phone-call.la-on .la-phone-call__fx-say-in { animation: la-phone-call-fx-say-in 1.2s both; }
.la-phone-call:hover .la-phone-call__bar1, .la-phone-call.la-on .la-phone-call__bar1 { animation: la-phone-call-bar1 1.2s both; }
.la-phone-call:hover .la-phone-call__bar2, .la-phone-call.la-on .la-phone-call__bar2 { animation: la-phone-call-bar2 1.2s both; }
.la-phone-call:hover .la-phone-call__bar3, .la-phone-call.la-on .la-phone-call__bar3 { animation: la-phone-call-bar3 1.2s both; }
@keyframes la-phone-call-handset {
  0% { transform: none; animation-timing-function: steps(1, end); }
  5.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.58% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.17% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.75% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.33% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.54% { transform: none; animation-timing-function: steps(1, end); }
  27.5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.25% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.83% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.42% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.21% { transform: none; animation-timing-function: steps(1, end); }
  49.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.5% { transform: translate(-.8px, .8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-phone-call-in {
  0% { transform: none; animation-timing-function: steps(1, end); }
  7.5% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.67% { transform: none; animation-timing-function: steps(1, end); }
  29.17% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.33% { transform: none; animation-timing-function: steps(1, end); }
  84.17% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-phone-call-out {
  0% { transform: none; animation-timing-function: steps(1, end); }
  12.5% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.67% { transform: none; animation-timing-function: steps(1, end); }
  34.17% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.33% { transform: none; animation-timing-function: steps(1, end); }
  89.17% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-phone-call-waves-in {
  0% { opacity: 1; }
  5% { opacity: 0; }
  7.5% { opacity: 1; }
  25% { opacity: 0; }
  29.17% { opacity: 1; }
  47.5% { opacity: 0; }
  84.17%, 100% { opacity: 1; }
}
@keyframes la-phone-call-waves-out {
  0% { opacity: 1; }
  5% { opacity: 0; }
  12.5% { opacity: 1; }
  25% { opacity: 0; }
  34.17% { opacity: 1; }
  47.5% { opacity: 0; }
  89.17%, 100% { opacity: 1; }
}
@keyframes la-phone-call-fx-live {
  0% { opacity: 0; }
  47.5% { opacity: 1; }
  83.33%, 100% { opacity: 0; }
}
@keyframes la-phone-call-fx-say {
  0% { opacity: 0; }
  48.33% { opacity: 1; }
  83.33%, 100% { opacity: 0; }
}
@keyframes la-phone-call-fx-say-in {
  0% { transform: scale(0.3); animation-timing-function: steps(1, end); }
  48.33% { transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.5% { transform: none; animation-timing-function: steps(1, end); }
  75.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.33%, 100% { transform: scale(0.3); }
}
@keyframes la-phone-call-bar1 {
  0% { transform: scaleY(.3); animation-timing-function: steps(1, end); }
  49.17% { transform: scaleY(0.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.83% { transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.5% { transform: scaleY(0.4); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.17% { transform: scaleY(0.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.83% { transform: scaleY(0.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.67%, 100% { transform: none; }
}
@keyframes la-phone-call-bar2 {
  0% { transform: scaleY(.3); animation-timing-function: steps(1, end); }
  49.17% { transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.83% { transform: scaleY(0.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.5% { transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.17% { transform: scaleY(0.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.83% { transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.67%, 100% { transform: none; }
}
@keyframes la-phone-call-bar3 {
  0% { transform: scaleY(.3); animation-timing-function: steps(1, end); }
  49.17% { transform: scaleY(0.4); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.83% { transform: scaleY(0.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.5% { transform: scaleY(0.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.17% { transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.83% { transform: scaleY(0.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-phone-call .la-phone-call__handset, .la-phone-call .la-phone-call__in, .la-phone-call .la-phone-call__out, .la-phone-call .la-phone-call__waves-in, .la-phone-call .la-phone-call__waves-out, .la-phone-call .la-phone-call__fx-live, .la-phone-call .la-phone-call__fx-say, .la-phone-call .la-phone-call__fx-say-in, .la-phone-call .la-phone-call__bar1, .la-phone-call .la-phone-call__bar2, .la-phone-call .la-phone-call__bar3 { animation: none !important; } }
`

export function PhoneCallIcon({ size = 24, animate, className, ...props }: PhoneCallIconProps) {
  const id = `la-phone-call-${useId().replace(/\W/g, '')}`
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
      className={`la-phone-call${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-voice`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g fill="#000" stroke="none">
            <rect className="la-phone-call__bar1" x="14.3" y="2.5" width="1.8" height="6" rx=".6" />
            <rect className="la-phone-call__bar2" x="17.1" y="2.5" width="1.8" height="6" rx=".6" />
            <rect className="la-phone-call__bar3" x="19.9" y="2.5" width="1.8" height="6" rx=".6" />
          </g>
        </mask>
      </defs>
      <g className="la-phone-call__waves-out">
        <path className="la-phone-call__out" d="M13 2a9 9 0 0 1 9 9" />
      </g>
      <g className="la-phone-call__waves-in">
        <path className="la-phone-call__in" d="M13 6a5 5 0 0 1 5 5" />
      </g>
      <g className="la-phone-call__handset">
        <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
        <path className="la-phone-call__fx-live" fill="currentColor" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
      </g>
      <g className="la-phone-call__fx-say" fill="currentColor" stroke="none">
        <path className="la-phone-call__fx-say-in" mask={`url(#${id}-voice)`} d="M15 .6h6.1a2.4 2.4 0 0 1 2.4 2.4v5a2.4 2.4 0 0 1-2.4 2.4h-4.7l-2.7 2.3a.7.7 0 0 1-1.1-.5V3A2.4 2.4 0 0 1 15 .6z" />
      </g>
    </svg>
  )
}

export default PhoneCallIcon
