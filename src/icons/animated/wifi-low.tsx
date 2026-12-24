import { type SVGProps, useId } from 'react'

export interface WifiLowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// So close: the wave is drawn back into the dot, a solid fan of signal shoots out to full range as in wifi and white
// rings leave three waves standing, and then the two far ones (__fx) are lost, one after the other.
const css = `
.la-wifi-low .la-wifi-low__dot { transform-box: view-box; }
.la-wifi-low .la-wifi-low__fx-big, .la-wifi-low .la-wifi-low__fx-mid, .la-wifi-low .la-wifi-low__small { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-low .la-wifi-low__fx-big { opacity: 0; }
.la-wifi-low .la-wifi-low__fx-mid { opacity: 0; }
.la-wifi-low .la-wifi-low__dot { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-low .la-wifi-low__fx-fan { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-low .la-wifi-low__fx-fan { opacity: 0; }
.la-wifi-low .la-wifi-low__fx-ring-3, .la-wifi-low .la-wifi-low__fx-ring-2, .la-wifi-low .la-wifi-low__fx-ring-1 { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-low .la-wifi-low__fx-ring-3, .la-wifi-low .la-wifi-low__fx-ring-2, .la-wifi-low .la-wifi-low__fx-ring-1 { transform: scale(0); }
.la-wifi-low:hover .la-wifi-low__fx-big, .la-wifi-low.la-on .la-wifi-low__fx-big { animation: la-wifi-low-big 1.25s both; }
.la-wifi-low:hover .la-wifi-low__fx-mid, .la-wifi-low.la-on .la-wifi-low__fx-mid { animation: la-wifi-low-mid 1.25s both; }
.la-wifi-low:hover .la-wifi-low__small, .la-wifi-low.la-on .la-wifi-low__small { animation: la-wifi-low-small 1.25s both; }
.la-wifi-low:hover .la-wifi-low__dot, .la-wifi-low.la-on .la-wifi-low__dot { animation: la-wifi-low-thump 1.25s both; }
.la-wifi-low:hover .la-wifi-low__fx-fan, .la-wifi-low.la-on .la-wifi-low__fx-fan { animation: la-wifi-low-fan 1.25s both; }
.la-wifi-low:hover .la-wifi-low__fx-ring-3, .la-wifi-low.la-on .la-wifi-low__fx-ring-3 { animation: la-wifi-low-ring-3 1.25s both; }
.la-wifi-low:hover .la-wifi-low__fx-ring-2, .la-wifi-low.la-on .la-wifi-low__fx-ring-2 { animation: la-wifi-low-ring-2 1.25s both; }
.la-wifi-low:hover .la-wifi-low__fx-ring-1, .la-wifi-low.la-on .la-wifi-low__fx-ring-1 { animation: la-wifi-low-ring-1 1.25s both; }
@keyframes la-wifi-low-big {
  0% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  69.6% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 0.98 2; stroke-dashoffset: -0.01; animation-timing-function: linear; }
  76.8% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 0.98 2; stroke-dashoffset: -0.01; animation-timing-function: linear; }
  82.8% { opacity: 1; transform: scale(1.1); stroke-width: 1.818; stroke-dasharray: 0.52 2; stroke-dashoffset: -0.24; animation-timing-function: linear; }
  88.8%, 100% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-wifi-low-mid {
  0% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  69.6% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 0.98 2; stroke-dashoffset: -0.01; animation-timing-function: linear; }
  83.6% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 0.98 2; stroke-dashoffset: -0.01; animation-timing-function: linear; }
  89.6% { opacity: 1; transform: scale(1.15); stroke-width: 1.739; stroke-dasharray: 0.52 2; stroke-dashoffset: -0.24; animation-timing-function: linear; }
  95.6%, 100% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-wifi-low-small {
  0% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  2.93% { opacity: 1; transform: scale(0.917); stroke-width: 2.181; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  5.87% { opacity: 1; transform: scale(0.711); stroke-width: 2.814; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  8.8% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  69.6% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  69.68%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-wifi-low-thump {
  0% { transform: none; animation-timing-function: linear; }
  3.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: scale(2.1); animation-timing-function: linear; }
  22.4% { transform: scale(2.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.6% { transform: scale(1.3); animation-timing-function: linear; }
  48% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-wifi-low-fan {
  0% { opacity: 0; transform: scale(0.08); animation-timing-function: steps(1, end); }
  20.8% { opacity: 1; transform: scale(0.08); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.8% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  69.6%, 100% { opacity: 0; transform: none; }
}
@keyframes la-wifi-low-ring-3 {
  0% { transform: scale(0); animation-timing-function: linear; }
  43.2% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  58.4%, 100% { transform: none; }
}
@keyframes la-wifi-low-ring-2 {
  0% { transform: scale(0); animation-timing-function: linear; }
  48.8% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  62.4%, 100% { transform: none; }
}
@keyframes la-wifi-low-ring-1 {
  0% { transform: scale(0); animation-timing-function: linear; }
  54.4% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  66.4%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-low .la-wifi-low__fx-big, .la-wifi-low .la-wifi-low__fx-mid, .la-wifi-low .la-wifi-low__small, .la-wifi-low .la-wifi-low__dot, .la-wifi-low .la-wifi-low__fx-fan, .la-wifi-low .la-wifi-low__fx-ring-3, .la-wifi-low .la-wifi-low__fx-ring-2, .la-wifi-low .la-wifi-low__fx-ring-1 { animation: none !important; } }
`

export function WifiLowIcon({ size = 24, animate, className, ...props }: WifiLowIconProps) {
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
      className={`la-wifi-low${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-wifi-low-ripple-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g stroke="#000" strokeWidth={3}>
            <circle className="la-wifi-low__fx-ring-3" cx="12" cy="20" r="12.5" />
            <circle className="la-wifi-low__fx-ring-2" cx="12" cy="20" r="7.5" />
            <circle className="la-wifi-low__fx-ring-1" cx="12" cy="20" r="2.5" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-wifi-low-ripple-${uid})`}>
        <path className="la-wifi-low__fx-fan" fill="currentColor" d="M12 20 2 8.82a15 15 0 0 1 20 0z" />
      </g>
      <path className="la-wifi-low__fx-big" pathLength={1} d="M2 8.82a15 15 0 0 1 20 0" />
      <path className="la-wifi-low__fx-mid" pathLength={1} d="M5 12.859a10 10 0 0 1 14 0" />
      <path className="la-wifi-low__small" pathLength={1} d="M8.5 16.429a5 5 0 0 1 7 0" />
      <path className="la-wifi-low__dot" d="M12 20h.01" />
    </svg>
  )
}

export default WifiLowIcon
