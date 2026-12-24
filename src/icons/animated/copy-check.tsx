import { type SVGProps, useId } from 'react'

export interface CopyCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Copied and approved: the front sheet slides onto the original, so the two are one page; the tick winds back and
// flicks out, ink spreads from it over the sheet, and the copy is pulled off already approved and laid in its place;
// then the ink runs out.
const css = `
.la-copy-check__sheet { transform-box: view-box; transform-origin: 15px 15px; }
.la-copy-check__fx-ink, .la-copy-check__fx-dry { opacity: 0; }
.la-copy-check__spread { transform-box: view-box; transform-origin: 14px 17px; }
.la-copy-check:hover .la-copy-check__sheet, .la-copy-check.la-on .la-copy-check__sheet { animation: la-copy-check-sheet 1.25s both; }
.la-copy-check:hover .la-copy-check__check, .la-copy-check.la-on .la-copy-check__check { animation: la-copy-check-check 1.25s both; }
.la-copy-check:hover .la-copy-check__fx-ink, .la-copy-check.la-on .la-copy-check__fx-ink { animation: la-copy-check-ink 1.25s both; }
.la-copy-check:hover .la-copy-check__spread, .la-copy-check.la-on .la-copy-check__spread { animation: la-copy-check-spread 1.25s both; }
.la-copy-check:hover .la-copy-check__drain, .la-copy-check.la-on .la-copy-check__drain { animation: la-copy-check-drain 1.25s both; }
.la-copy-check:hover .la-copy-check__line, .la-copy-check.la-on .la-copy-check__line { animation: la-copy-check-line 1.25s both; }
.la-copy-check:hover .la-copy-check__fx-dry, .la-copy-check.la-on .la-copy-check__fx-dry { animation: la-copy-check-dry 1.25s both; }
@keyframes la-copy-check-sheet {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  11.2% { transform: translate(-2px, -2px); animation-timing-function: steps(1, end); }
  11.28% { transform: translate(-6px, -6px); animation-timing-function: steps(1, end); }
  44.8% { transform: translate(-1.6px, -1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.6%, 100% { transform: none; }
}
@keyframes la-copy-check-check {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.6%, 19.6% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.2%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-copy-check-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26% { opacity: 1; animation-timing-function: steps(1, end); }
  90.8%, 100% { opacity: 0; }
}
@keyframes la-copy-check-spread {
  0%, 26% { transform: scale(0.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.4%, 100% { transform: scale(1); }
}
@keyframes la-copy-check-drain {
  0%, 74.4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.4% { transform: translateY(15px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@keyframes la-copy-check-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  29.36% { opacity: 0; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 1; }
}
@keyframes la-copy-check-dry {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  74.4% { opacity: 1; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-copy-check .la-copy-check__sheet, .la-copy-check .la-copy-check__check, .la-copy-check .la-copy-check__fx-ink, .la-copy-check .la-copy-check__spread, .la-copy-check .la-copy-check__drain, .la-copy-check .la-copy-check__line, .la-copy-check .la-copy-check__fx-dry { animation: none !important; } }
`

export function CopyCheckIcon({ size = 24, animate, className, ...props }: CopyCheckIconProps) {
  const id = `la-copy-check-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-copy-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-lit`}><circle className="la-copy-check__spread" cx="14" cy="17" r="14" /></clipPath>
        <clipPath id={`${id}-left`}><rect className="la-copy-check__drain" x="7" y="7" width="16" height="16" /></clipPath>
        <clipPath id={`${id}-above`}><rect className="la-copy-check__drain" x="7" y="-9" width="16" height="16" /></clipPath>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="6" y="6" width="18" height="18">
          <rect x="6" y="6" width="18" height="18" fill="#fff" stroke="none" />
          <path d="m12 15 2 2 4-4" stroke="#000" />
        </mask>
      </defs>
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      <g className="la-copy-check__sheet">
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <g clipPath={`url(#${id}-lit)`}>
          <g clipPath={`url(#${id}-left)`}>
            <rect className="la-copy-check__fx-ink" mask={`url(#${id}-bare)`} x="8" y="8" width="14" height="14" rx="2" fill="currentColor" stroke="none" />
          </g>
        </g>
        <g clipPath={`url(#${id}-above)`}>
          <path className="la-copy-check__fx-dry" d="m12 15 2 2 4-4" />
        </g>
        <g className="la-copy-check__line">
          <path className="la-copy-check__check" pathLength={1} d="m12 15 2 2 4-4" />
        </g>
      </g>
    </svg>
  )
}

export default CopyCheckIcon
