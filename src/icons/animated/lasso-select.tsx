import type { SVGProps } from 'react'

export interface LassoSelectIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lasso tool: a star turns up inside the loose loop, the loop is pulled tight round it, the pointer clicks and the
// star is selected, solid; then it is let go and the loop springs open.
const css = `
.la-lasso-select .la-lasso-select__fx-star, .la-lasso-select .la-lasso-select__fx-solid { opacity: 0; }
.la-lasso-select .la-lasso-select__fx-star { transform-box: view-box; transform-origin: 8.8px 8.9px; }
.la-lasso-select:hover .la-lasso-select__rope, .la-lasso-select.la-on .la-lasso-select__rope { animation: la-lasso-select-cinch 1.25s both; }
.la-lasso-select:hover .la-lasso-select__tail, .la-lasso-select.la-on .la-lasso-select__tail { animation: la-lasso-select-tail 1.25s both; }
.la-lasso-select:hover .la-lasso-select__fx-star, .la-lasso-select.la-on .la-lasso-select__fx-star { animation: la-lasso-select-star 1.25s both; }
.la-lasso-select:hover .la-lasso-select__fx-solid, .la-lasso-select.la-on .la-lasso-select__fx-solid { animation: la-lasso-select-solid 1.25s steps(1, end) both; }
.la-lasso-select:hover .la-lasso-select__pointer, .la-lasso-select.la-on .la-lasso-select__pointer { animation: la-lasso-select-click 1.25s both; }
@keyframes la-lasso-select-cinch {
  0% { d: path("M3.34 14A6.8 6.8 0 0 1 2 10c0-4.42 4.48-8 10-8s10 3.58 10 8a7.2 7.2 0 0 1-.33 2"); animation-timing-function: linear; }
  21.6% { d: path("M3.34 14A6.8 6.8 0 0 1 2 10c0-4.42 4.48-8 10-8s10 3.58 10 8a7.2 7.2 0 0 1-.33 2"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.4% { d: path("M4.4 13A6.2 6.2 0 0 1 2.6 8.6c0-3.42 2.78-6.2 6.2-6.2s6.2 2.78 6.2 6.2a6.2 6.2 0 0 1-.05.7"); animation-timing-function: linear; }
  72% { d: path("M4.4 13A6.2 6.2 0 0 1 2.6 8.6c0-3.42 2.78-6.2 6.2-6.2s6.2 2.78 6.2 6.2a6.2 6.2 0 0 1-.05.7"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.4% { d: path("M3.34 14A6.8 6.8 0 0 1 2 10c0-4.42 4.48-8 10-8s10 3.58 10 8a7.2 7.2 0 0 1-.33 2"); animation-timing-function: linear; }
  100% { d: path("M3.34 14A6.8 6.8 0 0 1 2 10c0-4.42 4.48-8 10-8s10 3.58 10 8a7.2 7.2 0 0 1-.33 2"); }
}
@keyframes la-lasso-select-tail {
  0% { d: path("M7 16.93c.96.43 1.96.74 2.99.91"); animation-timing-function: linear; }
  21.6% { d: path("M7 16.93c.96.43 1.96.74 2.99.91"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.4% { d: path("M7.6 14.7c.8.15 1.6.15 2.4 0"); animation-timing-function: linear; }
  72% { d: path("M7.6 14.7c.8.15 1.6.15 2.4 0"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.4% { d: path("M7 16.93c.96.43 1.96.74 2.99.91"); animation-timing-function: linear; }
  100% { d: path("M7 16.93c.96.43 1.96.74 2.99.91"); }
}
@keyframes la-lasso-select-star {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.4% { opacity: 1; transform: none; animation-timing-function: linear; }
  70.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.8% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  80.88% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-lasso-select-click {
  0% { transform: none; animation-timing-function: linear; }
  21.6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.4% { transform: translate(1.2px, 1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.8% { transform: translate(-.8px, -.8px); animation-timing-function: linear; }
  48% { transform: translate(-.8px, -.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.8% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-lasso-select-solid {
  0% { opacity: 0; }
  40% { opacity: 1; }
  80.8% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-lasso-select .la-lasso-select__rope, .la-lasso-select .la-lasso-select__tail, .la-lasso-select .la-lasso-select__fx-star, .la-lasso-select .la-lasso-select__fx-solid, .la-lasso-select .la-lasso-select__pointer { animation: none !important; } }
`

export function LassoSelectIcon({ size = 24, animate, className, ...props }: LassoSelectIconProps) {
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
      className={`la-lasso-select${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M7 22a5 5 0 0 1-2-4" />
      <path className="la-lasso-select__tail" d="M7 16.93c.96.43 1.96.74 2.99.91" />
      <path className="la-lasso-select__rope" d="M3.34 14A6.8 6.8 0 0 1 2 10c0-4.42 4.48-8 10-8s10 3.58 10 8a7.2 7.2 0 0 1-.33 2" />
      <path d="M5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4" />
      <g className="la-lasso-select__fx-star">
        <path className="la-lasso-select__fx-star-outline" strokeWidth={1.6} d="M8.8 5.3L9.86 7.44L12.22 7.79L10.51 9.46L10.92 11.81L8.8 10.7L6.68 11.81L7.09 9.46L5.38 7.79L7.74 7.44z" />
        <path className="la-lasso-select__fx-solid" fill="currentColor" strokeWidth={1.6} d="M8.8 5.3L9.86 7.44L12.22 7.79L10.51 9.46L10.92 11.81L8.8 10.7L6.68 11.81L7.09 9.46L5.38 7.79L7.74 7.44z" />
      </g>
      <path className="la-lasso-select__pointer" d="M14.33 22h-.09a.35.35 0 0 1-.24-.32v-10a.34.34 0 0 1 .33-.34c.08 0 .15.03.21.08l7.34 6a.33.33 0 0 1-.21.59h-4.49l-2.57 3.85a.35.35 0 0 1-.28.14" />
    </svg>
  )
}

export default LassoSelectIcon
