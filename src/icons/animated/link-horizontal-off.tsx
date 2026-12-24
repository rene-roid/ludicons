import { type SVGProps } from 'react'

export interface LinkHorizontalOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut: the slash draws back, the link is whole again and its halves close round the pin, like link; then the slash is
// struck through the middle and the two halves ease apart from it.
const css = `
.la-link-horizontal-off .la-link-horizontal-off__fx-gap { opacity: 0; }
.la-link-horizontal-off:hover .la-link-horizontal-off__near, .la-link-horizontal-off.la-on .la-link-horizontal-off__near { animation: la-link-horizontal-off-near 1s both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__far, .la-link-horizontal-off.la-on .la-link-horizontal-off__far { animation: la-link-horizontal-off-far 1s both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__pin, .la-link-horizontal-off.la-on .la-link-horizontal-off__pin { animation: la-link-horizontal-off-pin 1s both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__fx-gap, .la-link-horizontal-off.la-on .la-link-horizontal-off__fx-gap { animation: la-link-horizontal-off-gap 1s both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__slash, .la-link-horizontal-off.la-on .la-link-horizontal-off__slash { animation: la-link-horizontal-off-slash 1s both; }
@keyframes la-link-horizontal-off-near {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 58% { transform: translate(3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-link-horizontal-off-far {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 58% { transform: translate(-3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-link-horizontal-off-pin {
  0%, 23% { stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38%, 56% { stroke-width: 3.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { stroke-width: 2; }
}
@keyframes la-link-horizontal-off-gap {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  9.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  59% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  72.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; }
}
@keyframes la-link-horizontal-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  17.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-link-horizontal-off .la-link-horizontal-off__near, .la-link-horizontal-off .la-link-horizontal-off__far, .la-link-horizontal-off .la-link-horizontal-off__pin, .la-link-horizontal-off .la-link-horizontal-off__fx-gap, .la-link-horizontal-off .la-link-horizontal-off__slash { animation: none !important; } }
`

export function LinkHorizontalOffIcon({ size = 24, animate, className, ...props }: LinkHorizontalOffIconProps) {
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
      className={`la-link-horizontal-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-link-horizontal-off__near">
        <path d="M9 17H7A5 5 0 0 1 7 7" />
        <path className="la-link-horizontal-off__fx-gap" pathLength={1} d="M7 7h2" />
      </g>
      <g className="la-link-horizontal-off__far">
        <path d="M15 7h2a5 5 0 0 1 4 8" />
        <path className="la-link-horizontal-off__fx-gap" pathLength={1} d="M21 15a5 5 0 0 1-4 2h-2" />
      </g>
      <g className="la-link-horizontal-off__pin">
        <line x1="8" x2="12" y1="12" y2="12" />
        <path className="la-link-horizontal-off__fx-gap" pathLength={1} d="M12 12h4" />
      </g>
      <line className="la-link-horizontal-off__slash" pathLength={1} x1="2" x2="22" y1="2" y2="22" />
    </svg>
  )
}

export default LinkHorizontalOffIcon
