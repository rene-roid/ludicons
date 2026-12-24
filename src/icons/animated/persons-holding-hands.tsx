import { type SVGProps } from 'react'

export interface PersonsHoldingHandsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Together: the two dip at the knees, straighten up and lift their joined hands high between them; they hold them there for a beat and lower
// them again. The joined arms swing up through four drawn poses, so the line keeps its weight.
const css = `
.la-persons-holding-hands .la-persons-holding-hands__fx-own, .la-persons-holding-hands .la-persons-holding-hands__fx-half, .la-persons-holding-hands .la-persons-holding-hands__fx-dip, .la-persons-holding-hands .la-persons-holding-hands__fx-a, .la-persons-holding-hands .la-persons-holding-hands__fx-b, .la-persons-holding-hands .la-persons-holding-hands__fx-c, .la-persons-holding-hands .la-persons-holding-hands__fx-d { opacity: 0; }
.la-persons-holding-hands:hover .la-persons-holding-hands__top, .la-persons-holding-hands.la-on .la-persons-holding-hands__top { animation: la-persons-holding-hands-top 0.88s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__legs, .la-persons-holding-hands.la-on .la-persons-holding-hands__legs { animation: la-persons-holding-hands-legs 0.88s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-half, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-half { animation: la-persons-holding-hands-half 0.88s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-dip, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-dip { animation: la-persons-holding-hands-dip 0.88s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__arms, .la-persons-holding-hands.la-on .la-persons-holding-hands__arms { animation: la-persons-holding-hands-arms 0.88s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-own, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-own { animation: la-persons-holding-hands-own 0.88s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-a, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-a { animation: la-persons-holding-hands-a 0.88s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-b, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-b { animation: la-persons-holding-hands-b 0.88s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-c, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-c { animation: la-persons-holding-hands-c 0.88s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-d, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-d { animation: la-persons-holding-hands-d 0.88s both; }
@keyframes la-persons-holding-hands-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.64%, 22.73% { transform: translateY(1.7px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  37.5%, 100% { transform: none; }
}
@keyframes la-persons-holding-hands-legs {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.11% { opacity: 0; animation-timing-function: steps(1, end); }
  29.55%, 100% { opacity: 1; }
}
@keyframes la-persons-holding-hands-half {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.11% { opacity: 1; animation-timing-function: steps(1, end); }
  10.8% { opacity: 0; animation-timing-function: steps(1, end); }
  24.43% { opacity: 1; animation-timing-function: steps(1, end); }
  29.55%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-dip {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.8% { opacity: 1; animation-timing-function: steps(1, end); }
  24.43%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-arms {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  26.14% { opacity: 0; animation-timing-function: steps(1, end); }
  82.39%, 100% { opacity: 1; }
}
@keyframes la-persons-holding-hands-own {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26.14% { opacity: 1; animation-timing-function: steps(1, end); }
  82.39%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26.14% { opacity: 1; animation-timing-function: steps(1, end); }
  29.55% { opacity: 0; animation-timing-function: steps(1, end); }
  78.41% { opacity: 1; animation-timing-function: steps(1, end); }
  82.39%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29.55% { opacity: 1; animation-timing-function: steps(1, end); }
  32.95% { opacity: 0; animation-timing-function: steps(1, end); }
  74.43% { opacity: 1; animation-timing-function: steps(1, end); }
  78.41%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  32.95% { opacity: 1; animation-timing-function: steps(1, end); }
  36.36% { opacity: 0; animation-timing-function: steps(1, end); }
  70.45% { opacity: 1; animation-timing-function: steps(1, end); }
  74.43%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-d {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  36.36% { opacity: 1; animation-timing-function: steps(1, end); }
  70.45%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-persons-holding-hands .la-persons-holding-hands__top, .la-persons-holding-hands .la-persons-holding-hands__legs, .la-persons-holding-hands .la-persons-holding-hands__fx-half, .la-persons-holding-hands .la-persons-holding-hands__fx-dip, .la-persons-holding-hands .la-persons-holding-hands__arms, .la-persons-holding-hands .la-persons-holding-hands__fx-own, .la-persons-holding-hands .la-persons-holding-hands__fx-a, .la-persons-holding-hands .la-persons-holding-hands__fx-b, .la-persons-holding-hands .la-persons-holding-hands__fx-c, .la-persons-holding-hands .la-persons-holding-hands__fx-d { animation: none !important; } }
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
      <g className="la-persons-holding-hands__top">
        <circle cx="17" cy="4" r="1" fill="currentColor" />
        <circle cx="7" cy="4" r="1" fill="currentColor" />
        <path d="M17 8v6" />
        <path d="M7 8v6" />
        <path className="la-persons-holding-hands__arms" d="M2 13s2.415-5 5-5 5 5 5 5 2.415-5 5-5 5 5 5 5" />
        <path className="la-persons-holding-hands__fx-own" d="M2 13s2.415-5 5-5M17 8c2.585 0 5 5 5 5" />
        <path className="la-persons-holding-hands__fx-a" d="M7 8C9.585 8 12 10.25 12 10.25C12 10.25 14.415 8 17 8" />
        <path className="la-persons-holding-hands__fx-b" d="M7 8C9.585 8 12 7.25 12 7.25C12 7.25 14.415 8 17 8" />
        <path className="la-persons-holding-hands__fx-c" d="M7 8C9.585 8 12 4.75 12 4.75C12 4.75 14.415 8 17 8" />
        <path className="la-persons-holding-hands__fx-d" d="M7 8C9.585 8 12 2.75 12 2.75C12 2.75 14.415 8 17 8" />
      </g>
      <g className="la-persons-holding-hands__legs">
        <path d="m10 21-.578-1.734A26.6 26.6 0 0 0 7 14a26.6 26.6 0 0 0-2.422 5.266L4 21" />
        <path d="m20 21-.578-1.734A26.6 26.6 0 0 0 17 14a26.6 26.6 0 0 0-2.422 5.266L14 21" />
      </g>
      <g className="la-persons-holding-hands__fx-half">
        <g transform="translate(-5 0)">
          <path className="la-persons-holding-hands__fx-half-s" d="M15 21L15.18 18.9A16.92 16.92 0 0 0 12 14.88A16.92 16.92 0 0 0 8.82 18.9L9 21" />
        </g>
        <g transform="translate(5 0)">
          <path className="la-persons-holding-hands__fx-half-s" d="M15 21L15.18 18.9A16.92 16.92 0 0 0 12 14.88A16.92 16.92 0 0 0 8.82 18.9L9 21" />
        </g>
      </g>
      <g className="la-persons-holding-hands__fx-dip">
        <g transform="translate(-5 0)">
          <path className="la-persons-holding-hands__fx-dip-s" d="M15 21L15.8 18.6A9 9 0 0 0 12 15.6A9 9 0 0 0 8.2 18.6L9 21" />
        </g>
        <g transform="translate(5 0)">
          <path className="la-persons-holding-hands__fx-dip-s" d="M15 21L15.8 18.6A9 9 0 0 0 12 15.6A9 9 0 0 0 8.2 18.6L9 21" />
        </g>
      </g>
    </svg>
  )
}

export default PersonsHoldingHandsIcon
