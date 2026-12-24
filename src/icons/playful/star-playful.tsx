import type { SVGProps } from 'react'

export interface StarPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A shooting star: the star dwindles away into the far corner of the sky, lighting up solid, then streaks down
// across the frame with three trails behind it; the trails burn out into it and it swells back into place as its
// light fades into its middle.
const css = `
.la-star-playful .la-star-playful__fly { transform-box: view-box; transform-origin: 12px 12px; }
.la-star-playful .la-star-playful__fx-lit { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-star-playful .la-star-playful__fx-trail { opacity: 0; }
.la-star-playful:hover .la-star-playful__fly, .la-star-playful.la-on .la-star-playful__fly { animation: la-star-playful-fly 1.15s both; }
.la-star-playful:hover .la-star-playful__fx-lit, .la-star-playful.la-on .la-star-playful__fx-lit { animation: la-star-playful-lit 1.15s both; }
.la-star-playful:hover .la-star-playful__fx-trail, .la-star-playful.la-on .la-star-playful__fx-trail { animation: la-star-playful-trail 1.15s both; }
@keyframes la-star-playful-fly {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 25% { transform: translate(5.6px, -5.6px) rotate(9deg) scale(.42); stroke-width: 4.4px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43%, 53% { transform: translate(-5px, 5px) rotate(9deg) scale(.42); stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-star-playful-lit {
  0% { transform: scale(0); animation-timing-function: ease-out; }
  14%, 74% { transform: none; animation-timing-function: ease-in; }
  91%, 100% { transform: scale(0); }
}
@keyframes la-star-playful-trail {
  0%, 38% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: .9; animation-timing-function: steps(1, end); }
  38.5% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: .8; animation-timing-function: ease-out; }
  46%, 52% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  62% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  62.5%, 100% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -.95; }
}
@media (prefers-reduced-motion: reduce) { .la-star-playful .la-star-playful__fly, .la-star-playful .la-star-playful__fx-lit, .la-star-playful .la-star-playful__fx-trail { animation: none !important; } }
`

export function StarPlayfulIcon({ size = 24, animate, className, ...props }: StarPlayfulIconProps) {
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
      className={`la-star-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-star-playful__fx-trail" pathLength={1} d="M20 4 11.5 12.5" />
      <path className="la-star-playful__fx-trail" pathLength={1} d="M13.8 5 8.2 10.6" />
      <path className="la-star-playful__fx-trail" pathLength={1} d="M19 10.2 13.4 15.8" />
      <g className="la-star-playful__fly">
        <path className="la-star-playful__fx-lit" fill="currentColor" stroke="none" d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
      </g>
    </svg>
  )
}

export default StarPlayfulIcon
