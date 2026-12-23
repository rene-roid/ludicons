import type { SVGProps } from 'react'

export interface ChessPawnIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// on the march: the little foot soldier stomps along on its base, left, right, left, right
const css = `
.la-chess-pawn__pawn { transform-box: view-box; transform-origin: 12px 12px; }
.la-chess-pawn:hover .la-chess-pawn__pawn, .la-chess-pawn.la-on .la-chess-pawn__pawn { animation: la-chess-pawn-march 1.2s linear both; }
@keyframes la-chess-pawn-march {
  0% { transform: none; }
  2.8% { transform: translate(-1.74px, -.86px) rotate(-9.44deg); }
  5.6% { transform: translate(-2.36px, -1.1px) rotate(-12.67deg); }
  8.4% { transform: translate(-2.56px, -1.16px) rotate(-13.65deg); }
  11.2% { transform: translate(-2.62px, -1.18px) rotate(-13.94deg); }
  14% { transform: translate(-2.63px, -1.18px) rotate(-14deg); }
  16.8% { transform: translate(-2.36px, -1.1px) rotate(-12.65deg); }
  19.5% { transform: translate(-1.76px, -.87px) rotate(-9.59deg); }
  22.3% { transform: translate(-.94px, -.51px) rotate(-5.21deg); }
  25% { transform: none; }
  27.8% { transform: translate(1.74px, -.86px) rotate(9.44deg); }
  30.6% { transform: translate(2.36px, -1.1px) rotate(12.67deg); }
  33.4% { transform: translate(2.56px, -1.16px) rotate(13.65deg); }
  36.2% { transform: translate(2.62px, -1.18px) rotate(13.94deg); }
  39% { transform: translate(2.63px, -1.18px) rotate(14deg); }
  41.8% { transform: translate(2.36px, -1.1px) rotate(12.65deg); }
  44.5% { transform: translate(1.76px, -.87px) rotate(9.59deg); }
  47.3% { transform: translate(.94px, -.51px) rotate(5.21deg); }
  50% { transform: none; }
  52.8% { transform: translate(-1.74px, -.86px) rotate(-9.44deg); }
  55.6% { transform: translate(-2.36px, -1.1px) rotate(-12.67deg); }
  58.4% { transform: translate(-2.56px, -1.16px) rotate(-13.65deg); }
  61.2% { transform: translate(-2.62px, -1.18px) rotate(-13.94deg); }
  64% { transform: translate(-2.63px, -1.18px) rotate(-14deg); }
  66.8% { transform: translate(-2.36px, -1.1px) rotate(-12.65deg); }
  69.5% { transform: translate(-1.76px, -.87px) rotate(-9.59deg); }
  72.3% { transform: translate(-.94px, -.51px) rotate(-5.21deg); }
  75% { transform: none; }
  78.3% { transform: translate(1.99px, -.96px) rotate(10.73deg); }
  81.5% { transform: translate(2.49px, -1.14px) rotate(13.3deg); }
  84.8% { transform: translate(2.61px, -1.18px) rotate(13.91deg); }
  88% { transform: translate(2.63px, -1.18px) rotate(14deg); }
  91% { transform: translate(2.27px, -1.06px) rotate(12.19deg); }
  94% { transform: translate(1.27px, -.66px) rotate(7deg); }
  97% { transform: translate(.32px, -.18px) rotate(1.81deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chess-pawn .la-chess-pawn__pawn { animation: none !important; } }
`

export function ChessPawnIcon({ size = 24, animate, className, ...props }: ChessPawnIconProps) {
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
      className={`la-chess-pawn${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-chess-pawn__pawn">
        <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
        <path d="m14.5 10 1.5 8" />
        <path d="M7 10h10" />
        <path d="m8 18 1.5-8" />
        <circle cx="12" cy="6" r="4" />
      </g>
    </svg>
  )
}

export default ChessPawnIcon
