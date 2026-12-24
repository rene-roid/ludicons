import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BlendIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two colours mixing: where the circles overlap the colour turns solid, and as they glide further into each other it
// grows; then they part again and the mix clears from the middle out.
const css = `
.la-blend .la-blend__fx-mix { opacity: 0; }
.la-blend .la-blend__fx-hole { transform: scale(0); }
.la-blend .la-blend__fx-mix, .la-blend .la-blend__fx-hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-blend:hover .la-blend__a, .la-blend.la-on .la-blend__a { animation: la-blend-a 1.1s both; }
.la-blend:hover .la-blend__b, .la-blend.la-on .la-blend__b { animation: la-blend-b 1.1s both; }
.la-blend:hover .la-blend__fx-mix, .la-blend.la-on .la-blend__fx-mix { animation: la-blend-mix 1.1s both; }
.la-blend:hover .la-blend__fx-hole, .la-blend.la-on .la-blend__fx-hole { animation: la-blend-hole 1.1s both; }
@keyframes la-blend-a {
  0%, 5.45% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36.36%, 50.91% { transform: translate(-1.5px, 1.5px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  93.64%, 100% { transform: none; }
}
@keyframes la-blend-b {
  0%, 5.45% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36.36%, 50.91% { transform: translate(1.5px, -1.5px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  93.64%, 100% { transform: none; }
}
@keyframes la-blend-mix {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  0.91% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.36%, 94.55% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; transform: none; }
}
@keyframes la-blend-hole {
  0%, 67.27% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  93.64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-blend .la-blend__a, .la-blend .la-blend__b, .la-blend .la-blend__fx-mix, .la-blend .la-blend__fx-hole { animation: none !important; } }
`

export function BlendIcon({ size = 24, animate, className, ...props }: BlendIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const otherId = `la-blend-other-${uid}`
  const clearId = `la-blend-clear-${uid}`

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
        <mask id={clearId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-blend__fx-hole">
            <g clipPath={`url(#${otherId})`}>
              <circle className="la-blend__a" cx="15" cy="9" r="7" fill="#000" stroke="none" />
            </g>
          </g>
        </mask>
      </defs>
      <circle className="la-blend__a" cx="15" cy="9" r="7" />
      <circle className="la-blend__b" cx="9" cy="15" r="7" />
      <g mask={`url(#${clearId})`}>
        <g className="la-blend__fx-mix">
          <g clipPath={`url(#${otherId})`}>
            <circle className="la-blend__fx-mix-a la-blend__a" cx="15" cy="9" r="7" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BlendIcon
