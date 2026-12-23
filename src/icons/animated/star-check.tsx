import { useId, type SVGProps } from 'react'

export interface StarCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the star leans back while the tick winds in its long stroke; the tick flicks out, and light floods
// from it across the whole star as it springs upright. It shines solid, then the light drains back into the tick.
const css = `
.la-star-check .la-star-check__star { transform-box: view-box; transform-origin: 12px 12px; }
.la-star-check .la-star-check__fx-lit { opacity: 0; }
.la-star-check .la-star-check__reveal { transform-box: view-box; transform-origin: 18px 18px; }
.la-star-check:hover .la-star-check__star, .la-star-check.la-on .la-star-check__star { animation: la-star-check-star 1.1s both; }
.la-star-check:hover .la-star-check__check, .la-star-check.la-on .la-star-check__check { animation: la-star-check-check 1.1s both; }
.la-star-check:hover .la-star-check__fx-lit, .la-star-check.la-on .la-star-check__fx-lit { animation: la-star-check-lit 1.1s both; }
.la-star-check:hover .la-star-check__reveal, .la-star-check.la-on .la-star-check__reveal { animation: la-star-check-reveal 1.1s both; }
@keyframes la-star-check-star {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 25% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 100% { transform: none; }
}
@keyframes la-star-check-check {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 23% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@keyframes la-star-check-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  28% { opacity: 1; animation-timing-function: steps(1, end); }
  87%, 100% { opacity: 0; }
}
@keyframes la-star-check-reveal {
  0%, 28% { transform: scale(.2); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  48%, 66% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  87% { transform: scale(.2); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-star-check .la-star-check__star, .la-star-check .la-star-check__check, .la-star-check .la-star-check__fx-lit, .la-star-check .la-star-check__reveal { animation: none !important; } }
`

export function StarCheckIcon({ size = 24, animate, className, ...props }: StarCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `la-star-check-mask-${uid}`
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
      className={`la-star-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <circle className="la-star-check__reveal" cx="18" cy="18" r="25" fill="#fff" stroke="none" />
          <circle cx="18" cy="18" r="5.2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g className="la-star-check__star">
          <path className="la-star-check__fx-lit" fill="currentColor" d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
        </g>
      </g>
      <g className="la-star-check__star">
        <path d="m19.06 12.501 2.78-2.707a.53.53 0 0 0-.294-.905l-5.166-.755a2.1 2.1 0 0 1-1.595-1.16l-2.31-4.68a.53.53 0 0 0-.95.001L9.216 6.974a2.1 2.1 0 0 1-1.597 1.16l-5.165.755a.53.53 0 0 0-.294.906l3.736 3.637a2.1 2.1 0 0 1 .611 1.879l-.88 5.139a.53.53 0 0 0 .769.56l4.617-2.428.027-.014" />
      </g>
      <path className="la-star-check__check" pathLength={1} d="m15 18 2 2 4-4" />
    </svg>
  )
}

export default StarCheckIcon
