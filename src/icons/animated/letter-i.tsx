import type { SVGProps } from 'react'

export interface LetterIIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// I is me! The I grows a head, two arms swing out of its sides and its feet step apart, and there I am, waving hello
// and hopping for joy; then the arms and legs snap back in line.
const css = `
.la-letter-i .la-letter-i__fx-head { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-i .la-letter-i__fx-leg-l { transform-box: view-box; transform-origin: 12px 15px; }
.la-letter-i .la-letter-i__fx-leg-r { transform-box: view-box; transform-origin: 12px 15px; }
.la-letter-i .la-letter-i__fx-arm-l { transform-box: view-box; transform-origin: 12px 10px; }
.la-letter-i .la-letter-i__fx-arm-r { transform-box: view-box; transform-origin: 12px 10px; }
.la-letter-i .la-letter-i__fx-leg-l, .la-letter-i .la-letter-i__fx-leg-r, .la-letter-i .la-letter-i__fx-arm-l, .la-letter-i .la-letter-i__fx-arm-r { opacity: 0; }
.la-letter-i:hover .la-letter-i__letter, .la-letter-i.la-on .la-letter-i__letter { animation: la-letter-i-trunk 1.25s both; }
.la-letter-i:hover .la-letter-i__fx-head, .la-letter-i.la-on .la-letter-i__fx-head { animation: la-letter-i-head 1.25s both; }
.la-letter-i:hover .la-letter-i__fx-leg-l, .la-letter-i.la-on .la-letter-i__fx-leg-l { animation: la-letter-i-leg-l-show 1.25s both, la-letter-i-leg-l 1.25s both; }
.la-letter-i:hover .la-letter-i__fx-leg-r, .la-letter-i.la-on .la-letter-i__fx-leg-r { animation: la-letter-i-leg-l-show 1.25s both, la-letter-i-leg-r 1.25s both; }
.la-letter-i:hover .la-letter-i__fx-arm-l, .la-letter-i.la-on .la-letter-i__fx-arm-l { animation: la-letter-i-leg-l-show 1.25s both, la-letter-i-arm-l 1.25s both; }
.la-letter-i:hover .la-letter-i__fx-arm-r, .la-letter-i.la-on .la-letter-i__fx-arm-r { animation: la-letter-i-leg-l-show 1.25s both, la-letter-i-arm-r 1.25s both; }
.la-letter-i:hover .la-letter-i__me, .la-letter-i.la-on .la-letter-i__me { animation: la-letter-i-hop 1.25s both; }
@keyframes la-letter-i-trunk {
  0% { d: path("M12 20V4"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.6% { d: path("M12 15V9.4"); animation-timing-function: linear; }
  80% { d: path("M12 15V9.4"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.2%, 100% { d: path("M12 20V4"); }
}
@keyframes la-letter-i-head {
  0% { opacity: 0; transform: scale(0.2); animation-timing-function: steps(1, end); }
  7.2% { opacity: 1; transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.6% { opacity: 1; transform: none; animation-timing-function: linear; }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.2% { opacity: 1; transform: scale(0.2); animation-timing-function: steps(1, end); }
  87.28%, 100% { opacity: 0; transform: scale(0.2); }
}
@keyframes la-letter-i-leg-l-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; animation-timing-function: steps(1, end); }
  95.2%, 100% { opacity: 0; }
}
@keyframes la-letter-i-leg-l {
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
@keyframes la-letter-i-leg-r {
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
@keyframes la-letter-i-arm-l {
  0% { transform: none; animation-timing-function: linear; }
  8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.6% { transform: rotate(52deg); animation-timing-function: linear; }
  80% { transform: rotate(52deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.8%, 100% { transform: none; }
}
@keyframes la-letter-i-arm-r {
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
@keyframes la-letter-i-hop {
  0% { transform: none; animation-timing-function: linear; }
  32% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.2% { transform: translate(0px, -1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.4% { transform: none; animation-timing-function: linear; }
  48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.2% { transform: translate(0px, -1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.4%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-i .la-letter-i__letter, .la-letter-i .la-letter-i__fx-head, .la-letter-i .la-letter-i__fx-leg-l, .la-letter-i .la-letter-i__fx-leg-r, .la-letter-i .la-letter-i__fx-arm-l, .la-letter-i .la-letter-i__fx-arm-r, .la-letter-i .la-letter-i__me { animation: none !important; } }
`

export function LetterIIcon({ size = 24, animate, className, ...props }: LetterIIconProps) {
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
      className={`la-letter-i${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letter-i__me">
        <circle className="la-letter-i__fx-head" cx="12" cy="5.2" r="2.8" fill="currentColor" stroke="none" />
        <path className="la-letter-i__letter" d="M12 20V4" />
        <path className="la-letter-i__fx-arm-l" d="M12 10v5.6" />
        <path className="la-letter-i__fx-arm-r" d="M12 10v5.6" />
        <path className="la-letter-i__fx-leg-l" d="M12 15v6" />
        <path className="la-letter-i__fx-leg-r" d="M12 15v6" />
      </g>
    </svg>
  )
}

export default LetterIIcon
