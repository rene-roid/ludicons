import { type SVGProps, useId } from 'react'

export interface WifiLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Password, please: the padlock turns solid and the waves are shut away in it; the right word and the shackle
// springs open, the waves burst out free, the farthest first, and once they are all standing it clicks shut again.
const css = `
.la-wifi-lock .la-wifi-lock__shackle { transform-box: view-box; transform-origin: 20px 16px; }
.la-wifi-lock .la-wifi-lock__fx-solid { opacity: 0; }
.la-wifi-lock .la-wifi-lock__big, .la-wifi-lock .la-wifi-lock__mid, .la-wifi-lock .la-wifi-lock__small, .la-wifi-lock .la-wifi-lock__fx-wave-a, .la-wifi-lock .la-wifi-lock__fx-wave-b, .la-wifi-lock .la-wifi-lock__fx-wave-c { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-lock .la-wifi-lock__fx-wave-a, .la-wifi-lock .la-wifi-lock__fx-wave-b, .la-wifi-lock .la-wifi-lock__fx-wave-c { opacity: 0; }
.la-wifi-lock:hover .la-wifi-lock__shackle, .la-wifi-lock.la-on .la-wifi-lock__shackle { animation: la-wifi-lock-spring 1.2s both; }
.la-wifi-lock:hover .la-wifi-lock__lock, .la-wifi-lock.la-on .la-wifi-lock__lock { animation: la-wifi-lock-dip 1.2s both; }
.la-wifi-lock:hover .la-wifi-lock__fx-solid, .la-wifi-lock.la-on .la-wifi-lock__fx-solid { animation: la-wifi-lock-solid-show 1.2s both; }
.la-wifi-lock:hover .la-wifi-lock__big, .la-wifi-lock.la-on .la-wifi-lock__big { animation: la-wifi-lock-big 1.2s both; }
.la-wifi-lock:hover .la-wifi-lock__mid, .la-wifi-lock.la-on .la-wifi-lock__mid { animation: la-wifi-lock-mid 1.2s both; }
.la-wifi-lock:hover .la-wifi-lock__small, .la-wifi-lock.la-on .la-wifi-lock__small { animation: la-wifi-lock-small 1.2s both; }
.la-wifi-lock:hover .la-wifi-lock__fx-wave-a, .la-wifi-lock.la-on .la-wifi-lock__fx-wave-a { animation: la-wifi-lock-wave-a 1.2s both; }
.la-wifi-lock:hover .la-wifi-lock__fx-wave-b, .la-wifi-lock.la-on .la-wifi-lock__fx-wave-b { animation: la-wifi-lock-wave-b 1.2s both; }
.la-wifi-lock:hover .la-wifi-lock__fx-wave-c, .la-wifi-lock.la-on .la-wifi-lock__fx-wave-c { animation: la-wifi-lock-wave-c 1.2s both; }
@keyframes la-wifi-lock-spring {
  0% { transform: none; animation-timing-function: linear; }
  33.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.83% { transform: translate(0px, -0.7px) rotate(36deg); animation-timing-function: linear; }
  75% { transform: translate(0px, -0.7px) rotate(36deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.83%, 100% { transform: none; }
}
@keyframes la-wifi-lock-dip {
  0% { transform: none; animation-timing-function: linear; }
  2.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.5% { transform: translate(0px, 1px); animation-timing-function: linear; }
  80% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.33% { transform: translate(0px, 1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: none; }
}
@keyframes la-wifi-lock-solid-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  35% { opacity: 0; animation-timing-function: steps(1, end); }
  80.83% { opacity: 1; animation-timing-function: steps(1, end); }
  91.67%, 100% { opacity: 0; }
}
@keyframes la-wifi-lock-big {
  0% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  5% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  10% { opacity: 1; transform: scale(0.929); stroke-width: 2.154; animation-timing-function: linear; }
  15% { opacity: 1; transform: scale(0.751); stroke-width: 2.663; animation-timing-function: linear; }
  20% { opacity: 1; transform: scale(0.484); stroke-width: 4.135; animation-timing-function: linear; }
  25% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  70.83% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  70.92%, 100% { opacity: 1; transform: none; stroke-width: 2; }
}
@keyframes la-wifi-lock-mid {
  0% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  4.17% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  8.12% { opacity: 1; transform: scale(0.934); stroke-width: 2.141; animation-timing-function: linear; }
  12.08% { opacity: 1; transform: scale(0.77); stroke-width: 2.597; animation-timing-function: linear; }
  16.04% { opacity: 1; transform: scale(0.523); stroke-width: 3.822; animation-timing-function: linear; }
  20% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  70.83% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  70.92%, 100% { opacity: 1; transform: none; stroke-width: 2; }
}
@keyframes la-wifi-lock-small {
  0% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  3.33% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  6.94% { opacity: 1; transform: scale(0.917); stroke-width: 2.181; animation-timing-function: linear; }
  10.56% { opacity: 1; transform: scale(0.711); stroke-width: 2.814; animation-timing-function: linear; }
  14.17% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  70.83% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  70.92%, 100% { opacity: 1; transform: none; stroke-width: 2; }
}
@keyframes la-wifi-lock-wave-a {
  0% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  35.83% { opacity: 1; transform: scale(0.133); stroke-width: 15; animation-timing-function: linear; }
  41.04% { opacity: 1; transform: scale(0.565); stroke-width: 3.537; animation-timing-function: linear; }
  46.25% { opacity: 1; transform: scale(0.836); stroke-width: 2.393; animation-timing-function: linear; }
  51.46% { opacity: 1; transform: scale(0.969); stroke-width: 2.064; animation-timing-function: linear; }
  56.67% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  70.83%, 100% { opacity: 0; transform: none; stroke-width: 2; }
}
@keyframes la-wifi-lock-wave-b {
  0% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  43.33% { opacity: 1; transform: scale(0.2); stroke-width: 10; animation-timing-function: linear; }
  47.92% { opacity: 1; transform: scale(0.599); stroke-width: 3.339; animation-timing-function: linear; }
  52.5% { opacity: 1; transform: scale(0.848); stroke-width: 2.357; animation-timing-function: linear; }
  57.08% { opacity: 1; transform: scale(0.971); stroke-width: 2.059; animation-timing-function: linear; }
  61.67% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  70.83%, 100% { opacity: 0; transform: none; stroke-width: 2; }
}
@keyframes la-wifi-lock-wave-c {
  0% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  51.67% { opacity: 1; transform: scale(0.4); stroke-width: 5; animation-timing-function: linear; }
  55.83% { opacity: 1; transform: scale(0.773); stroke-width: 2.586; animation-timing-function: linear; }
  60% { opacity: 1; transform: scale(0.957); stroke-width: 2.09; animation-timing-function: linear; }
  64.17% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  70.83%, 100% { opacity: 0; transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-lock .la-wifi-lock__shackle, .la-wifi-lock .la-wifi-lock__lock, .la-wifi-lock .la-wifi-lock__fx-solid, .la-wifi-lock .la-wifi-lock__big, .la-wifi-lock .la-wifi-lock__mid, .la-wifi-lock .la-wifi-lock__small, .la-wifi-lock .la-wifi-lock__fx-wave-a, .la-wifi-lock .la-wifi-lock__fx-wave-b, .la-wifi-lock .la-wifi-lock__fx-wave-c { animation: none !important; } }
`

