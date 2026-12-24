import { type SVGProps, useId } from 'react'

export interface WifiSyncIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two-way traffic: the arrows wind back and whirl round each other, and wave after wave streams out from behind
// them, one ring farther with every half turn, until they brake into place.
const css = `
.la-wifi-sync .la-wifi-sync__arrows { transform-box: view-box; transform-origin: 16.96px 16.11px; }
.la-wifi-sync .la-wifi-sync__big, .la-wifi-sync .la-wifi-sync__mid, .la-wifi-sync .la-wifi-sync__small, .la-wifi-sync .la-wifi-sync__fx-wave-a, .la-wifi-sync .la-wifi-sync__fx-wave-b, .la-wifi-sync .la-wifi-sync__fx-wave-c, .la-wifi-sync .la-wifi-sync__fx-wave-d, .la-wifi-sync .la-wifi-sync__fx-wave-e, .la-wifi-sync .la-wifi-sync__fx-wave-f { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-sync .la-wifi-sync__fx-wave-a, .la-wifi-sync .la-wifi-sync__fx-wave-b, .la-wifi-sync .la-wifi-sync__fx-wave-c, .la-wifi-sync .la-wifi-sync__fx-wave-d, .la-wifi-sync .la-wifi-sync__fx-wave-e, .la-wifi-sync .la-wifi-sync__fx-wave-f { opacity: 0; }
.la-wifi-sync:hover .la-wifi-sync__arrows, .la-wifi-sync.la-on .la-wifi-sync__arrows { animation: la-wifi-sync-whirl 1.2s both; }
.la-wifi-sync:hover .la-wifi-sync__real, .la-wifi-sync.la-on .la-wifi-sync__real { animation: la-wifi-sync-hide 1.2s both; }
.la-wifi-sync:hover .la-wifi-sync__fx-wave-a, .la-wifi-sync.la-on .la-wifi-sync__fx-wave-a { animation: la-wifi-sync-wave-a 1.2s both; }
.la-wifi-sync:hover .la-wifi-sync__fx-wave-b, .la-wifi-sync.la-on .la-wifi-sync__fx-wave-b { animation: la-wifi-sync-wave-b 1.2s both; }
.la-wifi-sync:hover .la-wifi-sync__fx-wave-c, .la-wifi-sync.la-on .la-wifi-sync__fx-wave-c { animation: la-wifi-sync-wave-c 1.2s both; }
.la-wifi-sync:hover .la-wifi-sync__fx-wave-d, .la-wifi-sync.la-on .la-wifi-sync__fx-wave-d { animation: la-wifi-sync-wave-d 1.2s both; }
.la-wifi-sync:hover .la-wifi-sync__fx-wave-e, .la-wifi-sync.la-on .la-wifi-sync__fx-wave-e { animation: la-wifi-sync-wave-e 1.2s both; }
.la-wifi-sync:hover .la-wifi-sync__fx-wave-f, .la-wifi-sync.la-on .la-wifi-sync__fx-wave-f { animation: la-wifi-sync-wave-f 1.2s both; }
@keyframes la-wifi-sync-whirl {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { transform: translate(-0.8px, -0.4px) rotate(24deg) scale(0.86); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  80% { transform: translate(-0.8px, -0.4px) rotate(-540deg) scale(0.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.83% { transform: rotate(-540deg); animation-timing-function: steps(1, end); }
  90.92%, 100% { transform: none; }
}
@keyframes la-wifi-sync-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.17% { opacity: 0; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 1; }
}
@keyframes la-wifi-sync-wave-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  13.33% { opacity: 1; transform: scale(1.006); stroke-width: 1.988; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  17.5% { opacity: 1; transform: scale(1.027); stroke-width: 1.948; stroke-dasharray: 0.913 2; stroke-dashoffset: -0.043; animation-timing-function: linear; }
  21.67% { opacity: 1; transform: scale(1.066); stroke-width: 1.876; stroke-dasharray: 0.72 2; stroke-dashoffset: -0.14; animation-timing-function: linear; }
  25.83% { opacity: 1; transform: scale(1.129); stroke-width: 1.771; stroke-dasharray: 0.411 2; stroke-dashoffset: -0.294; animation-timing-function: steps(1, end); }
  30%, 100% { opacity: 0; transform: scale(1.22); stroke-width: 1.639; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; }
}
@keyframes la-wifi-sync-wave-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; transform: scale(0.667); stroke-width: 3; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  13.33% { opacity: 1; transform: scale(0.673); stroke-width: 2.972; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  17.5% { opacity: 1; transform: scale(0.694); stroke-width: 2.884; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  21.67% { opacity: 1; transform: scale(0.733); stroke-width: 2.728; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  25.83% { opacity: 1; transform: scale(0.796); stroke-width: 2.512; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  30% { opacity: 1; transform: scale(0.887); stroke-width: 2.254; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  34.17% { opacity: 1; transform: scale(1.005); stroke-width: 1.99; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  38.33% { opacity: 1; transform: scale(1.137); stroke-width: 1.759; stroke-dasharray: 0.374 2; stroke-dashoffset: -0.313; animation-timing-function: steps(1, end); }
  42.5%, 100% { opacity: 0; transform: scale(1.264); stroke-width: 1.583; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; }
}
@keyframes la-wifi-sync-wave-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.67% { opacity: 0; transform: scale(0.4); stroke-width: 5.004; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  25.83% { opacity: 1; transform: scale(0.463); stroke-width: 4.322; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  30% { opacity: 1; transform: scale(0.554); stroke-width: 3.611; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  34.17% { opacity: 1; transform: scale(0.672); stroke-width: 2.978; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  38.33% { opacity: 1; transform: scale(0.804); stroke-width: 2.488; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  42.5% { opacity: 1; transform: scale(0.93); stroke-width: 2.149; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  46.67% { opacity: 1; transform: scale(1.039); stroke-width: 1.926; stroke-dasharray: 0.856 2; stroke-dashoffset: -0.072; animation-timing-function: linear; }
  50.83% { opacity: 1; transform: scale(1.125); stroke-width: 1.778; stroke-dasharray: 0.433 2; stroke-dashoffset: -0.284; animation-timing-function: linear; }
  55% { opacity: 1; transform: scale(1.192); stroke-width: 1.678; stroke-dasharray: 0.107 2; stroke-dashoffset: -0.447; animation-timing-function: steps(1, end); }
  59.17%, 100% { opacity: 0; transform: scale(1.242); stroke-width: 1.611; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; }
}
@keyframes la-wifi-sync-wave-d {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  34.17% { opacity: 0; transform: scale(0.338); stroke-width: 5.912; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  38.33% { opacity: 1; transform: scale(0.47); stroke-width: 4.252; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  42.5% { opacity: 1; transform: scale(0.597); stroke-width: 3.349; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  46.67% { opacity: 1; transform: scale(0.705); stroke-width: 2.836; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  50.83% { opacity: 1; transform: scale(0.792); stroke-width: 2.526; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  55% { opacity: 1; transform: scale(0.858); stroke-width: 2.33; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  59.17% { opacity: 1; transform: scale(0.908); stroke-width: 2.202; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  63.33% { opacity: 1; transform: scale(0.945); stroke-width: 2.116; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  67.5% { opacity: 1; transform: scale(0.971); stroke-width: 2.06; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  71.67% { opacity: 1; transform: scale(0.988); stroke-width: 2.025; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  75.83% { opacity: 1; transform: scale(0.997); stroke-width: 2.006; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  80% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  80.04%, 100% { opacity: 0; }
}
@keyframes la-wifi-sync-wave-e {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  46.67% { opacity: 0; transform: scale(0.558); stroke-width: 3.585; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  50.83% { opacity: 1; transform: scale(0.687); stroke-width: 2.909; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  55% { opacity: 1; transform: scale(0.787); stroke-width: 2.54; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  59.17% { opacity: 1; transform: scale(0.863); stroke-width: 2.318; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  63.33% { opacity: 1; transform: scale(0.918); stroke-width: 2.179; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  67.5% { opacity: 1; transform: scale(0.957); stroke-width: 2.091; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  71.67% { opacity: 1; transform: scale(0.982); stroke-width: 2.037; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  75.83% { opacity: 1; transform: scale(0.996); stroke-width: 2.009; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  80% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  80.04%, 100% { opacity: 0; }
}
@keyframes la-wifi-sync-wave-f {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  55% { opacity: 0; transform: scale(0.68); stroke-width: 2.941; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  59.17% { opacity: 1; transform: scale(0.725); stroke-width: 2.758; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  63.33% { opacity: 1; transform: scale(0.836); stroke-width: 2.393; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  67.5% { opacity: 1; transform: scale(0.913); stroke-width: 2.19; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  71.67% { opacity: 1; transform: scale(0.964); stroke-width: 2.076; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  75.83% { opacity: 1; transform: scale(0.991); stroke-width: 2.017; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  80% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  80.04%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-sync .la-wifi-sync__arrows, .la-wifi-sync .la-wifi-sync__real, .la-wifi-sync .la-wifi-sync__fx-wave-a, .la-wifi-sync .la-wifi-sync__fx-wave-b, .la-wifi-sync .la-wifi-sync__fx-wave-c, .la-wifi-sync .la-wifi-sync__fx-wave-d, .la-wifi-sync .la-wifi-sync__fx-wave-e, .la-wifi-sync .la-wifi-sync__fx-wave-f { animation: none !important; } }
`

