import type { SVGProps } from 'react'

export interface LensConcaveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Starlight: three rays of light run into the lens side by side, light it up solid and come out bent apart, further
// and further, until each one lands in a corner of its own and lights up a star there; then the light is gone and
// they go out.
const css = `
.la-lens-concave { overflow: visible; }
.la-lens-concave .la-lens-concave__fx-in, .la-lens-concave .la-lens-concave__fx-out, .la-lens-concave .la-lens-concave__fx-solid { opacity: 0; }
.la-lens-concave .la-lens-concave__fx-star-1 { opacity: 0; transform-box: view-box; transform-origin: 26px 3px; }
.la-lens-concave .la-lens-concave__fx-star-2 { opacity: 0; transform-box: view-box; transform-origin: 26px 12px; }
.la-lens-concave .la-lens-concave__fx-star-3 { opacity: 0; transform-box: view-box; transform-origin: 26px 21px; }
.la-lens-concave:hover .la-lens-concave__fx-in, .la-lens-concave.la-on .la-lens-concave__fx-in { animation: la-lens-concave-in 1.25s both; }
.la-lens-concave:hover .la-lens-concave__fx-solid, .la-lens-concave.la-on .la-lens-concave__fx-solid { animation: la-lens-concave-lit 1.25s steps(1, end) both; }
.la-lens-concave:hover .la-lens-concave__fx-out, .la-lens-concave.la-on .la-lens-concave__fx-out { animation: la-lens-concave-out 1.25s both; }
.la-lens-concave:hover .la-lens-concave__fx-star-1, .la-lens-concave.la-on .la-lens-concave__fx-star-1 { animation: la-lens-concave-s1 1.25s both; }
.la-lens-concave:hover .la-lens-concave__fx-star-2, .la-lens-concave.la-on .la-lens-concave__fx-star-2 { animation: la-lens-concave-s2 1.25s both; }
.la-lens-concave:hover .la-lens-concave__fx-star-3, .la-lens-concave.la-on .la-lens-concave__fx-star-3 { animation: la-lens-concave-s3 1.25s both; }
@keyframes la-lens-concave-in {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: linear; }
  13.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  61.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  72.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  72.88% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; }
}
@keyframes la-lens-concave-out {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  16% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: linear; }
  27.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  74.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  85.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  85.68% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; }
}
@keyframes la-lens-concave-lit {
  0% { opacity: 0; }
  13.6% { opacity: 1; }
  75.2% { opacity: 0; }
}
@keyframes la-lens-concave-s1 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  26.4% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.6% { opacity: 1; transform: scale(.72); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.8% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  76.88% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-lens-concave-s2 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  24% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.2% { opacity: 1; transform: scale(.72); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.4% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  74.48% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-lens-concave-s3 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  28.8% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54% { opacity: 1; transform: scale(.72); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.2% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  79.28% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-lens-concave .la-lens-concave__fx-in, .la-lens-concave .la-lens-concave__fx-solid, .la-lens-concave .la-lens-concave__fx-out, .la-lens-concave .la-lens-concave__fx-star-1, .la-lens-concave .la-lens-concave__fx-star-2, .la-lens-concave .la-lens-concave__fx-star-3 { animation: none !important; } }
`

export function LensConcaveIcon({ size = 24, animate, className, ...props }: LensConcaveIconProps) {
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
      className={`la-lens-concave${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-lens-concave__fx-in" pathLength={1} d="M1 7.5H5.3" />
      <path className="la-lens-concave__fx-in" pathLength={1} d="M1 12H6.3" />
      <path className="la-lens-concave__fx-in" pathLength={1} d="M1 16.5H5.3" />
      <path d="M7 2a1 1 0 0 0-.8 1.6 14 14 0 0 1 0 16.8A1 1 0 0 0 7 22h10a1 1 0 0 0 .8-1.6 14 14 0 0 1 0-16.8A1 1 0 0 0 17 2z" />
      <path className="la-lens-concave__fx-solid" fill="currentColor" d="M7 2a1 1 0 0 0-.8 1.6 14 14 0 0 1 0 16.8A1 1 0 0 0 7 22h10a1 1 0 0 0 .8-1.6 14 14 0 0 1 0-16.8A1 1 0 0 0 17 2z" />
      <path className="la-lens-concave__fx-out" pathLength={1} d="M18.6 7L22.2 4.7" />
      <path className="la-lens-concave__fx-out" pathLength={1} d="M17.7 12H21.8" />
      <path className="la-lens-concave__fx-out" pathLength={1} d="M18.6 17L22.2 19.3" />
      <path className="la-lens-concave__fx-star-1" fill="currentColor" stroke="none" d="M26 0.1Q26.58 2.42 28.9 3Q26.58 3.58 26 5.9Q25.42 3.58 23.1 3Q25.42 2.42 26 0.1z" />
      <path className="la-lens-concave__fx-star-2" fill="currentColor" stroke="none" d="M26 9.1Q26.58 11.42 28.9 12Q26.58 12.58 26 14.9Q25.42 12.58 23.1 12Q25.42 11.42 26 9.1z" />
      <path className="la-lens-concave__fx-star-3" fill="currentColor" stroke="none" d="M26 18.1Q26.58 20.42 28.9 21Q26.58 21.58 26 23.9Q25.42 21.58 23.1 21Q25.42 20.42 26 18.1z" />
    </svg>
  )
}

export default LensConcaveIcon
