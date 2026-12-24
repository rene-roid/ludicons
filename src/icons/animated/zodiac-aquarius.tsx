import { type SVGProps } from 'react'

export interface ZodiacAquariusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The water bearer: the upper wave runs off, a jar takes its place, tips over and pours a stream into the lower
// wave, which starts to roll; then the jar goes and the upper wave flows back in.
const css = `
.la-zodiac-aquarius .la-zodiac-aquarius__fx-jar { opacity: 0; transform-box: view-box; transform-origin: 8px 6.4px; }
.la-zodiac-aquarius .la-zodiac-aquarius__fx-stream { opacity: 0; }
.la-zodiac-aquarius .la-zodiac-aquarius__fx-roll { opacity: 0; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__upper, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__upper { animation: la-zodiac-aquarius-upper 1.3s both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-jar, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-jar { animation: la-zodiac-aquarius-jar 1.3s both, la-zodiac-aquarius-show-jar 1.3s steps(1, end) both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-stream, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-stream { animation: la-zodiac-aquarius-stream 1.3s both, la-zodiac-aquarius-show-stream 1.3s steps(1, end) both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__lower, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__lower { animation: la-zodiac-aquarius-hide-lower 1.3s steps(1, end) both; }
.la-zodiac-aquarius:hover .la-zodiac-aquarius__fx-roll, .la-zodiac-aquarius.la-on .la-zodiac-aquarius__fx-roll { animation: la-zodiac-aquarius-roll 1.3s both, la-zodiac-aquarius-show-roll 1.3s steps(1, end) both; }
@keyframes la-zodiac-aquarius-upper {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10% { stroke-dasharray: 1.05 3; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  10.08% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  77.69% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.92%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-aquarius-jar {
  0%, 10% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 23.08% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.85%, 63.85% { transform: translate(-1px, .4px) rotate(105deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.77% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.69%, 100% { transform: scale(.4); }
}
@keyframes la-zodiac-aquarius-show-jar {
  0% { opacity: 0; }
  10% { opacity: 1; }
  77.69% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-aquarius-stream {
  0%, 33.08% { stroke-dasharray: 1.1 3; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.54%, 63.08% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.85%, 100% { stroke-dasharray: 1.1 3; stroke-dashoffset: -1.1; }
}
@keyframes la-zodiac-aquarius-show-stream {
  0% { opacity: 0; }
  33.08% { opacity: 1; }
  73.85% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-aquarius-hide-lower {
  0% { opacity: 1; }
  38.46% { opacity: 0; }
  93.08% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-zodiac-aquarius-roll {
  0%, 38.46% { transform: none; stroke-dasharray: 31.9 200; stroke-dashoffset: -32.41; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  91.54%, 100% { transform: translateX(14px); stroke-dasharray: 31.9 200; stroke-dashoffset: -10.6; }
}
@keyframes la-zodiac-aquarius-show-roll {
  0% { opacity: 0; }
  38.46% { opacity: 1; }
  93.08% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-aquarius .la-zodiac-aquarius__upper, .la-zodiac-aquarius .la-zodiac-aquarius__fx-jar, .la-zodiac-aquarius .la-zodiac-aquarius__fx-stream, .la-zodiac-aquarius .la-zodiac-aquarius__lower, .la-zodiac-aquarius .la-zodiac-aquarius__fx-roll { animation: none !important; } }
`

export function ZodiacAquariusIcon({ size = 24, animate, className, ...props }: ZodiacAquariusIconProps) {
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
      className={`la-zodiac-aquarius${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-zodiac-aquarius__upper" pathLength={1} d="m2 10 2.456-3.684a.7.7 0 0 1 1.106-.013l2.39 3.413a.7.7 0 0 0 1.096-.001l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.389-3.413a.7.7 0 0 1 1.106.013L22 10" />
      <path className="la-zodiac-aquarius__lower" d="m2 18.002 2.456-3.684a.7.7 0 0 1 1.106-.013l2.39 3.413a.7.7 0 0 0 1.097 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.389-3.413a.7.7 0 0 1 1.106.013L22 18.002" />
      <path className="la-zodiac-aquarius__fx-roll" d="M-18.951 17.718l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0" />
      <path className="la-zodiac-aquarius__fx-stream" pathLength={1} strokeWidth={2.4} d="M13.2 8c2.9 0 3.8 1.6 3.8 3.6V14.6" />
      <path className="la-zodiac-aquarius__fx-jar" fill="currentColor" stroke="none" fillRule="evenodd" d="M4.8 1.2h6.4v2H10c.2 1 .8 1.6 1.6 2.4 2.4 2.2 1.2 5.4-.8 6.4H5.2c-2-1-3.2-4.2-.8-6.4C5.2 4.8 5.8 4.2 6 3.2H4.8zM4 7.3v1.3h8V7.3z" />
    </svg>
  )
}

export default ZodiacAquariusIcon
