import { useId, type SVGProps } from 'react'

export interface ScrewIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Driven in: the thread winds round the shaft as the screw goes down into the wood, whose surface climbs up to the
// head, holds there tight, and then it is wound back out.
const css = `
.la-screw .la-screw__fx-thread, .la-screw .la-screw__fx-surface { opacity: 0; }
.la-screw .la-screw__fx-ink { opacity: 0; }
.la-screw:hover .la-screw__fx-ink, .la-screw.la-on .la-screw__fx-ink { opacity: 1; }
.la-screw:hover .la-screw__wood, .la-screw.la-on .la-screw__wood { animation: la-screw-wood 1.2s both; }
.la-screw:hover .la-screw__sink, .la-screw.la-on .la-screw__sink { animation: la-screw-sink 1.2s both; }
.la-screw:hover .la-screw__thread, .la-screw.la-on .la-screw__thread { animation: la-screw-thread 1.2s both; }
.la-screw:hover .la-screw__fx-thread, .la-screw.la-on .la-screw__fx-thread { animation: la-screw-fx-thread 1.2s both; }
.la-screw:hover .la-screw__wind, .la-screw.la-on .la-screw__wind { animation: la-screw-wind 1.2s both; }
.la-screw:hover .la-screw__fx-surface, .la-screw.la-on .la-screw__fx-surface { animation: la-screw-fx-surface 1.2s both; }
@keyframes la-screw-wood {
  0% { transform: none; animation-timing-function: ease-in-out; }
  50%, 62% { transform: translate(7.5px, -7.5px); animation-timing-function: ease-in-out; }
  98%, 100% { transform: none; }
}
@keyframes la-screw-sink {
  0% { transform: none; animation-timing-function: ease-in-out; }
  50%, 62% { transform: translate(-13.5px, 13.5px); animation-timing-function: ease-in-out; }
  98%, 100% { transform: none; }
}
@keyframes la-screw-thread {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 1; }
}
@keyframes la-screw-fx-thread {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; }
}
@keyframes la-screw-wind {
  0% { transform: none; animation-timing-function: ease-in-out; }
  50%, 62% { transform: translate(13.5px, -13.5px); animation-timing-function: ease-in-out; }
  98%, 100% { transform: none; }
}
@keyframes la-screw-fx-surface {
  0% { opacity: 0; stroke-dasharray: 0.01 2; animation-timing-function: steps(1, end); }
  5% { opacity: 1; stroke-dasharray: 0.03 2; animation-timing-function: ease-in-out; }
  50%, 62% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: ease-in-out; }
  93% { opacity: 1; stroke-dasharray: 0.03 2; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; stroke-dasharray: 0.01 2; }
}
@media (prefers-reduced-motion: reduce) { .la-screw .la-screw__wood, .la-screw .la-screw__sink, .la-screw .la-screw__thread, .la-screw .la-screw__fx-thread, .la-screw .la-screw__wind, .la-screw .la-screw__fx-surface { animation: none !important; } }
`

export function ScrewIcon({ size = 24, animate, className, ...props }: ScrewIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const woodId = `la-screw-wood-${uid}`
  const shaftId = `la-screw-shaft-${uid}`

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
      className={`la-screw${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={woodId}>
          <path d="M-40 -19 60 81V-60H-40z" />
        </clipPath>
        <clipPath id={shaftId}>
          <path d="M4.9 2.9 15.1 13.1V16L10 20.2 4.9 22.2z" />
        </clipPath>
      </defs>
      <g className="la-screw__wood">
        <g clipPath={`url(#${woodId})`}>
          <g className="la-screw__sink">
            <path d="M16.5 10.5 5.706 21.294A2.4 2.4 0 0 1 4.002 22H2.5a.5.5 0 0 1-.5-.5v-1.502a2.4 2.4 0 0 1 .706-1.704L13.5 7.5" />
            <path d="M20.819 11.575a6 6 0 0 0 .969-5.162.6.6 0 0 0-.981-.219l-.455.454a1.2 1.2 0 0 1-1.704 0l-1.296-1.296a1.2 1.2 0 0 1 0-1.704l.454-.453a.595.595 0 0 0-.219-.98 6 6 0 0 0-5.162.967 2 2 0 0 0-.222 3.019l5.596 5.597a2 2 0 0 0 3.02-.222" />
            <g className="la-screw__thread">
              <path d="M10 9v10" />
              <path d="M14 13v2" />
              <path d="M6 13v8" />
            </g>
            <g className="la-screw__fx-thread" clipPath={`url(#${shaftId})`}>
              <path className="la-screw__wind la-screw__fx-ink" d="M14 5v10M10 9v10M6 13v10M2 17v10M-2 21v10" />
            </g>
          </g>
        </g>
        <path className="la-screw__fx-surface" pathLength={1} d="M1.5 22.5l-7-7" />
        <path className="la-screw__fx-surface" pathLength={1} d="M1.5 22.5l7 7" />
      </g>
    </svg>
  )
}

export default ScrewIcon
