import { type SVGProps } from 'react'

export interface BeanOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No beans: the slash pulls back and the bean is whole again; a shoot pushes up out of its notch and opens two leaves, but
// the slash comes down through it, the shoot shrinks back under it, and the bean is cut again.
const css = `
.la-bean-off .la-bean-off__fx-stem { opacity: 0; }
.la-bean-off .la-bean-off__fx-leaf-a, .la-bean-off .la-bean-off__fx-leaf-b { transform: scale(0); transform-box: view-box; transform-origin: 5.8px 5.8px;; }
.la-bean-off .la-bean-off__fx-patch-rim, .la-bean-off .la-bean-off__fx-patch-pit, .la-bean-off .la-bean-off__fx-patch-top { opacity: 0; }
.la-bean-off:hover .la-bean-off__fx-stem, .la-bean-off.la-on .la-bean-off__fx-stem { animation: la-bean-off-stem 1.1s both; }
.la-bean-off:hover .la-bean-off__fx-leaf-a, .la-bean-off.la-on .la-bean-off__fx-leaf-a { animation: la-bean-off-leaf-a 1.1s both; }
.la-bean-off:hover .la-bean-off__fx-leaf-b, .la-bean-off.la-on .la-bean-off__fx-leaf-b { animation: la-bean-off-leaf-b 1.1s both; }
.la-bean-off:hover .la-bean-off__slash, .la-bean-off.la-on .la-bean-off__slash { animation: la-bean-off-slash 1.1s both; }
.la-bean-off:hover .la-bean-off__sign, .la-bean-off.la-on .la-bean-off__sign { animation: la-bean-off-blow 1.1s both; }
.la-bean-off:hover .la-bean-off__fx-patch-rim, .la-bean-off.la-on .la-bean-off__fx-patch-rim { animation: la-bean-off-patch-rim 1.1s both; }
.la-bean-off:hover .la-bean-off__fx-patch-pit, .la-bean-off.la-on .la-bean-off__fx-patch-pit { animation: la-bean-off-patch-pit 1.1s both; }
.la-bean-off:hover .la-bean-off__fx-patch-top, .la-bean-off.la-on .la-bean-off__fx-patch-top { animation: la-bean-off-patch-top 1.1s both; }
@keyframes la-bean-off-stem {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32%, 60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; animation-timing-function: steps(1, end); }
  72.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1; }
}
@keyframes la-bean-off-leaf-a {
  0%, 28% { transform: scale(0) rotate(40deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44%, 55.8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.2%, 100% { transform: scale(0) rotate(40deg); }
}
@keyframes la-bean-off-leaf-b {
  0%, 28% { transform: scale(0) rotate(-40deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44%, 55.8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.2%, 100% { transform: scale(0) rotate(-40deg); }
}
@keyframes la-bean-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  74%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bean-off-blow {
  0%, 73% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79% { transform: translate(.8px, .8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-bean-off-patch-rim {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; animation-timing-function: steps(1, end); }
  73%, 100% { opacity: 0; }
}
@keyframes la-bean-off-patch-pit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7% { opacity: 1; animation-timing-function: steps(1, end); }
  69.5%, 100% { opacity: 0; }
}
@keyframes la-bean-off-patch-top {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.5% { opacity: 1; animation-timing-function: steps(1, end); }
  67.5%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bean-off .la-bean-off__fx-stem, .la-bean-off .la-bean-off__fx-leaf-a, .la-bean-off .la-bean-off__fx-leaf-b, .la-bean-off .la-bean-off__slash, .la-bean-off .la-bean-off__sign, .la-bean-off .la-bean-off__fx-patch-rim, .la-bean-off .la-bean-off__fx-patch-pit, .la-bean-off .la-bean-off__fx-patch-top { animation: none !important; } }
`

export function BeanOffIcon({ size = 24, animate, className, ...props }: BeanOffIconProps) {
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
      className={`la-bean-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bean-off__sign">
        <path d="M9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22a13.96 13.96 0 0 0 9.9-4.1" />
        <path d="M10.75 5.093A6 6 0 0 1 22 8c0 2.411-.61 4.68-1.683 6.66" />
        <path d="M5.341 10.62a4 4 0 0 0 6.487 1.208M10.62 5.341a4 4 0 0 1 2.039 2.04" />
        {/* the pieces the slash has cut out of the bean */}
        <path className="la-bean-off__fx-patch-rim" d="M17.9 17.9A13.96 13.96 0 0 0 20.317 14.66" />
        <path className="la-bean-off__fx-patch-pit" d="M11.828 11.828A4 4 0 0 0 12.659 7.381" />
        <path className="la-bean-off__fx-patch-top" d="M10.75 5.093A6 6 0 0 0 10.165 6.598C9.954 7.478 9.64 8.36 9 9" />
        {/* the sprout: a stem out of the notch and two seed leaves */}
        <path className="la-bean-off__fx-stem" pathLength={1} d="M9 9 5.8 5.8" />
        <path className="la-bean-off__fx-leaf-a" fill="currentColor" stroke="none" d="M5.8 5.8C5 8.4 2.6 8.8 1 7.2 1.6 4.6 4 4.2 5.8 5.8z" />
        <path className="la-bean-off__fx-leaf-b" fill="currentColor" stroke="none" d="M5.8 5.8C8.4 5 8.8 2.6 7.2 1 4.6 1.6 4.2 4 5.8 5.8z" />
        <line className="la-bean-off__slash" pathLength={1} x1="2" x2="22" y1="2" y2="22" />
      </g>
    </svg>
  )
}

export default BeanOffIcon
