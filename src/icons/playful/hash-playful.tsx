import { type SVGProps } from 'react'

export interface HashPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Noughts and crosses: the bars open into a board, the marks go down in turn, X wins on the diagonal and flashes, and
// the board is cleared.
const css = `
.la-hash-playful .la-hash-playful__fx-x1, .la-hash-playful .la-hash-playful__fx-x2, .la-hash-playful .la-hash-playful__fx-x3, .la-hash-playful .la-hash-playful__fx-o1, .la-hash-playful .la-hash-playful__fx-o2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-hash-playful:hover .la-hash-playful__left, .la-hash-playful.la-on .la-hash-playful__left { animation: la-hash-playful-left 1.3s both; }
.la-hash-playful:hover .la-hash-playful__right, .la-hash-playful.la-on .la-hash-playful__right { animation: la-hash-playful-right 1.3s both; }
.la-hash-playful:hover .la-hash-playful__top, .la-hash-playful.la-on .la-hash-playful__top { animation: la-hash-playful-top 1.3s both; }
.la-hash-playful:hover .la-hash-playful__bottom, .la-hash-playful.la-on .la-hash-playful__bottom { animation: la-hash-playful-bottom 1.3s both; }
.la-hash-playful:hover .la-hash-playful__fx-x1, .la-hash-playful.la-on .la-hash-playful__fx-x1 { animation: la-hash-playful-x1 1.3s both; }
.la-hash-playful:hover .la-hash-playful__fx-o1, .la-hash-playful.la-on .la-hash-playful__fx-o1 { animation: la-hash-playful-o1 1.3s both; }
.la-hash-playful:hover .la-hash-playful__fx-x2, .la-hash-playful.la-on .la-hash-playful__fx-x2 { animation: la-hash-playful-x2 1.3s both; }
.la-hash-playful:hover .la-hash-playful__fx-o2, .la-hash-playful.la-on .la-hash-playful__fx-o2 { animation: la-hash-playful-o2 1.3s both; }
.la-hash-playful:hover .la-hash-playful__fx-x3, .la-hash-playful.la-on .la-hash-playful__fx-x3 { animation: la-hash-playful-x3 1.3s both; }
@keyframes la-hash-playful-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12%, 84% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-hash-playful-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12%, 84% { transform: translateX(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-hash-playful-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12%, 84% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-hash-playful-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12%, 84% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-hash-playful-x1 {
  0%, 13.9% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  14% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19%, 62% { opacity: 1; transform: none; animation-timing-function: steps(1, start); }
  62.1%, 66.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  67%, 82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, start); }
  87.1%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-hash-playful-o1 {
  0%, 23.9% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  24% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29%, 62% { opacity: 1; transform: none; animation-timing-function: steps(1, start); }
  62.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-hash-playful-x2 {
  0%, 33.9% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39%, 62% { opacity: 1; transform: none; animation-timing-function: steps(1, start); }
  62.1%, 66.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  67%, 82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, start); }
  87.1%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-hash-playful-o2 {
  0%, 43.9% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49%, 62% { opacity: 1; transform: none; animation-timing-function: steps(1, start); }
  62.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-hash-playful-x3 {
  0%, 53.9% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  54% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 62% { opacity: 1; transform: none; animation-timing-function: steps(1, start); }
  62.1%, 66.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  67%, 82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, start); }
  87.1%, 100% { opacity: 0; transform: scale(.4); }
}
@media (prefers-reduced-motion: reduce) { .la-hash-playful .la-hash-playful__left, .la-hash-playful .la-hash-playful__right, .la-hash-playful .la-hash-playful__top, .la-hash-playful .la-hash-playful__bottom, .la-hash-playful .la-hash-playful__fx-x1, .la-hash-playful .la-hash-playful__fx-o1, .la-hash-playful .la-hash-playful__fx-x2, .la-hash-playful .la-hash-playful__fx-o2, .la-hash-playful .la-hash-playful__fx-x3 { animation: none !important; } }
`

export function HashPlayfulIcon({ size = 24, animate, className, ...props }: HashPlayfulIconProps) {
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
      className={`la-hash-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <line className="la-hash-playful__top" x1="4" x2="20" y1="9" y2="9" />
      <line className="la-hash-playful__bottom" x1="4" x2="20" y1="15" y2="15" />
      <line className="la-hash-playful__left" x1="10" x2="8" y1="3" y2="21" />
      <line className="la-hash-playful__right" x1="16" x2="14" y1="3" y2="21" />
      <path className="la-hash-playful__fx-x1" strokeWidth={1.8} d="M10.8 10.8l2.4 2.4M13.2 10.8l-2.4 2.4" />
      <circle className="la-hash-playful__fx-o1" strokeWidth={1.6} cx="3.7" cy="12" r="1.5" />
      <path className="la-hash-playful__fx-x2" strokeWidth={1.8} d="M3.4 2.8l2.4 2.4M5.8 2.8l-2.4 2.4" />
      <circle className="la-hash-playful__fx-o2" strokeWidth={1.6} cx="20.3" cy="4" r="1.5" />
      <path className="la-hash-playful__fx-x3" strokeWidth={1.8} d="M18.2 18.8l2.4 2.4M20.6 18.8l-2.4 2.4" />
    </svg>
  )
}

export default HashPlayfulIcon
