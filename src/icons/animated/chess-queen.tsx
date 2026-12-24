import type { SVGProps } from 'react'

export interface ChessQueenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Showing off: the queen juggles her crown jewels. They turn solid and are tossed round from point to point, two short
// hops and one high throw back over the top, three times, until each jewel is home on its own point; the crown dips
// with every toss. The high throw is let leave the frame.
const css = `
.la-chess-queen { overflow: visible; }
.la-chess-queen:hover .la-chess-queen__jewel-1, .la-chess-queen.la-on .la-chess-queen__jewel-1 { animation: la-chess-queen-jewel-1 1.25s both; }
.la-chess-queen:hover .la-chess-queen__jewel-2, .la-chess-queen.la-on .la-chess-queen__jewel-2 { animation: la-chess-queen-jewel-2 1.25s both; }
.la-chess-queen:hover .la-chess-queen__jewel-3, .la-chess-queen.la-on .la-chess-queen__jewel-3 { animation: la-chess-queen-jewel-3 1.25s both; }
.la-chess-queen:hover .la-chess-queen__crown, .la-chess-queen.la-on .la-chess-queen__crown { animation: la-chess-queen-toss 1.25s both; }
@keyframes la-chess-queen-jewel-1 {
  0% { transform: none; fill: transparent; animation-timing-function: linear; }
  7.2% { transform: none; fill: currentColor; animation-timing-function: linear; }
  11.2% { transform: none; fill: currentColor; animation-timing-function: linear; }
  14.6% { transform: translate(1.36px, -2.63px); fill: currentColor; animation-timing-function: linear; }
  17.8% { transform: translate(2.64px, -4.31px); fill: currentColor; animation-timing-function: linear; }
  21.2% { transform: translate(4px, -5.25px); fill: currentColor; animation-timing-function: linear; }
  24.6% { transform: translate(5.36px, -5.33px); fill: currentColor; animation-timing-function: linear; }
  27.8% { transform: translate(6.64px, -4.61px); fill: currentColor; animation-timing-function: linear; }
  31.2% { transform: translate(8px, -3px); fill: currentColor; animation-timing-function: linear; }
  39.2% { transform: translate(8px, -3px); fill: currentColor; animation-timing-function: linear; }
  42.6% { transform: translate(9.36px, -4.25px); fill: currentColor; animation-timing-function: linear; }
  45.8% { transform: translate(10.64px, -4.77px); fill: currentColor; animation-timing-function: linear; }
  49.2% { transform: translate(12px, -4.62px); fill: currentColor; animation-timing-function: linear; }
  52.6% { transform: translate(13.36px, -3.75px); fill: currentColor; animation-timing-function: linear; }
  55.8% { transform: translate(14.64px, -2.27px); fill: currentColor; animation-timing-function: linear; }
  59.2% { transform: translate(16px, 0px); fill: currentColor; animation-timing-function: linear; }
  67.96% { transform: translate(13.28px, -7.79px); fill: currentColor; animation-timing-function: linear; }
  72.44% { transform: translate(10.72px, -12.2px); fill: currentColor; animation-timing-function: linear; }
  77.2% { transform: translate(8px, -13.8px); fill: currentColor; animation-timing-function: linear; }
  81.96% { transform: translate(5.28px, -12.2px); fill: currentColor; animation-timing-function: linear; }
  86.44% { transform: translate(2.72px, -7.79px); fill: currentColor; animation-timing-function: linear; }
  91.2% { transform: none; fill: currentColor; animation-timing-function: linear; }
  100% { transform: none; fill: transparent; }
}
@keyframes la-chess-queen-jewel-2 {
  0% { transform: none; fill: transparent; animation-timing-function: linear; }
  7.2% { transform: none; fill: currentColor; animation-timing-function: linear; }
  11.2% { transform: none; fill: currentColor; animation-timing-function: linear; }
  14.6% { transform: translate(1.36px, -1.25px); fill: currentColor; animation-timing-function: linear; }
  17.8% { transform: translate(2.64px, -1.77px); fill: currentColor; animation-timing-function: linear; }
  21.2% { transform: translate(4px, -1.62px); fill: currentColor; animation-timing-function: linear; }
  24.6% { transform: translate(5.36px, -0.75px); fill: currentColor; animation-timing-function: linear; }
  27.8% { transform: translate(6.64px, 0.73px); fill: currentColor; animation-timing-function: linear; }
  31.2% { transform: translate(8px, 3px); fill: currentColor; animation-timing-function: linear; }
  39.96% { transform: translate(5.28px, -4.79px); fill: currentColor; animation-timing-function: linear; }
  44.44% { transform: translate(2.72px, -9.2px); fill: currentColor; animation-timing-function: linear; }
  49.2% { transform: translate(0px, -10.8px); fill: currentColor; animation-timing-function: linear; }
  53.96% { transform: translate(-2.72px, -9.2px); fill: currentColor; animation-timing-function: linear; }
  58.44% { transform: translate(-5.28px, -4.79px); fill: currentColor; animation-timing-function: linear; }
  63.2% { transform: translate(-8px, 3px); fill: currentColor; animation-timing-function: linear; }
  67.2% { transform: translate(-8px, 3px); fill: currentColor; animation-timing-function: linear; }
  70.6% { transform: translate(-6.64px, 0.37px); fill: currentColor; animation-timing-function: linear; }
  73.8% { transform: translate(-5.36px, -1.31px); fill: currentColor; animation-timing-function: linear; }
  77.2% { transform: translate(-4px, -2.25px); fill: currentColor; animation-timing-function: linear; }
  80.6% { transform: translate(-2.64px, -2.33px); fill: currentColor; animation-timing-function: linear; }
  83.8% { transform: translate(-1.36px, -1.61px); fill: currentColor; animation-timing-function: linear; }
  87.2% { transform: none; fill: currentColor; animation-timing-function: linear; }
  91.2% { transform: none; fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; fill: transparent; }
}
@keyframes la-chess-queen-jewel-3 {
  0% { transform: none; fill: transparent; animation-timing-function: linear; }
  7.2% { transform: none; fill: currentColor; animation-timing-function: linear; }
  11.96% { transform: translate(-2.72px, -7.79px); fill: currentColor; animation-timing-function: linear; }
  16.44% { transform: translate(-5.28px, -12.2px); fill: currentColor; animation-timing-function: linear; }
  21.2% { transform: translate(-8px, -13.8px); fill: currentColor; animation-timing-function: linear; }
  25.96% { transform: translate(-10.72px, -12.2px); fill: currentColor; animation-timing-function: linear; }
  30.44% { transform: translate(-13.28px, -7.79px); fill: currentColor; animation-timing-function: linear; }
  35.2% { transform: translate(-16px, 0px); fill: currentColor; animation-timing-function: linear; }
  39.2% { transform: translate(-16px, 0px); fill: currentColor; animation-timing-function: linear; }
  42.6% { transform: translate(-14.64px, -2.63px); fill: currentColor; animation-timing-function: linear; }
  45.8% { transform: translate(-13.36px, -4.31px); fill: currentColor; animation-timing-function: linear; }
  49.2% { transform: translate(-12px, -5.25px); fill: currentColor; animation-timing-function: linear; }
  52.6% { transform: translate(-10.64px, -5.33px); fill: currentColor; animation-timing-function: linear; }
  55.8% { transform: translate(-9.36px, -4.61px); fill: currentColor; animation-timing-function: linear; }
  59.2% { transform: translate(-8px, -3px); fill: currentColor; animation-timing-function: linear; }
  67.2% { transform: translate(-8px, -3px); fill: currentColor; animation-timing-function: linear; }
  70.6% { transform: translate(-6.64px, -4.25px); fill: currentColor; animation-timing-function: linear; }
  73.8% { transform: translate(-5.36px, -4.77px); fill: currentColor; animation-timing-function: linear; }
  77.2% { transform: translate(-4px, -4.62px); fill: currentColor; animation-timing-function: linear; }
  80.6% { transform: translate(-2.64px, -3.75px); fill: currentColor; animation-timing-function: linear; }
  83.8% { transform: translate(-1.36px, -2.27px); fill: currentColor; animation-timing-function: linear; }
  87.2% { transform: none; fill: currentColor; animation-timing-function: linear; }
  91.2% { transform: none; fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; fill: transparent; }
}
@keyframes la-chess-queen-toss {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.6% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.2% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63.2% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.2% { transform: translate(0px, 0.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chess-queen .la-chess-queen__jewel-1, .la-chess-queen .la-chess-queen__jewel-2, .la-chess-queen .la-chess-queen__jewel-3, .la-chess-queen .la-chess-queen__crown { animation: none !important; } }
`

export function ChessQueenIcon({ size = 24, animate, className, ...props }: ChessQueenIconProps) {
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
      className={`la-chess-queen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-chess-queen__crown">
        <path d="m10.68 5.499-.996 4.982a.65.65 0 0 1-1.131.295L5.885 7.663" />
        <path d="m13.32 5.5.995 4.98a.65.65 0 0 0 1.131.296l2.668-3.113" />
        <path d="M20.428 8.952 17.5 18" />
        <path d="M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
        <path d="M6.5 18 3.571 8.952" />
      </g>
      <circle className="la-chess-queen__jewel-2" cx="12" cy="4" r="2" />
      <circle className="la-chess-queen__jewel-3" cx="20" cy="7" r="2" />
      <circle className="la-chess-queen__jewel-1" cx="4" cy="7" r="2" />
    </svg>
  )
}

export default ChessQueenIcon
