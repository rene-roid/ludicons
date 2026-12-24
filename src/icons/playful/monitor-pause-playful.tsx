import { type SVGProps, useId } from 'react'

export interface MonitorPausePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Coffee break: the screen goes black, a hot mug comes up from below, and the two pause bars float up and turn into the steam curling
// off it; then the mug is empty, the steam straightens out into two bars again and the picture comes back.
// Mug and steam are cut out of the black screen with a mask.
const css = `
.la-monitor-pause-playful .la-monitor-pause-playful__fx-dark { opacity: 0; transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-pause-playful .la-monitor-pause-playful__fx-steam-l, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam-r, .la-monitor-pause-playful .la-monitor-pause-playful__fx-mug { opacity: 0; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__bars, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__bars { animation: la-monitor-pause-playful-bars 1.4s both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-dark, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-dark { animation: la-monitor-pause-playful-dark 1.4s both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-steam-l, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-steam-l { animation: la-monitor-pause-playful-steam-l 1.4s both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-steam-r, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-steam-r { animation: la-monitor-pause-playful-steam-r 1.4s both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-mug, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-mug { animation: la-monitor-pause-playful-mug 1.4s both; }
@keyframes la-monitor-pause-playful-bars {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.36% { opacity: 0; animation-timing-function: steps(1, end); }
  92.86%, 100% { opacity: 1; }
}
@keyframes la-monitor-pause-playful-dark {
  0% { opacity: 0; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  2.14% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 92.14% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  99.29% { opacity: 1; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  99.36%, 100% { opacity: 0; transform: scaleY(.1); }
}
@keyframes la-monitor-pause-playful-steam-l {
  0%, 13.57% { opacity: 1; d: path('M10 13C10 11 10 9 10 7'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.71% { opacity: 1; d: path('M9.5 8.8C7.8 7.5 11.2 6.5 9.5 5.2'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.43% { opacity: 1; d: path('M9.5 8.8C11.2 7.5 7.8 6.5 9.5 5.2'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.14% { opacity: 1; d: path('M9.5 8.8C7.8 7.5 11.2 6.5 9.5 5.2'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.86% { opacity: 1; d: path('M9.5 8.8C11.2 7.5 7.8 6.5 9.5 5.2'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.57%, 71.43% { opacity: 1; d: path('M9.5 8.8C7.8 7.5 11.2 6.5 9.5 5.2'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.86%, 100% { opacity: 1; d: path('M10 13C10 11 10 9 10 7'); }
}
@keyframes la-monitor-pause-playful-steam-r {
  0%, 13.57% { opacity: 1; d: path('M14 13C14 11 14 9 14 7'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.71% { opacity: 1; d: path('M12.9 8.8C11.2 7.5 14.6 6.5 12.9 5.2'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.43% { opacity: 1; d: path('M12.9 8.8C14.6 7.5 11.2 6.5 12.9 5.2'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.14% { opacity: 1; d: path('M12.9 8.8C11.2 7.5 14.6 6.5 12.9 5.2'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.86% { opacity: 1; d: path('M12.9 8.8C14.6 7.5 11.2 6.5 12.9 5.2'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.57%, 71.43% { opacity: 1; d: path('M12.9 8.8C11.2 7.5 14.6 6.5 12.9 5.2'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.86%, 100% { opacity: 1; d: path('M14 13C14 11 14 9 14 7'); }
}
@keyframes la-monitor-pause-playful-mug {
  0%, 13.57% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.14%, 71.43% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.43%, 100% { opacity: 1; transform: translateY(9px); }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-pause-playful .la-monitor-pause-playful__bars, .la-monitor-pause-playful .la-monitor-pause-playful__fx-dark, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam-l, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam-r, .la-monitor-pause-playful .la-monitor-pause-playful__fx-mug { animation: none !important; } }
`

export function MonitorPausePlayfulIcon({ size = 24, animate, className, ...props }: MonitorPausePlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const breakId = `la-monitor-pause-playful-break-${uid}`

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
      className={`la-monitor-pause-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={breakId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g stroke="black">
            <path className="la-monitor-pause-playful__fx-steam-l" d="M10 13V7" />
            <path className="la-monitor-pause-playful__fx-steam-r" d="M14 13V7" />
            <g className="la-monitor-pause-playful__fx-mug" strokeWidth={1.5}>
              <path d="M14.6 11.6h.9a1.4 1.4 0 0 1 0 2.8h-1" />
              <path className="la-monitor-pause-playful__fx-mug-cup" fill="black" stroke="none" d="M7.6 10.8h7v2.7a2 2 0 0 1-2 2H9.600a2 2 0 0 1-2-2z" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-monitor-pause-playful__bars">
        <path d="M10 13V7" />
        <path d="M14 13V7" />
      </g>
      <g mask={`url(#${breakId})`}>
        <rect className="la-monitor-pause-playful__fx-dark" x="2" y="3" width="20" height="14" rx="2" fill="currentColor" stroke="none" />
      </g>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  )
}

export default MonitorPausePlayfulIcon
