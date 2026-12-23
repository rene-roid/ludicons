import type { SVGProps } from 'react'

export interface PlaneOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Grounded: the slash pulls back and the plane is whole again; it banks into the same full circle as plane, but
// the slash strikes just as it comes round, and it stops dead, cut again, knocked back by the blow.
const css = `
.la-plane-off { overflow: visible; }
.la-plane-off__fly { transform-box: view-box; transform-origin: 8px 8px; }
.la-plane-off__fx-patch { opacity: 0; }
.la-plane-off:hover .la-plane-off__fly, .la-plane-off.la-on .la-plane-off__fly { animation: la-plane-off-fly 1.2s both; }
.la-plane-off:hover .la-plane-off__jolt, .la-plane-off.la-on .la-plane-off__jolt { animation: la-plane-off-jolt 1.2s both; }
.la-plane-off:hover .la-plane-off__slash, .la-plane-off.la-on .la-plane-off__slash { animation: la-plane-off-slash 1.2s both; }
.la-plane-off:hover .la-plane-off__fx-patch, .la-plane-off.la-on .la-plane-off__fx-patch { animation: la-plane-off-patch 1.2s steps(1, end) both; }
@keyframes la-plane-off-fly {
  0%, 8% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.45, 0, .8, .8); }
  76% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  76.1%, 100% { transform: none; }
}
@keyframes la-plane-off-jolt {
  0%, 76% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81% { transform: translate(1.2px, 1.2px); animation-timing-function: ease-out; }
  94%, 100% { transform: none; }
}
@keyframes la-plane-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  14% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; opacity: 1; animation-timing-function: steps(1, end); }
  14.1%, 69.9% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; opacity: 0; animation-timing-function: steps(1, end); }
  70% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-plane-off-patch {
  0% { opacity: 0; }
  9% { opacity: 1; }
  76%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-plane-off .la-plane-off__fly, .la-plane-off .la-plane-off__jolt, .la-plane-off .la-plane-off__slash, .la-plane-off .la-plane-off__fx-patch { animation: none !important; } }
`

export function PlaneOffIcon({ size = 24, animate, className, ...props }: PlaneOffIconProps) {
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
      className={`la-plane-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-plane-off__jolt">
        <g className="la-plane-off__fly">
          <path d="M16.328 10.672 19.5 7.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5l-3.172 3.172" />
          <path d="M6.594 6.594 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2l-.394-1.794" />
          {/* heals the two cuts while the slash is away */}
          <path className="la-plane-off__fx-patch" d="M17.406 17.406 16 11l.328-.328M13.328 7.672 13 8 6.594 6.594" />
        </g>
        <path className="la-plane-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default PlaneOffIcon
