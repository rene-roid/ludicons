import { type SVGProps, useId } from 'react'

export interface BlendIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two colours mixing: where the circles overlap the colour turns solid, and as they glide into each other it grows
// until they are one full disc; then they part again and the mix thins out.
const css = `
.la-blend .la-blend__fx-mix { opacity: 0; }
.la-blend .la-blend__fx-mix { transform-box: view-box; transform-origin: 12px 12px; }
.la-blend:hover .la-blend__a, .la-blend.la-on .la-blend__a { animation: la-blend-a 1.15s both; }
.la-blend:hover .la-blend__b, .la-blend.la-on .la-blend__b { animation: la-blend-b 1.15s both; }
.la-blend:hover .la-blend__fx-mix, .la-blend.la-on .la-blend__fx-mix { animation: la-blend-mix 1.15s both; }
@keyframes la-blend-a {
  0%, 7.83% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36.52%, 53.91% { transform: translate(-3px, 3px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86.96%, 100% { transform: none; }
}
@keyframes la-blend-b {
  0%, 7.83% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36.52%, 53.91% { transform: translate(3px, -3px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86.96%, 100% { transform: none; }
}
@keyframes la-blend-mix {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  1.74% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.91%, 83.48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.65% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  96.09%, 100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-blend .la-blend__a, .la-blend .la-blend__b, .la-blend .la-blend__fx-mix { animation: none !important; } }
`

export function BlendIcon({ size = 24, animate, className, ...props }: BlendIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const otherId = `la-blend-other-${uid}`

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
      className={`la-blend${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={otherId}>
          <circle className="la-blend__b" cx="9" cy="15" r="7" />
        </clipPath>
      </defs>
      <circle className="la-blend__a" cx="15" cy="9" r="7" />
      <circle className="la-blend__b" cx="9" cy="15" r="7" />
      <g className="la-blend__fx-mix">
        <g clipPath={`url(#${otherId})`}>
          <circle className="la-blend__fx-mix-a la-blend__a" cx="15" cy="9" r="7" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default BlendIcon
