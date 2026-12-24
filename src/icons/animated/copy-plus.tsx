import { type SVGProps, useId } from 'react'

export interface CopyPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more copy: the front sheet slides onto the original, so the two are one page; the plus is pressed in like a
// button and ink spreads from it, and two copies come out at once, the solid one in front and an extra one behind,
// three sheets in all; then the extra slips back and the ink runs out.
const css = `
.la-copy-plus { overflow: visible; }
.la-copy-plus__sheet { transform-box: view-box; transform-origin: 15px 15px; }
.la-copy-plus__plus { transform-box: view-box; transform-origin: 15px 15px; }
.la-copy-plus__fx-more { opacity: 0; }
.la-copy-plus__fx-ink, .la-copy-plus__fx-dry { opacity: 0; }
.la-copy-plus__spread { transform-box: view-box; transform-origin: 15px 15px; }
.la-copy-plus:hover .la-copy-plus__sheet, .la-copy-plus.la-on .la-copy-plus__sheet { animation: la-copy-plus-sheet 1.25s both; }
.la-copy-plus:hover .la-copy-plus__plus, .la-copy-plus.la-on .la-copy-plus__plus { animation: la-copy-plus-plus 1.25s both; }
.la-copy-plus:hover .la-copy-plus__fx-ink, .la-copy-plus.la-on .la-copy-plus__fx-ink { animation: la-copy-plus-ink 1.25s both; }
.la-copy-plus:hover .la-copy-plus__spread, .la-copy-plus.la-on .la-copy-plus__spread { animation: la-copy-plus-spread 1.25s both; }
.la-copy-plus:hover .la-copy-plus__drain, .la-copy-plus.la-on .la-copy-plus__drain { animation: la-copy-plus-drain 1.25s both; }
.la-copy-plus:hover .la-copy-plus__line, .la-copy-plus.la-on .la-copy-plus__line { animation: la-copy-plus-line 1.25s both; }
.la-copy-plus:hover .la-copy-plus__fx-dry, .la-copy-plus.la-on .la-copy-plus__fx-dry { animation: la-copy-plus-dry 1.25s both; }
.la-copy-plus:hover .la-copy-plus__fx-more, .la-copy-plus.la-on .la-copy-plus__fx-more { animation: la-copy-plus-more 1.25s both; }
@keyframes la-copy-plus-sheet {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  11.2% { transform: translate(-2px, -2px); animation-timing-function: steps(1, end); }
  11.28% { transform: translate(-6px, -6px); animation-timing-function: steps(1, end); }
  44.8% { transform: translate(-1.6px, -1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.6%, 100% { transform: none; }
}
@keyframes la-copy-plus-plus {
  0%, 13.6% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.8%, 24.8% { transform: scale(0.68); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 100% { transform: scale(1); }
}
@keyframes la-copy-plus-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26.4% { opacity: 1; animation-timing-function: steps(1, end); }
  90.8%, 100% { opacity: 0; }
}
@keyframes la-copy-plus-spread {
  0%, 26.4% { transform: scale(0.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.8%, 100% { transform: scale(1); }
}
@keyframes la-copy-plus-drain {
  0%, 74.4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.4% { transform: translateY(15px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@keyframes la-copy-plus-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  29.76% { opacity: 0; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 1; }
}
@keyframes la-copy-plus-dry {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  74.4% { opacity: 1; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 0; }
}
@keyframes la-copy-plus-more {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  44.8% { opacity: 1; transform: translate(-2.6px, -2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.6% { opacity: 1; transform: translate(-5px, -5px); }
  74.4% { opacity: 1; transform: translate(-5px, -5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.8% { opacity: 1; transform: translate(-2.6px, -2.6px); animation-timing-function: steps(1, end); }
  88.88%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-copy-plus .la-copy-plus__sheet, .la-copy-plus .la-copy-plus__plus, .la-copy-plus .la-copy-plus__fx-ink, .la-copy-plus .la-copy-plus__spread, .la-copy-plus .la-copy-plus__drain, .la-copy-plus .la-copy-plus__line, .la-copy-plus .la-copy-plus__fx-dry, .la-copy-plus .la-copy-plus__fx-more { animation: none !important; } }
`

export function CopyPlusIcon({ size = 24, animate, className, ...props }: CopyPlusIconProps) {
  const id = `la-copy-plus-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-copy-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-lit`}><circle className="la-copy-plus__spread" cx="15" cy="15" r="14" /></clipPath>
        <clipPath id={`${id}-left`}><rect className="la-copy-plus__drain" x="7" y="7" width="16" height="16" /></clipPath>
        <clipPath id={`${id}-above`}><rect className="la-copy-plus__drain" x="7" y="-9" width="16" height="16" /></clipPath>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="6" y="6" width="18" height="18">
          <rect x="6" y="6" width="18" height="18" fill="#fff" stroke="none" />
          <path d="M15 12v6M12 15h6" stroke="#000" />
        </mask>
      </defs>
      <path className="la-copy-plus__fx-more" d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      <g className="la-copy-plus__sheet">
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <g clipPath={`url(#${id}-lit)`}>
          <g clipPath={`url(#${id}-left)`}>
            <rect className="la-copy-plus__fx-ink" mask={`url(#${id}-bare)`} x="8" y="8" width="14" height="14" rx="2" fill="currentColor" stroke="none" />
          </g>
        </g>
        <g clipPath={`url(#${id}-above)`}>
          <path className="la-copy-plus__fx-dry" d="M15 12v6M12 15h6" />
        </g>
        <g className="la-copy-plus__line">
          <g className="la-copy-plus__plus">
            <line x1="15" x2="15" y1="12" y2="18" />
            <line x1="12" x2="18" y1="15" y2="15" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CopyPlusIcon
