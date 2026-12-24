import { type SVGProps, useId } from 'react'

export interface CopyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Select all, copy: the front sheet slides onto the original, so the two are one page; two lines are typed on it,
// the selection sweeps down over them, the ink turning them white, and the copy is pulled off, still selected and
// solid, and laid in its place; then it is let go and the ink runs out. The snap skips the offsets where the two
// same-size sheets would double their outlines.
const css = `
.la-copy .la-copy__fx-line-1 { opacity: 0; }
.la-copy .la-copy__fx-line-2 { opacity: 0; }
.la-copy .la-copy__fx-ink { opacity: 0; }
.la-copy:hover .la-copy__sheet, .la-copy.la-on .la-copy__sheet { animation: la-copy-peel 1.25s both; }
.la-copy:hover .la-copy__fx-line-1, .la-copy.la-on .la-copy__fx-line-1 { animation: la-copy-type-1 1.25s both, la-copy-line-1-show 1.25s both; }
.la-copy:hover .la-copy__fx-line-2, .la-copy.la-on .la-copy__fx-line-2 { animation: la-copy-type-2 1.25s both, la-copy-line-2-show 1.25s both; }
.la-copy:hover .la-copy__fx-ink, .la-copy.la-on .la-copy__fx-ink { animation: la-copy-select 1.25s both, la-copy-ink-show 1.25s both; }
@keyframes la-copy-peel {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  11.2% { transform: translate(-2px, -2px); animation-timing-function: steps(1, end); }
  11.28% { transform: translate(-6px, -6px); animation-timing-function: steps(1, end); }
  44.8% { transform: translate(-1.6px, -1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.6%, 100% { transform: none; }
}
@keyframes la-copy-type-1 {
  0% { stroke-dasharray: 1.1 2.2; stroke-dashoffset: 0.99; animation-timing-function: linear; }
  12.8% { stroke-dasharray: 1.1 2.2; stroke-dashoffset: 0.99; animation-timing-function: linear; }
  20.8%, 100% { stroke-dasharray: 1.1 2.2; stroke-dashoffset: 0; }
}
@keyframes la-copy-type-2 {
  0% { stroke-dasharray: 1.1 2.2; stroke-dashoffset: 0.98; animation-timing-function: linear; }
  20.8% { stroke-dasharray: 1.1 2.2; stroke-dashoffset: 0.98; animation-timing-function: linear; }
  26.4%, 100% { stroke-dasharray: 1.1 2.2; stroke-dashoffset: 0; }
}
@keyframes la-copy-line-1-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.8% { opacity: 1; animation-timing-function: steps(1, end); }
  44.8%, 100% { opacity: 0; }
}
@keyframes la-copy-line-2-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.8% { opacity: 1; animation-timing-function: steps(1, end); }
  44.8%, 100% { opacity: 0; }
}
@keyframes la-copy-select {
  0% { transform: translate(0px, -15px); animation-timing-function: linear; }
  28.8% { transform: translate(0px, -15px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: none; animation-timing-function: linear; }
  74.4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.4%, 100% { transform: translate(0px, 15px); }
}
@keyframes la-copy-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  28.4% { opacity: 1; animation-timing-function: steps(1, end); }
  90.8%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-copy .la-copy__sheet, .la-copy .la-copy__fx-line-1, .la-copy .la-copy__fx-line-2, .la-copy .la-copy__fx-ink { animation: none !important; } }
`

export function CopyIcon({ size = 24, animate, className, ...props }: CopyIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-copy${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-copy-text-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="30" height="30">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path stroke="#000" d="M12 13h6M12 17h4" />
        </mask>
        <clipPath id={`la-copy-page-${uid}`}>
          <rect width="14" height="14" x="8" y="8" rx="2" />
        </clipPath>
        <mask id={`la-copy-bare-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="30" height="30">
          <path fill="#fff" stroke="none" d="M0 0h30v30h-30z" />
          <path className="la-copy__fx-ink" fill="#000" stroke="none" d="M8 7h14v16H8z" />
        </mask>
      </defs>
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      <g className="la-copy__sheet">
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <g mask={`url(#la-copy-bare-${uid})`}>
          <path className="la-copy__fx-line-1" pathLength={1} d="M12 13h6" />
          <path className="la-copy__fx-line-2" pathLength={1} d="M12 17h4" />
        </g>
        <g mask={`url(#la-copy-text-${uid})`}>
          <g clipPath={`url(#la-copy-page-${uid})`}>
            <path className="la-copy__fx-ink" fill="currentColor" stroke="none" d="M8 7h14v16H8z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CopyIcon
