import { type SVGProps, useId } from 'react'

export interface WifiZeroIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Is anybody there? The dot sends out one small wave that gets nowhere, then gathers all its strength for a solid
// fan of signal that shoots out to full range as in wifi; three waves stand, and are lost one by one until the dot
// is alone again.
const css = `
.la-wifi-zero .la-wifi-zero__dot { transform-box: view-box; }
.la-wifi-zero .la-wifi-zero__fx-big, .la-wifi-zero .la-wifi-zero__fx-mid, .la-wifi-zero .la-wifi-zero__fx-small { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-zero .la-wifi-zero__fx-big { opacity: 0; }
.la-wifi-zero .la-wifi-zero__fx-mid { opacity: 0; }
.la-wifi-zero .la-wifi-zero__fx-small { opacity: 0; }
.la-wifi-zero .la-wifi-zero__dot { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-zero .la-wifi-zero__fx-fan { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-zero .la-wifi-zero__fx-fan { opacity: 0; }
.la-wifi-zero .la-wifi-zero__fx-ring-3, .la-wifi-zero .la-wifi-zero__fx-ring-2, .la-wifi-zero .la-wifi-zero__fx-ring-1 { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-zero .la-wifi-zero__fx-ring-3, .la-wifi-zero .la-wifi-zero__fx-ring-2, .la-wifi-zero .la-wifi-zero__fx-ring-1 { transform: scale(0); }
.la-wifi-zero:hover .la-wifi-zero__fx-big, .la-wifi-zero.la-on .la-wifi-zero__fx-big { animation: la-wifi-zero-big 1.3s both; }
.la-wifi-zero:hover .la-wifi-zero__fx-mid, .la-wifi-zero.la-on .la-wifi-zero__fx-mid { animation: la-wifi-zero-mid 1.3s both; }
.la-wifi-zero:hover .la-wifi-zero__fx-small, .la-wifi-zero.la-on .la-wifi-zero__fx-small { animation: la-wifi-zero-small 1.3s both; }
.la-wifi-zero:hover .la-wifi-zero__dot, .la-wifi-zero.la-on .la-wifi-zero__dot { animation: la-wifi-zero-thump 1.3s both; }
.la-wifi-zero:hover .la-wifi-zero__fx-fan, .la-wifi-zero.la-on .la-wifi-zero__fx-fan { animation: la-wifi-zero-fan 1.3s both; }
.la-wifi-zero:hover .la-wifi-zero__fx-ring-3, .la-wifi-zero.la-on .la-wifi-zero__fx-ring-3 { animation: la-wifi-zero-ring-3 1.3s both; }
.la-wifi-zero:hover .la-wifi-zero__fx-ring-2, .la-wifi-zero.la-on .la-wifi-zero__fx-ring-2 { animation: la-wifi-zero-ring-2 1.3s both; }
.la-wifi-zero:hover .la-wifi-zero__fx-ring-1, .la-wifi-zero.la-on .la-wifi-zero__fx-ring-1 { animation: la-wifi-zero-ring-1 1.3s both; }
@keyframes la-wifi-zero-big {
  0% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  76.15% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 0.98 2; stroke-dashoffset: -0.01; animation-timing-function: linear; }
  83.08% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 0.98 2; stroke-dashoffset: -0.01; animation-timing-function: linear; }
  88.85% { opacity: 1; transform: scale(1.1); stroke-width: 1.818; stroke-dasharray: 0.52 2; stroke-dashoffset: -0.24; animation-timing-function: linear; }
  94.62%, 100% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-wifi-zero-mid {
  0% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  76.15% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 0.98 2; stroke-dashoffset: -0.01; animation-timing-function: linear; }
  89.62% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 0.98 2; stroke-dashoffset: -0.01; animation-timing-function: linear; }
  95.38% { opacity: 1; transform: scale(1.15); stroke-width: 1.739; stroke-dasharray: 0.52 2; stroke-dashoffset: -0.24; animation-timing-function: linear; }
  101.15%, 100% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-wifi-zero-small {
  0% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  6.92% { opacity: 1; transform: scale(0.5); stroke-width: 4; stroke-dasharray: 0.98 2; stroke-dashoffset: -0.01; animation-timing-function: linear; }
  10.15% { opacity: 1; transform: scale(1.039); stroke-width: 1.925; stroke-dasharray: 0.804 2; stroke-dashoffset: -0.098; animation-timing-function: linear; }
  13.38% { opacity: 1; transform: scale(1.418); stroke-width: 1.41; stroke-dasharray: 0.628 2; stroke-dashoffset: -0.186; animation-timing-function: linear; }
  16.62% { opacity: 1; transform: scale(1.656); stroke-width: 1.208; stroke-dasharray: 0.452 2; stroke-dashoffset: -0.274; animation-timing-function: linear; }
  19.85% { opacity: 1; transform: scale(1.773); stroke-width: 1.128; stroke-dasharray: 0.276 2; stroke-dashoffset: -0.362; animation-timing-function: linear; }
  23.08% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  76.15% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 0.98 2; stroke-dashoffset: -0.01; animation-timing-function: linear; }
  96.15% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 0.98 2; stroke-dashoffset: -0.01; animation-timing-function: linear; }
  99.49% { opacity: 1; transform: scale(1.173); stroke-width: 1.705; stroke-dasharray: 0.673 2; stroke-dashoffset: -0.163; animation-timing-function: linear; }
  102.82% { opacity: 1; transform: scale(1.347); stroke-width: 1.485; stroke-dasharray: 0.367 2; stroke-dashoffset: -0.317; animation-timing-function: linear; }
  106.15%, 100% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-wifi-zero-thump {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  4.62% { transform: scale(0.8); animation-timing-function: linear; }
  6.92% { transform: scale(0.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.77% { transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: scale(2.1); animation-timing-function: linear; }
  32.31% { transform: scale(2.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.92% { transform: scale(1.3); animation-timing-function: linear; }
  55.38% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.77%, 100% { transform: none; }
}
@keyframes la-wifi-zero-fan {
  0% { opacity: 0; transform: scale(0.08); animation-timing-function: steps(1, end); }
  30.77% { opacity: 1; transform: scale(0.08); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.31% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  76.15%, 100% { opacity: 0; transform: none; }
}
@keyframes la-wifi-zero-ring-3 {
  0% { transform: scale(0); animation-timing-function: linear; }
  50.77% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  65.38%, 100% { transform: none; }
}
@keyframes la-wifi-zero-ring-2 {
  0% { transform: scale(0); animation-timing-function: linear; }
  56.15% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  69.23%, 100% { transform: none; }
}
@keyframes la-wifi-zero-ring-1 {
  0% { transform: scale(0); animation-timing-function: linear; }
  61.54% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  73.08%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-zero .la-wifi-zero__fx-big, .la-wifi-zero .la-wifi-zero__fx-mid, .la-wifi-zero .la-wifi-zero__fx-small, .la-wifi-zero .la-wifi-zero__dot, .la-wifi-zero .la-wifi-zero__fx-fan, .la-wifi-zero .la-wifi-zero__fx-ring-3, .la-wifi-zero .la-wifi-zero__fx-ring-2, .la-wifi-zero .la-wifi-zero__fx-ring-1 { animation: none !important; } }
`

export function WifiZeroIcon({ size = 24, animate, className, ...props }: WifiZeroIconProps) {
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
      className={`la-wifi-zero${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-wifi-zero-ripple-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g stroke="#000" strokeWidth={3}>
            <circle className="la-wifi-zero__fx-ring-3" cx="12" cy="20" r="12.5" />
            <circle className="la-wifi-zero__fx-ring-2" cx="12" cy="20" r="7.5" />
            <circle className="la-wifi-zero__fx-ring-1" cx="12" cy="20" r="2.5" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-wifi-zero-ripple-${uid})`}>
        <path className="la-wifi-zero__fx-fan" fill="currentColor" d="M12 20 2 8.82a15 15 0 0 1 20 0z" />
      </g>
      <path className="la-wifi-zero__fx-big" pathLength={1} d="M2 8.82a15 15 0 0 1 20 0" />
      <path className="la-wifi-zero__fx-mid" pathLength={1} d="M5 12.859a10 10 0 0 1 14 0" />
      <path className="la-wifi-zero__fx-small" pathLength={1} d="M8.5 16.429a5 5 0 0 1 7 0" />
      <path className="la-wifi-zero__dot" d="M12 20h.01" />
    </svg>
  )
}

export default WifiZeroIcon
