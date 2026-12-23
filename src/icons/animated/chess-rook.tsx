import type { SVGProps } from 'react'

export interface ChessRookIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// charging down its file: the rook backs up along the floor, rushes straight across and brakes so hard that it tips up on its front corner, drops flat again with a thud and slides home
const css = `
.la-chess-rook { overflow: visible; }
.la-chess-rook__rook { transform-box: view-box; transform-origin: 12px 12px; }
.la-chess-rook:hover .la-chess-rook__rook, .la-chess-rook.la-on .la-chess-rook__rook { animation: la-chess-rook-charge 1.1s linear both; }
@keyframes la-chess-rook-charge {
  0% { transform: none; }
  3% { transform: translate(-.12px, 0px) rotate(0deg); }
  6% { transform: translate(-.52px, 0px) rotate(0deg); }
  9% { transform: translate(-1.17px, 0px) rotate(0deg); }
  12% { transform: translate(-2px, 0px) rotate(0deg); }
  15% { transform: translate(-2.83px, 0px) rotate(0deg); }
  18% { transform: translate(-3.48px, 0px) rotate(0deg); }
  21% { transform: translate(-3.88px, 0px) rotate(0deg); }
  24%, 30% { transform: translate(-4px, 0px) rotate(0deg); }
  33% { transform: translate(-3.92px, 0px) rotate(0deg); }
  36% { transform: translate(-3.67px, 0px) rotate(0deg); }
  39% { transform: translate(-3.24px, 0px) rotate(0deg); }
  42% { transform: translate(-2.56px, 0px) rotate(0deg); }
  45% { transform: translate(-1.53px, 0px) rotate(0deg); }
  48% { transform: translate(1px, 0px) rotate(0deg); }
  50.8% { transform: translate(2.35px, -.7px) rotate(7.42deg); }
  53.6% { transform: translate(2.83px, -.9px) rotate(9.96deg); }
  56.4% { transform: translate(2.98px, -.96px) rotate(10.72deg); }
  59.2% { transform: translate(3.03px, -.98px) rotate(10.96deg); }
  62% { transform: translate(3.04px, -.98px) rotate(11deg); }
  64.8% { transform: translate(2.99px, -.96px) rotate(10.75deg); }
  67.6% { transform: translate(2.83px, -.9px) rotate(9.95deg); }
  70.4% { transform: translate(2.55px, -.79px) rotate(8.5deg); }
  73.2% { transform: translate(2.1px, -.59px) rotate(6.11deg); }
  76% { transform: translate(1px, 0px) rotate(0deg); }
  78.9% { transform: translate(.96px, 0px) rotate(0deg); }
  81.7% { transform: translate(.83px, 0px) rotate(0deg); }
  84.6% { transform: translate(.62px, 0px) rotate(0deg); }
  87.4% { transform: translate(.38px, 0px) rotate(0deg); }
  90.3% { transform: translate(.17px, 0px) rotate(0deg); }
  93.1% { transform: translate(.04px, 0px) rotate(0deg); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chess-rook .la-chess-rook__rook { animation: none !important; } }
`

export function ChessRookIcon({ size = 24, animate, className, ...props }: ChessRookIconProps) {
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
      className={`la-chess-rook${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-chess-rook__rook">
        <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
        <path d="M10 2v2" />
        <path d="M14 2v2" />
        <path d="m17 18-1-9" />
        <path d="M6 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2" />
        <path d="M6 4h12" />
        <path d="m7 18 1-9" />
      </g>
    </svg>
  )
}

export default ChessRookIcon
