import { type SVGProps } from 'react'

export interface WifiPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Edited: the pen makes three small strokes, and with each one the signal swells the next wave as in wifi.
const css = `
.la-wifi-pen .la-wifi-pen__near, .la-wifi-pen .la-wifi-pen__mid, .la-wifi-pen .la-wifi-pen__far { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-pen:hover .la-wifi-pen__pen, .la-wifi-pen.la-on .la-wifi-pen__pen { animation: la-wifi-pen-pen 1s both; }
.la-wifi-pen:hover .la-wifi-pen__near, .la-wifi-pen.la-on .la-wifi-pen__near { animation: la-wifi-pen-near 1s both; }
.la-wifi-pen:hover .la-wifi-pen__mid, .la-wifi-pen.la-on .la-wifi-pen__mid { animation: la-wifi-pen-mid 1s both; }
.la-wifi-pen:hover .la-wifi-pen__far, .la-wifi-pen.la-on .la-wifi-pen__far { animation: la-wifi-pen-far 1s both; }
@keyframes la-wifi-pen-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11% { transform: translate(1px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21% { transform: translate(-1px, .6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31% { transform: translate(1px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41% { transform: translate(-1px, .6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51% { transform: translate(1px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62% { transform: translate(-1px, .6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-wifi-pen-near {
  0%, 6% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  31%, 38% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-pen-mid {
  0%, 20% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  45%, 52% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-pen-far {
  0%, 34% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  59%, 66% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-pen .la-wifi-pen__pen, .la-wifi-pen .la-wifi-pen__near, .la-wifi-pen .la-wifi-pen__mid, .la-wifi-pen .la-wifi-pen__far { animation: none !important; } }
`

export function WifiPenIcon({ size = 24, animate, className, ...props }: WifiPenIconProps) {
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
      className={`la-wifi-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-wifi-pen__far" d="M2 8.82a15 15 0 0 1 20 0" />
      <path className="la-wifi-pen__mid" d="M5 12.859a10 10 0 0 1 10.5-2.222" />
      <path className="la-wifi-pen__near" d="M8.5 16.429a5 5 0 0 1 3-1.406" />
      <path className="la-wifi-pen__pen" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </svg>
  )
}

export default WifiPenIcon
