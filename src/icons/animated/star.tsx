import { useId, type SVGProps } from 'react'

export interface StarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Marked as a favourite: the star is pressed in tight, springs back filled with solid ink from its bottom
// points to its tip while five short rays burst out between its points, and the ink drains away again.
const css = `
.la-star .la-star__star { transform-box: view-box; transform-origin: 12px 12.6px; }
.la-star .la-star__fx-ink, .la-star .la-star__fx-ray { opacity: 0; }
.la-star:hover .la-star__star, .la-star.la-on .la-star__star { animation: la-star-press 1s both; }
.la-star:hover .la-star__fx-ink, .la-star.la-on .la-star__fx-ink { animation: la-star-ink 1s both; }
.la-star:hover .la-star__level, .la-star.la-on .la-star__level { animation: la-star-level 1s both; }
.la-star:hover .la-star__fx-ray, .la-star.la-on .la-star__fx-ray { animation: la-star-burst 1s both; }
@keyframes la-star-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 21% { transform: scale(.58); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 100% { transform: none; }
}
@keyframes la-star-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17% { opacity: 1; animation-timing-function: steps(1, end); }
  98.1%, 100% { opacity: 0; }
}
@keyframes la-star-level {
  0% { transform: translateY(22px); animation-timing-function: linear; }
  19% { transform: translateY(18px); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  40%, 66% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98% { transform: translateY(22px); animation-timing-function: steps(1, end); }
  99.9%, 100% { transform: none; }
}
@keyframes la-star-burst {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  23% { opacity: 1; stroke-dasharray: .3 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  52.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; }
}
@media (prefers-reduced-motion: reduce) { .la-star .la-star__star, .la-star .la-star__fx-ink, .la-star .la-star__level, .la-star .la-star__fx-ray { animation: none !important; } }
`

export function StarIcon({ size = 24, animate, className, ...props }: StarIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-star${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-star-full-${uid}`}>
          <path className="la-star__level" d="M0 1h24v24H0z" />
        </clipPath>
      </defs>
      <g className="la-star__star">
        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
        <g clipPath={`url(#la-star-full-${uid})`}>
          <path className="la-star__fx-ink" fill="currentColor" d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
        </g>
      </g>
      <path className="la-star__fx-ray" pathLength={1} d="M17.11 5.56L18.11 4.19" />
      <path className="la-star__fx-ray" pathLength={1} d="M20.27 15.29L21.89 15.81" />
      <path className="la-star__fx-ray" pathLength={1} d="M12 21.3L12 23" />
      <path className="la-star__fx-ray" pathLength={1} d="M3.73 15.29L2.11 15.81" />
      <path className="la-star__fx-ray" pathLength={1} d="M6.89 5.56L5.89 4.19" />
    </svg>
  )
}

export default StarIcon
