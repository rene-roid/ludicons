import { type SVGProps } from 'react'

export interface MousePointer2OffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No clicking here: the slash draws back, the pointer closes its gaps and draws back to dart forward as in
// mouse-pointer-2, but the slash comes down across it as it lands. The gaps have their own fillers, which grow out
// of the lines that are really there.
const css = `
.la-mouse-pointer-2-off .la-mouse-pointer-2-off__pointer { transform-box: view-box; transform-origin: 21px 21px; }
.la-mouse-pointer-2-off .la-mouse-pointer-2-off__fx-gap { opacity: 0; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__slash, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__slash { animation: la-mouse-pointer-2-off-slash 1.04s both; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__fx-gap, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__fx-gap { animation: la-mouse-pointer-2-off-gap 1.04s both; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__pointer, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__pointer { animation: la-mouse-pointer-2-off-pointer 1.04s both; }
@keyframes la-mouse-pointer-2-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.23% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.99; animation-timing-function: steps(1, end); }
  19.33% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.99; animation-timing-function: steps(1, end); }
  59.62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.99; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  81.73%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-mouse-pointer-2-off-gap {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  8.65% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  65.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.88% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  77.98%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; }
}
@keyframes la-mouse-pointer-2-off-pointer {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  16.35% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.42% { transform: scale(0.8); stroke-width: 2.5px; animation-timing-function: linear; }
  45.19% { transform: scale(0.8); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.6, 0, .5, 1); }
  58.65%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-pointer-2-off .la-mouse-pointer-2-off__slash, .la-mouse-pointer-2-off .la-mouse-pointer-2-off__fx-gap, .la-mouse-pointer-2-off .la-mouse-pointer-2-off__pointer { animation: none !important; } }
`

export function MousePointer2OffIcon({ size = 24, animate, className, ...props }: MousePointer2OffIconProps) {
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
      className={`la-mouse-pointer-2-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-mouse-pointer-2-off__pointer">
        <path d="M12.1 6.25 4.38 3.07a1 1 0 0 0-1.3 1.31l3.17 7.71" />
        <path d="m7.9 16.1 2.17 5.28a1 1 0 0 0 1.87-.04l2.03-5.58a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8L16.1 7.9" />
        <path className="la-mouse-pointer-2-off__fx-gap" pathLength={1} d="M12.1 6.25 16.1 7.9" />
        <path className="la-mouse-pointer-2-off__fx-gap" pathLength={1} d="M6.25 12.09 7.9 16.1" />
      </g>
      <path className="la-mouse-pointer-2-off__slash" pathLength={1} d="M22 2 2 22" />
    </svg>
  )
}

export default MousePointer2OffIcon
