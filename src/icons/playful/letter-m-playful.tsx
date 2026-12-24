import { type SVGProps, useId } from 'react'

export interface LetterMPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// M is for mountains: the M spreads its feet into a pair of peaks, dark rock rises under white snowcaps, and the sun
// comes up big in the pass between them; then the sun goes down, the rock with it, and it is an M again.
const css = `
.la-letter-m-playful .la-letter-m-playful__fx-pose { opacity: 0; }
.la-letter-m-playful .la-letter-m-playful__fx-rock { opacity: 0; }
.la-letter-m-playful .la-letter-m-playful__fx-sun { opacity: 0; }
.la-letter-m-playful:hover .la-letter-m-playful__letter, .la-letter-m-playful.la-on .la-letter-m-playful__letter { animation: la-letter-m-playful-letter 1.3s both; }
.la-letter-m-playful:hover .la-letter-m-playful__fx-rock, .la-letter-m-playful.la-on .la-letter-m-playful__fx-rock { animation: la-letter-m-playful-rock-show 1.3s both; }
.la-letter-m-playful:hover .la-letter-m-playful__rise, .la-letter-m-playful.la-on .la-letter-m-playful__rise { animation: la-letter-m-playful-rise 1.3s both; }
.la-letter-m-playful:hover .la-letter-m-playful__sun, .la-letter-m-playful.la-on .la-letter-m-playful__sun { animation: la-letter-m-playful-sunrise 1.3s both; }
.la-letter-m-playful:hover .la-letter-m-playful__fx-sun, .la-letter-m-playful.la-on .la-letter-m-playful__fx-sun { animation: la-letter-m-playful-sun-show 1.3s both; }
.la-letter-m-playful:hover .la-letter-m-playful__fx-pose, .la-letter-m-playful.la-on .la-letter-m-playful__fx-pose { animation: la-letter-m-playful-poses 1.3s steps(1, end) both; }
@keyframes la-letter-m-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.54% { opacity: 0; animation-timing-function: steps(1, end); }
  98.46%, 100% { opacity: 1; }
}
@keyframes la-letter-m-playful-rock-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.54% { opacity: 1; animation-timing-function: steps(1, end); }
  84.62%, 100% { opacity: 0; }
}
@keyframes la-letter-m-playful-rise {
  0%, 12.31% { transform: translate(0px, 13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.23%, 69.23% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  84.62% { transform: translate(0px, 13px); animation-timing-function: steps(1, end); }
  86.15%, 100% { transform: none; }
}
@keyframes la-letter-m-playful-sunrise {
  0%, 25.38% { transform: translate(0px, 12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.69%, 64.62% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  78.46% { transform: translate(0px, 12px); animation-timing-function: steps(1, end); }
  80%, 100% { transform: none; }
}
@keyframes la-letter-m-playful-sun-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25.38% { opacity: 1; animation-timing-function: steps(1, end); }
  78.46%, 100% { opacity: 0; }
}
@keyframes la-letter-m-playful-poses {
  0% { opacity: 0; transform: none; }
  1.54% { opacity: 1; transform: translateX(0px); }
  3.96% { opacity: 1; transform: translateX(-40px); }
  5.28% { opacity: 1; transform: translateX(-80px); }
  6.2% { opacity: 1; transform: translateX(-120px); }
  7.18% { opacity: 1; transform: translateX(-160px); }
  8.58% { opacity: 1; transform: translateX(-200px); }
  11.18% { opacity: 1; transform: translateX(-240px); }
  83.08% { opacity: 1; transform: translateX(-280px); }
  84.36% { opacity: 1; transform: translateX(-320px); }
  85.64% { opacity: 1; transform: translateX(-200px); }
  86.92% { opacity: 1; transform: translateX(-360px); }
  88.21% { opacity: 1; transform: translateX(-160px); }
  89.49% { opacity: 1; transform: translateX(-120px); }
  90.77% { opacity: 1; transform: translateX(-80px); }
  92.05% { opacity: 1; transform: translateX(-40px); }
  93.33% { opacity: 1; transform: translateX(-400px); }
  94.62% { opacity: 1; transform: translateX(-440px); }
  95.9% { opacity: 1; transform: translateX(-480px); }
  97.18% { opacity: 1; transform: translateX(0px); }
  98.46%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-m-playful .la-letter-m-playful__fx-pose, .la-letter-m-playful .la-letter-m-playful__letter, .la-letter-m-playful .la-letter-m-playful__fx-rock, .la-letter-m-playful .la-letter-m-playful__rise, .la-letter-m-playful .la-letter-m-playful__sun, .la-letter-m-playful .la-letter-m-playful__fx-sun { animation: none !important; } }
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
      <path className="la-letter-m-playful__fx-pose" d="M4 20L4 4.26a.25 .25 0 0 1 .45-.14l6.72 9.46a1 1 0 0 0 1.63 0l6.73-9.46a.25 .25 0 0 1 .45 .14L20 20M43.57 20L44.47 4.6a.25 .25 0 0 1 .45-.14l6.26 9.08a1 1 0 0 0 1.63 0l6.27-9.08a.25 .25 0 0 1 .45 .14L60.43 20M83.3 20L84.76 4.82a.25 .25 0 0 1 .45-.14l5.97 8.84a1 1 0 0 0 1.63 0l5.98-8.84a.25 .25 0 0 1 .45 .14L100.7 20M122.96 20L125.13 5.1a.25 .25 0 0 1 .45-.14l5.6 8.53a1 1 0 0 0 1.63 0l5.6-8.53a.25 .25 0 0 1 .45 .14L141.04 20M162.56 20L165.56 5.42a.25 .25 0 0 1 .45-.14l5.16 8.18a1 1 0 0 0 1.63 0l5.17-8.18a.25 .25 0 0 1 .45 .14L181.44 20M201.87 20L206.3 5.98a.25 .25 0 0 1 .45-.14l4.42 7.56a1 1 0 0 0 1.63 0l4.43-7.56a.25 .25 0 0 1 .45 .14L222.13 20M241.6 20L246.6 6.2a.25 .25 0 0 1 .45-.14l4.13 7.32a1 1 0 0 0 1.63 0l4.13-7.32a.25 .25 0 0 1 .45 .14L262.4 20M281.61 20L286.59 6.19a.25 .25 0 0 1 .45-.14l4.14 7.33a1 1 0 0 0 1.63 0l4.14-7.33a.25 .25 0 0 1 .45 .14L302.39 20M321.69 20L326.5 6.13a.25 .25 0 0 1 .45-.14l4.22 7.4a1 1 0 0 0 1.63 0l4.23-7.4a.25 .25 0 0 1 .45 .14L342.31 20M362.17 20L365.98 5.74a.25 .25 0 0 1 .45-.14l4.75 7.83a1 1 0 0 0 1.63 0l4.75-7.83a.25 .25 0 0 1 .45 .14L381.83 20M403.76 20L404.26 4.45a.25 .25 0 0 1 .45-.14l6.47 9.25a1 1 0 0 0 1.63 0l6.47-9.25a.25 .25 0 0 1 .45 .14L420.24 20M443.89 20L444.12 4.35a.25 .25 0 0 1 .45-.14l6.6 9.36a1 1 0 0 0 1.63 0l6.61-9.37a.25 .25 0 0 1 .45 .14L460.11 20M483.96 20L484.04 4.28a.25 .25 0 0 1 .45-.14l6.69 9.43a1 1 0 0 0 1.63 0l6.69-9.43a.25 .25 0 0 1 .45 .14L500.04 20" />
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
