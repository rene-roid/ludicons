import { type SVGProps, useId } from 'react'

export interface CopyMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One copy fewer: the front sheet slides onto the original, so the two are one page; the minus strikes across it, out
// and back, and crosses the other one off, so the sheet that is laid back in its place is the only one left; then the
// original comes out from behind it again.
const css = `
.la-copy-minus__sheet { transform-box: view-box; transform-origin: 15px 15px; }
.la-copy-minus:hover .la-copy-minus__sheet, .la-copy-minus.la-on .la-copy-minus__sheet { animation: la-copy-minus-sheet 1.25s both; }
.la-copy-minus:hover .la-copy-minus__minus, .la-copy-minus.la-on .la-copy-minus__minus { animation: la-copy-minus-minus 1.25s both; }
.la-copy-minus:hover .la-copy-minus__back, .la-copy-minus.la-on .la-copy-minus__back { animation: la-copy-minus-back 1.25s both; }
@keyframes la-copy-minus-sheet {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  11.2% { transform: translate(-2px, -2px); animation-timing-function: steps(1, end); }
  11.28% { transform: translate(-6px, -6px); animation-timing-function: steps(1, end); }
  44.8% { transform: translate(-1.6px, -1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.6%, 100% { transform: none; }
}
@keyframes la-copy-minus-minus {
  0%, 15.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.2%, 27.2% { transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.8% { transform: translate(-1.6px, 0px); }
  37.6% { transform: translate(-1.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.6%, 100% { transform: none; }
}
@keyframes la-copy-minus-back {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  32% { opacity: 0; transform: translate(3.4px, 3.4px); animation-timing-function: steps(1, end); }
  74.4% { opacity: 1; transform: translate(3.4px, 3.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.4%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-copy-minus .la-copy-minus__sheet, .la-copy-minus .la-copy-minus__minus, .la-copy-minus .la-copy-minus__back { animation: none !important; } }
`

export function CopyMinusIcon({ size = 24, animate, className, ...props }: CopyMinusIconProps) {
  const id = `la-copy-minus-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-copy-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect x="8" y="8" width="14" height="14" rx="2" fill="#000" stroke="#000" strokeWidth={4} />
        </mask>
      </defs>
      <g mask={`url(#${id}-behind)`}>
        <path className="la-copy-minus__back" d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </g>
      <g className="la-copy-minus__sheet">
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <line className="la-copy-minus__minus" x1="12" x2="18" y1="15" y2="15" />
      </g>
    </svg>
  )
}

export default CopyMinusIcon
