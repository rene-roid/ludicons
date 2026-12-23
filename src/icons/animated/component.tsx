import { type SVGProps } from 'react'

export interface ComponentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Falling blocks: the four pieces straighten up and click together into a T, then the right one drops a row, then
// the left one, and the finished row flashes, line complete; then they spring apart into their places again.
const css = `
.la-component .la-component__top, .la-component .la-component__right, .la-component .la-component__bottom, .la-component .la-component__left { transform-box: fill-box; transform-origin: center; }
.la-component:hover .la-component__left, .la-component.la-on .la-component__left { animation: la-component-left 1.15s both; }
.la-component:hover .la-component__top, .la-component.la-on .la-component__top { animation: la-component-top 1.15s both; }
.la-component:hover .la-component__right, .la-component.la-on .la-component__right { animation: la-component-right 1.15s both; }
.la-component:hover .la-component__bottom, .la-component.la-on .la-component__bottom { animation: la-component-bottom 1.15s both; }
@keyframes la-component-left {
  0% { transform: none; fill: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.65% { transform: translate(1.26px, -2.68px) rotate(45deg); fill: none; animation-timing-function: linear; }
  26.96% { transform: translate(1.26px, -2.68px) rotate(45deg); fill: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.91% { transform: translate(1.26px, -2.68px) rotate(45deg); fill: none; animation-timing-function: linear; }
  43.48% { transform: translate(1.26px, -2.68px) rotate(45deg); fill: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.43% { transform: translate(1.26px, 2.68px) rotate(45deg); fill: none; animation-timing-function: steps(1, end); }
  53.04% { transform: translate(1.26px, 2.68px) rotate(45deg); fill: currentColor; animation-timing-function: steps(1, end); }
  60% { transform: translate(1.26px, 2.68px) rotate(45deg); fill: none; animation-timing-function: steps(1, end); }
  65.22% { transform: translate(1.26px, 2.68px) rotate(45deg); fill: currentColor; animation-timing-function: steps(1, end); }
  77.39% { transform: translate(1.26px, 2.68px) rotate(45deg); fill: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65% { transform: none; fill: none; }
  100% { transform: none; fill: none; }
}
@keyframes la-component-top {
  0% { transform: none; fill: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.65% { transform: translate(0px, 3.94px) rotate(45deg); fill: none; animation-timing-function: linear; }
  26.96% { transform: translate(0px, 3.94px) rotate(45deg); fill: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.91% { transform: translate(0px, 3.94px) rotate(45deg); fill: none; animation-timing-function: linear; }
  43.48% { transform: translate(0px, 3.94px) rotate(45deg); fill: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.43% { transform: translate(0px, 3.94px) rotate(45deg); fill: none; animation-timing-function: steps(1, end); }
  53.04% { transform: translate(0px, 3.94px) rotate(45deg); fill: none; animation-timing-function: steps(1, end); }
  60% { transform: translate(0px, 3.94px) rotate(45deg); fill: none; animation-timing-function: steps(1, end); }
  65.22% { transform: translate(0px, 3.94px) rotate(45deg); fill: none; animation-timing-function: steps(1, end); }
  77.39% { transform: translate(0px, 3.94px) rotate(45deg); fill: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65% { transform: none; fill: none; }
  100% { transform: none; fill: none; }
}
@keyframes la-component-right {
  0% { transform: none; fill: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.65% { transform: translate(-1.26px, -2.68px) rotate(45deg); fill: none; animation-timing-function: linear; }
  26.96% { transform: translate(-1.26px, -2.68px) rotate(45deg); fill: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.91% { transform: translate(-1.26px, 2.68px) rotate(45deg); fill: none; animation-timing-function: linear; }
  43.48% { transform: translate(-1.26px, 2.68px) rotate(45deg); fill: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.43% { transform: translate(-1.26px, 2.68px) rotate(45deg); fill: none; animation-timing-function: steps(1, end); }
  53.04% { transform: translate(-1.26px, 2.68px) rotate(45deg); fill: currentColor; animation-timing-function: steps(1, end); }
  60% { transform: translate(-1.26px, 2.68px) rotate(45deg); fill: none; animation-timing-function: steps(1, end); }
  65.22% { transform: translate(-1.26px, 2.68px) rotate(45deg); fill: currentColor; animation-timing-function: steps(1, end); }
  77.39% { transform: translate(-1.26px, 2.68px) rotate(45deg); fill: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65% { transform: none; fill: none; }
  100% { transform: none; fill: none; }
}
@keyframes la-component-bottom {
  0% { transform: none; fill: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.65% { transform: translate(0px, -3.94px) rotate(45deg); fill: none; animation-timing-function: linear; }
  26.96% { transform: translate(0px, -3.94px) rotate(45deg); fill: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.91% { transform: translate(0px, -3.94px) rotate(45deg); fill: none; animation-timing-function: linear; }
  43.48% { transform: translate(0px, -3.94px) rotate(45deg); fill: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.43% { transform: translate(0px, -3.94px) rotate(45deg); fill: none; animation-timing-function: steps(1, end); }
  53.04% { transform: translate(0px, -3.94px) rotate(45deg); fill: currentColor; animation-timing-function: steps(1, end); }
  60% { transform: translate(0px, -3.94px) rotate(45deg); fill: none; animation-timing-function: steps(1, end); }
  65.22% { transform: translate(0px, -3.94px) rotate(45deg); fill: currentColor; animation-timing-function: steps(1, end); }
  77.39% { transform: translate(0px, -3.94px) rotate(45deg); fill: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65% { transform: none; fill: none; }
  100% { transform: none; fill: none; }
}
@media (prefers-reduced-motion: reduce) { .la-component .la-component__left, .la-component .la-component__top, .la-component .la-component__right, .la-component .la-component__bottom { animation: none !important; } }
`

export function ComponentIcon({ size = 24, animate, className, ...props }: ComponentIconProps) {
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
      className={`la-component${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-component__right" d="M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" />
      <path className="la-component__left" d="M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z" />
      <path className="la-component__bottom" d="M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z" />
      <path className="la-component__top" d="M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" />
    </svg>
  )
}

export default ComponentIcon
