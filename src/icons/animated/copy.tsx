import { type SVGProps, useId } from 'react'

export interface CopyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Copied: the front sheet slides onto the one behind, so the two are one page; ink runs down over it, and the copy is
// pulled off solid and laid in its place, where the ink runs out.
const css = `
.la-copy .la-copy__fx-ink { opacity: 0; }
.la-copy:hover .la-copy__sheet, .la-copy.la-on .la-copy__sheet { animation: la-copy-sheet 1.05s both; }
.la-copy:hover .la-copy__fx-ink, .la-copy.la-on .la-copy__fx-ink { animation: la-copy-ink 1.05s both; }
@keyframes la-copy-sheet {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  24.35%, 41.5% { transform: translate(-6px, -6px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  65%, 100% { transform: none; }
}
@keyframes la-copy-ink {
  0% { opacity: 0; transform: translateY(-15px); animation-timing-function: steps(1, end); }
  23.48% { opacity: 1; transform: translateY(-15px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  41.5%, 67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  91% { opacity: 1; transform: translateY(15px); animation-timing-function: steps(1, end); }
  91.2%, 100% { opacity: 0; transform: translateY(15px); }
}
@media (prefers-reduced-motion: reduce) { .la-copy .la-copy__sheet, .la-copy .la-copy__fx-ink { animation: none !important; } }
`

export function CopyIcon({ size = 24, animate, className, ...props }: CopyIconProps) {
  const id = `la-copy-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-copy__sheet">
            <rect x="8" y="8" width="14" height="14" rx="2" fill="#000" stroke="#000" strokeWidth={5} />
          </g>
        </mask>
        <clipPath id={`${id}-page`}>
          <rect x="8" y="8" width="14" height="14" rx="2" />
        </clipPath>
      </defs>
      <g mask={`url(#${id}-behind)`}>
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </g>
      <g className="la-copy__sheet">
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <g clipPath={`url(#${id}-page)`}>
          <path className="la-copy__fx-ink" fill="currentColor" stroke="none" d="M7 8h16v14H7z" />
        </g>
      </g>
    </svg>
  )
}

export default CopyIcon
