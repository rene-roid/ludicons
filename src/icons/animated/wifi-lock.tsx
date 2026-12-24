import { type SVGProps } from 'react'

export interface WifiLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Secured: the shackle lifts and clicks shut, and the signal swells the waves bold one after another as in wifi while
// the lock is solid; then both ease back.
const css = `
.la-wifi-lock .la-wifi-lock__near, .la-wifi-lock .la-wifi-lock__mid, .la-wifi-lock .la-wifi-lock__far { transform-box: view-box; transform-origin: 12px 20px; }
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
  0%, 23% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  48%, 55% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-lock-mid {
  0%, 30% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  55%, 62% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-lock-far {
  0%, 37% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  62%, 69% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99%, 100% { transform: none; stroke-width: 2px; }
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
      <path className="la-wifi-lock__far" d="M2 8.82a15 15 0 0 1 20 0" />
      <path className="la-wifi-lock__mid" d="M5 12.859a10 10 0 0 1 8.436-2.756" />
      <path className="la-wifi-lock__near" d="M8.5 16.429a5 5 0 0 1 1.794-1.13" />
      <path className="la-wifi-lock__shackle" d="M20 16v-2a2 2 0 0 0-4 0v2" />
      <rect x="14" y="16" width="8" height="5" rx="1" />
      <rect className="la-wifi-lock__fx-ink" width="8" height="5" x="14" y="16" rx="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default WifiLockIcon
