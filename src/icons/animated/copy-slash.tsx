import { type SVGProps, useId } from 'react'

export interface CopySlashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not this copy: the front sheet slides onto the one behind, so the two are one page; the slash, drawn back on the
// way, is struck across it in white as ink runs down over the page, and the sheet is pulled off solid and laid in its
// place, where the ink runs out.
const css = `
.la-copy-slash .la-copy-slash__fx-ink { opacity: 0; }
.la-copy-slash:hover .la-copy-slash__sheet, .la-copy-slash.la-on .la-copy-slash__sheet { animation: la-copy-slash-sheet 1.05s both; }
.la-copy-slash:hover .la-copy-slash__fx-ink, .la-copy-slash.la-on .la-copy-slash__fx-ink { animation: la-copy-slash-ink 1.05s both; }
.la-copy-slash:hover .la-copy-slash__mark, .la-copy-slash.la-on .la-copy-slash__mark { animation: la-copy-slash-mark 1.05s both; }
@keyframes la-copy-slash-sheet {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  24.35%, 41.5% { transform: translate(-6px, -6px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  65%, 100% { transform: none; }
}
@keyframes la-copy-slash-ink {
  0% { opacity: 0; transform: translateY(-15px); animation-timing-function: steps(1, end); }
  23.48% { opacity: 1; transform: translateY(-15px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  41.5%, 67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  91% { opacity: 1; transform: translateY(15px); animation-timing-function: steps(1, end); }
  91.2%, 100% { opacity: 0; transform: translateY(15px); }
}
@keyframes la-copy-slash-mark {
  0%, 5.22% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24.35%, 28.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.6; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  43.48%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-copy-slash .la-copy-slash__sheet, .la-copy-slash .la-copy-slash__fx-ink, .la-copy-slash .la-copy-slash__mark { animation: none !important; } }
`

export function CopySlashIcon({ size = 24, animate, className, ...props }: CopySlashIconProps) {
  const id = `la-copy-slash-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-copy-slash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-copy-slash__sheet">
            <rect x="8" y="8" width="14" height="14" rx="2" fill="#000" stroke="#000" strokeWidth={5} />
          </g>
        </mask>
        <clipPath id={`${id}-page`}>
          <rect x="8" y="8" width="14" height="14" rx="2" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <line className="la-copy-slash__mark" pathLength={1} x1="12" x2="18" y1="18" y2="12" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-copy-slash__fx-ink" fill="#000" stroke="none" d="M7 8h16v14H7z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-behind)`}>
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </g>
      <g className="la-copy-slash__sheet">
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <g mask={`url(#${id}-bare)`}>
          <line className="la-copy-slash__mark" pathLength={1} x1="12" x2="18" y1="18" y2="12" />
        </g>
        <g mask={`url(#${id}-ink)`}>
          <g clipPath={`url(#${id}-page)`}>
            <path className="la-copy-slash__fx-ink" fill="currentColor" stroke="none" d="M7 8h16v14H7z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CopySlashIcon
