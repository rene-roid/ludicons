import { type SVGProps } from 'react'

export interface ComponentPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Falling blocks: the four pieces straighten up and click together into a T, then the right one drops a row, then
// the left one, and the finished row lights up, line complete; the light goes out and they spring apart into their places again.
const css = `
.la-component-playful .la-component-playful__fx-ink { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-component-playful .la-component-playful__top, .la-component-playful .la-component-playful__right, .la-component-playful .la-component-playful__bottom, .la-component-playful .la-component-playful__left { transform-box: fill-box; transform-origin: center; }
.la-component-playful:hover .la-component-playful__left, .la-component-playful.la-on .la-component-playful__left { animation: la-component-playful-left 1.15s both; }
.la-component-playful:hover .la-component-playful__top, .la-component-playful.la-on .la-component-playful__top { animation: la-component-playful-top 1.15s both; }
.la-component-playful:hover .la-component-playful__right, .la-component-playful.la-on .la-component-playful__right { animation: la-component-playful-right 1.15s both; }
.la-component-playful:hover .la-component-playful__bottom, .la-component-playful.la-on .la-component-playful__bottom { animation: la-component-playful-bottom 1.15s both; }
.la-component-playful:hover .la-component-playful__fx-ink, .la-component-playful.la-on .la-component-playful__fx-ink { animation: la-component-playful-ink 1.15s both; }
@keyframes la-component-playful-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.65%, 43.48% { transform: translate(1.26px, -2.68px) rotate(45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.43%, 76.52% { transform: translate(1.26px, 2.68px) rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.52%, 100% { transform: none; }
}
@keyframes la-component-playful-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.65%, 76.52% { transform: translate(0px, 3.94px) rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.52%, 100% { transform: none; }
}
@keyframes la-component-playful-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.65%, 26.96% { transform: translate(-1.26px, -2.68px) rotate(45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.91%, 76.52% { transform: translate(-1.26px, 2.68px) rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.52%, 100% { transform: none; }
}
@keyframes la-component-playful-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.65%, 76.52% { transform: translate(0px, -3.94px) rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.52%, 100% { transform: none; }
}
@keyframes la-component-playful-ink {
  0%, 51.3% { transform: scale(0); animation-timing-function: cubic-bezier(.25, .5, .3, 1); }
  58.26%, 66.96% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  79.13%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-component-playful .la-component-playful__fx-ink, .la-component-playful .la-component-playful__left, .la-component-playful .la-component-playful__top, .la-component-playful .la-component-playful__right, .la-component-playful .la-component-playful__bottom { animation: none !important; } }
`

export function ComponentPlayfulIcon({ size = 24, animate, className, ...props }: ComponentPlayfulIconProps) {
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
      className={`la-component-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-component-playful__right">
        <path d="M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" />
        <path className="la-component-playful__fx-ink" fill="currentColor" stroke="none" d="M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" />
      </g>
      <g className="la-component-playful__left">
        <path d="M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z" />
        <path className="la-component-playful__fx-ink" fill="currentColor" stroke="none" d="M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z" />
      </g>
      <g className="la-component-playful__bottom">
        <path d="M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z" />
        <path className="la-component-playful__fx-ink" fill="currentColor" stroke="none" d="M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z" />
      </g>
      <g className="la-component-playful__top">
        <path d="M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" />
      </g>
    </svg>
  )
}

export default ComponentPlayfulIcon
