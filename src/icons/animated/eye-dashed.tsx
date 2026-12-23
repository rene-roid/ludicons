import type { SVGProps } from 'react'

export interface EyeDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Now you see it: the outline winks out dash by dash and leaves only the pupil hanging in the air, which looks left
// and right for the rest of itself, until the dashes come back one after another all the way round.
const css = `
.la-eye-dashed:hover .la-eye-dashed__iris, .la-eye-dashed.la-on .la-eye-dashed__iris { animation: la-eye-dashed-iris 1.2s both; }
.la-eye-dashed:hover .la-eye-dashed__d0, .la-eye-dashed.la-on .la-eye-dashed__d0 { animation: la-eye-dashed-d0-show 1.2s steps(1, end) both; }
.la-eye-dashed:hover .la-eye-dashed__d1, .la-eye-dashed.la-on .la-eye-dashed__d1 { animation: la-eye-dashed-d1-show 1.2s steps(1, end) both; }
.la-eye-dashed:hover .la-eye-dashed__d2, .la-eye-dashed.la-on .la-eye-dashed__d2 { animation: la-eye-dashed-d2-show 1.2s steps(1, end) both; }
.la-eye-dashed:hover .la-eye-dashed__d3, .la-eye-dashed.la-on .la-eye-dashed__d3 { animation: la-eye-dashed-d3-show 1.2s steps(1, end) both; }
.la-eye-dashed:hover .la-eye-dashed__d4, .la-eye-dashed.la-on .la-eye-dashed__d4 { animation: la-eye-dashed-d4-show 1.2s steps(1, end) both; }
.la-eye-dashed:hover .la-eye-dashed__d5, .la-eye-dashed.la-on .la-eye-dashed__d5 { animation: la-eye-dashed-d5-show 1.2s steps(1, end) both; }
.la-eye-dashed:hover .la-eye-dashed__d6, .la-eye-dashed.la-on .la-eye-dashed__d6 { animation: la-eye-dashed-d6-show 1.2s steps(1, end) both; }
.la-eye-dashed:hover .la-eye-dashed__d7, .la-eye-dashed.la-on .la-eye-dashed__d7 { animation: la-eye-dashed-d7-show 1.2s steps(1, end) both; }
@keyframes la-eye-dashed-iris {
  0% { transform: none; }
  5.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.17% { transform: translateX(-3.6px); }
  25.83% { transform: translateX(-3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.67% { transform: translateX(3.6px); }
  48.33% { transform: translateX(3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-eye-dashed-d0-show {
  0% { opacity: 1; }
  1.67% { opacity: 0; }
  58.33% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-eye-dashed-d1-show {
  0% { opacity: 1; }
  3.17% { opacity: 0; }
  62.08% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-eye-dashed-d2-show {
  0% { opacity: 1; }
  4.67% { opacity: 0; }
  65.83% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-eye-dashed-d3-show {
  0% { opacity: 1; }
  6.17% { opacity: 0; }
  69.58% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-eye-dashed-d4-show {
  0% { opacity: 1; }
  7.67% { opacity: 0; }
  73.33% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-eye-dashed-d5-show {
  0% { opacity: 1; }
  9.17% { opacity: 0; }
  77.08% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-eye-dashed-d6-show {
  0% { opacity: 1; }
  10.67% { opacity: 0; }
  80.83% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-eye-dashed-d7-show {
  0% { opacity: 1; }
  12.17% { opacity: 0; }
  84.58% { opacity: 1; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-eye-dashed .la-eye-dashed__iris, .la-eye-dashed .la-eye-dashed__d0, .la-eye-dashed .la-eye-dashed__d1, .la-eye-dashed .la-eye-dashed__d2, .la-eye-dashed .la-eye-dashed__d3, .la-eye-dashed .la-eye-dashed__d4, .la-eye-dashed .la-eye-dashed__d5, .la-eye-dashed .la-eye-dashed__d6, .la-eye-dashed .la-eye-dashed__d7 { animation: none !important; } }
`

export function EyeDashedIcon({ size = 24, animate, className, ...props }: EyeDashedIconProps) {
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
      className={`la-eye-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-eye-dashed__d0" d="M13.054 5.054a11 11 0 0 0-2.11-.001" />
      <path className="la-eye-dashed__d1" d="M17.072 6.274a11 11 0 0 1 1.753 1.173" />
      <path className="la-eye-dashed__d2" d="M21.485 10.697a11 11 0 0 1 .453.955 1 1 0 0 1 0 .697 11 11 0 0 1-.453.954" />
      <path className="la-eye-dashed__d3" d="M18.825 16.552a11 11 0 0 1-1.753 1.174" />
      <path className="la-eye-dashed__d4" d="M13.054 18.946a11 11 0 0 1-2.11 0" />
      <path className="la-eye-dashed__d5" d="M6.926 17.726a11 11 0 0 1-1.753-1.174" />
      <path className="la-eye-dashed__d6" d="M2.514 13.303a11 11 0 0 1-.452-.954 1 1 0 0 1 0-.697 11 11 0 0 1 .45-.955" />
      <path className="la-eye-dashed__d7" d="M5.173 7.448a11 11 0 0 1 1.753-1.174" />
      <circle className="la-eye-dashed__iris" cx="12" cy="12" r="3" />
    </svg>
  )
}

export default EyeDashedIcon
