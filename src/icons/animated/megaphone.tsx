import { type SVGProps, useId } from 'react'

export interface MegaphoneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// HEY! HEY! It takes a breath, swings up and shouts twice: each shout rushes through the horn as solid ink and
// bursts out of the bell as sound waves, the second one louder, kicking the horn back.
const css = `
.la-megaphone { overflow: visible; }
.la-megaphone .la-megaphone__horn { transform-box: view-box; transform-origin: 9px 17px; }
.la-megaphone .la-megaphone__fx-wave-a, .la-megaphone .la-megaphone__fx-wave-b, .la-megaphone .la-megaphone__fx-wave-c { opacity: 0; transform-box: view-box; transform-origin: 13px 10px; }
.la-megaphone .la-megaphone__fx-ink { opacity: 0; }
.la-megaphone:hover .la-megaphone__horn, .la-megaphone.la-on .la-megaphone__horn { animation: la-megaphone-shout 1.2s both; }
.la-megaphone:hover .la-megaphone__sweep, .la-megaphone.la-on .la-megaphone__sweep { animation: la-megaphone-ink 1.2s both; }
.la-megaphone:hover .la-megaphone__fx-ink, .la-megaphone.la-on .la-megaphone__fx-ink { animation: la-megaphone-ink-show 1.2s both; }
.la-megaphone:hover .la-megaphone__fx-wave-a, .la-megaphone.la-on .la-megaphone__fx-wave-a { animation: la-megaphone-wave-a 1.2s both; }
.la-megaphone:hover .la-megaphone__fx-wave-b, .la-megaphone.la-on .la-megaphone__fx-wave-b { animation: la-megaphone-wave-b 1.2s both; }
.la-megaphone:hover .la-megaphone__fx-wave-c, .la-megaphone.la-on .la-megaphone__fx-wave-c { animation: la-megaphone-wave-c 1.2s both; }
@keyframes la-megaphone-shout {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.5% { transform: translateX(-0.6px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.5% { transform: translateX(0px) rotate(-8deg); animation-timing-function: linear; }
  25% { transform: translateX(0px) rotate(-8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.17% { transform: translateX(-1px) rotate(-10deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { transform: translateX(0px) rotate(-6deg); animation-timing-function: linear; }
  46.67% { transform: translateX(0px) rotate(-7deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.67% { transform: translateX(-1px) rotate(-11deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.33% { transform: translateX(-0.8px) rotate(-9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-megaphone-ink {
  0% { transform: none; animation-timing-function: linear; }
  11.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.17% { transform: translateX(20.5px); animation-timing-function: linear; }
  27.5% { transform: translateX(20.5px); animation-timing-function: linear; }
  35% { transform: translateX(41px); animation-timing-function: steps(1, end); }
  35.42% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.5% { transform: translateX(20.5px); animation-timing-function: linear; }
  66.67% { transform: translateX(20.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.5% { transform: translateX(41px); animation-timing-function: steps(1, end); }
  77.92%, 100% { transform: none; }
}
@keyframes la-megaphone-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; animation-timing-function: steps(1, end); }
  78.33%, 100% { opacity: 0; }
}
@keyframes la-megaphone-wave-a {
  0% { opacity: 0; transform: scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  24.17% { opacity: 1; transform: scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.17% { opacity: 1; transform: scale(1.34); stroke-width: 1.43px; animation-timing-function: linear; }
  45.83% { opacity: 1; transform: scale(1.4); stroke-width: 0px; animation-timing-function: steps(1, end); }
  45.92%, 100% { opacity: 0; transform: scale(1); stroke-width: 0px; }
}
@keyframes la-megaphone-wave-b {
  0% { opacity: 0; transform: scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  47.5% { opacity: 1; transform: scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { opacity: 1; transform: scale(1.55); stroke-width: 1.21px; animation-timing-function: linear; }
  75% { opacity: 1; transform: scale(1.65); stroke-width: 0px; animation-timing-function: steps(1, end); }
  75.08%, 100% { opacity: 0; transform: scale(1); stroke-width: 0px; }
}
@keyframes la-megaphone-wave-c {
  0% { opacity: 0; transform: scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; transform: scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.33% { opacity: 1; transform: scale(1.25); stroke-width: 1.54px; animation-timing-function: linear; }
  78.33% { opacity: 1; transform: scale(1.3); stroke-width: 0px; animation-timing-function: steps(1, end); }
  78.42%, 100% { opacity: 0; transform: scale(1); stroke-width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-megaphone .la-megaphone__horn, .la-megaphone .la-megaphone__sweep, .la-megaphone .la-megaphone__fx-ink, .la-megaphone .la-megaphone__fx-wave-a, .la-megaphone .la-megaphone__fx-wave-b, .la-megaphone .la-megaphone__fx-wave-c { animation: none !important; } }
`

export function MegaphoneIcon({ size = 24, animate, className, ...props }: MegaphoneIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-megaphone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-megaphone-ink-${uid}`}>
          <rect className="la-megaphone__sweep" x="-19.5" y="0" width="20.5" height="24" />
        </clipPath>
      </defs>
      <g className="la-megaphone__horn">
        <g clipPath={`url(#la-megaphone-ink-${uid})`}>
          <path className="la-megaphone__fx-ink" fill="currentColor" stroke="none" d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
        </g>
        <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
        <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
        <path d="M8 6v8" />
        <path className="la-megaphone__fx-wave-a" d="M23.6 6.4q1.6 3.6 0 7.2" />
        <path className="la-megaphone__fx-wave-b" d="M23.6 6.4q1.6 3.6 0 7.2" />
        <path className="la-megaphone__fx-wave-c" d="M23.6 6.4q1.6 3.6 0 7.2" />
      </g>
    </svg>
  )
}

export default MegaphoneIcon
