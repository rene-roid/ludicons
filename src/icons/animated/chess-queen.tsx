import type { SVGProps } from 'react'

export interface ChessQueenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// foot down: the queen tips up on one corner of her base and stamps it down so hard that the three jewels jump off the points of her crown, then drop back on one after another
const css = `
.la-chess-queen { overflow: visible; }
.la-chess-queen__queen { transform-box: view-box; transform-origin: 12px 12px; }
.la-chess-queen:hover .la-chess-queen__queen, .la-chess-queen.la-on .la-chess-queen__queen { animation: la-chess-queen-stamp 1.2s linear both; }
.la-chess-queen:hover .la-chess-queen__jewel-l, .la-chess-queen.la-on .la-chess-queen__jewel-l { animation: la-chess-queen-left 1.2s both; }
.la-chess-queen:hover .la-chess-queen__jewel-c, .la-chess-queen.la-on .la-chess-queen__jewel-c { animation: la-chess-queen-mid 1.2s both; }
.la-chess-queen:hover .la-chess-queen__jewel-r, .la-chess-queen.la-on .la-chess-queen__jewel-r { animation: la-chess-queen-right 1.2s both; }
@keyframes la-chess-queen-stamp {
  0% { transform: none; }
  3.1% { transform: translate(-.07px, -.05px) rotate(-.4deg); }
  6.3% { transform: translate(-.3px, -.2px) rotate(-1.7deg); }
  9.4% { transform: translate(-.67px, -.44px) rotate(-3.76deg); }
  12.6% { transform: translate(-.51px, -.71px) rotate(-6.24deg); }
  15.7% { transform: translate(-.36px, -.92px) rotate(-8.3deg); }
  18.9% { transform: translate(-.28px, -1.04px) rotate(-9.6deg); }
  22%, 26% { transform: translate(-.25px, -1.08px) rotate(-10deg); }
  29% { transform: translate(-.28px, -1.04px) rotate(-9.64deg); }
  32% { transform: translate(-.35px, -.93px) rotate(-8.47deg); }
  35% { transform: translate(-.51px, -.7px) rotate(-6.2deg); }
  38%, 100% { transform: none; }
}
@keyframes la-chess-queen-left {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  54% { transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  72%, 100% { transform: none; }
}
@keyframes la-chess-queen-mid {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  58% { transform: translate(0px, -4.5px); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  81%, 100% { transform: none; }
}
@keyframes la-chess-queen-right {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  62% { transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chess-queen .la-chess-queen__queen, .la-chess-queen .la-chess-queen__jewel-l, .la-chess-queen .la-chess-queen__jewel-c, .la-chess-queen .la-chess-queen__jewel-r { animation: none !important; } }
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
      <g className="la-chess-queen__queen">
        <path d="m10.68 5.499-.996 4.982a.65.65 0 0 1-1.131.295L5.885 7.663" />
        <path d="m13.32 5.5.995 4.98a.65.65 0 0 0 1.131.296l2.668-3.113" />
        <path d="M20.428 8.952 17.5 18" />
        <path d="M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
        <path d="M6.5 18 3.571 8.952" />
        <circle className="la-chess-queen__jewel-l" cx="4" cy="7" r="2" />
        <circle className="la-chess-queen__jewel-c" cx="12" cy="4" r="2" />
        <circle className="la-chess-queen__jewel-r" cx="20" cy="7" r="2" />
      </g>
    </svg>
  )
}

export default ChessQueenIcon
