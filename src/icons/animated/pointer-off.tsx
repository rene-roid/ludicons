import { type SVGProps, useId } from 'react'

export interface PointerOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No tapping: the slash is drawn back and the healed hand presses its finger down as pointer does and lifts it, and the slash comes down
// through it again. The healed hand is a copy; a gap in its mask travels with the slash.
const css = `
.la-pointer-off .la-pointer-off__fx-whole { opacity: 0; }
.la-pointer-off:hover .la-pointer-off__finger, .la-pointer-off.la-on .la-pointer-off__finger { animation: la-pointer-off-finger 0.85s both; }
.la-pointer-off:hover .la-pointer-off__slash, .la-pointer-off.la-on .la-pointer-off__slash { animation: la-pointer-off-slash 0.85s both; }
.la-pointer-off:hover .la-pointer-off__gap, .la-pointer-off.la-on .la-pointer-off__gap { animation: la-pointer-off-gap 0.85s both; }
.la-pointer-off:hover .la-pointer-off__cut, .la-pointer-off.la-on .la-pointer-off__cut { animation: la-pointer-off-cut 0.85s both; }
.la-pointer-off:hover .la-pointer-off__fx-whole, .la-pointer-off.la-on .la-pointer-off__fx-whole { animation: la-pointer-off-fx-whole 0.85s both; }
@keyframes la-pointer-off-finger {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15.29% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.29%, 44.71% { transform: translateY(4.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.71%, 100% { transform: none; }
}
@keyframes la-pointer-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  14.12% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.24% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  65.88% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  82.35%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-pointer-off-gap {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  14.12% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.24% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  65.88% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  82.35%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-pointer-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14.24% { opacity: 0; animation-timing-function: steps(1, end); }
  65.88%, 100% { opacity: 1; }
}
@keyframes la-pointer-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  98.82%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pointer-off .la-pointer-off__finger, .la-pointer-off .la-pointer-off__slash, .la-pointer-off .la-pointer-off__gap, .la-pointer-off .la-pointer-off__cut, .la-pointer-off .la-pointer-off__fx-whole { animation: none !important; } }
`

export function PointerOffIcon({ size = 24, animate, className, ...props }: PointerOffIconProps) {
  const id = `la-pointer-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-pointer-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-pointer-off__gap" pathLength={1} d="M3.77.23l20 20" stroke="#000" strokeWidth={5} />
        </mask>
        <clipPath id={`${id}-knuckle`}>
          <path d="M3 0h10v10.5H8v4.8H3z" />
        </clipPath>
      </defs>
      <g className="la-pointer-off__cut">
        <path d="M10 4.5V4a2 2 0 0 0-2.41-1.957" />
        <path d="M13.9 8.4a2 2 0 0 0-1.26-1.295" />
        <path d="M21.7 16.2A8 8 0 0 0 22 14v-3a2 2 0 1 0-4 0v-1a2 2 0 0 0-3.63-1.158" />
        <path d="m7 15-1.8-1.8a2 2 0 0 0-2.79 2.86L6 19.7a7.74 7.74 0 0 0 6 2.3h2a8 8 0 0 0 5.657-2.343" />
        <path d="M6 6v8" />
      </g>
      <g mask={`url(#${id}-cut)`}>
        <g className="la-pointer-off__fx-whole">
          <path className="la-pointer-off__fx-whole-s" d="M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
          <path className="la-pointer-off__fx-whole-s" d="M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1" />
          <g clipPath={`url(#${id}-knuckle)`}>
            <path className="la-pointer-off__fx-whole-s la-pointer-off__finger" d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10" />
          </g>
          <path className="la-pointer-off__fx-whole-s" d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
        </g>
      </g>
      <path className="la-pointer-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default PointerOffIcon
