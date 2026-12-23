import type { SVGProps } from 'react'

export interface SkipForwardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Skip to the next track: the triangle is cocked back, squashed against its flat side, then rushes right and slams its tip into
// the bar; the bar is knocked on to the edge of the frame while the triangle stops short, then both ease back into place.
const css = `
.la-skip-forward__tri { transform-box: view-box; transform-origin: 3px 12px; }
.la-skip-forward:hover .la-skip-forward__tri, .la-skip-forward.la-on .la-skip-forward__tri { animation: la-skip-forward-slam 1s both; }
.la-skip-forward:hover .la-skip-forward__bar, .la-skip-forward.la-on .la-skip-forward__bar { animation: la-skip-forward-knock 1s both; }
@keyframes la-skip-forward-slam {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  27%, 32% { transform: translateX(-1px) scaleX(.74); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42% { transform: translateX(2.4px); animation-timing-function: linear; }
  54% { transform: translateX(2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-skip-forward-knock {
  0%, 41% { transform: none; animation-timing-function: cubic-bezier(.1, .9, .3, 1); }
  47%, 58% { transform: translateX(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-skip-forward .la-skip-forward__tri, .la-skip-forward .la-skip-forward__bar { animation: none !important; } }
`

export function SkipForwardIcon({ size = 24, animate, className, ...props }: SkipForwardIconProps) {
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
      className={`la-skip-forward${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-skip-forward__tri" d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" />
      <path className="la-skip-forward__bar" d="M21 4v16" />
    </svg>
  )
}

export default SkipForwardIcon
