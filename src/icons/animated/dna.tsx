import { type SVGProps, useId } from 'react'

export interface DnaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The double helix turns about its own axis: the strands and rungs screw their way up through one
// whole twist and come to rest just as they were. A turning helix looks the same as one that slides along its axis, so it is
// three lengths of it moving behind a clip that is cut square to the axis.
const css = `
.la-dna .la-dna__fx-helix { opacity: 0; }
.la-dna:hover .la-dna__strands, .la-dna.la-on .la-dna__strands { animation: la-dna-strands 0.9s both; }
.la-dna:hover .la-dna__fx-helix, .la-dna.la-on .la-dna__fx-helix { animation: la-dna-helix 0.9s both; }
@keyframes la-dna-strands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.556% { opacity: 0; animation-timing-function: steps(1, end); }
  97.778%, 100% { opacity: 1; }
}
@keyframes la-dna-helix {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.556% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  97.222% { opacity: 1; transform: translate(13px, -13px); animation-timing-function: steps(1, end); }
  97.778%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-dna .la-dna__strands, .la-dna .la-dna__fx-helix { animation: none !important; } }
`

export function DnaIcon({ size = 24, animate, className, ...props }: DnaIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const endsId = `la-dna-ends-${uid}`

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
      className={`la-dna${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={endsId}>
          <path d="M12-1.5 25.5 12 12 25.5-1.5 12z" />
        </clipPath>
      </defs>
      <g className="la-dna__strands">
        <path d="m10 16 1.5 1.5" />
        <path d="m14 8-1.5-1.5" />
        <path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993" />
        <path d="m16.5 10.5 1 1" />
        <path d="m17 6-2.891-2.891" />
        <path d="M2 15c6.667-6 13.333 0 20-6" />
        <path d="m20 9 .891.891" />
        <path d="M3.109 14.109 4 15" />
        <path d="m6.5 12.5 1 1" />
        <path d="m7 18 2.891 2.891" />
        <path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
      </g>
      <g clipPath={`url(#${endsId})`}>
        <g className="la-dna__fx-helix">
          <path className="la-dna__fx-helix-p" d="m10 16 1.5 1.5m2.5-9.5-1.5-1.5M15 2c-1.798 1.998-2.518 3.995-2.807 5.993M16.5 10.5l1 1M17 6l-2.891-2.891M2 15c6.667-6 13.333 0 20-6M20 9l.891.891M3.109 14.109 4 15M6.5 12.5l1 1M7 18l2.891 2.891M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
          <path className="la-dna__fx-helix-p" transform="translate(-13 13)" d="m10 16 1.5 1.5m2.5-9.5-1.5-1.5M15 2c-1.798 1.998-2.518 3.995-2.807 5.993M16.5 10.5l1 1M17 6l-2.891-2.891M2 15c6.667-6 13.333 0 20-6M20 9l.891.891M3.109 14.109 4 15M6.5 12.5l1 1M7 18l2.891 2.891M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
          <path className="la-dna__fx-helix-p" transform="translate(13 -13)" d="m10 16 1.5 1.5m2.5-9.5-1.5-1.5M15 2c-1.798 1.998-2.518 3.995-2.807 5.993M16.5 10.5l1 1M17 6l-2.891-2.891M2 15c6.667-6 13.333 0 20-6M20 9l.891.891M3.109 14.109 4 15M6.5 12.5l1 1M7 18l2.891 2.891M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
        </g>
      </g>
    </svg>
  )
}

export default DnaIcon
