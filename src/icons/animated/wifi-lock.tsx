import { type SVGProps } from 'react'

export interface WifiLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Secured: the shackle lifts and clicks shut, and a signal goes out through the waves as in wifi while the lock
// is solid.
const css = `
.la-wifi-lock .la-wifi-lock__fx-ink { transform-box: view-box; transform-origin: 18px 18.5px; }
.la-wifi-lock .la-wifi-lock__fx-ink { opacity: 0; }
.la-wifi-lock:hover .la-wifi-lock__shackle, .la-wifi-lock.la-on .la-wifi-lock__shackle { animation: la-wifi-lock-shackle 1s both; }
.la-wifi-lock:hover .la-wifi-lock__fx-ink, .la-wifi-lock.la-on .la-wifi-lock__fx-ink { animation: la-wifi-lock-fx-ink 1s both; }
.la-wifi-lock:hover .la-wifi-lock__near, .la-wifi-lock.la-on .la-wifi-lock__near { animation: la-wifi-lock-near 1s both; }
.la-wifi-lock:hover .la-wifi-lock__mid, .la-wifi-lock.la-on .la-wifi-lock__mid { animation: la-wifi-lock-mid 1s both; }
.la-wifi-lock:hover .la-wifi-lock__far, .la-wifi-lock.la-on .la-wifi-lock__far { animation: la-wifi-lock-far 1s both; }
@keyframes la-wifi-lock-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 23% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  32%, 100% { transform: none; }
}
@keyframes la-wifi-lock-fx-ink {
  0%, 30% { opacity: 1; transform: scale(0, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { opacity: 1; transform: scale(0, 0); }
}
@keyframes la-wifi-lock-near {
  0%, 24% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.5% { transform: translateY(1.2px); stroke-dasharray: 0.55 3; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  67.2%, 100% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-wifi-lock-mid {
  0%, 34% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.5% { transform: translateY(1.2px); stroke-dasharray: 0.45 3; stroke-dashoffset: -0.6; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  77.2%, 100% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-wifi-lock-far {
  0%, 44% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  57.5% { transform: translateY(1.2px); stroke-dasharray: 0.32 3; stroke-dashoffset: -0.34; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  87.2%, 100% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-lock .la-wifi-lock__shackle, .la-wifi-lock .la-wifi-lock__fx-ink, .la-wifi-lock .la-wifi-lock__near, .la-wifi-lock .la-wifi-lock__mid, .la-wifi-lock .la-wifi-lock__far { animation: none !important; } }
`

export function WifiLockIcon({ size = 24, animate, className, ...props }: WifiLockIconProps) {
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
      <path className="la-wifi-lock__far" pathLength={1} d="M2 8.82a15 15 0 0 1 20 0" />
      <path className="la-wifi-lock__mid" pathLength={1} d="M5 12.859a10 10 0 0 1 8.436-2.756" />
      <path className="la-wifi-lock__near" pathLength={1} d="M8.5 16.429a5 5 0 0 1 1.794-1.13" />
      <path className="la-wifi-lock__shackle" d="M20 16v-2a2 2 0 0 0-4 0v2" />
      <rect x="14" y="16" width="8" height="5" rx="1" />
      <rect className="la-wifi-lock__fx-ink" width="8" height="5" x="14" y="16" rx="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default WifiLockIcon
