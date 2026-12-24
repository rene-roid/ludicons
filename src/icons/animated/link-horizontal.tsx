import type { SVGProps } from 'react'

export interface LinkHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Linked: the two halves draw apart, then slam together round the pin into one closed link; the pin goes thick and solid and
// sparks fly from the two joints; it holds, and they ease apart again (shared by link-*).
const css = `
.la-link-horizontal .la-link-horizontal__fx-pin, .la-link-horizontal .la-link-horizontal__fx-spark { opacity: 0; }
.la-link-horizontal:hover .la-link-horizontal__near, .la-link-horizontal.la-on .la-link-horizontal__near { animation: la-link-horizontal-near 0.88s both; }
.la-link-horizontal:hover .la-link-horizontal__far, .la-link-horizontal.la-on .la-link-horizontal__far { animation: la-link-horizontal-far 0.88s both; }
.la-link-horizontal:hover .la-link-horizontal__pin, .la-link-horizontal.la-on .la-link-horizontal__pin { animation: la-link-horizontal-pin 0.88s both; }
.la-link-horizontal:hover .la-link-horizontal__fx-pin, .la-link-horizontal.la-on .la-link-horizontal__fx-pin { animation: la-link-horizontal-pin-2 0.88s both; }
.la-link-horizontal:hover .la-link-horizontal__fx-spark, .la-link-horizontal.la-on .la-link-horizontal__fx-spark { animation: la-link-horizontal-spark 0.88s both; }
@keyframes la-link-horizontal-near {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.045%, 21.591% { transform: translate(-0.8px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.227%, 63.636% { transform: translate(3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.318%, 100% { transform: none; }
}
@keyframes la-link-horizontal-far {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.045%, 21.591% { transform: translate(0.8px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.227%, 63.636% { transform: translate(-3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.318%, 100% { transform: none; }
}
@keyframes la-link-horizontal-pin {
  0% { opacity: 1; stroke-width: 2; animation-timing-function: steps(1, end); }
  35.227% { opacity: 0; stroke-width: 2; animation-timing-function: steps(1, end); }
  72.727% { opacity: 1; stroke-width: 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.318%, 100% { opacity: 1; stroke-width: 2; }
}
@keyframes la-link-horizontal-pin-2 {
  0% { opacity: 0; stroke-width: 2; animation-timing-function: steps(1, end); }
  35.227% { opacity: 1; stroke-width: 4.4; animation-timing-function: linear; }
  63.636% { opacity: 1; stroke-width: 4.4; animation-timing-function: linear; }
  72.727% { opacity: 1; stroke-width: 3.4; animation-timing-function: steps(1, end); }
  72.841%, 100% { opacity: 0; stroke-width: 2; }
}
@keyframes la-link-horizontal-spark {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  35.227% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .7; animation-timing-function: ease-out; }
  44.318% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  56.818% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  56.932%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.9; }
}
@media (prefers-reduced-motion: reduce) { .la-link-horizontal .la-link-horizontal__near, .la-link-horizontal .la-link-horizontal__far, .la-link-horizontal .la-link-horizontal__pin, .la-link-horizontal .la-link-horizontal__fx-pin, .la-link-horizontal .la-link-horizontal__fx-spark { animation: none !important; } }
`

export function LinkHorizontalIcon({ size = 24, animate, className, ...props }: LinkHorizontalIconProps) {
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
      className={`la-link-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-link-horizontal__near" d="M9 17H7A5 5 0 0 1 7 7h2" />
      <path className="la-link-horizontal__far" d="M15 7h2a5 5 0 1 1 0 10h-2" />
      <line className="la-link-horizontal__pin" x1="8" x2="16" y1="12" y2="12" />
      <path className="la-link-horizontal__fx-pin" d="M9.4 12h5.2" />
      <path className="la-link-horizontal__fx-spark" pathLength={1} d="M12 3.8V1.8" />
      <path className="la-link-horizontal__fx-spark" pathLength={1} d="M8 4.2 7 2.4" />
      <path className="la-link-horizontal__fx-spark" pathLength={1} d="M16 4.2l1-1.8" />
      <path className="la-link-horizontal__fx-spark" pathLength={1} d="M12 20.2v2" />
      <path className="la-link-horizontal__fx-spark" pathLength={1} d="M8 19.8l-1 1.8" />
      <path className="la-link-horizontal__fx-spark" pathLength={1} d="M16 19.8l1 1.8" />
    </svg>
  )
}

export default LinkHorizontalIcon
