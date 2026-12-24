import { type SVGProps } from 'react'

export interface ScalingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Resized: the corner is pulled in along the arrow, so the box gets smaller, and then dragged out again a little
// past its place before it eases home. The strokes keep their thickness: the box and the arrow are stand-ins, cut
// to length by dash.
const css = `
.la-scaling .la-scaling__fx-top, .la-scaling .la-scaling__fx-right, .la-scaling .la-scaling__fx-fixed, .la-scaling .la-scaling__fx-shaft { opacity: 0; }
.la-scaling:hover .la-scaling__real, .la-scaling.la-on .la-scaling__real { animation: la-scaling-real 0.85s both; }
.la-scaling:hover .la-scaling__head, .la-scaling.la-on .la-scaling__head { animation: la-scaling-head 0.85s both; }
.la-scaling:hover .la-scaling__fx-top, .la-scaling.la-on .la-scaling__fx-top { animation: la-scaling-fx-top 0.85s both; }
.la-scaling:hover .la-scaling__fx-right, .la-scaling.la-on .la-scaling__fx-right { animation: la-scaling-fx-right 0.85s both; }
.la-scaling:hover .la-scaling__fx-shaft, .la-scaling.la-on .la-scaling__fx-shaft { animation: la-scaling-fx-shaft 0.85s both; }
.la-scaling:hover .la-scaling__fx-fixed, .la-scaling.la-on .la-scaling__fx-fixed { animation: la-scaling-fx-fixed 0.85s both; }
@keyframes la-scaling-real {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  94.71%, 100% { opacity: 1; }
}
@keyframes la-scaling-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.06%, 34.12% { transform: translate(-4.2px, 4.2px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  58.82%, 63.53% { transform: translate(0.8px, -0.8px); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  94.12%, 100% { transform: none; }
}
@keyframes la-scaling-fx-top {
  0% { opacity: 1; transform: translateY(0px); stroke-dasharray: 30 60; stroke-dashoffset: -1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.06%, 34.12% { opacity: 1; transform: translateY(4.2px); stroke-dasharray: 30 60; stroke-dashoffset: -5.2; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  58.82%, 63.53% { opacity: 1; transform: translateY(-0.8px); stroke-dasharray: 30 60; stroke-dashoffset: -0.2; animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  94.12% { opacity: 1; transform: translateY(0px); stroke-dasharray: 30 60; stroke-dashoffset: -1; animation-timing-function: steps(1, end); }
  94.71%, 100% { opacity: 0; transform: translateY(0px); stroke-dasharray: 30 60; stroke-dashoffset: -1; }
}
@keyframes la-scaling-fx-right {
  0% { opacity: 1; transform: translateX(0px); stroke-dasharray: 30 60; stroke-dashoffset: -1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.06%, 34.12% { opacity: 1; transform: translateX(-4.2px); stroke-dasharray: 30 60; stroke-dashoffset: -5.2; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  58.82%, 63.53% { opacity: 1; transform: translateX(0.8px); stroke-dasharray: 30 60; stroke-dashoffset: -0.2; animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  94.12% { opacity: 1; transform: translateX(0px); stroke-dasharray: 30 60; stroke-dashoffset: -1; animation-timing-function: steps(1, end); }
  94.71%, 100% { opacity: 0; transform: translateX(0px); stroke-dasharray: 30 60; stroke-dashoffset: -1; }
}
@keyframes la-scaling-fx-shaft {
  0% { opacity: 1; stroke-dasharray: 30 60; stroke-dashoffset: -1.41; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.06%, 34.12% { opacity: 1; stroke-dasharray: 30 60; stroke-dashoffset: -7.35; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  58.82%, 63.53% { opacity: 1; stroke-dasharray: 30 60; stroke-dashoffset: -0.28; animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  94.12% { opacity: 1; stroke-dasharray: 30 60; stroke-dashoffset: -1.41; animation-timing-function: steps(1, end); }
  94.71%, 100% { opacity: 0; stroke-dasharray: 30 60; stroke-dashoffset: -1.41; }
}
@keyframes la-scaling-fx-fixed {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  94.71%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-scaling .la-scaling__real, .la-scaling .la-scaling__head, .la-scaling .la-scaling__fx-top, .la-scaling .la-scaling__fx-right, .la-scaling .la-scaling__fx-shaft, .la-scaling .la-scaling__fx-fixed { animation: none !important; } }
`

export function ScalingIcon({ size = 24, animate, className, ...props }: ScalingIconProps) {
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
      className={`la-scaling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-scaling__real" d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M14 15H9v-5" />
      <path className="la-scaling__head" d="M16 3h5v5" />
      <path className="la-scaling__real" d="M21 3 9 15" />
      <path className="la-scaling__fx-top" d="M13 3H5a2 2 0 0 0-2 2v6" />
      <path className="la-scaling__fx-right" d="M21 11v8a2 2 0 0 1-2 2h-6" />
      <path className="la-scaling__fx-fixed" d="M3 10v9a2 2 0 0 0 2 2h9" />
      <path className="la-scaling__fx-shaft" d="M22 2 9 15" />
    </svg>
  )
}

export default ScalingIcon
