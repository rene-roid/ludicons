import { type SVGProps, useId } from 'react'

export interface LetterMPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// M is for mountains: the M spreads its feet into a pair of peaks, dark rock rises under white snowcaps, and the sun
// comes up big in the pass between them; then the sun goes down, the rock with it, and it is an M again.
const css = `
.la-letter-m-playful .la-letter-m-playful__fx-rock { opacity: 0; }
.la-letter-m-playful .la-letter-m-playful__fx-sun { opacity: 0; }
.la-letter-m-playful .la-letter-m-playful__fx-range0, .la-letter-m-playful .la-letter-m-playful__fx-range1, .la-letter-m-playful .la-letter-m-playful__fx-range2, .la-letter-m-playful .la-letter-m-playful__fx-range3, .la-letter-m-playful .la-letter-m-playful__fx-range4, .la-letter-m-playful .la-letter-m-playful__fx-range5, .la-letter-m-playful .la-letter-m-playful__fx-range6 { opacity: 0; }
.la-letter-m-playful:hover .la-letter-m-playful__letter, .la-letter-m-playful.la-on .la-letter-m-playful__letter { animation: la-letter-m-playful-letter 1.3s both; }
.la-letter-m-playful:hover .la-letter-m-playful__fx-rock, .la-letter-m-playful.la-on .la-letter-m-playful__fx-rock { animation: la-letter-m-playful-rock-show 1.3s both; }
.la-letter-m-playful:hover .la-letter-m-playful__rise, .la-letter-m-playful.la-on .la-letter-m-playful__rise { animation: la-letter-m-playful-rise 1.3s both; }
.la-letter-m-playful:hover .la-letter-m-playful__sun, .la-letter-m-playful.la-on .la-letter-m-playful__sun { animation: la-letter-m-playful-sunrise 1.3s both; }
.la-letter-m-playful:hover .la-letter-m-playful__fx-sun, .la-letter-m-playful.la-on .la-letter-m-playful__fx-sun { animation: la-letter-m-playful-sun-show 1.3s both; }
.la-letter-m-playful:hover .la-letter-m-playful__fx-range0, .la-letter-m-playful.la-on .la-letter-m-playful__fx-range0 { animation: la-letter-m-playful-range0 1.3s steps(1, end) both; }
.la-letter-m-playful:hover .la-letter-m-playful__fx-range1, .la-letter-m-playful.la-on .la-letter-m-playful__fx-range1 { animation: la-letter-m-playful-range1 1.3s steps(1, end) both; }
.la-letter-m-playful:hover .la-letter-m-playful__fx-range2, .la-letter-m-playful.la-on .la-letter-m-playful__fx-range2 { animation: la-letter-m-playful-range2 1.3s steps(1, end) both; }
.la-letter-m-playful:hover .la-letter-m-playful__fx-range3, .la-letter-m-playful.la-on .la-letter-m-playful__fx-range3 { animation: la-letter-m-playful-range3 1.3s steps(1, end) both; }
.la-letter-m-playful:hover .la-letter-m-playful__fx-range4, .la-letter-m-playful.la-on .la-letter-m-playful__fx-range4 { animation: la-letter-m-playful-range4 1.3s steps(1, end) both; }
.la-letter-m-playful:hover .la-letter-m-playful__fx-range5, .la-letter-m-playful.la-on .la-letter-m-playful__fx-range5 { animation: la-letter-m-playful-range5 1.3s steps(1, end) both; }
.la-letter-m-playful:hover .la-letter-m-playful__fx-range6, .la-letter-m-playful.la-on .la-letter-m-playful__fx-range6 { animation: la-letter-m-playful-range6 1.3s steps(1, end) both; }
@keyframes la-letter-m-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.54% { opacity: 0; animation-timing-function: steps(1, end); }
  96.92%, 100% { opacity: 1; }
}
@keyframes la-letter-m-playful-rock-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.54% { opacity: 1; animation-timing-function: steps(1, end); }
  86.92%, 100% { opacity: 0; }
}
@keyframes la-letter-m-playful-rise {
  0% { transform: translate(0px, 13px); animation-timing-function: linear; }
  12.31% { transform: translate(0px, 13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.23% { transform: none; animation-timing-function: linear; }
  72.31% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.38% { transform: translate(0px, 13px); animation-timing-function: steps(1, end); }
  87.69%, 100% { transform: none; }
}
@keyframes la-letter-m-playful-sunrise {
  0% { transform: translate(0px, 12px); animation-timing-function: linear; }
  25.38% { transform: translate(0px, 12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.69% { transform: none; animation-timing-function: linear; }
  66.15% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { transform: translate(0px, 12px); animation-timing-function: steps(1, end); }
  81.54%, 100% { transform: none; }
}
@keyframes la-letter-m-playful-sun-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25.38% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-letter-m-playful-range0 {
  0% { opacity: 0; }
  1.54% { opacity: 1; }
  3.96% { opacity: 0; }
  91.08% { opacity: 1; }
  96.92% { opacity: 0; }
}
@keyframes la-letter-m-playful-range1 {
  0% { opacity: 0; }
  3.96% { opacity: 1; }
  5.28% { opacity: 0; }
  88.08% { opacity: 1; }
  91.08% { opacity: 0; }
}
@keyframes la-letter-m-playful-range2 {
  0% { opacity: 0; }
  5.28% { opacity: 1; }
  6.2% { opacity: 0; }
  86.48% { opacity: 1; }
  88.08% { opacity: 0; }
}
@keyframes la-letter-m-playful-range3 {
  0% { opacity: 0; }
  6.2% { opacity: 1; }
  7.18% { opacity: 0; }
  85.34% { opacity: 1; }
  86.48% { opacity: 0; }
}
@keyframes la-letter-m-playful-range4 {
  0% { opacity: 0; }
  7.18% { opacity: 1; }
  8.58% { opacity: 0; }
  84.3% { opacity: 1; }
  85.34% { opacity: 0; }
}
@keyframes la-letter-m-playful-range5 {
  0% { opacity: 0; }
  8.58% { opacity: 1; }
  11.18% { opacity: 0; }
  82.78% { opacity: 1; }
  84.3% { opacity: 0; }
}
@keyframes la-letter-m-playful-range6 {
  0% { opacity: 0; }
  11.18% { opacity: 1; }
  82.78% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-m-playful .la-letter-m-playful__letter, .la-letter-m-playful .la-letter-m-playful__fx-rock, .la-letter-m-playful .la-letter-m-playful__rise, .la-letter-m-playful .la-letter-m-playful__sun, .la-letter-m-playful .la-letter-m-playful__fx-sun, .la-letter-m-playful .la-letter-m-playful__fx-range0, .la-letter-m-playful .la-letter-m-playful__fx-range1, .la-letter-m-playful .la-letter-m-playful__fx-range2, .la-letter-m-playful .la-letter-m-playful__fx-range3, .la-letter-m-playful .la-letter-m-playful__fx-range4, .la-letter-m-playful .la-letter-m-playful__fx-range5, .la-letter-m-playful .la-letter-m-playful__fx-range6 { animation: none !important; } }
`

