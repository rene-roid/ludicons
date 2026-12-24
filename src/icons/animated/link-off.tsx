import { type SVGProps } from 'react'

export interface LinkOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut: the slash draws back, the link is whole again and its halves close round the pin, like link; then the slash is
// struck through the middle and the two halves ease apart from it.
const css = `
.la-link-off .la-link-off__fx-gap { opacity: 0; }
.la-link-off:hover .la-link-off__near, .la-link-off.la-on .la-link-off__near { animation: la-link-off-near 1s both; }
.la-link-off:hover .la-link-off__far, .la-link-off.la-on .la-link-off__far { animation: la-link-off-far 1s both; }
.la-link-off:hover .la-link-off__pin, .la-link-off.la-on .la-link-off__pin { animation: la-link-off-pin 1s both; }
.la-link-off:hover .la-link-off__fx-gap, .la-link-off.la-on .la-link-off__fx-gap { animation: la-link-off-gap 1s both; }
.la-link-off:hover .la-link-off__slash, .la-link-off.la-on .la-link-off__slash { animation: la-link-off-slash 1s both; }
@keyframes la-link-off-near {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 58% { transform: translate(-2.5px, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-link-off-far {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 58% { transform: translate(2.5px, -2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-link-off-pin {
  0%, 23% { stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38%, 56% { stroke-width: 3.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { stroke-width: 2; }
}
@keyframes la-link-off-gap {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  9.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  59% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  72.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; }
}
@keyframes la-link-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  17.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-link-off .la-link-off__near, .la-link-off .la-link-off__far, .la-link-off .la-link-off__pin, .la-link-off .la-link-off__fx-gap, .la-link-off .la-link-off__slash { animation: none !important; } }
`

export function LinkOffIcon({ size = 24, animate, className, ...props }: LinkOffIconProps) {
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
      className={`la-link-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-link-off__near">
        <path d="M11.328 5.672 12.5 4.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5l-1.172 1.172" />
        <path className="la-link-off__fx-gap" pathLength={1} d="M11.328 5.672 11 6" />
        <path className="la-link-off__fx-gap" pathLength={1} d="M18.328 12.672 18 13" />
      </g>
      <path className="la-link-off__far" d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
      <g className="la-link-off__pin">
        <path d="m9 15 3-3" />
        <path d="M14.828 9.172 15 9" />
        <path className="la-link-off__fx-gap" pathLength={1} d="m12 12 2.828-2.828" />
      </g>
      <path className="la-link-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default LinkOffIcon
