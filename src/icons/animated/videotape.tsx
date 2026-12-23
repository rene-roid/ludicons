import type { SVGProps } from 'react'

export interface VideotapeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded and played: the tape lifts, drops into the recorder with a clunk and starts to run: the left reel empties down to its
// bare hub while the right pack swells, the strip tilting to stay on both; then it is ejected as the tape winds back.
// The full reel keeps a 2-unit stroke (stroke-width is 2 / scale). Nothing spins: the reels are plain circles.
const css = `
.la-videotape__l { transform-box: view-box; transform-origin: 8px 14px; }
.la-videotape__r { transform-box: view-box; transform-origin: 16px 14px; }
.la-videotape__strip { transform-box: view-box; transform-origin: 12px 12px; }
.la-videotape:hover .la-videotape__all, .la-videotape.la-on .la-videotape__all { animation: la-videotape-load 1.15s both; }
.la-videotape:hover .la-videotape__l, .la-videotape.la-on .la-videotape__l { animation: la-videotape-empty 1.15s both; }
.la-videotape:hover .la-videotape__r, .la-videotape.la-on .la-videotape__r { animation: la-videotape-fill 1.15s both; }
.la-videotape:hover .la-videotape__strip, .la-videotape.la-on .la-videotape__strip { animation: la-videotape-run 1.15s both; }
@keyframes la-videotape-load {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  15% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25%, 66% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-videotape-empty {
  0%, 25% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52%, 62% { transform: scale(.65); stroke-width: 1.846; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-videotape-fill {
  0%, 25% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52%, 62% { transform: scale(1.4); stroke-width: 1.43; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-videotape-run {
  0%, 25% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52%, 62% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-videotape .la-videotape__all, .la-videotape .la-videotape__l, .la-videotape .la-videotape__r, .la-videotape .la-videotape__strip { animation: none !important; } }
`

export function VideotapeIcon({ size = 24, animate, className, ...props }: VideotapeIconProps) {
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
      className={`la-videotape${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-videotape__all">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="M2 8h20" />
        <circle className="la-videotape__l" cx="8" cy="14" r="2" />
        <path className="la-videotape__strip" d="M8 12h8" />
        <circle className="la-videotape__r" cx="16" cy="14" r="2" />
      </g>
    </svg>
  )
}

export default VideotapeIcon