export function LetterMPlayfulIcon({ size = 24, animate, className, ...props }: LetterMPlayfulIconProps) {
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
      className={`la-letter-m-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-letter-m-playful-rocks-${uid}`}>
          <path d="M1.6 20 4.9 11l1.5 1.5 1.3-1.7 1.4 1.6.9-1.5 2 3 2-3 .9 1.5 1.4-1.6 1.3 1.7L19.1 11l3.3 9z" />
        </clipPath>
        <clipPath id={`la-letter-m-playful-sky-${uid}`}>
          <path d="M0 0h24v6L18 5 12.6 14h-1.2L6 5 0 6z" />
        </clipPath>
      </defs>
      <path className="la-letter-m-playful__letter" d="M4 20V4.253a.25.25 0 0 1 .454-.144l6.727 9.467a1 1 0 0 0 1.63 0l6.735-9.468a.25.25 0 0 1 .454.145V20" />
      <path className="la-letter-m-playful__fx-range0" d="M4 20L4 4.253a.25.25 0 0 1 .454-.144l6.727 9.467a1 1 0 0 0 1.63 0l6.735-9.468a.25.25 0 0 1 .454.145L20 20" />
      <path className="la-letter-m-playful__fx-range1" d="M3.6 20L4.43 4.58a.25.25 0 0 1 .45-.14l6.29 9.11a1 1 0 0 0 1.63 0l6.3-9.11a.25.25 0 0 1 .45.14L20.4 20" />
      <path className="la-letter-m-playful__fx-range2" d="M3.2 20L4.87 4.9a.25.25 0 0 1 .45-.14l5.86 8.75a1 1 0 0 0 1.63 0l5.87-8.75a.25.25 0 0 1 .45.14L20.8 20" />
      <path className="la-letter-m-playful__fx-range3" d="M2.8 20L5.3 5.23a.25.25 0 0 1 .45-.14l5.43 8.39a1 1 0 0 0 1.63 0l5.44-8.39a.25.25 0 0 1 .45.14L21.2 20" />
      <path className="la-letter-m-playful__fx-range4" d="M2.4 20L5.73 5.55a.25.25 0 0 1 .45-.14l4.99 8.04a1 1 0 0 0 1.63 0l5-8.04a.25.25 0 0 1 .45.14L21.6 20" />
      <path className="la-letter-m-playful__fx-range5" d="M2 20L6.17 5.88a.25.25 0 0 1 .45-.14l4.56 7.68a1 1 0 0 0 1.63 0l4.57-7.68a.25.25 0 0 1 .45.14L22 20" />
      <path className="la-letter-m-playful__fx-range6" d="M1.6 20L6.6 6.2a.25.25 0 0 1 .454-.144l4.127 7.32a1 1 0 0 0 1.63 0l4.135-7.32a.25.25 0 0 1 .454.145L22.4 20" />
      <g clipPath={`url(#la-letter-m-playful-rocks-${uid})`}>
        <g className="la-letter-m-playful__rise">
          <path className="la-letter-m-playful__fx-rock" fill="currentColor" stroke="none" d="M0 8h24v13H0z" />
        </g>
      </g>
      <g clipPath={`url(#la-letter-m-playful-sky-${uid})`}>
        <g className="la-letter-m-playful__sun">
          <circle className="la-letter-m-playful__fx-sun" cx="12" cy="4.2" r="2.9" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default LetterMPlayfulIcon
