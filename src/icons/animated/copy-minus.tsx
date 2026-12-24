import { type SVGProps, useId } from 'react'

export interface CopyMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One copy fewer: the front sheet slides onto the one behind, so the two are one page; the minus, drawn in on the
// way, shoots out in white as ink runs down over the page, and the sheet is pulled off solid and laid in its place,
// where the ink runs out.
const css = `
.la-copy-minus .la-copy-minus__fx-ink { opacity: 0; }
.la-copy-minus:hover .la-copy-minus__sheet, .la-copy-minus.la-on .la-copy-minus__sheet { animation: la-copy-minus-sheet 1.05s both; }
.la-copy-minus:hover .la-copy-minus__fx-ink, .la-copy-minus.la-on .la-copy-minus__fx-ink { animation: la-copy-minus-ink 1.05s both; }
.la-copy-minus:hover .la-copy-minus__mark, .la-copy-minus.la-on .la-copy-minus__mark { animation: la-copy-minus-mark 1.05s both; }
@keyframes la-copy-minus-sheet {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  24.35%, 41.5% { transform: translate(-6px, -6px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  65%, 100% { transform: none; }
}
@keyframes la-copy-minus-ink {
  0% { opacity: 0; transform: translateY(-15px); animation-timing-function: steps(1, end); }
  23.48% { opacity: 1; transform: translateY(-15px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  41.5%, 67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  91% { opacity: 1; transform: translateY(15px); animation-timing-function: steps(1, end); }
  91.2%, 100% { opacity: 0; transform: translateY(15px); }
}
@keyframes la-copy-minus-mark {
  0%, 5.22% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24.35%, 28.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  43.48%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-copy-minus .la-copy-minus__sheet, .la-copy-minus .la-copy-minus__fx-ink, .la-copy-minus .la-copy-minus__mark { animation: none !important; } }
`

export function CopyMinusIcon({ size = 24, animate, className, ...props }: CopyMinusIconProps) {
  const id = `la-copy-minus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
          <g className="la-copy-minus__sheet">
            <rect x="8" y="8" width="14" height="14" rx="2" fill="#000" stroke="#000" strokeWidth={5} />
          </g>
        </mask>
        <clipPath id={`${id}-page`}>
          <rect x="8" y="8" width="14" height="14" rx="2" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <line className="la-copy-minus__mark" pathLength={1} x1="12" x2="18" y1="15" y2="15" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-copy-minus__fx-ink" fill="#000" stroke="none" d="M7 8h16v14H7z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-behind)`}>
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </g>
      <g className="la-copy-minus__sheet">
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <g mask={`url(#${id}-bare)`}>
          <line className="la-copy-minus__mark" pathLength={1} x1="12" x2="18" y1="15" y2="15" />
        </g>
        <g mask={`url(#${id}-ink)`}>
          <g clipPath={`url(#${id}-page)`}>
            <path className="la-copy-minus__fx-ink" fill="currentColor" stroke="none" d="M7 8h16v14H7z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CopyMinusIcon
