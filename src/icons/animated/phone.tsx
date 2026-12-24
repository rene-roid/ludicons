import { useId, type SVGProps } from 'react'

export interface PhoneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The old telephone: the handset turns over and lands on its cradle, on a solid desk set with a dial; it rings,
// hopping on the hook, twice, and then it is picked up again.
const css = `
.la-phone { overflow: visible; }
.la-phone .la-phone__handset { transform-box: view-box; transform-origin: 12px 12px; }
.la-phone .la-phone__fx-set { opacity: 0; }
.la-phone .la-phone__fx-set-in { transform-box: view-box; transform-origin: 12px 22px; }
.la-phone .la-phone__fx-ring { opacity: 0; }
.la-phone:hover .la-phone__handset, .la-phone.la-on .la-phone__handset { animation: la-phone-handset 1.2s both; }
.la-phone:hover .la-phone__fx-set, .la-phone.la-on .la-phone__fx-set { animation: la-phone-fx-set 1.2s steps(1, end) both; }
.la-phone:hover .la-phone__fx-set-in, .la-phone.la-on .la-phone__fx-set-in { animation: la-phone-fx-set-in 1.2s both; }
.la-phone:hover .la-phone__fx-ring, .la-phone.la-on .la-phone__fx-ring { animation: la-phone-fx-ring 1.2s steps(1, end) both; }
@keyframes la-phone-handset {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  6.25% { transform: rotate(40deg) scale(.82); stroke-width: 2.5px; animation-timing-function: linear; }
  16.67% { transform: translate(0, -3.4px) rotate(135deg) scale(.76); stroke-width: 2.5px; animation-timing-function: steps(1, end); }
  24.17% { transform: translate(0, -3.4px) rotate(135deg) scale(.76); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.67% { transform: translate(0, -4.9px) rotate(140deg) scale(.76); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.25% { transform: translate(0, -3.9px) rotate(130deg) scale(.76); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.83% { transform: translate(0, -4.9px) rotate(140deg) scale(.76); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.42% { transform: translate(0, -3.9px) rotate(130deg) scale(.76); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.17% { transform: translate(0, -3.4px) rotate(135deg) scale(.76); stroke-width: 2.5px; animation-timing-function: steps(1, end); }
  49.17% { transform: translate(0, -3.4px) rotate(135deg) scale(.76); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.67% { transform: translate(0, -4.9px) rotate(140deg) scale(.76); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.25% { transform: translate(0, -3.9px) rotate(130deg) scale(.76); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.83% { transform: translate(0, -4.9px) rotate(140deg) scale(.76); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.42% { transform: translate(0, -3.9px) rotate(130deg) scale(.76); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.17% { transform: translate(0, -3.4px) rotate(135deg) scale(.76); stroke-width: 2.5px; animation-timing-function: steps(1, end); }
  72.5% { transform: translate(0, -3.4px) rotate(135deg) scale(.76); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.17% { transform: rotate(40deg) scale(.82); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.67%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-phone-fx-set {
  0% { opacity: 0; }
  13.75% { opacity: 1; }
  76.25%, 100% { opacity: 0; }
}
@keyframes la-phone-fx-set-in {
  0% { transform: scale(.5); animation-timing-function: steps(1, end); }
  13.75% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.75% { transform: none; animation-timing-function: steps(1, end); }
  18.83% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.75% { transform: none; animation-timing-function: steps(1, end); }
  70.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.25%, 100% { transform: scale(.55); }
}
@keyframes la-phone-fx-ring {
  0% { opacity: 0; }
  26.25% { opacity: 1; }
  32.08% { opacity: 0; }
  35.42% { opacity: 1; }
  41.67% { opacity: 0; }
  51.25% { opacity: 1; }
  57.08% { opacity: 0; }
  60.42% { opacity: 1; }
  66.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-phone .la-phone__handset, .la-phone .la-phone__fx-set, .la-phone .la-phone__fx-set-in, .la-phone .la-phone__fx-ring { animation: none !important; } }
`

export function PhoneIcon({ size = 24, animate, className, ...props }: PhoneIconProps) {
  const id = `la-phone-${useId().replace(/\W/g, '')}`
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
      className={`la-phone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-dial`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle cx="12" cy="17.2" r="3.1" fill="#000" stroke="none" />
          <circle cx="12" cy="17.2" r="1.2" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g className="la-phone__handset">
        <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
      </g>
      <g className="la-phone__fx-set" fill="currentColor" stroke="none">
        <path className="la-phone__fx-set-in" mask={`url(#${id}-dial)`} d="M9.7 9.4h4.6v2.2c0 1.9 5.7 1.9 6.8 7.6l.3 1.6a1.2 1.2 0 0 1-1.2 1.4H3.8a1.2 1.2 0 0 1-1.2-1.4l.3-1.6c1.1-5.7 6.8-5.7 6.8-7.6z" />
      </g>
      <path className="la-phone__fx-ring" d="M3.4 3.6 1.6 1.8M20.6 3.6l1.8-1.8" />
    </svg>
  )
}

export default PhoneIcon
