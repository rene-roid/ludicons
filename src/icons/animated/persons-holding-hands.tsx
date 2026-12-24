import type { SVGProps } from 'react'

export interface PersonsHoldingHandsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Together: the two lift their joined hands high between them, hold them there and lower them again.
// The joined arms go up through drawn poses, so the line keeps its weight.
const css = `
.la-persons-holding-hands .la-persons-holding-hands__fx-own, .la-persons-holding-hands .la-persons-holding-hands__fx-a, .la-persons-holding-hands .la-persons-holding-hands__fx-b, .la-persons-holding-hands .la-persons-holding-hands__fx-c, .la-persons-holding-hands .la-persons-holding-hands__fx-d, .la-persons-holding-hands .la-persons-holding-hands__fx-e, .la-persons-holding-hands .la-persons-holding-hands__fx-f, .la-persons-holding-hands .la-persons-holding-hands__fx-g, .la-persons-holding-hands .la-persons-holding-hands__fx-h, .la-persons-holding-hands .la-persons-holding-hands__fx-i { opacity: 0; }
.la-persons-holding-hands:hover .la-persons-holding-hands__arms, .la-persons-holding-hands.la-on .la-persons-holding-hands__arms { animation: la-persons-holding-hands-arms 0.8s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-own, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-own { animation: la-persons-holding-hands-fx-own 0.8s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-a, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-a { animation: la-persons-holding-hands-fx-a 0.8s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-b, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-b { animation: la-persons-holding-hands-fx-b 0.8s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-c, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-c { animation: la-persons-holding-hands-fx-c 0.8s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-d, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-d { animation: la-persons-holding-hands-fx-d 0.8s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-e, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-e { animation: la-persons-holding-hands-fx-e 0.8s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-f, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-f { animation: la-persons-holding-hands-fx-f 0.8s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-g, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-g { animation: la-persons-holding-hands-fx-g 0.8s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-h, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-h { animation: la-persons-holding-hands-fx-h 0.8s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-i, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-i { animation: la-persons-holding-hands-fx-i 0.8s both; }
@keyframes la-persons-holding-hands-arms {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.5% { opacity: 0; animation-timing-function: steps(1, end); }
  93.75%, 100% { opacity: 1; }
}
@keyframes la-persons-holding-hands-fx-own {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; animation-timing-function: steps(1, end); }
  93.75%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-fx-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; animation-timing-function: steps(1, end); }
  8.98% { opacity: 0; animation-timing-function: steps(1, end); }
  86.49% { opacity: 1; animation-timing-function: steps(1, end); }
  93.75%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-fx-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.98% { opacity: 1; animation-timing-function: steps(1, end); }
  12.03% { opacity: 0; animation-timing-function: steps(1, end); }
  83.08% { opacity: 1; animation-timing-function: steps(1, end); }
  86.49%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-fx-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.03% { opacity: 1; animation-timing-function: steps(1, end); }
  14.59% { opacity: 0; animation-timing-function: steps(1, end); }
  80.21% { opacity: 1; animation-timing-function: steps(1, end); }
  83.08%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-fx-d {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.59% { opacity: 1; animation-timing-function: steps(1, end); }
  16.97% { opacity: 0; animation-timing-function: steps(1, end); }
  77.55% { opacity: 1; animation-timing-function: steps(1, end); }
  80.21%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-fx-e {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.97% { opacity: 1; animation-timing-function: steps(1, end); }
  19.28% { opacity: 0; animation-timing-function: steps(1, end); }
  74.95% { opacity: 1; animation-timing-function: steps(1, end); }
  77.55%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-fx-f {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  19.28% { opacity: 1; animation-timing-function: steps(1, end); }
  21.66% { opacity: 0; animation-timing-function: steps(1, end); }
  72.29% { opacity: 1; animation-timing-function: steps(1, end); }
  74.95%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-fx-g {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.66% { opacity: 1; animation-timing-function: steps(1, end); }
  24.22% { opacity: 0; animation-timing-function: steps(1, end); }
  69.42% { opacity: 1; animation-timing-function: steps(1, end); }
  72.29%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-fx-h {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  24.22% { opacity: 1; animation-timing-function: steps(1, end); }
  27.27% { opacity: 0; animation-timing-function: steps(1, end); }
  66.01% { opacity: 1; animation-timing-function: steps(1, end); }
  69.42%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-fx-i {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.27% { opacity: 1; animation-timing-function: steps(1, end); }
  66.01%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-persons-holding-hands .la-persons-holding-hands__arms, .la-persons-holding-hands .la-persons-holding-hands__fx-own, .la-persons-holding-hands .la-persons-holding-hands__fx-a, .la-persons-holding-hands .la-persons-holding-hands__fx-b, .la-persons-holding-hands .la-persons-holding-hands__fx-c, .la-persons-holding-hands .la-persons-holding-hands__fx-d, .la-persons-holding-hands .la-persons-holding-hands__fx-e, .la-persons-holding-hands .la-persons-holding-hands__fx-f, .la-persons-holding-hands .la-persons-holding-hands__fx-g, .la-persons-holding-hands .la-persons-holding-hands__fx-h, .la-persons-holding-hands .la-persons-holding-hands__fx-i { animation: none !important; } }
`

