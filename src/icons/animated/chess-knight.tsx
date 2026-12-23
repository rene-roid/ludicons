import type { SVGProps } from 'react'

export interface ChessKnightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// rearing up: the horse gathers itself and rears right back on its hind corner, tosses its head, then crashes down with a leap forward and backs into place
const css = `
.la-chess-knight { overflow: visible; }
.la-chess-knight__knight { transform-box: view-box; transform-origin: 12px 12px; }
.la-chess-knight:hover .la-chess-knight__knight, .la-chess-knight.la-on .la-chess-knight__knight { animation: la-chess-knight-rear 1.2s linear both; }
@keyframes la-chess-knight-rear {
  0% { transform: none; }
  3% { transform: translate(-.09px, -.05px) rotate(-.52deg); }
  6% { transform: translate(-.35px, -.2px) rotate(-2deg); }
  9% { transform: translate(-.62px, -.35px) rotate(-3.48deg); }
  12% { transform: translate(-.71px, -.4px) rotate(-4deg); }
  15% { transform: translate(1.95px, -.95px) rotate(10.56deg); }
  18% { transform: translate(3.03px, -1.45px) rotate(18.83deg); }
  21% { transform: translate(2.84px, -1.62px) rotate(22.68deg); }
  24% { transform: translate(2.76px, -1.68px) rotate(24.5deg); }
  27% { transform: translate(2.72px, -1.7px) rotate(25.38deg); }
  30% { transform: translate(2.7px, -1.71px) rotate(25.79deg); }
  33% { transform: translate(2.69px, -1.72px) rotate(25.96deg); }
  36% { transform: translate(2.69px, -1.72px) rotate(26deg); }
  38.7% { transform: translate(2.78px, -1.66px) rotate(23.98deg); }
  41.3% { transform: translate(2.87px, -1.59px) rotate(22.03deg); }
  44% { transform: translate(2.97px, -1.51px) rotate(20deg); }
  47.3% { transform: translate(2.89px, -1.58px) rotate(21.59deg); }
  50.7% { transform: translate(2.72px, -1.7px) rotate(25.41deg); }
  54% { transform: translate(2.64px, -1.74px) rotate(27deg); }
  57.2% { transform: translate(2.67px, -1.73px) rotate(26.38deg); }
  60.4% { transform: translate(2.76px, -1.68px) rotate(24.43deg); }
  63.6% { transform: translate(2.93px, -1.55px) rotate(20.86deg); }
  66.8% { transform: translate(1.49px, -1.25px) rotate(14.99deg); }
  70%, 80% { transform: translate(-3px, 0px) rotate(0deg); }
  83% { transform: translate(-2.83px, 0px) rotate(0deg); }
  86% { transform: translate(-2.3px, 0px) rotate(0deg); }
  89% { transform: translate(-1.5px, 0px) rotate(0deg); }
  92% { transform: translate(-.7px, 0px) rotate(0deg); }
  95% { transform: translate(-.17px, 0px) rotate(0deg); }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chess-knight .la-chess-knight__knight { animation: none !important; } }
`

export function ChessKnightIcon({ size = 24, animate, className, ...props }: ChessKnightIconProps) {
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
      className={`la-chess-knight${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-chess-knight__knight">
        <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
        <path d="M16.5 18c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456" />
        <path d="m15 5 1.425-1.425" />
        <path d="m17 8 1.53-1.53" />
        <path d="M9.713 12.185 7 18" />
      </g>
    </svg>
  )
}

export default ChessKnightIcon
