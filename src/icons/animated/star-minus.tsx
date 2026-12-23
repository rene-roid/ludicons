import { useId, type SVGProps } from 'react'

export interface StarMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Removed from favourites: the star tips back and springs up shining while the minus draws in its reach; the minus
// jabs into the star, knocks it back, and its light runs out from the top down until it is hollow again.
const css = `
.la-star-minus .la-star-minus__star { transform-box: view-box; transform-origin: 12px 12px; }
.la-star-minus .la-star-minus__fx-lit { opacity: 0; }
.la-star-minus .la-star-minus__reveal {  }
.la-star-minus:hover .la-star-minus__star, .la-star-minus.la-on .la-star-minus__star { animation: la-star-minus-star 1.1s both; }
.la-star-minus:hover .la-star-minus__minus, .la-star-minus.la-on .la-star-minus__minus { animation: la-star-minus-minus 1.1s both; }
.la-star-minus:hover .la-star-minus__fx-lit, .la-star-minus.la-on .la-star-minus__fx-lit { animation: la-star-minus-lit 1.1s both; }
.la-star-minus:hover .la-star-minus__reveal, .la-star-minus.la-on .la-star-minus__reveal { animation: la-star-minus-reveal 1.1s both; }
@keyframes la-star-minus-star {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13%, 16% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 47% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51%, 57% { transform: translateX(-.8px) rotate(-9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-star-minus-minus {
  0%, 14% { transform: none; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 43% { transform: translateX(.6px); stroke-dasharray: 1.05 2.2; stroke-dashoffset: -.55; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49%, 57% { transform: translateX(-1px); stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74%, 100% { transform: none; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@keyframes la-star-minus-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16% { opacity: 1; animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; }
}
@keyframes la-star-minus-reveal {
  0%, 16% { transform: translateY(22px); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  32%, 50% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  82% { transform: translateY(22px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-star-minus .la-star-minus__star, .la-star-minus .la-star-minus__minus, .la-star-minus .la-star-minus__fx-lit, .la-star-minus .la-star-minus__reveal { animation: none !important; } }
`

export function StarMinusIcon({ size = 24, animate, className, ...props }: StarMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `la-star-minus-mask-${uid}`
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
      className={`la-star-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect className="la-star-minus__reveal" x="-4" y="0" width="32" height="28" fill="#fff" stroke="none" />
          <circle cx="18" cy="18" r="5.2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g className="la-star-minus__star">
          <path className="la-star-minus__fx-lit" fill="currentColor" d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
        </g>
      </g>
      <g className="la-star-minus__star">
        <path d="M17.688 14a2.1 2.1 0 0 1 .416-.568l3.736-3.638a.53.53 0 0 0-.294-.905l-5.166-.755a2.1 2.1 0 0 1-1.595-1.16l-2.31-4.68a.53.53 0 0 0-.95.001L9.216 6.974a2.1 2.1 0 0 1-1.597 1.16l-5.165.755a.53.53 0 0 0-.294.906l3.736 3.637a2.1 2.1 0 0 1 .611 1.879l-.88 5.139a.53.53 0 0 0 .769.56l4.617-2.428.027-.014" />
      </g>
      <path className="la-star-minus__minus" pathLength={1} d="M15 18h6" />
    </svg>
  )
}

export default StarMinusIcon