export function PersonsHoldingHandsIcon({ size = 24, animate, className, ...props }: PersonsHoldingHandsIconProps) {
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
      className={`la-persons-holding-hands${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m10 21-.578-1.734A26.6 26.6 0 0 0 7 14a26.6 26.6 0 0 0-2.422 5.266L4 21" />
      <path d="M17 8v6" />
      <path className="la-persons-holding-hands__arms" d="M2 13s2.415-5 5-5 5 5 5 5 2.415-5 5-5 5 5 5 5" />
      <path d="m20 21-.578-1.734A26.6 26.6 0 0 0 17 14a26.6 26.6 0 0 0-2.422 5.266L14 21" />
      <path d="M7 8v6" />
      <circle cx="17" cy="4" r="1" fill="currentColor" />
      <circle cx="7" cy="4" r="1" fill="currentColor" />
      <path className="la-persons-holding-hands__fx-own" d="M2 13s2.415-5 5-5M17 8c2.585 0 5 5 5 5" />
      <path className="la-persons-holding-hands__fx-a" d="M7 8C9.585 8 12 11.89 12 11.89C12 11.89 14.415 8 17 8" />
      <path className="la-persons-holding-hands__fx-b" d="M7 8C9.585 8 12 10.78 12 10.78C12 10.78 14.415 8 17 8" />
      <path className="la-persons-holding-hands__fx-c" d="M7 8C9.585 8 12 9.67 12 9.67C12 9.67 14.415 8 17 8" />
      <path className="la-persons-holding-hands__fx-d" d="M7 8C9.585 8 12 8.56 12 8.56C12 8.56 14.415 8 17 8" />
      <path className="la-persons-holding-hands__fx-e" d="M7 8C9.585 8 12 7.44 12 7.44C12 7.44 14.415 8 17 8" />
      <path className="la-persons-holding-hands__fx-f" d="M7 8C9.585 8 12 6.33 12 6.33C12 6.33 14.415 8 17 8" />
      <path className="la-persons-holding-hands__fx-g" d="M7 8C9.585 8 12 5.22 12 5.22C12 5.22 14.415 8 17 8" />
      <path className="la-persons-holding-hands__fx-h" d="M7 8C9.585 8 12 4.11 12 4.11C12 4.11 14.415 8 17 8" />
      <path className="la-persons-holding-hands__fx-i" d="M7 8C9.585 8 12 3 12 3C12 3 14.415 8 17 8" />
    </svg>
  )
}

export default PersonsHoldingHandsIcon
