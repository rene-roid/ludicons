import { type SVGProps, useId } from 'react'

export interface CrownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Premium: the crown turns solid point by point, the ink shooting up into the left one, the middle one and the
// right one, a glint flashes on either side of the top, and the ink sinks away.
const css = `
.la-crown .la-crown__fx-ink, .la-crown .la-crown__fx-star-a, .la-crown .la-crown__fx-star-b { opacity: 0; }
.la-crown .la-crown__fx-star-a, .la-crown .la-crown__fx-star-b { transform-box: fill-box; transform-origin: center; }
.la-crown:hover .la-crown__fx-ink, .la-crown.la-on .la-crown__fx-ink { animation: la-crown-ink 1s both; }
.la-crown:hover .la-crown__fx-ink-l, .la-crown.la-on .la-crown__fx-ink-l { animation: la-crown-l 1s both; }
.la-crown:hover .la-crown__fx-ink-m, .la-crown.la-on .la-crown__fx-ink-m { animation: la-crown-m 1s both; }
.la-crown:hover .la-crown__fx-ink-r, .la-crown.la-on .la-crown__fx-ink-r { animation: la-crown-r 1s both; }
.la-crown:hover .la-crown__fx-star-a, .la-crown.la-on .la-crown__fx-star-a { animation: la-crown-a 1s both; }
.la-crown:hover .la-crown__fx-star-b, .la-crown.la-on .la-crown__fx-star-b { animation: la-crown-b 1s both; }
@keyframes la-crown-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@keyframes la-crown-l {
  0%, 3% { transform: translate(0px, 16px); animation-timing-function: cubic-bezier(.3, .2, .2, 1); }
  24%, 73% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: translate(0px, 16px); }
}
@keyframes la-crown-m {
  0%, 13% { transform: translate(0px, 16px); animation-timing-function: cubic-bezier(.3, .2, .2, 1); }
  34%, 73% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: translate(0px, 16px); }
}
@keyframes la-crown-r {
  0%, 23% { transform: translate(0px, 16px); animation-timing-function: cubic-bezier(.3, .2, .2, 1); }
  44%, 73% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: translate(0px, 16px); }
}
@keyframes la-crown-a {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  39% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  67.1%, 100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-crown-b {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  78.1%, 100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-crown .la-crown__fx-ink, .la-crown .la-crown__fx-ink-l, .la-crown .la-crown__fx-ink-m, .la-crown .la-crown__fx-ink-r, .la-crown .la-crown__fx-star-a, .la-crown .la-crown__fx-star-b { animation: none !important; } }
`

export function CrownIcon({ size = 24, animate, className, ...props }: CrownIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pointsId = `la-crown-points-${uid}`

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
      className={`la-crown${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={pointsId}>
          <path className="la-crown__fx-ink-l" d="M0 1h8.6v17H0z" />
          <path className="la-crown__fx-ink-m" d="M8.5 1h7v17h-7z" />
          <path className="la-crown__fx-ink-r" d="M15.4 1H24v17h-8.6z" />
        </clipPath>
      </defs>
      <g className="la-crown__fx-ink" clipPath={`url(#${pointsId})`}>
        <path className="la-crown__fx-ink-in" fill="currentColor" stroke="none" d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
      </g>
      <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
      <path d="M5 21h14" />
      <path className="la-crown__fx-star-a" fill="currentColor" stroke="none" d="M6.6 0.8q.45 2.45 2.9 2.9q-2.45 .45 -2.9 2.9q-.45 -2.45 -2.9 -2.9q2.45-.45 2.9 -2.9z" />
      <path className="la-crown__fx-star-b" fill="currentColor" stroke="none" d="M17.4 0.8q.45 2.45 2.9 2.9q-2.45 .45 -2.9 2.9q-.45 -2.45 -2.9 -2.9q2.45-.45 2.9 -2.9z" />
    </svg>
  )
}

export default CrownIcon
