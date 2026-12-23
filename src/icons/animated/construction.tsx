import { useId, type SVGProps } from 'react'

export interface ConstructionIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Road works at night: a warning lamp lights up on each post in turn, left, right, left, right, while the hazard
// stripes run through the board two places on.
const css = `
.la-construction .la-construction__fx-band, .la-construction .la-construction__fx-l, .la-construction .la-construction__fx-r { opacity: 0; }
.la-construction:hover .la-construction__stripes, .la-construction.la-on .la-construction__stripes { animation: la-construction-run-stripes 1.2s both; }
.la-construction:hover .la-construction__fx-band, .la-construction.la-on .la-construction__fx-band { animation: la-construction-band 1.2s both; }
.la-construction:hover .la-construction__fx-l, .la-construction.la-on .la-construction__fx-l { animation: la-construction-l 1.2s both; }
.la-construction:hover .la-construction__fx-r, .la-construction.la-on .la-construction__fx-r { animation: la-construction-r 1.2s both; }
@keyframes la-construction-run-stripes {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  4% { opacity:0; animation-timing-function: steps(1, end); }
  96%, 100% { opacity:1; }
}
@keyframes la-construction-band {
  0% { opacity:0; transform:none; animation-timing-function: steps(1, end); }
  4% { opacity:1; transform:none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  95.9% { opacity:1; transform:translate(12px); animation-timing-function: steps(1, end); }
  96% { opacity:0; transform:translate(12px); animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:translate(12px); }
}
@keyframes la-construction-l {
  0% { opacity:0; animation-timing-function: steps(1, end); }
  6% { opacity:1; animation-timing-function: steps(1, end); }
  27% { opacity:0; animation-timing-function: steps(1, end); }
  50% { opacity:1; animation-timing-function: steps(1, end); }
  71%, 100% { opacity:0; }
}
@keyframes la-construction-r {
  0% { opacity:0; animation-timing-function: steps(1, end); }
  28% { opacity:1; animation-timing-function: steps(1, end); }
  49% { opacity:0; animation-timing-function: steps(1, end); }
  72% { opacity:1; animation-timing-function: steps(1, end); }
  93%, 100% { opacity:0; }
}
@media (prefers-reduced-motion: reduce) { .la-construction .la-construction__stripes, .la-construction .la-construction__fx-band, .la-construction .la-construction__fx-l, .la-construction .la-construction__fx-r { animation: none !important; } }
`

export function ConstructionIcon({ size = 24, animate, className, ...props }: ConstructionIconProps) {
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
      className={`la-construction${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${uid}-board`}>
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
      <g clipPath={`url(#${uid}-board)`}>
        <path className="la-construction__fx-band" d="M-10 6l8 8M-4 6l8 8M2 6l8 8M8 6l8 8M14 6l8 8" />
      </g>
      <rect x="2" y="6" width="20" height="8" rx="1" />
      {/* the warning lamps and their glare */}
      <circle className="la-construction__fx-l" cx="7" cy="3.4" r="1.4" fill="currentColor" />
      <path className="la-construction__fx-l" d="M2.9 3H1.8M11.1 3h1.1" />
      <circle className="la-construction__fx-r" cx="17" cy="3.4" r="1.4" fill="currentColor" />
      <path className="la-construction__fx-r" d="M12.9 3h-1.1M21.1 3h1.1" />
    </svg>
  )
}

export default ConstructionIcon
