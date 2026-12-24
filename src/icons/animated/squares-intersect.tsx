import { useId, type SVGProps } from 'react'

export interface SquaresIntersectIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Intersected: the dashes of the two squares join up and both ink in, one after the other, into one solid shape; then
// everything they don't share is let go: the ink draws in to the box they have in common, solid, and the rest falls
// back to dashes. The box holds and is wiped back to its outline.
// The ink rects and the masks are helpers; the ink grows from each square's outer corner and is wiped off diagonally.
// Each gap is an `__fx` line that starts hidden inside the end of its dash.
const css = `
.la-squares-intersect .la-squares-intersect__fx-ink-a { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-squares-intersect .la-squares-intersect__fx-ink-b { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-squares-intersect .la-squares-intersect__fx-gap { opacity: 0; }
.la-squares-intersect:hover .la-squares-intersect__fx-ink-a, .la-squares-intersect.la-on .la-squares-intersect__fx-ink-a { animation: la-squares-intersect-ink-a 1.2s both; }
.la-squares-intersect:hover .la-squares-intersect__fx-ink-b, .la-squares-intersect.la-on .la-squares-intersect__fx-ink-b { animation: la-squares-intersect-ink-b 1.2s both; }
.la-squares-intersect:hover .la-squares-intersect__fx-gap, .la-squares-intersect.la-on .la-squares-intersect__fx-gap { animation: la-squares-intersect-join 1.2s both; }
.la-squares-intersect:hover .la-squares-intersect__wipe, .la-squares-intersect.la-on .la-squares-intersect__wipe { animation: la-squares-intersect-wipe 1.2s both; }
@keyframes la-squares-intersect-ink-a {
  0% { opacity: 0; transform: translate(2px, 2px) scale(0); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: translate(2px, 2px) scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  17%, 36% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  52%, 95% { opacity: 1; transform: translate(6.857px, 6.857px) scale(0.5714); animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; transform: translate(2px, 2px) scale(0); }
}
@keyframes la-squares-intersect-ink-b {
  0% { opacity: 0; transform: translate(22px, 22px) scale(0); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translate(22px, 22px) scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  28%, 36% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  52%, 95% { opacity: 1; transform: translate(3.429px, 3.429px) scale(0.5714); animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; transform: translate(22px, 22px) scale(0); }
}
@keyframes la-squares-intersect-join {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  1% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 36% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  52% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  53%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@keyframes la-squares-intersect-wipe {
  0%, 62% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  94%, 97% { transform: translate(24px, 24px); animation-timing-function: steps(1, end); }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-squares-intersect .la-squares-intersect__fx-ink-a, .la-squares-intersect .la-squares-intersect__fx-ink-b, .la-squares-intersect .la-squares-intersect__fx-gap, .la-squares-intersect .la-squares-intersect__wipe { animation: none !important; } }
`

export function SquaresIntersectIcon({ size = 24, animate, className, ...props }: SquaresIntersectIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const wipeId = `la-squares-intersect-wipe-${uid}`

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
      className={`la-squares-intersect${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={wipeId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-squares-intersect__wipe" d="M-30 30 30-30 90 30 30 90z" fill="white" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${wipeId})`}>
        <rect className="la-squares-intersect__fx-ink-a" x="2" y="2" width="14" height="14" rx="2" fill="currentColor" stroke="none" />
        <rect className="la-squares-intersect__fx-ink-b" x="8" y="8" width="14" height="14" rx="2" fill="currentColor" stroke="none" />
      </g>
      <path d="M10 22a2 2 0 0 1-2-2" />
      <path d="M14 2a2 2 0 0 1 2 2" />
      <path d="M16 22h-2" />
      <path d="M2 10V8" />
      <path d="M2 4a2 2 0 0 1 2-2" />
      <path d="M20 8a2 2 0 0 1 2 2" />
      <path d="M22 14v2" />
      <path d="M22 20a2 2 0 0 1-2 2" />
      <path d="M4 16a2 2 0 0 1-2-2" />
      <path d="M8 10a2 2 0 0 1 2-2h5a1 1 0 0 1 1 1v5a2 2 0 0 1-2 2H9a1 1 0 0 1-1-1z" />
      <path d="M8 2h2" />
      <g>
        <path className="la-squares-intersect__fx-gap" pathLength={1} d="M4 2h4" />
        <path className="la-squares-intersect__fx-gap" pathLength={1} d="M10 2h4" />
        <path className="la-squares-intersect__fx-gap" pathLength={1} d="M2 8V4" />
        <path className="la-squares-intersect__fx-gap" pathLength={1} d="M2 14v-4" />
        <path className="la-squares-intersect__fx-gap" pathLength={1} d="M4 16h5" />
        <path className="la-squares-intersect__fx-gap" pathLength={1} d="M16 4v5" />
        <path className="la-squares-intersect__fx-gap" pathLength={1} d="M20 8h-5" />
        <path className="la-squares-intersect__fx-gap" pathLength={1} d="M22 14v-4" />
        <path className="la-squares-intersect__fx-gap" pathLength={1} d="M22 20v-4" />
        <path className="la-squares-intersect__fx-gap" pathLength={1} d="M20 22h-4" />
        <path className="la-squares-intersect__fx-gap" pathLength={1} d="M14 22h-4" />
        <path className="la-squares-intersect__fx-gap" pathLength={1} d="M8 20v-5" />
      </g>
    </svg>
  )
}

export default SquaresIntersectIcon
