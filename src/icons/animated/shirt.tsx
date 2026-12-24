import { type SVGProps } from 'react'

export interface ShirtIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Another design: three stripes run across the shirt one after another, it wears them for a beat, and they run on
// and out at the other side.
const css = `
.la-shirt .la-shirt__fx-one { opacity: 0; }
.la-shirt .la-shirt__fx-two { opacity: 0; }
.la-shirt .la-shirt__fx-three { opacity: 0; }
.la-shirt:hover .la-shirt__fx-one, .la-shirt.la-on .la-shirt__fx-one { animation: la-shirt-fx-one 1s both; }
.la-shirt:hover .la-shirt__fx-two, .la-shirt.la-on .la-shirt__fx-two { animation: la-shirt-fx-two 1s both; }
.la-shirt:hover .la-shirt__fx-three, .la-shirt.la-on .la-shirt__fx-three { animation: la-shirt-fx-three 1s both; }
@keyframes la-shirt-fx-one {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28%, 58% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  83.5%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-shirt-fx-two {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35%, 65% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  90.5%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-shirt-fx-three {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  16% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  97.5%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-shirt .la-shirt__fx-one, .la-shirt .la-shirt__fx-two, .la-shirt .la-shirt__fx-three { animation: none !important; } }
`

export function ShirtIcon({ size = 24, animate, className, ...props }: ShirtIconProps) {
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
      className={`la-shirt${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-shirt__fx-one" pathLength={1} strokeLinecap="butt" d="M6.5 11.25h11" />
      <path className="la-shirt__fx-two" pathLength={1} strokeLinecap="butt" d="M6.5 14.75h11" />
      <path className="la-shirt__fx-three" pathLength={1} strokeLinecap="butt" d="M6.5 18.25h11" />
      <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23" />
    </svg>
  )
}

export default ShirtIcon
