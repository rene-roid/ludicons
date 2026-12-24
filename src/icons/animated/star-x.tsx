import { useId, type SVGProps } from 'react'

export interface StarXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rejected: the star tips back and springs up shining as the X lifts off it, tilted; the X slams back down, knocks
// the star aside and drives the light out of it, away from where it hit, and the star eases upright.
const css = `
.la-star-x .la-star-x__star { transform-box: view-box; transform-origin: 12px 12px; }
.la-star-x .la-star-x__fx-lit { opacity: 0; }
.la-star-x .la-star-x__x { transform-box: view-box; transform-origin: 18px 18px; }
.la-star-x .la-star-x__cut { transform-box: view-box; transform-origin: 18px 18px; }
.la-star-x .la-star-x__reveal { transform-box: view-box; transform-origin: 12px 12px; }
.la-star-x:hover .la-star-x__star, .la-star-x.la-on .la-star-x__star { animation: la-star-x-star 1.05s both; }
.la-star-x:hover .la-star-x__x, .la-star-x.la-on .la-star-x__x { animation: la-star-x-x 1.05s both; }
.la-star-x:hover .la-star-x__cut, .la-star-x.la-on .la-star-x__cut { animation: la-star-x-cut 1.05s both; }
.la-star-x:hover .la-star-x__fx-lit, .la-star-x.la-on .la-star-x__fx-lit { animation: la-star-x-lit 1.05s both; }
.la-star-x:hover .la-star-x__reveal, .la-star-x.la-on .la-star-x__reveal { animation: la-star-x-reveal 1.05s both; }
@keyframes la-star-x-star {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13%, 16% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 51% { transform: none; animation-timing-function: cubic-bezier(.1, .8, .3, 1); }
  56%, 64% { transform: translate(-.8px, -.4px) rotate(-10deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-star-x-x {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 43% { transform: translate(-.4px, -3.6px) rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51%, 61% { transform: translate(.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-star-x-cut {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 43% { transform: translate(-.4px, -3.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51% { transform: translate(0px, 0px) scale(1); animation-timing-function: cubic-bezier(.35, 0, .55, 1); }
  74% { transform: translate(0px, 0px) scale(4.2); animation-timing-function: steps(1, end); }
  75%, 100% { transform: none; }
}
@keyframes la-star-x-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16% { opacity: 1; animation-timing-function: steps(1, end); }
  74%, 100% { opacity: 0; }
}
@keyframes la-star-x-reveal {
  0%, 16% { transform: scale(.4); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  34%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-star-x .la-star-x__star, .la-star-x .la-star-x__x, .la-star-x .la-star-x__cut, .la-star-x .la-star-x__fx-lit, .la-star-x .la-star-x__reveal { animation: none !important; } }
`

export function StarXIcon({ size = 24, animate, className, ...props }: StarXIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `la-star-x-mask-${uid}`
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
      className={`la-star-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <circle className="la-star-x__reveal" cx="12" cy="12" r="15" fill="#fff" stroke="none" />
          <circle cx="18" cy="18" r="5.2" fill="#000" stroke="none" />
          <g className="la-star-x__cut"><circle cx="18" cy="18" r="5.2" fill="#000" stroke="none" /></g>
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g className="la-star-x__star">
          <path className="la-star-x__fx-lit" fill="currentColor" d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
        </g>
      </g>
      <g className="la-star-x__star">
        <path d="m20.063 11.525 1.777-1.731a.53.53 0 0 0-.294-.905l-5.166-.755a2.1 2.1 0 0 1-1.595-1.16l-2.31-4.68a.53.53 0 0 0-.95.001L9.216 6.974a2.1 2.1 0 0 1-1.597 1.16l-5.165.755a.53.53 0 0 0-.294.906l3.736 3.637a2.1 2.1 0 0 1 .611 1.879l-.88 5.139a.53.53 0 0 0 .769.56l4.617-2.428a2.1 2.1 0 0 1 .987-.243 2 2 0 0 1 .132.004" />
      </g>
      <g className="la-star-x__x">
        <path d="m15.5 15.5 5 5" />
        <path d="m20.5 15.5-5 5" />
      </g>
    </svg>
  )
}

export default StarXIcon