export function WifiLockIcon({ size = 24, animate, className, ...props }: WifiLockIconProps) {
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
      className={`la-wifi-lock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-wifi-lock-clear-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path fill="#000" stroke="#000" strokeWidth={4.4} d="M15 21v-7a3 3 0 0 1 6 0v7z" />
        </mask>
      </defs>
      <g mask={`url(#la-wifi-lock-clear-${uid})`}>
        <path className="la-wifi-lock__fx-wave-a" d="M2 8.82a15 15 0 0 1 20 0" />
        <path className="la-wifi-lock__fx-wave-b" d="M5 12.859a10 10 0 0 1 14 0" />
        <path className="la-wifi-lock__fx-wave-c" d="M8.5 16.429a5 5 0 0 1 7 0" />
      </g>
      <path className="la-wifi-lock__big" d="M2 8.82a15 15 0 0 1 20 0" />
      <path className="la-wifi-lock__mid" d="M5 12.859a10 10 0 0 1 8.436-2.756" />
      <path className="la-wifi-lock__small" d="M8.5 16.429a5 5 0 0 1 1.794-1.13" />
      <g className="la-wifi-lock__lock">
        <path className="la-wifi-lock__shackle" d="M20 16v-2a2 2 0 0 0-4 0v2" />
        <rect x="14" y="16" width="8" height="5" rx="1" />
        <rect className="la-wifi-lock__fx-solid" x="14" y="16" width="8" height="5" rx="1" fill="currentColor" />
      </g>
    </svg>
  )
}

export default WifiLockIcon
