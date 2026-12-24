import { type SVGProps, useId } from 'react'

export interface CopyXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Copy rejected: the front sheet slides onto the one behind, so the two are one page; the X lifts off, tilted, and slams
// back down as ink runs over the page, and the sheet is pulled off solid and laid in its place, where the ink runs out.
const css = `
.la-copy-x .la-copy-x__mark { transform-box: view-box; transform-origin: 15px 15px; }
.la-copy-x .la-copy-x__fx-ink { opacity: 0; }
.la-copy-x:hover .la-copy-x__sheet, .la-copy-x.la-on .la-copy-x__sheet { animation: la-copy-x-sheet 1.05s both; }
.la-copy-x:hover .la-copy-x__fx-ink, .la-copy-x.la-on .la-copy-x__fx-ink { animation: la-copy-x-ink 1.05s both; }
.la-copy-x:hover .la-copy-x__mark, .la-copy-x.la-on .la-copy-x__mark { animation: la-copy-x-mark 1.05s both; }
@keyframes la-copy-x-sheet {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  24.35%, 41.5% { transform: translate(-6px, -6px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  65%, 100% { transform: none; }
}
@keyframes la-copy-x-ink {
  0% { opacity: 0; transform: translateY(-15px); animation-timing-function: steps(1, end); }
  23.48% { opacity: 1; transform: translateY(-15px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  41.5%, 67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  91% { opacity: 1; transform: translateY(15px); animation-timing-function: steps(1, end); }
  91.2%, 100% { opacity: 0; transform: translateY(15px); }
}
@keyframes la-copy-x-mark {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  24%, 30% { transform: translate(0px, -.8px) rotate(-24deg) scale(1.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-copy-x .la-copy-x__sheet, .la-copy-x .la-copy-x__fx-ink, .la-copy-x .la-copy-x__mark { animation: none !important; } }
`

export function CopyXIcon({ size = 24, animate, className, ...props }: CopyXIconProps) {
  const id = `la-copy-x-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-copy-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-copy-x__sheet">
            <rect x="8" y="8" width="14" height="14" rx="2" fill="#000" stroke="#000" strokeWidth={5} />
          </g>
        </mask>
        <clipPath id={`${id}-page`}>
          <rect x="8" y="8" width="14" height="14" rx="2" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-copy-x__mark" stroke="#000">
            <path d="m12.5 12.5 5 5" />
            <path d="m12.5 17.5 5-5" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-copy-x__fx-ink" fill="#000" stroke="none" d="M7 8h16v14H7z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-behind)`}>
        <path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
      </g>
      <g className="la-copy-x__sheet">
        <rect x="8" y="8" width="14" height="14" rx="2" />
        <g mask={`url(#${id}-bare)`}>
          <g className="la-copy-x__mark">
            <path d="m12.5 12.5 5 5" />
            <path d="m12.5 17.5 5-5" />
          </g>
        </g>
        <g mask={`url(#${id}-ink)`}>
          <g clipPath={`url(#${id}-page)`}>
            <path className="la-copy-x__fx-ink" fill="currentColor" stroke="none" d="M7 8h16v14H7z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CopyXIcon
