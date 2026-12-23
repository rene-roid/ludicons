import type { SVGProps } from 'react'

export interface ChessKingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// checkmate: the king rocks back, then topples over and falls flat on his side with his cross to the right; he lies there a beat, resigned, and is stood back up
const css = `
.la-chess-king { overflow: visible; }
.la-chess-king__king { transform-box: view-box; transform-origin: 12px 12px; }
.la-chess-king:hover .la-chess-king__king, .la-chess-king.la-on .la-chess-king__king { animation: la-chess-king-resign 1.2s linear both; }
@keyframes la-chess-king-resign {
  0% { transform: none; }
  3% { transform: translate(-.11px, -.08px) rotate(-.65deg); }
  6% { transform: translate(-.44px, -.3px) rotate(-2.5deg); }
  9% { transform: translate(-.78px, -.51px) rotate(-4.35deg); }
  12% { transform: translate(-.9px, -.58px) rotate(-5deg); }
  15% { transform: translate(-.9px, -.52px) rotate(-4.47deg); }
  18% { transform: translate(-.91px, -.33px) rotate(-2.83deg); }
  21% { transform: translate(-.95px, 0px) rotate(-.02deg); }
  24% { transform: translate(-.99px, -.47px) rotate(4.05deg); }
  27% { transform: translate(-.99px, -1.03px) rotate(9.52deg); }
  30% { transform: translate(-.72px, -1.62px) rotate(16.59deg); }
  33% { transform: translate(.2px, -2.14px) rotate(25.62deg); }
  36% { transform: translate(1.02px, -2.4px) rotate(37.27deg); }
  39% { transform: translate(1.4px, -1.99px) rotate(53.22deg); }
  42%, 60% { transform: translate(0px, 1px) rotate(90deg); }
  63.1% { transform: translate(.09px, 1px) rotate(88.53deg); }
  66.2% { transform: translate(.31px, 1.03px) rotate(83.92deg); }
  69.3% { transform: translate(.57px, .03px) rotate(76.03deg); }
  72.4% { transform: translate(1.11px, -1.14px) rotate(65.05deg); }
  75.5% { transform: translate(1.4px, -2.07px) rotate(51.81deg); }
  78.5% { transform: translate(1.07px, -2.4px) rotate(38.19deg); }
  81.6% { transform: translate(.14px, -2.11px) rotate(24.95deg); }
  84.7% { transform: translate(-.14px, -1.42px) rotate(13.97deg); }
  87.8% { transform: translate(-.11px, -.69px) rotate(6.08deg); }
  90.9% { transform: translate(-.03px, -.18px) rotate(1.47deg); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chess-king .la-chess-king__king { animation: none !important; } }
`

export function ChessKingIcon({ size = 24, animate, className, ...props }: ChessKingIconProps) {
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
      className={`la-chess-king${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-chess-king__king">
        <path d="M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
        <path d="m6.7 18-1-1C4.35 15.682 3 14.09 3 12a5 5 0 0 1 4.95-5c1.584 0 2.7.455 4.05 1.818C13.35 7.455 14.466 7 16.05 7A5 5 0 0 1 21 12c0 2.082-1.359 3.673-2.7 5l-1 1" />
        <path d="M10 4h4" />
        <path d="M12 2v6.818" />
      </g>
    </svg>
  )
}

export default ChessKingIcon
