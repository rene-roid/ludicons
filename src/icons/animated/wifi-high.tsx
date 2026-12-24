import { type SVGProps, useId } from 'react'

export interface WifiHighIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Nearly there: the waves are drawn back into the dot, a solid fan of signal shoots out to full range as in wifi and
// white rings leave three waves standing, but the farthest one (__fx) cannot be held and is lost.
const css = `
.la-wifi-high .la-wifi-high__dot { transform-box: view-box; }
.la-wifi-high .la-wifi-high__fx-big, .la-wifi-high .la-wifi-high__mid, .la-wifi-high .la-wifi-high__small { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-high .la-wifi-high__fx-big { opacity: 0; }
.la-wifi-high .la-wifi-high__dot { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-high .la-wifi-high__fx-fan { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-high .la-wifi-high__fx-fan { opacity: 0; }
.la-wifi-high .la-wifi-high__fx-ring-3, .la-wifi-high .la-wifi-high__fx-ring-2, .la-wifi-high .la-wifi-high__fx-ring-1 { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-high .la-wifi-high__fx-ring-3, .la-wifi-high .la-wifi-high__fx-ring-2, .la-wifi-high .la-wifi-high__fx-ring-1 { transform: scale(0); }
.la-wifi-high:hover .la-wifi-high__fx-big, .la-wifi-high.la-on .la-wifi-high__fx-big { animation: la-wifi-high-big 1.2s both; }
.la-wifi-high:hover .la-wifi-high__mid, .la-wifi-high.la-on .la-wifi-high__mid { animation: la-wifi-high-mid 1.2s both; }
.la-wifi-high:hover .la-wifi-high__small, .la-wifi-high.la-on .la-wifi-high__small { animation: la-wifi-high-small 1.2s both; }
.la-wifi-high:hover .la-wifi-high__dot, .la-wifi-high.la-on .la-wifi-high__dot { animation: la-wifi-high-thump 1.2s both; }
.la-wifi-high:hover .la-wifi-high__fx-fan, .la-wifi-high.la-on .la-wifi-high__fx-fan { animation: la-wifi-high-fan 1.2s both; }
.la-wifi-high:hover .la-wifi-high__fx-ring-3, .la-wifi-high.la-on .la-wifi-high__fx-ring-3 { animation: la-wifi-high-ring-3 1.2s both; }
.la-wifi-high:hover .la-wifi-high__fx-ring-2, .la-wifi-high.la-on .la-wifi-high__fx-ring-2 { animation: la-wifi-high-ring-2 1.2s both; }
.la-wifi-high:hover .la-wifi-high__fx-ring-1, .la-wifi-high.la-on .la-wifi-high__fx-ring-1 { animation: la-wifi-high-ring-1 1.2s both; }
@keyframes la-wifi-high-big {
  0% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  72.5% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 0.98 2; stroke-dashoffset: -0.01; animation-timing-function: linear; }
  80% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 0.98 2; stroke-dashoffset: -0.01; animation-timing-function: linear; }
  86.25% { opacity: 1; transform: scale(1.1); stroke-width: 1.818; stroke-dasharray: 0.52 2; stroke-dashoffset: -0.24; animation-timing-function: linear; }
  92.5%, 100% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-wifi-high-mid {
  1.67% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  4.38% { opacity: 1; transform: scale(0.934); stroke-width: 2.141; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  7.08% { opacity: 1; transform: scale(0.77); stroke-width: 2.597; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  9.79% { opacity: 1; transform: scale(0.523); stroke-width: 3.822; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  12.5% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  72.5% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  72.58%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-wifi-high-small {
  0% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  3.06% { opacity: 1; transform: scale(0.917); stroke-width: 2.181; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  6.11% { opacity: 1; transform: scale(0.711); stroke-width: 2.814; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  9.17% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  72.5% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  72.58%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-wifi-high-thump {
  0% { transform: none; animation-timing-function: linear; }
  3.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83% { transform: scale(2.1); animation-timing-function: linear; }
  23.33% { transform: scale(2.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.17% { transform: scale(1.3); animation-timing-function: linear; }
  50% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67%, 100% { transform: none; }
}
@keyframes la-wifi-high-fan {
  0% { opacity: 0; transform: scale(0.08); animation-timing-function: steps(1, end); }
  21.67% { opacity: 1; transform: scale(0.08); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.17% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  72.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-wifi-high-ring-3 {
  0% { transform: scale(0); animation-timing-function: linear; }
  45% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  60.83%, 100% { transform: none; }
}
@keyframes la-wifi-high-ring-2 {
  0% { transform: scale(0); animation-timing-function: linear; }
  50.83% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  65%, 100% { transform: none; }
}
@keyframes la-wifi-high-ring-1 {
  0% { transform: scale(0); animation-timing-function: linear; }
  56.67% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  69.17%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-high .la-wifi-high__fx-big, .la-wifi-high .la-wifi-high__mid, .la-wifi-high .la-wifi-high__small, .la-wifi-high .la-wifi-high__dot, .la-wifi-high .la-wifi-high__fx-fan, .la-wifi-high .la-wifi-high__fx-ring-3, .la-wifi-high .la-wifi-high__fx-ring-2, .la-wifi-high .la-wifi-high__fx-ring-1 { animation: none !important; } }
`

export function WifiHighIcon({ size = 24, animate, className, ...props }: WifiHighIconProps) {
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
      className={`la-wifi-high${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-wifi-high-ripple-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g stroke="#000" strokeWidth={3}>
            <circle className="la-wifi-high__fx-ring-3" cx="12" cy="20" r="12.5" />
            <circle className="la-wifi-high__fx-ring-2" cx="12" cy="20" r="7.5" />
            <circle className="la-wifi-high__fx-ring-1" cx="12" cy="20" r="2.5" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-wifi-high-ripple-${uid})`}>
        <path className="la-wifi-high__fx-fan" fill="currentColor" d="M12 20 2 8.82a15 15 0 0 1 20 0z" />
      </g>
      <path className="la-wifi-high__fx-big" pathLength={1} d="M2 8.82a15 15 0 0 1 20 0" />
      <path className="la-wifi-high__mid" pathLength={1} d="M5 12.859a10 10 0 0 1 14 0" />
      <path className="la-wifi-high__small" pathLength={1} d="M8.5 16.429a5 5 0 0 1 7 0" />
      <path className="la-wifi-high__dot" d="M12 20h.01" />
    </svg>
  )
}

export default WifiHighIcon