export function WifiSyncIcon({ size = 24, animate, className, ...props }: WifiSyncIconProps) {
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
      className={`la-wifi-sync${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-wifi-sync-clear-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle cx="16.5" cy="15.9" r="7.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-wifi-sync-clear-${uid})`}>
        <path className="la-wifi-sync__fx-wave-a" pathLength={1} d="M2 8.82a15 15 0 0 1 20 0" />
        <path className="la-wifi-sync__fx-wave-b" pathLength={1} d="M2 8.82a15 15 0 0 1 20 0" />
        <path className="la-wifi-sync__fx-wave-c" pathLength={1} d="M2 8.82a15 15 0 0 1 20 0" />
        <path className="la-wifi-sync__fx-wave-d" pathLength={1} d="M2 8.82a15 15 0 0 1 20 0" />
        <path className="la-wifi-sync__fx-wave-e" pathLength={1} d="M5 12.859a10 10 0 0 1 14 0" />
        <path className="la-wifi-sync__fx-wave-f" pathLength={1} d="M8.5 16.429h.01" />
      </g>
      <g className="la-wifi-sync__real">
        <path d="M2 8.82a15 15 0 0 1 20 0" />
        <path d="M5 12.86a10 10 0 0 1 3-2.032" />
        <path d="M8.5 16.429h.01" />
      </g>
      <g className="la-wifi-sync__arrows">
        <path d="M11.965 10.105v4L13.5 12.5a5 5 0 0 1 8 1.5" />
        <path d="M11.965 14.105h4" />
        <path d="M17.965 18.105h4L20.43 19.71a5 5 0 0 1-8-1.5" />
        <path d="M21.965 22.105v-4" />
      </g>
    </svg>
  )
}

export default WifiSyncIcon
