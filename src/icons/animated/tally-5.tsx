import { useId, type SVGProps } from 'react'

export interface Tally5IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Keeping score: the old marks are wiped away, then a pencil scratches fresh ones in one at a time, counting up to five, with
// the fifth struck through the other four. A mask keeps a gap between the pencil and the marks it crosses.
const css = `
.la-tally-5 { overflow: visible; }
.la-tally-5 .la-tally-5__fx-pencil { opacity: 0; }
.la-tally-5 .la-tally-5__fx-halo { opacity: 0; }
.la-tally-5:hover .la-tally-5__mark-1, .la-tally-5.la-on .la-tally-5__mark-1 { animation: la-tally-5-mark-1 1.2s both; }
.la-tally-5:hover .la-tally-5__mark-2, .la-tally-5.la-on .la-tally-5__mark-2 { animation: la-tally-5-mark-2 1.2s both; }
.la-tally-5:hover .la-tally-5__mark-3, .la-tally-5.la-on .la-tally-5__mark-3 { animation: la-tally-5-mark-3 1.2s both; }
.la-tally-5:hover .la-tally-5__mark-4, .la-tally-5.la-on .la-tally-5__mark-4 { animation: la-tally-5-mark-4 1.2s both; }
.la-tally-5:hover .la-tally-5__mark-5, .la-tally-5.la-on .la-tally-5__mark-5 { animation: la-tally-5-mark-5 1.2s both; }
.la-tally-5:hover .la-tally-5__fx-pencil, .la-tally-5.la-on .la-tally-5__fx-pencil { animation: la-tally-5-write 1.2s both; }
.la-tally-5:hover .la-tally-5__fx-halo, .la-tally-5.la-on .la-tally-5__fx-halo { animation: la-tally-5-halo 1.2s both; }
@keyframes la-tally-5-mark-1 {
  0%, 1.67% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  9.33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, start); }
  9.42%, 16.58% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  25%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tally-5-mark-2 {
  0%, 1.25% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  9.33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, start); }
  9.42%, 30.33% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  30.42% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  38.75%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tally-5-mark-3 {
  0%, 0.83% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  9.33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, start); }
  9.42%, 44.08% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  44.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  52.5%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tally-5-mark-4 {
  0%, 0.42% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  9.33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, start); }
  9.42%, 57.83% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  57.92% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  66.25%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tally-5-mark-5 {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  9.33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, start); }
  9.42%, 73.67% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  73.75% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.58%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-tally-5-write {
  0%, 9.83% { opacity: 0; transform: translate(8px, 8px); animation-timing-function: steps(1, start); }
  10% { opacity: 1; transform: translate(8px, 8px); animation-timing-function: ease-out; }
  16.67% { opacity: 1; transform: translate(4px, 4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  25% { opacity: 1; transform: translate(4px, 20px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  30.42% { opacity: 1; transform: translate(9px, 4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  38.75% { opacity: 1; transform: translate(9px, 20px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  44.17% { opacity: 1; transform: translate(14px, 4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  52.5% { opacity: 1; transform: translate(14px, 20px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  57.92% { opacity: 1; transform: translate(19px, 4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  66.25% { opacity: 1; transform: translate(19px, 20px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  73.75% { opacity: 1; transform: translate(22px, 6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.58% { opacity: 1; transform: translate(2px, 18px); animation-timing-function: ease-out; }
  89.58% { opacity: 1; transform: translate(0.5px, 19px); animation-timing-function: steps(1, start); }
  90.08%, 100% { opacity: 0; transform: translate(0.5px, 19px); }
}
@keyframes la-tally-5-halo {
  0%, 73.25% { opacity: 0; transform: translate(22px, 6px); animation-timing-function: steps(1, start); }
  73.75% { opacity: 1; transform: translate(22px, 6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.58% { opacity: 1; transform: translate(2px, 18px); animation-timing-function: ease-out; }
  89.58% { opacity: 1; transform: translate(0.5px, 19px); animation-timing-function: steps(1, start); }
  90.08%, 100% { opacity: 0; transform: translate(0.5px, 19px); }
}
@media (prefers-reduced-motion: reduce) { .la-tally-5 .la-tally-5__mark-1, .la-tally-5 .la-tally-5__mark-2, .la-tally-5 .la-tally-5__mark-3, .la-tally-5 .la-tally-5__mark-4, .la-tally-5 .la-tally-5__mark-5, .la-tally-5 .la-tally-5__fx-pencil, .la-tally-5 .la-tally-5__fx-halo { animation: none !important; } }
`

export function Tally5Icon({ size = 24, animate, className, ...props }: Tally5IconProps) {
  const mask = `la-tally-5-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-tally-5${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="-8" y="-8" width="40" height="40">
          <rect x="-8" y="-8" width="40" height="40" fill="#fff" />
          <path className="la-tally-5__fx-halo" fill="#000" stroke="#000" strokeWidth={3.6} d="M0.14 -0.14 L2.9 -0.92 L0.92 -2.9 Z M4.24 -2.12 L7.42 -5.3 L5.3 -7.42 L2.12 -4.24 Z" />
        </mask>
      </defs>
      <g mask={`url(#${mask})`}>
        <path className="la-tally-5__mark-1" pathLength={1} d="M4 4v16" />
        <path className="la-tally-5__mark-2" pathLength={1} d="M9 4v16" />
        <path className="la-tally-5__mark-3" pathLength={1} d="M14 4v16" />
        <path className="la-tally-5__mark-4" pathLength={1} d="M19 4v16" />
      </g>
      <path className="la-tally-5__mark-5" pathLength={1} d="M22 6 2 18" />
      <path className="la-tally-5__fx-pencil" fill="currentColor" strokeWidth={1} d="M0.14 -0.14 L2.9 -0.92 L0.92 -2.9 Z M4.24 -2.12 L7.42 -5.3 L5.3 -7.42 L2.12 -4.24 Z" />
    </svg>
  )
}

export default Tally5Icon
