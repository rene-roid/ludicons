import { type SVGProps, useId } from 'react'

export interface ClipboardXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rejected: the X lifts off, tilted, and slams back down, and from the blow a wave of ink floods the whole board solid
// with the X left bare in it; then the ink runs clear again from the same point.
const css = `
.la-clipboard-x .la-clipboard-x__cross { transform-box: view-box; transform-origin: 12px 14px; }
.la-clipboard-x .la-clipboard-x__fx-flood, .la-clipboard-x .la-clipboard-x__fx-clear { transform: scale(0); transform-box: view-box; transform-origin: 12px 14px; }
.la-clipboard-x .la-clipboard-x__fx-sheet { opacity: 0; }
.la-clipboard-x:hover .la-clipboard-x__cross, .la-clipboard-x.la-on .la-clipboard-x__cross { animation: la-clipboard-x-cross 1.05s both; }
.la-clipboard-x:hover .la-clipboard-x__fx-flood, .la-clipboard-x.la-on .la-clipboard-x__fx-flood { animation: la-clipboard-x-flood 1.05s both; }
.la-clipboard-x:hover .la-clipboard-x__fx-clear, .la-clipboard-x.la-on .la-clipboard-x__fx-clear { animation: la-clipboard-x-clear 1.05s both; }
.la-clipboard-x:hover .la-clipboard-x__fx-sheet, .la-clipboard-x.la-on .la-clipboard-x__fx-sheet { animation: la-clipboard-x-sheet 1.05s both; }
@keyframes la-clipboard-x-cross {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18%, 22% { transform: translate(0px, -1.6px) rotate(-24deg) scale(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32%, 100% { transform: none; }
}
@keyframes la-clipboard-x-flood {
  0%, 31% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .3, .4, 1); }
  48%, 90.91% { transform: none; animation-timing-function: steps(1, end); }
  91.09%, 100% { transform: scale(0); }
}
@keyframes la-clipboard-x-clear {
  0%, 64% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  90.73% { transform: none; animation-timing-function: steps(1, end); }
  91.09%, 100% { transform: scale(0); }
}
@keyframes la-clipboard-x-sheet {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; animation-timing-function: steps(1, end); }
  90.91%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-x .la-clipboard-x__cross, .la-clipboard-x .la-clipboard-x__fx-flood, .la-clipboard-x .la-clipboard-x__fx-clear, .la-clipboard-x .la-clipboard-x__fx-sheet { animation: none !important; } }
`

export function ClipboardXIcon({ size = 24, animate, className, ...props }: ClipboardXIconProps) {
  const id = `la-clipboard-x-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-clipboard-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-clipboard-x__fx-flood" cx="12" cy="14" r="14" fill="#fff" stroke="none" />
          <circle className="la-clipboard-x__fx-clear" cx="12" cy="14" r="14" fill="#000" stroke="none" />
          <rect x="7" y="1" width="10" height="7" rx="2" fill="#000" stroke="none" />
          <g className="la-clipboard-x__cross" stroke="#000">
            <path d="m14.5 11.5-5 5" />
            <path d="m9.5 11.5 5 5" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-clipboard-x__fx-flood" cx="12" cy="14" r="14" fill="#000" stroke="none" />
          <circle className="la-clipboard-x__fx-clear" cx="12" cy="14" r="14" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <g mask={`url(#${id}-bare)`}>
        <g className="la-clipboard-x__cross">
          <path d="m14.5 11.5-5 5" />
          <path d="m9.5 11.5 5 5" />
        </g>
      </g>
      <g mask={`url(#${id}-ink)`}>
        <rect className="la-clipboard-x__fx-sheet" x="4" y="4" width="16" height="18" rx="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default ClipboardXIcon
