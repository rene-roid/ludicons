import type { SVGProps } from 'react'

export interface ShrinkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Made smaller: the four arrows back out to the corners round a solid square, then drive in together and press it down to nothing.
const css = `
.la-shrink .la-shrink__fx-block { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-shrink:hover .la-shrink__se, .la-shrink.la-on .la-shrink__se { animation: la-shrink-se 0.9s both; }
.la-shrink:hover .la-shrink__sw, .la-shrink.la-on .la-shrink__sw { animation: la-shrink-sw 0.9s both; }
.la-shrink:hover .la-shrink__ne, .la-shrink.la-on .la-shrink__ne { animation: la-shrink-ne 0.9s both; }
.la-shrink:hover .la-shrink__nw, .la-shrink.la-on .la-shrink__nw { animation: la-shrink-nw 0.9s both; }
.la-shrink:hover .la-shrink__fx-block, .la-shrink.la-on .la-shrink__fx-block { animation: la-shrink-block 0.9s both; }
@keyframes la-shrink-se {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 44% { transform: translate(2px, 2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 68% { transform: translate(-1.2px, -1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-shrink-sw {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 44% { transform: translate(-2px, 2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 68% { transform: translate(1.2px, -1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-shrink-ne {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 44% { transform: translate(2px, -2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 68% { transform: translate(-1.2px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-shrink-nw {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 44% { transform: translate(-2px, -2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 68% { transform: translate(1.2px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-shrink-block {
  0% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 44% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  60.1%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-shrink .la-shrink__se, .la-shrink .la-shrink__sw, .la-shrink .la-shrink__ne, .la-shrink .la-shrink__nw, .la-shrink .la-shrink__fx-block { animation: none !important; } }
`

export function ShrinkIcon({ size = 24, animate, className, ...props }: ShrinkIconProps) {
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
      className={`la-shrink${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-shrink__se" d="m15 15 6 6m-6-6v4.8m0-4.8h4.8" />
      <path className="la-shrink__sw" d="M9 19.8V15m0 0H4.2M9 15l-6 6" />
      <path className="la-shrink__ne" d="M15 4.2V9m0 0h4.8M15 9l6-6" />
      <path className="la-shrink__nw" d="M9 4.2V9m0 0H4.2M9 9 3 3" />
      <rect className="la-shrink__fx-block" x="9.4" y="9.4" width="5.2" height="5.2" rx=".6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default ShrinkIcon
