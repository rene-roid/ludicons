import { type SVGProps, useId } from 'react'

export interface ConstructionIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Road works: a warning lamp swells up on the left post and goes down, then one on the right, while the hazard
// stripes run one place along the board.
const css = `
.la-construction .la-construction__fx-band, .la-construction .la-construction__fx-lamp-l, .la-construction .la-construction__fx-lamp-r { opacity: 0; }
.la-construction:hover .la-construction__stripes, .la-construction.la-on .la-construction__stripes { animation: la-construction-stripes 1.08s both; }
.la-construction:hover .la-construction__fx-band, .la-construction.la-on .la-construction__fx-band { animation: la-construction-band 1.08s both; }
.la-construction:hover .la-construction__fx-lamp-l, .la-construction.la-on .la-construction__fx-lamp-l { animation: la-construction-lamp-l 1.08s both; }
.la-construction:hover .la-construction__fx-lamp-r, .la-construction.la-on .la-construction__fx-lamp-r { animation: la-construction-lamp-r 1.08s both; }
@keyframes la-construction-stripes {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.19% { opacity: 0; animation-timing-function: steps(1, end); }
  92.78%, 100% { opacity: 1; }
}
@keyframes la-construction-band {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92.59% { opacity: 1; transform: translateX(6px); animation-timing-function: steps(1, end); }
  92.78%, 100% { opacity: 0; transform: translateX(6px); }
}
@keyframes la-construction-lamp-l {
  0% { opacity: 0; stroke-width: 0px; animation-timing-function: steps(1, end); }
  5.56% { opacity: 1; stroke-width: 1.9px; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  16.67%, 28.7% { opacity: 1; stroke-width: 5.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.44% { opacity: 1; stroke-width: 1.9px; animation-timing-function: steps(1, end); }
  44.63%, 100% { opacity: 0; stroke-width: 1.9px; }
}
@keyframes la-construction-lamp-r {
  0% { opacity: 0; stroke-width: 0px; animation-timing-function: steps(1, end); }
  44.44% { opacity: 1; stroke-width: 1.9px; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  55.56%, 67.59% { opacity: 1; stroke-width: 5.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.33% { opacity: 1; stroke-width: 1.9px; animation-timing-function: steps(1, end); }
  83.52%, 100% { opacity: 0; stroke-width: 1.9px; }
}
@media (prefers-reduced-motion: reduce) { .la-construction .la-construction__stripes, .la-construction .la-construction__fx-band, .la-construction .la-construction__fx-lamp-l, .la-construction .la-construction__fx-lamp-r { animation: none !important; } }
`

export function ConstructionIcon({ size = 24, animate, className, ...props }: ConstructionIconProps) {
  const id = `la-construction-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-construction${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-board`}>
          <rect x="2" y="6" width="20" height="8" rx="1" />
        </clipPath>
      </defs>
      <path d="M17 14v7" />
      <path d="M7 14v7" />
      <path d="M17 3v3" />
      <path d="M7 3v3" />
      <g className="la-construction__stripes">
        <path d="M10 14 2.3 6.3" />
        <path d="m14 6 7.7 7.7" />
        <path d="m8 6 8 8" />
      </g>
      <g clipPath={`url(#${id}-board)`}>
        <path className="la-construction__fx-band" d="M-10 6l8 8M-4 6l8 8M2 6l8 8M8 6l8 8M14 6l8 8" />
      </g>
      <rect x="2" y="6" width="20" height="8" rx="1" />
      <path className="la-construction__fx-lamp-l" d="M7 3h.01" />
      <path className="la-construction__fx-lamp-r" d="M17 3h.01" />
    </svg>
  )
}

export default ConstructionIcon
