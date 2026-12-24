import type { SVGProps } from 'react'

export interface ChessKnightPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Secretly a unicorn: the horse ducks its head, tosses it up and a big horn shoots out of its forehead; a star
// twinkles at the point, it holds the pose proudly, and then the horn slips back in and it is an ordinary knight
// again. The twinkle is allowed to leave the frame.
const css = `
.la-chess-knight-playful { overflow: visible; }
.la-chess-knight-playful .la-chess-knight-playful__head { transform-box: view-box; transform-origin: 14px 18px; }
.la-chess-knight-playful .la-chess-knight-playful__fx-horn { opacity: 0; transform-box: view-box; transform-origin: 6px 7.8px; }
.la-chess-knight-playful .la-chess-knight-playful__fx-star { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-chess-knight-playful:hover .la-chess-knight-playful__head, .la-chess-knight-playful.la-on .la-chess-knight-playful__head { animation: la-chess-knight-playful-toss 1.25s both; }
.la-chess-knight-playful:hover .la-chess-knight-playful__fx-horn, .la-chess-knight-playful.la-on .la-chess-knight-playful__fx-horn { animation: la-chess-knight-playful-horn 1.25s both; }
.la-chess-knight-playful:hover .la-chess-knight-playful__fx-star, .la-chess-knight-playful.la-on .la-chess-knight-playful__fx-star { animation: la-chess-knight-playful-twinkle 1.25s both; }
@keyframes la-chess-knight-playful-toss {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.4%, 17.6% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 65.6% { transform: rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.4%, 100% { transform: none; }
}
@keyframes la-chess-knight-playful-horn {
  0% { opacity: 0; transform: scale(.15); animation-timing-function: steps(1, end); }
  17.6% { opacity: 1; transform: scale(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 68.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.8% { opacity: 1; transform: scale(.15); animation-timing-function: steps(1, end); }
  80.88%, 100% { opacity: 0; transform: scale(.15); }
}
@keyframes la-chess-knight-playful-twinkle {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  31.2% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.6% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  53.68%, 100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-chess-knight-playful .la-chess-knight-playful__head, .la-chess-knight-playful .la-chess-knight-playful__fx-horn, .la-chess-knight-playful .la-chess-knight-playful__fx-star { animation: none !important; } }
`

export function ChessKnightPlayfulIcon({ size = 24, animate, className, ...props }: ChessKnightPlayfulIconProps) {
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
      className={`la-chess-knight-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
      <g className="la-chess-knight-playful__head">
        <path className="la-chess-knight-playful__fx-horn" fill="currentColor" strokeWidth={1.2} d="M6.4 6.5 5.2 9.5-1 1.6z" />
        <path d="M16.5 18c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456" />
        <path d="m15 5 1.425-1.425" />
        <path d="m17 8 1.53-1.53" />
        <path d="M9.713 12.185 7 18" />
      </g>
      <path className="la-chess-knight-playful__fx-star" fill="currentColor" strokeWidth={.8} d="M-2.4 -6.2L-1.65 -3.55 1 -2.8 -1.65 -2.05 -2.4 0.6 -3.15 -2.05 -5.8 -2.8 -3.15 -3.55z" />
    </svg>
  )
}

export default ChessKnightPlayfulIcon
