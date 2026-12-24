import { type SVGProps, useId } from 'react'

export interface PointerOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No tapping: the slash pulls back and the hand heals, the finger is pressed down as in pointer, but the slash strikes as it touches: the
// hand is cut again and knocked back a little by the blow.
const css = `
.la-pointer-off .la-pointer-off__fx-whole { opacity: 0; }
.la-pointer-off:hover .la-pointer-off__knock, .la-pointer-off.la-on .la-pointer-off__knock { animation: la-pointer-off-knock 0.86s both; }
.la-pointer-off:hover .la-pointer-off__cut, .la-pointer-off.la-on .la-pointer-off__cut { animation: la-pointer-off-cut 0.86s both; }
.la-pointer-off:hover .la-pointer-off__fx-whole, .la-pointer-off.la-on .la-pointer-off__fx-whole { animation: la-pointer-off-whole 0.86s both; }
.la-pointer-off:hover .la-pointer-off__finger, .la-pointer-off.la-on .la-pointer-off__finger { animation: la-pointer-off-finger 0.86s both; }
.la-pointer-off:hover .la-pointer-off__slash, .la-pointer-off.la-on .la-pointer-off__slash { animation: la-pointer-off-slash 0.86s both; }
@keyframes la-pointer-off-knock {
  0%, 59.88% { transform: none; animation-timing-function: steps(1, end); }
  60.47% { transform: translate(.9px, .9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.05%, 100% { transform: none; }
}
@keyframes la-pointer-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.47% { opacity: 0; animation-timing-function: steps(1, end); }
  56.98%, 100% { opacity: 1; }
}
@keyframes la-pointer-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.47% { opacity: 1; animation-timing-function: steps(1, end); }
  56.98%, 100% { opacity: 0; }
}
@keyframes la-pointer-off-finger {
  0%, 19.77% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.21%, 56.86% { transform: translateY(4.5px); animation-timing-function: steps(1, end); }
  56.98%, 100% { transform: none; }
}
@keyframes la-pointer-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.12% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  15.35% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.47%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pointer-off .la-pointer-off__knock, .la-pointer-off .la-pointer-off__cut, .la-pointer-off .la-pointer-off__fx-whole, .la-pointer-off .la-pointer-off__finger, .la-pointer-off .la-pointer-off__slash { animation: none !important; } }
`

export function PointerOffIcon({ size = 24, animate, className, ...props }: PointerOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const knuckleId = `la-pointer-off-knuckle-${uid}`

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
        <clipPath id={knuckleId}>
          <path d="M3 0h10v10.5H8v4.8H3z" />
        </clipPath>
      </defs>
      <g className="la-pointer-off__knock">
        <g className="la-pointer-off__cut">
          <path d="M10 4.5V4a2 2 0 0 0-2.41-1.957" />
          <path d="M13.9 8.4a2 2 0 0 0-1.26-1.295" />
          <path d="M21.7 16.2A8 8 0 0 0 22 14v-3a2 2 0 1 0-4 0v-1a2 2 0 0 0-3.63-1.158" />
          <path d="m7 15-1.8-1.8a2 2 0 0 0-2.79 2.86L6 19.7a7.74 7.74 0 0 0 6 2.3h2a8 8 0 0 0 5.657-2.343" />
          <path d="M6 6v8" />
        </g>
        <g className="la-pointer-off__fx-whole">
          <path className="la-pointer-off__fx-whole-s" d="M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
          <path className="la-pointer-off__fx-whole-s" d="M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1" />
          <g clipPath={`url(#${knuckleId})`}>
            <path className="la-pointer-off__fx-whole-s la-pointer-off__finger" d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10" />
          </g>
          <path className="la-pointer-off__fx-whole-s" d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
        </g>
        <path className="la-pointer-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default PointerOffIcon
