import { type SVGProps, useId } from 'react'

export interface DnaOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off: the slash pulls out, the double helix is whole again and turns about its own axis like dna; then the slash
// strikes right through it, stops it dead and leaves it cut in two.
const css = `
.la-dna-off .la-dna-off__fx-helix { opacity: 0; }
.la-dna-off:hover .la-dna-off__strands, .la-dna-off.la-on .la-dna-off__strands { animation: la-dna-off-strands 1s both; }
.la-dna-off:hover .la-dna-off__fx-helix, .la-dna-off.la-on .la-dna-off__fx-helix { animation: la-dna-off-helix 1s both; }
.la-dna-off:hover .la-dna-off__slash, .la-dna-off.la-on .la-dna-off__slash { animation: la-dna-off-slash 1s both; }
@keyframes la-dna-off-strands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  11% { opacity: 0; animation-timing-function: steps(1, end); }
  70% { opacity: 1; transform: translate(-1.2px, 1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dna-off-helix {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  69.5% { opacity: 1; transform: translate(13px, -13px); animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 0; transform: none; }
}
@keyframes la-dna-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  18.5% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  62% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-dna-off .la-dna-off__strands, .la-dna-off .la-dna-off__fx-helix, .la-dna-off .la-dna-off__slash { animation: none !important; } }
`

export function DnaOffIcon({ size = 24, animate, className, ...props }: DnaOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const endsId = `la-dna-off-ends-${uid}`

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
      className={`la-dna-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={endsId}>
          <path d="M12-1.5 25.5 12 12 25.5-1.5 12z" />
        </clipPath>
      </defs>
      <g className="la-dna-off__strands">
        <path d="M15 2c-1.35 1.5-2.092 3-2.5 4.5L14 8" />
        <path d="m17 6-2.891-2.891" />
        <path d="M2 15c3.333-3 6.667-3 10-3" />
        <path d="m20 9 .891.891" />
        <path d="M22 9c-1.5 1.35-3 2.092-4.5 2.5l-1-1" />
        <path d="M3.109 14.109 4 15" />
        <path d="m6.5 12.5 1 1" />
        <path d="m7 18 2.891 2.891" />
        <path d="M9 22c1.35-1.5 2.092-3 2.5-4.5L10 16" />
      </g>
      <g clipPath={`url(#${endsId})`}>
        <g className="la-dna-off__fx-helix">
          <path className="la-dna-off__fx-helix-p" d="m10 16 1.5 1.5m2.5-9.5-1.5-1.5M15 2c-1.798 1.998-2.518 3.995-2.807 5.993M16.5 10.5l1 1M17 6l-2.891-2.891M2 15c6.667-6 13.333 0 20-6M20 9l.891.891M3.109 14.109 4 15M6.5 12.5l1 1M7 18l2.891 2.891M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
          <path className="la-dna-off__fx-helix-p" transform="translate(-13 13)" d="m10 16 1.5 1.5m2.5-9.5-1.5-1.5M15 2c-1.798 1.998-2.518 3.995-2.807 5.993M16.5 10.5l1 1M17 6l-2.891-2.891M2 15c6.667-6 13.333 0 20-6M20 9l.891.891M3.109 14.109 4 15M6.5 12.5l1 1M7 18l2.891 2.891M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
          <path className="la-dna-off__fx-helix-p" transform="translate(13 -13)" d="m10 16 1.5 1.5m2.5-9.5-1.5-1.5M15 2c-1.798 1.998-2.518 3.995-2.807 5.993M16.5 10.5l1 1M17 6l-2.891-2.891M2 15c6.667-6 13.333 0 20-6M20 9l.891.891M3.109 14.109 4 15M6.5 12.5l1 1M7 18l2.891 2.891M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
        </g>
      </g>
      <path className="la-dna-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default DnaOffIcon
