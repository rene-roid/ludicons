import { useId, type SVGProps } from 'react'

export interface ClipboardListIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Working down the list: the first bullet is ticked off, then the second, and with both done the list moves up
// under the clip and the next two items come up into their place.
const css = `
.la-clipboard-list .la-clipboard-list__fx-tick1 { opacity: 0; }
.la-clipboard-list .la-clipboard-list__fx-tick2 { opacity: 0; }
.la-clipboard-list .la-clipboard-list__fx-next { opacity: 0; }
.la-clipboard-list:hover .la-clipboard-list__rows, .la-clipboard-list.la-on .la-clipboard-list__rows { animation: la-clipboard-list-rows 1.3s both; }
.la-clipboard-list:hover .la-clipboard-list__dot1, .la-clipboard-list.la-on .la-clipboard-list__dot1 { animation: la-clipboard-list-dot1 1.3s both; }
.la-clipboard-list:hover .la-clipboard-list__dot2, .la-clipboard-list.la-on .la-clipboard-list__dot2 { animation: la-clipboard-list-dot2 1.3s both; }
.la-clipboard-list:hover .la-clipboard-list__line1, .la-clipboard-list.la-on .la-clipboard-list__line1 { animation: la-clipboard-list-line1 1.3s both; }
.la-clipboard-list:hover .la-clipboard-list__line2, .la-clipboard-list.la-on .la-clipboard-list__line2 { animation: la-clipboard-list-line2 1.3s both; }
.la-clipboard-list:hover .la-clipboard-list__fx-tick1, .la-clipboard-list.la-on .la-clipboard-list__fx-tick1 { animation: la-clipboard-list-tick1 1.3s both; }
.la-clipboard-list:hover .la-clipboard-list__fx-tick2, .la-clipboard-list.la-on .la-clipboard-list__fx-tick2 { animation: la-clipboard-list-tick2 1.3s both; }
.la-clipboard-list:hover .la-clipboard-list__fx-next, .la-clipboard-list.la-on .la-clipboard-list__fx-next { animation: la-clipboard-list-next 1.3s both; }
@keyframes la-clipboard-list-rows {
  0%, 58% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  87.9% { transform: translateY(-12px); animation-timing-function: steps(1, end); }
  88%, 100% { transform: none; }
}
@keyframes la-clipboard-list-dot1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8% { opacity: 0; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 1; }
}
@keyframes la-clipboard-list-dot2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  30% { opacity: 0; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 1; }
}
@keyframes la-clipboard-list-line1 {
  0%, 8% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  16%, 87.9% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.36; animation-timing-function: steps(1, end); }
  88%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-clipboard-list-line2 {
  0%, 30% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  38%, 87.9% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.36; animation-timing-function: steps(1, end); }
  88%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-clipboard-list-tick1 {
  0%, 7.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  19%, 88% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-clipboard-list-tick2 {
  0%, 29.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  30% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  41%, 88% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-clipboard-list-next {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-list .la-clipboard-list__rows, .la-clipboard-list .la-clipboard-list__dot1, .la-clipboard-list .la-clipboard-list__dot2, .la-clipboard-list .la-clipboard-list__line1, .la-clipboard-list .la-clipboard-list__line2, .la-clipboard-list .la-clipboard-list__fx-tick1, .la-clipboard-list .la-clipboard-list__fx-tick2, .la-clipboard-list .la-clipboard-list__fx-next { animation: none !important; } }
`

export function ClipboardListIcon({ size = 24, animate, className, ...props }: ClipboardListIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-clipboard-list${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clipboard-list-window-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="5" y="7" width="14" height="13" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <g mask={`url(#la-clipboard-list-window-${id})`}>
        <g className="la-clipboard-list__rows">
          <path className="la-clipboard-list__line1" pathLength={1} d="M12 11h4" />
          <path className="la-clipboard-list__line2" pathLength={1} d="M12 16h4" />
          <path className="la-clipboard-list__dot1" d="M8 11h.01" />
          <path className="la-clipboard-list__dot2" d="M8 16h.01" />
          <path className="la-clipboard-list__fx-tick1" pathLength={1} d="M7 11l1.3 1.3L10.6 9.8" />
          <path className="la-clipboard-list__fx-tick2" pathLength={1} d="M7 16l1.3 1.3L10.6 14.8" />
          <path className="la-clipboard-list__fx-next" d="M12 23h4M12 28h4M8 23h.01M8 28h.01" />
        </g>
      </g>
    </svg>
  )
}

export default ClipboardListIcon
