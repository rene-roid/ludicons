import { type SVGProps, useId } from 'react'

export interface MonitorActivityPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The heart monitor: the screen goes black, the trace runs off it and comes back in from the left as one long line that loops into a
// heart on its way across; the heart lights up and beats, lub-dub, lub-dub, and then the ordinary trace is back.
// Everything on the black screen is cut out of it with a mask.
const css = `
.la-monitor-activity-playful .la-monitor-activity-playful__fx-dark { opacity: 0; transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-activity-playful .la-monitor-activity-playful__fx-trace, .la-monitor-activity-playful .la-monitor-activity-playful__fx-line { opacity: 0; }
.la-monitor-activity-playful .la-monitor-activity-playful__fx-heart { opacity: 0; transform-box: view-box; transform-origin: 12px 10.4px; }
.la-monitor-activity-playful:hover .la-monitor-activity-playful__fx-dark, .la-monitor-activity-playful.la-on .la-monitor-activity-playful__fx-dark { animation: la-monitor-activity-playful-dark 1.45s both; }
.la-monitor-activity-playful:hover .la-monitor-activity-playful__trace, .la-monitor-activity-playful.la-on .la-monitor-activity-playful__trace { animation: la-monitor-activity-playful-trace 1.45s both; }
.la-monitor-activity-playful:hover .la-monitor-activity-playful__fx-trace, .la-monitor-activity-playful.la-on .la-monitor-activity-playful__fx-trace { animation: la-monitor-activity-playful-fx-trace 1.45s both; }
.la-monitor-activity-playful:hover .la-monitor-activity-playful__fx-line, .la-monitor-activity-playful.la-on .la-monitor-activity-playful__fx-line { animation: la-monitor-activity-playful-line 1.45s both; }
.la-monitor-activity-playful:hover .la-monitor-activity-playful__fx-heart, .la-monitor-activity-playful.la-on .la-monitor-activity-playful__fx-heart { animation: la-monitor-activity-playful-heart 1.45s both; }
@keyframes la-monitor-activity-playful-dark {
  0% { opacity: 0; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  2.07% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.66%, 88.97% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.86% { opacity: 1; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  95.93%, 100% { opacity: 0; transform: scaleY(.1); }
}
@keyframes la-monitor-activity-playful-trace {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  89.66%, 100% { opacity: 1; }
}
@keyframes la-monitor-activity-playful-fx-trace {
  0%, 13.79% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  24.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  78.62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.28%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-monitor-activity-playful-line {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  22.76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  47.59%, 68.97% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  78.69%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-monitor-activity-playful-heart {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  47.59% { opacity: 1; transform: scale(1.02); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.03% { opacity: 1; transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.86% { opacity: 1; transform: scale(.94); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.31% { opacity: 1; transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.97% { opacity: 1; transform: scale(.94); animation-timing-function: steps(1, end); }
  69.03%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-activity-playful .la-monitor-activity-playful__fx-dark, .la-monitor-activity-playful .la-monitor-activity-playful__trace, .la-monitor-activity-playful .la-monitor-activity-playful__fx-trace, .la-monitor-activity-playful .la-monitor-activity-playful__fx-line, .la-monitor-activity-playful .la-monitor-activity-playful__fx-heart { animation: none !important; } }
`

export function MonitorActivityPlayfulIcon({ size = 24, animate, className, ...props }: MonitorActivityPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const screenId = `la-monitor-activity-playful-screen-${uid}`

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
      className={`la-monitor-activity-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={screenId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g stroke="black">
            <path className="la-monitor-activity-playful__fx-trace" pathLength={1} d="M18 10h-2.315a1 1 0 0 0-.932.64l-.787 2.034a.5.5 0 0 1-.932 0l-2.068-5.348a.5.5 0 0 0-.932 0l-.787 2.035a1 1 0 0 1-.932.639H6" />
            <path className="la-monitor-activity-playful__fx-line" pathLength={1} strokeWidth={1.7} d="M4 14.2h8C9.4 12.4 7.4 10.6 7.4 8.5A2.35 2.35 0 0 1 12 7.7a2.35 2.35 0 0 1 4.6.8c0 2.1-2 3.9-4.6 5.7h8" />
            <path className="la-monitor-activity-playful__fx-heart" fill="black" d="M12 14.2C9.4 12.4 7.4 10.6 7.4 8.5A2.35 2.35 0 0 1 12 7.7a2.35 2.35 0 0 1 4.6.8c0 2.1-2 3.9-4.6 5.7z" />
          </g>
        </mask>
      </defs>
      <path d="M12 17v4" />
      <path className="la-monitor-activity-playful__trace" d="M18 10h-2.315a1 1 0 0 0-.932.64l-.787 2.034a.5.5 0 0 1-.932 0l-2.068-5.348a.5.5 0 0 0-.932 0l-.787 2.035a1 1 0 0 1-.932.639H6" />
      <path d="M8 21h8" />
      <g mask={`url(#${screenId})`}>
        <rect className="la-monitor-activity-playful__fx-dark" x="2" y="3" width="20" height="14" rx="2" fill="currentColor" stroke="none" />
      </g>
      <rect x="2" y="3" width="20" height="14" rx="2" />
    </svg>
  )
}

export default MonitorActivityPlayfulIcon
