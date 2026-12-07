import type { SVGProps } from 'react'

export interface BrushIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flicked paint: the loaded brush is cocked back about its grip, then flicked forward hard, the bristles whipping a
// beat behind; a fat drop of paint flies off the tip in an arc under the handle and splats on the floor, spreading
// flat with two specks of spatter, and the splat dries away while the brush eases back.
const css = `
.la-brush__flick { transform-box: view-box; transform-origin: 12.5px 11.5px; }
.la-brush__tip { transform-box: view-box; transform-origin: 8.5px 15.5px; }
.la-brush__fx-drop, .la-brush__fx-splat, .la-brush__fx-spatter-l, .la-brush__fx-spatter-r { opacity: 0; }
.la-brush__fx-splat { transform-box: fill-box; transform-origin: 50% 100%; }
.la-brush__fx-drop { transform-box: fill-box; transform-origin: center; }
.la-brush:hover .la-brush__flick, .la-brush.la-on .la-brush__flick { animation: la-brush-flick 1.15s both; }
.la-brush:hover .la-brush__tip, .la-brush.la-on .la-brush__tip { animation: la-brush-whip 1.15s both; }
.la-brush:hover .la-brush__fx-drop, .la-brush.la-on .la-brush__fx-drop { animation: la-brush-drop 1.15s both; }
.la-brush:hover .la-brush__fx-splat, .la-brush.la-on .la-brush__fx-splat { animation: la-brush-splat 1.15s both; }
.la-brush:hover .la-brush__fx-spatter-l, .la-brush.la-on .la-brush__fx-spatter-l { animation: la-brush-spatter-l 1.15s both; }
.la-brush:hover .la-brush__fx-spatter-r, .la-brush.la-on .la-brush__fx-spatter-r { animation: la-brush-spatter-r 1.15s both; }
@keyframes la-brush-flick {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  24% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  31% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-brush-whip {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  24% { transform: rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  31% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  40% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-brush-drop {
  0%, 29% { opacity: 0; transform: translate(-6.7px, -1.5px) scale(.6); animation-timing-function: linear; }
  29.5% { opacity: 1; }
  36% { opacity: 1; transform: translate(-4.5px, -3.7px); animation-timing-function: linear; }
  42% { opacity: 1; transform: translate(-2px, -3.5px); animation-timing-function: linear; }
  48% { opacity: 1; transform: translate(-.5px, -1.3px) scale(.95, 1.1); animation-timing-function: linear; }
  51.5% { opacity: 1; transform: translate(0, -.2px) scale(.9, 1.15); }
  52%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brush-splat {
  0%, 51.5% { opacity: 0; transform: scale(.3, 1.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { opacity: 1; }
  58%, 74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  90% { opacity: 1; transform: scale(.15); }
  90.5%, 100% { opacity: 0; transform: scale(.15); }
}
@keyframes la-brush-spatter-l {
  0%, 51.5% { opacity: 0; transform: translate(2px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { opacity: 1; }
  60%, 72% { opacity: 1; transform: none; }
  80%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brush-spatter-r {
  0%, 51.5% { opacity: 0; transform: translate(-2px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { opacity: 1; }
  60%, 72% { opacity: 1; transform: none; }
  80%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-brush .la-brush__flick, .la-brush .la-brush__tip, .la-brush .la-brush__fx-drop, .la-brush .la-brush__fx-splat, .la-brush .la-brush__fx-spatter-l, .la-brush .la-brush__fx-spatter-r { animation: none !important; } }
`

export function BrushIcon({ size = 24, animate, className, ...props }: BrushIconProps) {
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
      className={`la-brush${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-brush__flick">
        <path d="m11 10 3 3" />
        <g className="la-brush__tip">
          <path d="M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z" />
        </g>
        <path d="M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031" />
      </g>
      {/* the drop of paint, its splat on the floor and the spatter */}
      <circle className="la-brush__fx-drop" cx="17.5" cy="20.3" r="1.3" fill="currentColor" stroke="none" />
      <ellipse className="la-brush__fx-splat" cx="17.5" cy="21" rx="2.6" ry="1" fill="currentColor" stroke="none" />
      <circle className="la-brush__fx-spatter-l" cx="14" cy="19.6" r=".6" fill="currentColor" stroke="none" />
      <circle className="la-brush__fx-spatter-r" cx="21" cy="19.4" r=".6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default BrushIcon
