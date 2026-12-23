import { useId, type SVGProps } from 'react'

export interface StarPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added to favourites: the plus is lifted off as the star leans away, then dropped back in with weight; the star
// is filled up with light from its bottom points to its top, holds, and the light sinks out again.
const css = `
.la-star-plus .la-star-plus__star { transform-box: view-box; transform-origin: 12px 12px; }
.la-star-plus .la-star-plus__fx-lit { opacity: 0; }
.la-star-plus .la-star-plus__plus { transform-box: view-box; transform-origin: 18px 18px; }
.la-star-plus .la-star-plus__reveal {  }
.la-star-plus:hover .la-star-plus__star, .la-star-plus.la-on .la-star-plus__star { animation: la-star-plus-star 1.1s both; }
.la-star-plus:hover .la-star-plus__plus, .la-star-plus.la-on .la-star-plus__plus { animation: la-star-plus-plus 1.1s both; }
.la-star-plus:hover .la-star-plus__fx-lit, .la-star-plus.la-on .la-star-plus__fx-lit { animation: la-star-plus-lit 1.1s both; }
.la-star-plus:hover .la-star-plus__reveal, .la-star-plus.la-on .la-star-plus__reveal { animation: la-star-plus-reveal 1.1s both; }
@keyframes la-star-plus-star {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 27% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-star-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 21% { transform: translate(.8px, -2.4px) rotate(20deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29%, 33% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-star-plus-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  28% { opacity: 1; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; }
}
@keyframes la-star-plus-reveal {
  0%, 28% { transform: translateY(22px); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  50%, 66% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  88% { transform: translateY(22px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-star-plus .la-star-plus__star, .la-star-plus .la-star-plus__plus, .la-star-plus .la-star-plus__fx-lit, .la-star-plus .la-star-plus__reveal { animation: none !important; } }
`

export function StarPlusIcon({ size = 24, animate, className, ...props }: StarPlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `la-star-plus-mask-${uid}`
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
      className={`la-star-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect className="la-star-plus__reveal" x="-4" y="0" width="32" height="28" fill="#fff" stroke="none" />
          <circle cx="18" cy="18" r="5.2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g className="la-star-plus__star">
          <path className="la-star-plus__fx-lit" fill="currentColor" d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
        </g>
      </g>
      <g className="la-star-plus__star">
        <path d="M11.013 18.582 6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904L20 11.5" />
      </g>
      <g className="la-star-plus__plus">
        <path d="M15 18h6" />
        <path d="M18 15v6" />
      </g>
    </svg>
  )
}

export default StarPlusIcon
