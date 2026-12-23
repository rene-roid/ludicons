import { type SVGProps, useId } from 'react'

export interface GemIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Will you? The stone is set on a ring: it draws in small, a gold band runs round under it, and there it is, an
// engagement ring, glittering on both sides; then it is a loose stone again.
const css = `
.la-gem .la-gem__gem { transform-box: view-box; transform-origin: 12px 3px; }
.la-gem .la-gem__fx-ring { opacity: 0; }
.la-gem .la-gem__fx-solid { opacity: 0; }
.la-gem .la-gem__fx-star-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-gem .la-gem__fx-star-2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-gem:hover .la-gem__gem, .la-gem.la-on .la-gem__gem { animation: la-gem-set 1.25s both; }
.la-gem:hover .la-gem__lines, .la-gem.la-on .la-gem__lines { animation: la-gem-lines 1.25s steps(1, end) both; }
.la-gem:hover .la-gem__fx-solid, .la-gem.la-on .la-gem__fx-solid { animation: la-gem-solid 1.25s steps(1, end) both; }
.la-gem:hover .la-gem__fx-ring, .la-gem.la-on .la-gem__fx-ring { animation: la-gem-ring 1.25s both; }
.la-gem:hover .la-gem__fx-star-1, .la-gem.la-on .la-gem__fx-star-1 { animation: la-gem-s1 1.25s both; }
.la-gem:hover .la-gem__fx-star-2, .la-gem.la-on .la-gem__fx-star-2 { animation: la-gem-s2 1.25s both; }
@keyframes la-gem-set {
  0% { transform: translateY(0) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.6% { transform: translateY(-1.6px) scale(.47); animation-timing-function: linear; }
  26.4% { transform: translateY(-1.6px) scale(.47); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.6% { transform: translateY(-.8px) scale(.47); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { transform: translateY(-1.6px) scale(.47); animation-timing-function: linear; }
  76.8% { transform: translateY(-1.6px) scale(.47); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.2% { transform: translateY(0) scale(1); animation-timing-function: linear; }
  100% { transform: translateY(0) scale(1); }
}
@keyframes la-gem-solid {
  0% { opacity: 0; }
  13.6% { opacity: 1; }
  80.8% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-gem-lines {
  0% { opacity: 1; }
  13.6% { opacity: 0; }
  80.8% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-gem-ring {
  0% { opacity: 0; stroke-dasharray: .02 1.6; animation-timing-function: steps(1, end); }
  12.8% { opacity: 1; stroke-dasharray: .02 1.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.8% { opacity: 1; stroke-dasharray: 1.05 1.6; animation-timing-function: linear; }
  70.4% { opacity: 1; stroke-dasharray: 1.05 1.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.6% { opacity: 1; stroke-dasharray: .02 1.6; animation-timing-function: steps(1, end); }
  81.68% { opacity: 0; stroke-dasharray: .02 1.6; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: .02 1.6; }
}
@keyframes la-gem-s1 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  34.4% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  50.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.6% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  57.68% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-gem-s2 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  47.2% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { opacity: 1; transform: none; animation-timing-function: linear; }
  63.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.4% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  70.48% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-gem .la-gem__gem, .la-gem .la-gem__lines, .la-gem .la-gem__fx-solid, .la-gem .la-gem__fx-ring, .la-gem .la-gem__fx-star-1, .la-gem .la-gem__fx-star-2 { animation: none !important; } }
`

export function GemIcon({ size = 24, animate, className, ...props }: GemIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-gem-cut-${uid}`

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
      className={`la-gem${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="-12" y="-14" width="48" height="50">
          <rect x="-12" y="-14" width="48" height="50" fill="white" stroke="none" />
          <path stroke="black" strokeWidth={2.2} d="M2 9.4h20M8.2 9.4 12 21M15.8 9.4 12 21" />
        </mask>
      </defs>
      <path className="la-gem__fx-ring" pathLength={1} d="M12 11.6a5.4 5.4 0 0 1 0 10.8a5.4 5.4 0 0 1 0-10.8" />
      <g className="la-gem__gem">
        <g className="la-gem__lines">
          <path d="M10.5 3 8 9l4 13 4-13-2.5-6" />
          <path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" />
          <path d="M2 9h20" />
        </g>
        <g mask={`url(#${cutId})`}>
          <path className="la-gem__fx-solid" fill="currentColor" d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" />
        </g>
      </g>
      <path className="la-gem__fx-star-1" fill="currentColor" stroke="none" d="M20 1.2Q20.7 3.7 23.2 4.4Q20.7 5.1 20 7.6Q19.3 5.1 16.8 4.4Q19.3 3.7 20 1.2z" />
      <path className="la-gem__fx-star-2" fill="currentColor" stroke="none" d="M4 2.4Q4.7 4.9 7.2 5.6Q4.7 6.3 4 8.8Q3.3 6.3 0.8 5.6Q3.3 4.9 4 2.4z" />
    </svg>
  )
}

export default GemIcon
