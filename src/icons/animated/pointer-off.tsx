import type { SVGProps } from 'react'

export interface PointerOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No counting here: the slash pulls out, the hand heals and starts to count like pointer, two, three fingers shoot up next to the first, and the fourth is
// on its way when the slash comes down on it and all of them are folded again on the spot, with a knock.
// A whole hand of stand-ins takes over from the cut one while the slash is out.
const css = `
.la-pointer-off .la-pointer-off__fx-whole { opacity: 0; }
.la-pointer-off:hover .la-pointer-off__knock, .la-pointer-off.la-on .la-pointer-off__knock { animation: la-pointer-off-knock 1.08s both; }
.la-pointer-off:hover .la-pointer-off__cut, .la-pointer-off.la-on .la-pointer-off__cut { animation: la-pointer-off-cut 1.08s both; }
.la-pointer-off:hover .la-pointer-off__fx-whole, .la-pointer-off.la-on .la-pointer-off__fx-whole { animation: la-pointer-off-whole 1.08s both; }
.la-pointer-off:hover .la-pointer-off__mid, .la-pointer-off.la-on .la-pointer-off__mid { animation: la-pointer-off-mid 1.08s both; }
.la-pointer-off:hover .la-pointer-off__ring, .la-pointer-off.la-on .la-pointer-off__ring { animation: la-pointer-off-ring 1.08s both; }
.la-pointer-off:hover .la-pointer-off__pinky, .la-pointer-off.la-on .la-pointer-off__pinky { animation: la-pointer-off-pinky 1.08s both; }
.la-pointer-off:hover .la-pointer-off__slash, .la-pointer-off.la-on .la-pointer-off__slash { animation: la-pointer-off-slash 1.08s both; }
@keyframes la-pointer-off-knock {
  0%, 69.35% { transform: none; animation-timing-function: steps(1, end); }
  69.44% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.04%, 100% { transform: none; }
}
@keyframes la-pointer-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.19% { opacity: 0; animation-timing-function: steps(1, end); }
  67.59%, 100% { opacity: 1; }
}
@keyframes la-pointer-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.19% { opacity: 1; animation-timing-function: steps(1, end); }
  67.59%, 100% { opacity: 0; }
}
@keyframes la-pointer-off-mid {
  0%, 17.59% { d: path('M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.63%, 61.11% { d: path('M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v6'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.59%, 100% { d: path('M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1'); }
}
@keyframes la-pointer-off-ring {
  0%, 34.26% { d: path('M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.3%, 61.11% { d: path('M18 11v-6a2 2 0 0 0-2-2 2 2 0 0 0-2 2'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.59%, 100% { d: path('M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2'); }
}
@keyframes la-pointer-off-pinky {
  0%, 50% { d: path('M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.04%, 61.11% { d: path('M18 7.5a2 2 0 1 1 4 0v6.5a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.59%, 100% { d: path('M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15'); }
}
@keyframes la-pointer-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.04% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  12.13% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  59.26% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  69.44%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pointer-off .la-pointer-off__knock, .la-pointer-off .la-pointer-off__cut, .la-pointer-off .la-pointer-off__fx-whole, .la-pointer-off .la-pointer-off__mid, .la-pointer-off .la-pointer-off__ring, .la-pointer-off .la-pointer-off__pinky, .la-pointer-off .la-pointer-off__slash { animation: none !important; } }
`

export function PointerOffIcon({ size = 24, animate, className, ...props }: PointerOffIconProps) {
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
      <g className="la-pointer-off__knock">
        <g className="la-pointer-off__cut">
          <path d="M10 4.5V4a2 2 0 0 0-2.41-1.957" />
          <path d="M13.9 8.4a2 2 0 0 0-1.26-1.295" />
          <path d="M21.7 16.2A8 8 0 0 0 22 14v-3a2 2 0 1 0-4 0v-1a2 2 0 0 0-3.63-1.158" />
          <path d="m7 15-1.8-1.8a2 2 0 0 0-2.79 2.86L6 19.7a7.74 7.74 0 0 0 6 2.3h2a8 8 0 0 0 5.657-2.343" />
          <path d="M6 6v8" />
        </g>
        <g className="la-pointer-off__fx-whole">
          <path className="la-pointer-off__fx-whole-s la-pointer-off__ring" d="M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
          <path className="la-pointer-off__fx-whole-s la-pointer-off__mid" d="M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1" />
          <path className="la-pointer-off__fx-whole-s" d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10" />
          <path className="la-pointer-off__fx-whole-s la-pointer-off__pinky" d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
        </g>
        <path className="la-pointer-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default PointerOffIcon
