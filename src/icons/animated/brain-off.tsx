import type { SVGProps } from 'react'

export interface BrainOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thought cut off: the slash pulls back up into its corner and the brain heals whole behind it (__fx copies of
// brain's full strokes cover the cuts as the slash clears them); the brain starts to ponder like brain, tilting
// over on its base, but as it comes back up the slash swipes down through it and cuts it again, and the blow knocks
// the whole sign down and away from the slash, where it is held a beat before it eases back.
const css = `
.la-brain-off__tilt { transform-box: view-box; transform-origin: 12px 22px; }
.la-brain-off__fx-tl, .la-brain-off__fx-mid, .la-brain-off__fx-br { opacity: 0; }
.la-brain-off:hover .la-brain-off__knock, .la-brain-off.la-on .la-brain-off__knock { animation: la-brain-off-knock 1.2s both; }
.la-brain-off:hover .la-brain-off__tilt, .la-brain-off.la-on .la-brain-off__tilt { animation: la-brain-off-ponder 1.2s both; }
.la-brain-off:hover .la-brain-off__slash, .la-brain-off.la-on .la-brain-off__slash { animation: la-brain-off-slash 1.2s both; }
.la-brain-off:hover .la-brain-off__fx-br, .la-brain-off.la-on .la-brain-off__fx-br { animation: la-brain-off-heal-br 1.2s steps(1, end) both; }
.la-brain-off:hover .la-brain-off__fx-mid, .la-brain-off.la-on .la-brain-off__fx-mid { animation: la-brain-off-heal-mid 1.2s steps(1, end) both; }
.la-brain-off:hover .la-brain-off__fx-tl, .la-brain-off.la-on .la-brain-off__fx-tl { animation: la-brain-off-heal-tl 1.2s steps(1, end) both; }
@keyframes la-brain-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  12%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  44%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-off-heal-br {
  0% { opacity: 0; }
  4.5% { opacity: 1; }
  43.5%, 100% { opacity: 0; }
}
@keyframes la-brain-off-heal-mid {
  0% { opacity: 0; }
  8.5% { opacity: 1; }
  42%, 100% { opacity: 0; }
}
@keyframes la-brain-off-heal-tl {
  0% { opacity: 0; }
  11% { opacity: 1; }
  40.5%, 100% { opacity: 0; }
}
@keyframes la-brain-off-ponder {
  0%, 12% { transform: none; animation-timing-function: ease-in-out; }
  25% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  35%, 100% { transform: none; }
}
@keyframes la-brain-off-knock {
  0%, 43.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 58% { transform: translate(-.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-brain-off .la-brain-off__knock, .la-brain-off .la-brain-off__tilt, .la-brain-off .la-brain-off__slash, .la-brain-off .la-brain-off__fx-br, .la-brain-off .la-brain-off__fx-mid, .la-brain-off .la-brain-off__fx-tl { animation: none !important; } }
`

export function BrainOffIcon({ size = 24, animate, className, ...props }: BrainOffIconProps) {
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
      className={`la-brain-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-brain-off__knock">
        <g className="la-brain-off__tilt">
          <path d="M12 18v-6" />
          <path d="M12 5v1.344" />
          <path d="M17.707 6.293A3 3 0 1 0 12 5a3 3 0 0 0-4.124-2.781" />
          <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" />
          <path d="M19.644 19.644A4 4 0 0 1 12 18a4 4 0 1 1-7.967-.517" />
          <path d="M20 10.536a4 4 0 0 1 1.533 5.34" />
          <path d="M3.477 10.895a4 4 0 0 1 1.876-5.542" />
          <path d="M6 18a4 4 0 0 1-2-7.464" />
          <path d="M9 13a4.17 4.17 0 0 0 2.166-1.5 4 4 0 0 0 .138-.196" />
          {/* the whole brain, shown only while the slash is away */}
          <path className="la-brain-off__fx-br" d="M18 18a4 4 0 0 0 2-7.465" />
          <path className="la-brain-off__fx-br" d="M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517" />
          <path className="la-brain-off__fx-mid" d="M12 18V5" />
          <path className="la-brain-off__fx-mid" d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
          <path className="la-brain-off__fx-tl" d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294" />
          <path className="la-brain-off__fx-tl" d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
        </g>
        <path className="la-brain-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default BrainOffIcon
