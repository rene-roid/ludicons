import type { SVGProps } from 'react'

export interface CigaretteOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Put out: the slash pulls back and the cigarette heals whole (patches fill the cuts as the slash clears them); it is
// tapped like cigarette, smoke curling up, and lifted for a second tap, but the slash strikes back down through it,
// slamming it flat and stopping the tap, and the smoke is snuffed: both wisps fly off the top at once. The cut opens as
// the slash reaches it. The slash appears and goes as a short stroke at its top end, never as a lone cap dot. Only once it has been put out does the smoke slowly curl back up, as in the static icon.
// The cigarette is back level before the slash reaches the cut, so the cut ends always line up with the slash.
const css = `
.la-cigarette-off .la-cigarette-off__stick { transform-box: view-box; transform-origin: 4px 15px; }
.la-cigarette-off .la-cigarette-off__fx-patch-top, .la-cigarette-off .la-cigarette-off__fx-patch-bottom { opacity: 0; }
.la-cigarette-off:hover .la-cigarette-off__slash, .la-cigarette-off.la-on .la-cigarette-off__slash { animation: la-cigarette-off-slash 1.2s linear both; }
.la-cigarette-off:hover .la-cigarette-off__fx-patch-top, .la-cigarette-off.la-on .la-cigarette-off__fx-patch-top { animation: la-cigarette-off-patch-top 1.2s steps(1, end) both; }
.la-cigarette-off:hover .la-cigarette-off__fx-patch-bottom, .la-cigarette-off.la-on .la-cigarette-off__fx-patch-bottom { animation: la-cigarette-off-patch-bottom 1.2s steps(1, end) both; }
.la-cigarette-off:hover .la-cigarette-off__stick, .la-cigarette-off.la-on .la-cigarette-off__stick { animation: la-cigarette-off-tap 1.2s both; }
.la-cigarette-off:hover .la-cigarette-off__smoke-a, .la-cigarette-off.la-on .la-cigarette-off__smoke-a { animation: la-cigarette-off-smoke-a 1.2s both; }
.la-cigarette-off:hover .la-cigarette-off__smoke-b, .la-cigarette-off.la-on .la-cigarette-off__smoke-b { animation: la-cigarette-off-smoke-b 1.2s both; }
@keyframes la-cigarette-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  9% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; animation-timing-function: steps(1, end); }
  9.1%, 38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  38.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; animation-timing-function: linear; }
  44%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cigarette-off-patch-bottom {
  0% { opacity: 0; }
  4% { opacity: 1; }
  41.4%, 100% { opacity: 0; }
}
@keyframes la-cigarette-off-patch-top {
  0% { opacity: 0; }
  6% { opacity: 1; }
  40.1%, 100% { opacity: 0; }
}
@keyframes la-cigarette-off-tap {
  0%, 10% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31% { transform: rotate(-1deg); animation-timing-function: ease-in-out; }
  38% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 100% { transform: none; }
}
@keyframes la-cigarette-off-smoke-a {
  0% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  40% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.45; animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  44.5% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.85; animation-timing-function: steps(1, end); }
  44.6%, 66% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  66.1% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -1.55; animation-timing-function: ease-out; }
  100% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -2.25; }
}
@keyframes la-cigarette-off-smoke-b {
  0% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  40% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.3; animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  46% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.85; animation-timing-function: steps(1, end); }
  46.1%, 72% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  72.1% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -1.55; animation-timing-function: ease-out; }
  100% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -2.25; }
}
@media (prefers-reduced-motion: reduce) { .la-cigarette-off .la-cigarette-off__slash, .la-cigarette-off .la-cigarette-off__fx-patch-top, .la-cigarette-off .la-cigarette-off__fx-patch-bottom, .la-cigarette-off .la-cigarette-off__stick, .la-cigarette-off .la-cigarette-off__smoke-a, .la-cigarette-off .la-cigarette-off__smoke-b { animation: none !important; } }
`

export function CigaretteOffIcon({ size = 24, animate, className, ...props }: CigaretteOffIconProps) {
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
      className={`la-cigarette-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cigarette-off__stick">
        <path d="M12 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h13" />
        <path d="M7 12v4" />
        <path d="M21 12a1 1 0 0 1 1 1v2a1 1 0 0 1-.5.866" />
        {/* the cut-away pieces of the whole cigarette: only exist while the slash is pulled back */}
        <path className="la-cigarette-off__fx-patch-top" d="M12 12h5" />
        <g className="la-cigarette-off__fx-patch-bottom">
          <path className="la-cigarette-off__fx-patch-bottom-line" d="M16 16h1" />
          <path className="la-cigarette-off__fx-patch-bottom-tip" d="M21.5 15.866A1 1 0 0 1 21 16" />
        </g>
      </g>
      <path className="la-cigarette-off__smoke-a" pathLength={1} d="M18 8c0-2.5-2-2.5-2-5" />
      <path className="la-cigarette-off__smoke-b" pathLength={1} d="M22 8c0-2.5-2-2.5-2-5" />
      <path className="la-cigarette-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CigaretteOffIcon
