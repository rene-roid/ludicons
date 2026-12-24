import { useId, type SVGProps } from 'react'

export interface ProportionsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One photo, every format: the picture is cropped to a square, then opened out to 4:3 and to the full wide screen, and each new
// format uncovers more of the view: a mountain, its little brother, and the sun; then it is put away into its corner.
const css = `
.la-proportions .la-proportions__fx-photo { opacity: 0; }
.la-proportions:hover .la-proportions__fx-photo, .la-proportions.la-on .la-proportions__fx-photo { animation: la-proportions-photo 1.2s steps(1, end) both, la-proportions-crop 1.2s both; }
.la-proportions:hover .la-proportions__square, .la-proportions.la-on .la-proportions__square { animation: la-proportions-square 1.2s steps(1, end) both; }
.la-proportions:hover .la-proportions__classic, .la-proportions.la-on .la-proportions__classic { animation: la-proportions-classic 1.2s steps(1, end) both; }
@keyframes la-proportions-photo {
  0% { opacity: 0; }
  1.67% { opacity: 1; }
  95.83%, 100% { opacity: 0; }
}
@keyframes la-proportions-crop {
  0%, 1.67% { clip-path: inset(18px 22px 0 0 round 3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.67%, 27.5% { clip-path: inset(5px 10px 0 0 round 3px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  35.83%, 50% { clip-path: inset(5px 5px 0 0 round 3px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  60%, 82.5% { clip-path: inset(0 0 0 0 round 3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.83%, 100% { clip-path: inset(18px 22px 0 0 round 3px); }
}
@keyframes la-proportions-square {
  0% { opacity: 1; }
  27.5% { opacity: 0; }
  82.5%, 100% { opacity: 1; }
}
@keyframes la-proportions-classic {
  0% { opacity: 1; }
  50% { opacity: 0; }
  82.5%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-proportions .la-proportions__fx-photo, .la-proportions .la-proportions__square, .la-proportions .la-proportions__classic { animation: none !important; } }
`

export function ProportionsIcon({ size = 24, animate, className, ...props }: ProportionsIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const viewId = `la-proportions-view-${uid}`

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
      className={`la-proportions${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={viewId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path fill="black" stroke="black" strokeWidth={.8} d="M3.9 18.6v-1.3L7.3 12.6l4.2 4.7 2.6-2.3 2.7 2.5 1.2-.8 2.1 1.9z" />
          <circle cx="17.7" cy="8.9" r="2.2" fill="black" stroke="none" />
        </mask>
      </defs>
      <path className="la-proportions__square" d="M12 9v11" />
      <path className="la-proportions__classic" d="M2 9h13a2 2 0 0 1 2 2v9" />
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <g mask={`url(#${viewId})`}>
        <rect className="la-proportions__fx-photo" x="1" y="3" width="22" height="18" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default ProportionsIcon
