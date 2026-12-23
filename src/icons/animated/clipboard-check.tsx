import { useId, type SVGProps } from 'react'

export interface ClipboardCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the tick draws its long stroke back, flicks it out, and from its tip a wave of ink floods the whole
// board solid with the tick left bare in it, like a seal; then the ink runs clear again from the same point.
const css = `
.la-clipboard-check .la-clipboard-check__fx-flood { transform: scale(0); transform-box: view-box; transform-origin: 15px 12px; }
.la-clipboard-check .la-clipboard-check__fx-clear { transform: scale(0); transform-box: view-box; transform-origin: 15px 12px; }
.la-clipboard-check .la-clipboard-check__fx-sheet { opacity: 0; }
.la-clipboard-check:hover .la-clipboard-check__all, .la-clipboard-check.la-on .la-clipboard-check__all { animation: la-clipboard-check-all 1.1s both; }
.la-clipboard-check:hover .la-clipboard-check__tick, .la-clipboard-check.la-on .la-clipboard-check__tick { animation: la-clipboard-check-tick 1.1s both; }
.la-clipboard-check:hover .la-clipboard-check__fx-flood, .la-clipboard-check.la-on .la-clipboard-check__fx-flood { animation: la-clipboard-check-flood 1.1s both; }
.la-clipboard-check:hover .la-clipboard-check__fx-clear, .la-clipboard-check.la-on .la-clipboard-check__fx-clear { animation: la-clipboard-check-clear 1.1s both; }
.la-clipboard-check:hover .la-clipboard-check__fx-sheet, .la-clipboard-check.la-on .la-clipboard-check__fx-sheet { animation: la-clipboard-check-sheet 1.1s both; }
@keyframes la-clipboard-check-all {
  0%, 30% { transform: none; animation-timing-function: ease-out; }
  35%, 40% { transform: translateY(1px); animation-timing-function: ease-out; }
  50%, 100% { transform: none; }
}
@keyframes la-clipboard-check-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16%, 22% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.52; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  33%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-clipboard-check-flood {
  0%, 32% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .3, .4, 1); }
  50%, 88% { transform: scale(1); animation-timing-function: steps(1, end); }
  88.1%, 100% { transform: scale(0); }
}
@keyframes la-clipboard-check-clear {
  0%, 64% { transform: scale(0); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  86% { transform: scale(1); animation-timing-function: steps(1, end); }
  88.1%, 100% { transform: scale(0); }
}
@keyframes la-clipboard-check-sheet {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-check .la-clipboard-check__all, .la-clipboard-check .la-clipboard-check__tick, .la-clipboard-check .la-clipboard-check__fx-flood, .la-clipboard-check .la-clipboard-check__fx-clear, .la-clipboard-check .la-clipboard-check__fx-sheet { animation: none !important; } }
`

export function ClipboardCheckIcon({ size = 24, animate, className, ...props }: ClipboardCheckIconProps) {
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
      className={`la-clipboard-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clipboard-check-ink-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-clipboard-check__fx-flood" cx="15" cy="12" r="16" fill="#fff" stroke="none" />
          <circle className="la-clipboard-check__fx-clear" cx="15" cy="12" r="16" fill="#000" stroke="none" />
          <rect x="7" y="1" width="10" height="7" rx="2" fill="#000" stroke="none" />
          <path className="la-clipboard-check__tick" pathLength={1} d="m9 14 2 2 4-4" stroke="#000" />
        </mask>
        <mask id={`la-clipboard-check-bare-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-clipboard-check__fx-flood" cx="15" cy="12" r="16" fill="#000" stroke="none" />
          <circle className="la-clipboard-check__fx-clear" cx="15" cy="12" r="16" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g className="la-clipboard-check__all">
        <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <g mask={`url(#la-clipboard-check-bare-${id})`}>
          <path className="la-clipboard-check__tick" pathLength={1} d="m9 14 2 2 4-4" />
        </g>
        <g mask={`url(#la-clipboard-check-ink-${id})`}>
          <rect className="la-clipboard-check__fx-sheet" x="4" y="4" width="16" height="18" rx="2" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default ClipboardCheckIcon
