import { useId, type SVGProps } from 'react'

export interface StarHalfIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Half a star given: the star tips back and as it springs up the light runs in from its left point and stops dead
// at the middle, while the empty other half is traced out beside it; the half rating holds, then both let go.
const css = `
.la-star-half .la-star-half__star { transform-box: view-box; transform-origin: 12px 12px; }
.la-star-half .la-star-half__fx-lit { opacity: 0; }
.la-star-half .la-star-half__fx-rest { opacity: 0; }
.la-star-half:hover .la-star-half__star, .la-star-half.la-on .la-star-half__star { animation: la-star-half-star 1.15s both; }
.la-star-half:hover .la-star-half__fx-lit, .la-star-half.la-on .la-star-half__fx-lit { animation: la-star-half-lit 1.15s both; }
.la-star-half:hover .la-star-half__reveal, .la-star-half.la-on .la-star-half__reveal { animation: la-star-half-reveal 1.15s both; }
.la-star-half:hover .la-star-half__fx-rest, .la-star-half.la-on .la-star-half__fx-rest { animation: la-star-half-rest 1.15s both; }
@keyframes la-star-half-star {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 21% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-star-half-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@keyframes la-star-half-reveal {
  0%, 21% { transform: translateX(-12px); animation-timing-function: cubic-bezier(.3, .4, .4, 1); }
  42%, 68% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  90% { transform: translateX(-12px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-star-half-rest {
  0%, 37% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  37.5% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -0.94; animation-timing-function: cubic-bezier(.3, .2, .3, 1); }
  54%, 66% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  84% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -0.94; animation-timing-function: steps(1, end); }
  84.5%, 100% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -0.97; }
}
@media (prefers-reduced-motion: reduce) { .la-star-half .la-star-half__star, .la-star-half .la-star-half__fx-lit, .la-star-half .la-star-half__reveal, .la-star-half .la-star-half__fx-rest { animation: none !important; } }
`

export function StarHalfIcon({ size = 24, animate, className, ...props }: StarHalfIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `la-star-half-mask-${uid}`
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
      className={`la-star-half${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect className="la-star-half__reveal" x="-4" y="-4" width="17" height="32" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g transform="matrix(-1 0 0 1 24 0)">
        <path className="la-star-half__fx-rest" pathLength={1} d="M12 18.338a2.1 2.1 0 0 0-.987.244L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679A.53.53 0 0 1 12 2" />
      </g>
      <g mask={`url(#${maskId})`}>
        <g className="la-star-half__star">
          <path className="la-star-half__fx-lit" fill="currentColor" d="M12 18.338a2.1 2.1 0 0 0-.987.244L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679A.53.53 0 0 1 12 2z" />
        </g>
      </g>
      <g className="la-star-half__star">
        <path d="M12 18.338a2.1 2.1 0 0 0-.987.244L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679A.53.53 0 0 1 12 2" />
      </g>
    </svg>
  )
}

export default StarHalfIcon
