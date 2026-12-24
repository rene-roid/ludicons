import type { SVGProps } from 'react'

export interface LetterIPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// I is me! The I grows a head, two arms swing out of its sides and its feet step apart, and there I am, waving hello
// and hopping for joy; then the arms and legs snap back in line.
const css = `
.la-letter-i-playful .la-letter-i-playful__fx-head { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-i-playful .la-letter-i-playful__fx-leg-l { transform-box: view-box; transform-origin: 12px 15px; }
.la-letter-i-playful .la-letter-i-playful__fx-leg-r { transform-box: view-box; transform-origin: 12px 15px; }
.la-letter-i-playful .la-letter-i-playful__fx-arm-l { transform-box: view-box; transform-origin: 12px 10px; }
.la-letter-i-playful .la-letter-i-playful__fx-arm-r { transform-box: view-box; transform-origin: 12px 10px; }
.la-letter-i-playful .la-letter-i-playful__fx-leg-l, .la-letter-i-playful .la-letter-i-playful__fx-leg-r, .la-letter-i-playful .la-letter-i-playful__fx-arm-l, .la-letter-i-playful .la-letter-i-playful__fx-arm-r { opacity: 0; }
.la-letter-i-playful:hover .la-letter-i-playful__fx-head, .la-letter-i-playful.la-on .la-letter-i-playful__fx-head { animation: la-letter-i-playful-head 1.25s both; }
.la-letter-i-playful:hover .la-letter-i-playful__fx-leg-l, .la-letter-i-playful.la-on .la-letter-i-playful__fx-leg-l { animation: la-letter-i-playful-leg-l-show 1.25s both, la-letter-i-playful-leg-l 1.25s both; }
.la-letter-i-playful:hover .la-letter-i-playful__fx-leg-r, .la-letter-i-playful.la-on .la-letter-i-playful__fx-leg-r { animation: la-letter-i-playful-leg-l-show 1.25s both, la-letter-i-playful-leg-r 1.25s both; }
.la-letter-i-playful:hover .la-letter-i-playful__fx-arm-l, .la-letter-i-playful.la-on .la-letter-i-playful__fx-arm-l { animation: la-letter-i-playful-leg-l-show 1.25s both, la-letter-i-playful-arm-l 1.25s both; }
.la-letter-i-playful:hover .la-letter-i-playful__fx-arm-r, .la-letter-i-playful.la-on .la-letter-i-playful__fx-arm-r { animation: la-letter-i-playful-leg-l-show 1.25s both, la-letter-i-playful-arm-r 1.25s both; }
.la-letter-i-playful:hover .la-letter-i-playful__me, .la-letter-i-playful.la-on .la-letter-i-playful__me { animation: la-letter-i-playful-hop 1.25s both; }
.la-letter-i-playful:hover .la-letter-i-playful__letter, .la-letter-i-playful.la-on .la-letter-i-playful__letter { animation: la-letter-i-playful-trunk 1.25s both; }
@keyframes la-letter-i-playful-head {
  0% { opacity: 0; transform: scale(0.2); animation-timing-function: steps(1, end); }
  7.2% { opacity: 1; transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.6% { opacity: 1; transform: none; animation-timing-function: linear; }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.2% { opacity: 1; transform: scale(0.2); animation-timing-function: steps(1, end); }
  87.28%, 100% { opacity: 0; transform: scale(0.2); }
}
@keyframes la-letter-i-playful-leg-l-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; animation-timing-function: steps(1, end); }
  95.2%, 100% { opacity: 0; }
}
@keyframes la-letter-i-playful-leg-l {
  0% { transform: none; animation-timing-function: linear; }
  4.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.6% { transform: rotate(30deg); animation-timing-function: linear; }
  32% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.4% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.4% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.4% { transform: rotate(30deg); animation-timing-function: linear; }
  80% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.8%, 100% { transform: none; }
}
@keyframes la-letter-i-playful-leg-r {
  0% { transform: none; animation-timing-function: linear; }
  4.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.6% { transform: rotate(-30deg); animation-timing-function: linear; }
  32% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.4% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.4% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.4% { transform: rotate(-30deg); animation-timing-function: linear; }
  80% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.8%, 100% { transform: none; }
}
@keyframes la-letter-i-playful-arm-l {
  0% { transform: none; animation-timing-function: linear; }
  8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.6% { transform: rotate(52deg); animation-timing-function: linear; }
  80% { transform: rotate(52deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.8%, 100% { transform: none; }
}
@keyframes la-letter-i-playful-arm-r {
  0% { transform: none; animation-timing-function: linear; }
  8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: rotate(-128deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  32.8% { transform: rotate(-92deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  41.6% { transform: rotate(-128deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  50.4% { transform: rotate(-92deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  59.2% { transform: rotate(-128deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  68% { transform: rotate(-92deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  78.4% { transform: rotate(-92deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.8%, 100% { transform: none; }
}
@keyframes la-letter-i-playful-hop {
  0% { transform: none; animation-timing-function: linear; }
  32% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.2% { transform: translate(0px, -1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.4% { transform: none; animation-timing-function: linear; }
  48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.2% { transform: translate(0px, -1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.4%, 100% { transform: none; }
}
@keyframes la-letter-i-playful-trunk {
  0% { stroke-dasharray: 16.1 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.6%, 80% { stroke-dasharray: 5.6 40; stroke-dashoffset: -5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.2%, 100% { stroke-dasharray: 16.1 40; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-i-playful .la-letter-i-playful__fx-head, .la-letter-i-playful .la-letter-i-playful__fx-leg-l, .la-letter-i-playful .la-letter-i-playful__fx-leg-r, .la-letter-i-playful .la-letter-i-playful__fx-arm-l, .la-letter-i-playful .la-letter-i-playful__fx-arm-r, .la-letter-i-playful .la-letter-i-playful__me, .la-letter-i-playful .la-letter-i-playful__letter { animation: none !important; } }
`

export function LetterIPlayfulIcon({ size = 24, animate, className, ...props }: LetterIPlayfulIconProps) {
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
      className={`la-letter-i-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letter-i-playful__me">
        <circle className="la-letter-i-playful__fx-head" cx="12" cy="5.2" r="2.8" fill="currentColor" stroke="none" />
        <path className="la-letter-i-playful__letter" d="M12 20V4" />
        <path className="la-letter-i-playful__fx-arm-l" d="M12 10v5.6" />
        <path className="la-letter-i-playful__fx-arm-r" d="M12 10v5.6" />
        <path className="la-letter-i-playful__fx-leg-l" d="M12 15v6" />
        <path className="la-letter-i-playful__fx-leg-r" d="M12 15v6" />
      </g>
    </svg>
  )
}

export default LetterIPlayfulIcon
