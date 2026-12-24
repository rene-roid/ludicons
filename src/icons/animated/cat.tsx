import { type SVGProps, useId } from 'react'

export interface CatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Love at first sight: its ears prick up and its eyes grow huge, black and shiny, with a glint in each; it stares
// at you like that, then gives you the slow blink that is a kiss from a cat, ears down and with a smile on its
// mouth, and opens its eyes again.
const css = `
.la-cat .la-cat__pupil { transform-box: fill-box; transform-origin: center; }
.la-cat .la-cat__fx-parts, .la-cat .la-cat__fx-big, .la-cat .la-cat__fx-shut, .la-cat .la-cat__fx-smile { opacity: 0; }
.la-cat .la-cat__ear-l { transform-box: view-box; transform-origin: 7px 7.6px; }
.la-cat .la-cat__ear-r { transform-box: view-box; transform-origin: 17px 7.6px; }
.la-cat:hover .la-cat__whole, .la-cat.la-on .la-cat__whole { animation: la-cat-whole 1.25s both; }
.la-cat:hover .la-cat__fx-parts, .la-cat.la-on .la-cat__fx-parts { animation: la-cat-parts 1.25s both; }
.la-cat:hover .la-cat__ear-l, .la-cat.la-on .la-cat__ear-l { animation: la-cat-ear-l 1.25s both; }
.la-cat:hover .la-cat__ear-r, .la-cat.la-on .la-cat__ear-r { animation: la-cat-ear-r 1.25s both; }
.la-cat:hover .la-cat__dots, .la-cat.la-on .la-cat__dots { animation: la-cat-dots 1.25s both; }
.la-cat:hover .la-cat__fx-big, .la-cat.la-on .la-cat__fx-big { animation: la-cat-big 1.25s both; }
.la-cat:hover .la-cat__pupil, .la-cat.la-on .la-cat__pupil { animation: la-cat-pupil 1.25s both; }
.la-cat:hover .la-cat__glint, .la-cat.la-on .la-cat__glint { animation: la-cat-glint 1.25s both; }
.la-cat:hover .la-cat__fx-shut, .la-cat.la-on .la-cat__fx-shut { animation: la-cat-shut 1.25s both; }
.la-cat:hover .la-cat__fx-smile, .la-cat.la-on .la-cat__fx-smile { animation: la-cat-smile 1.25s both; }
.la-cat:hover .la-cat__face, .la-cat.la-on .la-cat__face { animation: la-cat-face 1.25s both; }
@keyframes la-cat-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.2% { opacity: 0; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 1; }
}
@keyframes la-cat-parts {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 0; }
}
@keyframes la-cat-ear-l {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.2%, 48% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.6%, 74.4% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.6%, 100% { transform: none; }
}
@keyframes la-cat-ear-r {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.2%, 48% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.6%, 74.4% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.6%, 100% { transform: none; }
}
@keyframes la-cat-dots {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.6% { opacity: 0; animation-timing-function: steps(1, end); }
  76.8%, 100% { opacity: 1; }
}
@keyframes la-cat-big {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.6% { opacity: 1; animation-timing-function: steps(1, end); }
  54.4%, 100% { opacity: 0; }
}
@keyframes la-cat-pupil {
  0%, 5.6% { transform: scale(.36); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.4%, 48% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.4% { transform: scale(1, .3); animation-timing-function: linear; }
  55.2%, 100% { transform: none; }
}
@keyframes la-cat-glint {
  0%, 18.4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.4%, 34.4% { transform: translate(-.7px, .3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.4%, 100% { transform: none; }
}
@keyframes la-cat-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  54.4% { opacity: 1; animation-timing-function: steps(1, end); }
  76.8%, 100% { opacity: 0; }
}
@keyframes la-cat-smile {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.6; animation-timing-function: steps(1, end); }
  54.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.6; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  83.2%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cat-face {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.6%, 74.4% { transform: translateY(0.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.6%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cat .la-cat__whole, .la-cat .la-cat__fx-parts, .la-cat .la-cat__ear-l, .la-cat .la-cat__ear-r, .la-cat .la-cat__dots, .la-cat .la-cat__fx-big, .la-cat .la-cat__pupil, .la-cat .la-cat__glint, .la-cat .la-cat__fx-shut, .la-cat .la-cat__fx-smile, .la-cat .la-cat__face { animation: none !important; } }
`

export function CatIcon({ size = 24, animate, className, ...props }: CatIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shineId = `la-cat-shine-${uid}`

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
      className={`la-cat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={shineId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-cat__glint" fill="#000" stroke="none" d="M7.7 12.1a1 1 0 1 0 2 0a1 1 0 1 0-2 0M16.1 12.1a1 1 0 1 0 2 0a1 1 0 1 0-2 0M6.2 14.5a.5.5 0 1 0 1 0a.5.5 0 1 0-1 0M14.6 14.5a.5.5 0 1 0 1 0a.5.5 0 1 0-1 0" />
        </mask>
      </defs>
      <path className="la-cat__whole" d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7s4.72.23 6.5 2.23A9 9 0 0 1 12 5" />
      <g className="la-cat__fx-parts">
        <path className="la-cat__fx-parts-head" d="M20 10c.57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44M10 5.23A9 9 0 0 1 12 5c.67 0 1.35.09 2 .26" />
        <path className="la-cat__ear-l la-cat__fx-parts-l" d="M4 10c0 0-1.89-6.42-.5-7s4.72.23 6.5 2.23" />
        <path className="la-cat__ear-r la-cat__fx-parts-r" d="M14 5.26c1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7" />
      </g>
      <g className="la-cat__face">
        <g className="la-cat__dots">
          <path d="M8 14v.5" />
          <path d="M16 14v.5" />
        </g>
        <g className="la-cat__fx-big" fill="currentColor" stroke="none" mask={`url(#${shineId})`}>
          <circle className="la-cat__fx-big-in la-cat__pupil la-cat__pupil-l" cx="7.8" cy="13.2" r="2.8" />
          <circle className="la-cat__fx-big-in la-cat__pupil la-cat__pupil-r" cx="16.2" cy="13.2" r="2.8" />
        </g>
        <path className="la-cat__fx-shut" strokeWidth="1.7" d="M5.8 13.4q2 2 4 0M14.2 13.4q2 2 4 0" />
        <path d="M11.25 16.25h1.5L12 17z" />
        <path className="la-cat__fx-smile" pathLength={1} strokeWidth="1.3" d="M9.7 17.6c.5 1.2 2 1 2.3-.6.3 1.6 1.8 1.8 2.3.6" />
      </g>
    </svg>
  )
}

export default CatIcon
