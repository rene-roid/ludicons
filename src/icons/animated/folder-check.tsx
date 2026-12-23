import { useId, type SVGProps } from 'react'

export interface FolderCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All done: the check is pulled back and flicked, and from its corner ink floods the whole folder, leaving the check white, then drains away again.
const css = `
.la-folder-check__fx-ink { opacity: 0; }
.la-folder-check__grow, .la-folder-check__drain { transform-box: view-box; transform-origin: 11px 15px; transform: scale(0); }
.la-folder-check:hover .la-folder-check__check, .la-folder-check.la-on .la-folder-check__check { animation: la-folder-check-flick 1.1s both; }
.la-folder-check:hover .la-folder-check__knock, .la-folder-check.la-on .la-folder-check__knock { animation: la-folder-check-flick 1.1s both; }
.la-folder-check:hover .la-folder-check__fx-ink, .la-folder-check.la-on .la-folder-check__fx-ink { animation: la-folder-check-show 1.1s steps(1, end) both; }
.la-folder-check:hover .la-folder-check__grow, .la-folder-check.la-on .la-folder-check__grow { animation: la-folder-check-grow 1.1s both; }
.la-folder-check:hover .la-folder-check__drain, .la-folder-check.la-on .la-folder-check__drain { animation: la-folder-check-drain 1.1s both; }
.la-folder-check:hover .la-folder-check__folder, .la-folder-check.la-on .la-folder-check__folder { animation: la-folder-check-thud 1.1s both; }
@keyframes la-folder-check-flick {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  16%, 22% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.5; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  34%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-folder-check-show {
  0% { opacity: 0; }
  30% { opacity: 1; }
  92%, 100% { opacity: 0; }
}
@keyframes la-folder-check-grow {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  34% { transform: scale(.3); animation-timing-function: cubic-bezier(.3, .2, .5, 1); }
  52%, 100% { transform: scale(1); }
}
@keyframes la-folder-check-drain {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  68% { transform: scale(.3); animation-timing-function: cubic-bezier(.4, .2, .6, 1); }
  90%, 100% { transform: scale(1); }
}
@keyframes la-folder-check-thud {
  0%, 33% { transform: none; animation-timing-function: steps(1, end); }
  34% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-check .la-folder-check__check, .la-folder-check .la-folder-check__knock, .la-folder-check .la-folder-check__fx-ink, .la-folder-check .la-folder-check__grow, .la-folder-check .la-folder-check__drain, .la-folder-check .la-folder-check__folder { animation: none !important; } }
`

export function FolderCheckIcon({ size = 24, animate, className, ...props }: FolderCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-folder-check-ink-${uid}`
  const lineId = `la-folder-check-line-${uid}`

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
      className={`la-folder-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={inkId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <circle className="la-folder-check__grow" cx="11" cy="15" r="15.5" fill="white" />
          <circle className="la-folder-check__drain" cx="11" cy="15" r="15.5" fill="black" />
          <path className="la-folder-check__knock" pathLength={1} d="m9 13 2 2 4-4" stroke="black" fill="none" />
        </mask>
        <mask id={lineId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <circle className="la-folder-check__grow" cx="11" cy="15" r="15.5" fill="black" />
          <circle className="la-folder-check__drain" cx="11" cy="15" r="15.5" fill="white" />
        </mask>
      </defs>
      <g className="la-folder-check__folder">
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        <g mask={`url(#${inkId})`}>
          <path className="la-folder-check__fx-ink" d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" fill="currentColor" />
        </g>
        <g mask={`url(#${lineId})`}>
          <path className="la-folder-check__check" pathLength={1} d="m9 13 2 2 4-4" />
        </g>
      </g>
    </svg>
  )
}

export default FolderCheckIcon
