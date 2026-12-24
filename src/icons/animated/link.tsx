import type { SVGProps } from 'react'

export interface LinkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Linked: the two halves draw apart, then slam together round the pin into one closed link; the pin goes thick and solid and
// sparks fly from the two joints; it holds, and they ease apart again (shared by link-*).
const css = `
.la-link .la-link__fx-pin, .la-link .la-link__fx-spark { opacity: 0; }
.la-link:hover .la-link__near, .la-link.la-on .la-link__near { animation: la-link-near 0.88s both; }
.la-link:hover .la-link__far, .la-link.la-on .la-link__far { animation: la-link-far 0.88s both; }
.la-link:hover .la-link__pin, .la-link.la-on .la-link__pin { animation: la-link-pin 0.88s both; }
.la-link:hover .la-link__fx-pin, .la-link.la-on .la-link__fx-pin { animation: la-link-pin-2 0.88s both; }
.la-link:hover .la-link__fx-spark, .la-link.la-on .la-link__fx-spark { animation: la-link-spark 0.88s both; }
@keyframes la-link-near {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.045%, 21.591% { transform: translate(1.6px, -1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.227%, 63.636% { transform: translate(-2.5px, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.318%, 100% { transform: none; }
}
@keyframes la-link-far {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.045%, 21.591% { transform: translate(-1.6px, 1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.227%, 63.636% { transform: translate(2.5px, -2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.318%, 100% { transform: none; }
}
@keyframes la-link-pin {
  0% { opacity: 1; stroke-width: 2; animation-timing-function: steps(1, end); }
  35.227% { opacity: 0; stroke-width: 2; animation-timing-function: steps(1, end); }
  72.727% { opacity: 1; stroke-width: 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.318%, 100% { opacity: 1; stroke-width: 2; }
}
@keyframes la-link-pin-2 {
  0% { opacity: 0; stroke-width: 2; animation-timing-function: steps(1, end); }
  35.227% { opacity: 1; stroke-width: 4.4; animation-timing-function: linear; }
  63.636% { opacity: 1; stroke-width: 4.4; animation-timing-function: linear; }
  72.727% { opacity: 1; stroke-width: 3.4; animation-timing-function: steps(1, end); }
  72.841%, 100% { opacity: 0; stroke-width: 2; }
}
@keyframes la-link-spark {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  35.227% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .7; animation-timing-function: ease-out; }
  44.318% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  56.818% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  56.932%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.9; }
}
@media (prefers-reduced-motion: reduce) { .la-link .la-link__near, .la-link .la-link__far, .la-link .la-link__pin, .la-link .la-link__fx-pin, .la-link .la-link__fx-spark { animation: none !important; } }
`

export function LinkIcon({ size = 24, animate, className, ...props }: LinkIconProps) {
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
      className={`la-link${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-link__near" d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
      <path className="la-link__far" d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
      <path className="la-link__pin" d="m9 15 6-6" />
      <path className="la-link__fx-pin" d="M9.9 14.1l4.2-4.2" />
      <path className="la-link__fx-spark" pathLength={1} d="M5.9 5.9 3.9 3.9" />
      <path className="la-link__fx-spark" pathLength={1} d="M8.5 3.3 7.6 1.6" />
      <path className="la-link__fx-spark" pathLength={1} d="M3.3 8.5 1.6 7.6" />
      <path className="la-link__fx-spark" pathLength={1} d="M18.1 18.1l2 2" />
      <path className="la-link__fx-spark" pathLength={1} d="M15.5 20.7l.9 1.7" />
      <path className="la-link__fx-spark" pathLength={1} d="M20.7 15.5l1.7.9" />
    </svg>
  )
}

export default LinkIcon
