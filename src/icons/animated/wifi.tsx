import { type SVGProps, useId } from 'react'

export interface WifiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Full signal: the waves are drawn back into the dot, which swells up with them and bursts: a solid fan of signal
// shoots out to full range, and white rings run out through it one after another until the three waves stand there
// again.
const css = `
.la-wifi .la-wifi__dot { transform-box: view-box; }
.la-wifi .la-wifi__big, .la-wifi .la-wifi__mid, .la-wifi .la-wifi__small { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi .la-wifi__dot { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi .la-wifi__fx-fan { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi .la-wifi__fx-fan { opacity: 0; }
.la-wifi .la-wifi__fx-ring-3, .la-wifi .la-wifi__fx-ring-2, .la-wifi .la-wifi__fx-ring-1 { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi .la-wifi__fx-ring-3, .la-wifi .la-wifi__fx-ring-2, .la-wifi .la-wifi__fx-ring-1 { transform: scale(0); }
.la-wifi .la-wifi__fx-ripple { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi .la-wifi__fx-ripple { transform: scale(0); }
.la-wifi:hover .la-wifi__big, .la-wifi.la-on .la-wifi__big { animation: la-wifi-big 1.15s both; }
.la-wifi:hover .la-wifi__mid, .la-wifi.la-on .la-wifi__mid { animation: la-wifi-mid 1.15s both; }
.la-wifi:hover .la-wifi__small, .la-wifi.la-on .la-wifi__small { animation: la-wifi-small 1.15s both; }
.la-wifi:hover .la-wifi__dot, .la-wifi.la-on .la-wifi__dot { animation: la-wifi-thump 1.15s both; }
.la-wifi:hover .la-wifi__fx-fan, .la-wifi.la-on .la-wifi__fx-fan { animation: la-wifi-fan 1.15s both; }
.la-wifi:hover .la-wifi__fx-ring-3, .la-wifi.la-on .la-wifi__fx-ring-3 { animation: la-wifi-ring-3 1.15s both; }
.la-wifi:hover .la-wifi__fx-ring-2, .la-wifi.la-on .la-wifi__fx-ring-2 { animation: la-wifi-ring-2 1.15s both; }
.la-wifi:hover .la-wifi__fx-ring-1, .la-wifi.la-on .la-wifi__fx-ring-1 { animation: la-wifi-ring-1 1.15s both; }
.la-wifi:hover .la-wifi__fx-ripple, .la-wifi.la-on .la-wifi__fx-ripple { animation: la-wifi-ripple 1.15s both; }
@keyframes la-wifi-big {
  3.48% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  6.74% { opacity: 1; transform: scale(0.929); stroke-width: 2.154; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  10% { opacity: 1; transform: scale(0.751); stroke-width: 2.663; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  13.26% { opacity: 1; transform: scale(0.484); stroke-width: 4.135; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  16.52% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  91.3% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  91.39%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-wifi-mid {
  1.74% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  4.57% { opacity: 1; transform: scale(0.934); stroke-width: 2.141; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  7.39% { opacity: 1; transform: scale(0.77); stroke-width: 2.597; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  10.22% { opacity: 1; transform: scale(0.523); stroke-width: 3.822; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  13.04% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  91.3% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  91.39%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-wifi-small {
  0% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  3.19% { opacity: 1; transform: scale(0.917); stroke-width: 2.181; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  6.38% { opacity: 1; transform: scale(0.711); stroke-width: 2.814; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  9.57% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  91.3% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  91.39%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-wifi-thump {
  0% { transform: none; animation-timing-function: linear; }
  3.48% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.74% { transform: scale(2.1); animation-timing-function: linear; }
  24.35% { transform: scale(2.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.87% { transform: scale(1.3); animation-timing-function: linear; }
  67.83% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.22%, 100% { transform: none; }
}
@keyframes la-wifi-fan {
  0% { opacity: 0; transform: scale(0.08); animation-timing-function: steps(1, end); }
  22.61% { opacity: 1; transform: scale(0.08); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.65% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  91.3%, 100% { opacity: 0; transform: none; }
}
@keyframes la-wifi-ring-3 {
  0% { transform: scale(0); animation-timing-function: linear; }
  62.61% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  79.13%, 100% { transform: none; }
}
@keyframes la-wifi-ring-2 {
  0% { transform: scale(0); animation-timing-function: linear; }
  68.7% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  83.48%, 100% { transform: none; }
}
@keyframes la-wifi-ring-1 {
  0% { transform: scale(0); animation-timing-function: linear; }
  74.78% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  87.83%, 100% { transform: none; }
}
@keyframes la-wifi-ripple {
  0% { transform: scale(0); animation-timing-function: linear; }
  33.91% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .3, .7, .8); }
  66.09% { transform: scale(1.5); animation-timing-function: steps(1, end); }
  66.17%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-wifi .la-wifi__big, .la-wifi .la-wifi__mid, .la-wifi .la-wifi__small, .la-wifi .la-wifi__dot, .la-wifi .la-wifi__fx-fan, .la-wifi .la-wifi__fx-ring-3, .la-wifi .la-wifi__fx-ring-2, .la-wifi .la-wifi__fx-ring-1, .la-wifi .la-wifi__fx-ripple { animation: none !important; } }
`

export function WifiIcon({ size = 24, animate, className, ...props }: WifiIconProps) {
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
      className={`la-wifi${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-wifi-ripple-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g stroke="#000" strokeWidth={3}>
            <circle className="la-wifi__fx-ring-3" cx="12" cy="20" r="12.5" />
            <circle className="la-wifi__fx-ring-2" cx="12" cy="20" r="7.5" />
            <circle className="la-wifi__fx-ring-1" cx="12" cy="20" r="2.5" />
          </g>
          <circle className="la-wifi__fx-ripple" cx="12" cy="20" r="12.2" stroke="#000" strokeWidth={2.4} />
        </mask>
      </defs>
      <g mask={`url(#la-wifi-ripple-${uid})`}>
        <path className="la-wifi__fx-fan" fill="currentColor" d="M12 20 2 8.82a15 15 0 0 1 20 0z" />
      </g>
      <path className="la-wifi__big" pathLength={1} d="M2 8.82a15 15 0 0 1 20 0" />
      <path className="la-wifi__mid" pathLength={1} d="M5 12.859a10 10 0 0 1 14 0" />
      <path className="la-wifi__small" pathLength={1} d="M8.5 16.429a5 5 0 0 1 7 0" />
      <path className="la-wifi__dot" d="M12 20h.01" />
    </svg>
  )
}

export default WifiIcon
