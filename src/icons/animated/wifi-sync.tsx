import { type SVGProps } from 'react'

export interface WifiSyncIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// In sync: the two arrows wind back a touch and chase each other round by half a turn while the signal swells the
// waves one after another as in wifi.
const css = `
.la-wifi-sync .la-wifi-sync__near, .la-wifi-sync .la-wifi-sync__mid, .la-wifi-sync .la-wifi-sync__far { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-sync .la-wifi-sync__sync { transform-box: view-box; transform-origin: 16.965px 16.105px; }
.la-wifi-sync:hover .la-wifi-sync__sync, .la-wifi-sync.la-on .la-wifi-sync__sync { animation: la-wifi-sync-sync 0.9s both; }
.la-wifi-sync:hover .la-wifi-sync__dot, .la-wifi-sync.la-on .la-wifi-sync__dot { animation: la-wifi-sync-dot 0.9s both; }
.la-wifi-sync:hover .la-wifi-sync__mid, .la-wifi-sync.la-on .la-wifi-sync__mid { animation: la-wifi-sync-mid 0.9s both; }
.la-wifi-sync:hover .la-wifi-sync__far, .la-wifi-sync.la-on .la-wifi-sync__far { animation: la-wifi-sync-far 0.9s both; }
@keyframes la-wifi-sync-sync {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.44% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.44% { transform: rotate(90deg) scale(.78); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80%, 84.44% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  84.56%, 100% { transform: none; }
}
@keyframes la-wifi-sync-dot {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.44% { stroke-width: 3.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.22%, 100% { stroke-width: 2px; }
}
@keyframes la-wifi-sync-mid {
  0%, 14.44% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  42.22%, 50% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.33%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-sync-far {
  0%, 25.56% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.78% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  53.33%, 61.11% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.44%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-sync .la-wifi-sync__sync, .la-wifi-sync .la-wifi-sync__dot, .la-wifi-sync .la-wifi-sync__mid, .la-wifi-sync .la-wifi-sync__far { animation: none !important; } }
`

export function WifiSyncIcon({ size = 24, animate, className, ...props }: WifiSyncIconProps) {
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
      <path className="la-wifi-sync__far" d="M2 8.82a15 15 0 0 1 20 0" />
      <path className="la-wifi-sync__mid" d="M5 12.86a10 10 0 0 1 3-2.032" />
      <path className="la-wifi-sync__dot" d="M8.5 16.429h.01" />
      <g className="la-wifi-sync__sync">
        <path d="M11.965 10.105v4L13.5 12.5a5 5 0 0 1 8 1.5" />
        <path d="M11.965 14.105h4" />
        <path d="M17.965 18.105h4L20.43 19.71a5 5 0 0 1-8-1.5" />
        <path d="M21.965 22.105v-4" />
      </g>
    </svg>
  )
}

export default WifiSyncIcon
