import { type SVGProps, useId } from 'react'

export interface PlaneOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Grounded: the slash is drawn back and the plane pulls away as plane does, streaks behind it, but it comes back down and the slash
// strikes through it again. The healed plane is a copy; a gap in its mask travels with the slash.
const css = `
.la-plane-off .la-plane-off__plane { transform-box: view-box; transform-origin: 21px 3px; }
.la-plane-off .la-plane-off__fx-whole, .la-plane-off .la-plane-off__fx-tail, .la-plane-off .la-plane-off__fx-wing-l, .la-plane-off .la-plane-off__fx-wing-r { opacity: 0; }
.la-plane-off:hover .la-plane-off__plane, .la-plane-off.la-on .la-plane-off__plane { animation: la-plane-off-plane 1s both; }
.la-plane-off:hover .la-plane-off__fx-tail, .la-plane-off.la-on .la-plane-off__fx-tail { animation: la-plane-off-fx-tail 1s both; }
.la-plane-off:hover .la-plane-off__fx-wing-l, .la-plane-off.la-on .la-plane-off__fx-wing-l { animation: la-plane-off-fx-wing-l 1s both; }
.la-plane-off:hover .la-plane-off__fx-wing-r, .la-plane-off.la-on .la-plane-off__fx-wing-r { animation: la-plane-off-fx-wing-r 1s both; }
.la-plane-off:hover .la-plane-off__slash, .la-plane-off.la-on .la-plane-off__slash { animation: la-plane-off-slash 1s both; }
.la-plane-off:hover .la-plane-off__gap, .la-plane-off.la-on .la-plane-off__gap { animation: la-plane-off-gap 1s both; }
.la-plane-off:hover .la-plane-off__cut, .la-plane-off.la-on .la-plane-off__cut { animation: la-plane-off-cut 1s both; }
.la-plane-off:hover .la-plane-off__fx-whole, .la-plane-off.la-on .la-plane-off__fx-whole { animation: la-plane-off-fx-whole 1s both; }
@keyframes la-plane-off-plane {
  0% { transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  11% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  29% { transform: scale(.74); stroke-width: 2.7; animation-timing-function: steps(1, end); }
  42% { transform: scale(.74); stroke-width: 2.7; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-plane-off-fx-tail {
  0% { opacity: 0; stroke-dasharray: 0.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 1; stroke-dasharray: 0.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  35% { opacity: 1; stroke-dasharray: 0.8 3; stroke-dashoffset: -0.12; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  48% { opacity: 1; stroke-dasharray: 0.04 3; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  48.1%, 100% { opacity: 0; stroke-dasharray: 0.04 3; stroke-dashoffset: -0.97; }
}
@keyframes la-plane-off-fx-wing-l {
  0% { opacity: 0; stroke-dasharray: 0.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  19% { opacity: 1; stroke-dasharray: 0.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  31.5% { opacity: 1; stroke-dasharray: 0.8 3; stroke-dashoffset: -0.12; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  44% { opacity: 1; stroke-dasharray: 0.04 3; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  44.1%, 100% { opacity: 0; stroke-dasharray: 0.04 3; stroke-dashoffset: -0.97; }
}
@keyframes la-plane-off-fx-wing-r {
  0% { opacity: 0; stroke-dasharray: 0.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  24% { opacity: 1; stroke-dasharray: 0.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  36.5% { opacity: 1; stroke-dasharray: 0.8 3; stroke-dashoffset: -0.12; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  49% { opacity: 1; stroke-dasharray: 0.04 3; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  49.1%, 100% { opacity: 0; stroke-dasharray: 0.04 3; stroke-dashoffset: -0.97; }
}
@keyframes la-plane-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  15% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  79%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-plane-off-gap {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  15% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  79%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-plane-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; animation-timing-function: steps(1, end); }
  64%, 100% { opacity: 1; }
}
@keyframes la-plane-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-plane-off .la-plane-off__plane, .la-plane-off .la-plane-off__fx-tail, .la-plane-off .la-plane-off__fx-wing-l, .la-plane-off .la-plane-off__fx-wing-r, .la-plane-off .la-plane-off__slash, .la-plane-off .la-plane-off__gap, .la-plane-off .la-plane-off__cut, .la-plane-off .la-plane-off__fx-whole { animation: none !important; } }
`

export function PlaneOffIcon({ size = 24, animate, className, ...props }: PlaneOffIconProps) {
  const id = `la-plane-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-plane-off__gap" pathLength={1} d="M3.77.23l20 20" stroke="#000" strokeWidth={5} />
        </mask>
      </defs>
      <g className="la-plane-off__cut">
        <path d="M16.328 10.672 19.5 7.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5l-3.172 3.172" />
        <path d="M6.594 6.594 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2l-.394-1.794" />
      </g>
      <path className="la-plane-off__fx-tail" pathLength={1} d="M7.6 16.4 2.4 21.6" />
      <path className="la-plane-off__fx-wing-l" pathLength={1} d="M5.6 9.6 1.8 13.4" />
      <path className="la-plane-off__fx-wing-r" pathLength={1} d="M14.4 18.4 10.6 22.2" />
      <g mask={`url(#${id}-cut)`}>
        <g className="la-plane-off__fx-whole">
          <path className="la-plane-off__fx-whole-s la-plane-off__plane" d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2" />
        </g>
      </g>
      <path className="la-plane-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default PlaneOffIcon
