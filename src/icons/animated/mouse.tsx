import type { SVGProps } from 'react'

export interface MouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scrolling: the wheel swells up and is rolled all the way down through the body, the next turn of it comes in
// at the top and is rolled down too, and a third one stops in its place.
const css = `
.la-mouse .la-mouse__fx-one, .la-mouse .la-mouse__fx-two { opacity: 0; }
.la-mouse:hover .la-mouse__wheel, .la-mouse.la-on .la-mouse__wheel { animation: la-mouse-wheel .9s both; }
.la-mouse:hover .la-mouse__fx-one, .la-mouse.la-on .la-mouse__fx-one { animation: la-mouse-one .9s both; }
.la-mouse:hover .la-mouse__fx-two, .la-mouse.la-on .la-mouse__fx-two { animation: la-mouse-two .9s both; }
@keyframes la-mouse-wheel {
  0% { opacity: 0; stroke-width: 3px; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  72.22% { opacity: 1; stroke-width: 3px; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92.22%, 100% { opacity: 1; stroke-width: 2px; stroke-dasharray: 4.2 40; stroke-dashoffset: 0; }
}
@keyframes la-mouse-one {
  0% { opacity: 1; stroke-width: 2px; stroke-dasharray: 4 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { opacity: 1; stroke-width: 4px; stroke-dasharray: 5 40; stroke-dashoffset: -0.6; animation-timing-function: cubic-bezier(.45, .1, .6, 1); }
  30% { opacity: 1; stroke-width: 4px; stroke-dasharray: 0.01 40; stroke-dashoffset: -11.6; animation-timing-function: steps(1, end); }
  30.11%, 100% { opacity: 0; stroke-width: 4px; stroke-dasharray: 0.01 40; stroke-dashoffset: -11.6; }
}
@keyframes la-mouse-two {
  0% { opacity: 0; stroke-width: 3px; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  30.56% { opacity: 1; stroke-width: 3px; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.67% { opacity: 1; stroke-width: 3px; stroke-dasharray: 4 40; stroke-dashoffset: 0; animation-timing-function: linear; }
  41.78% { opacity: 1; stroke-width: 3px; stroke-dasharray: 4 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.78% { opacity: 1; stroke-width: 4px; stroke-dasharray: 5 40; stroke-dashoffset: -0.6; animation-timing-function: cubic-bezier(.45, .1, .6, 1); }
  71.78% { opacity: 1; stroke-width: 4px; stroke-dasharray: 0.01 40; stroke-dashoffset: -11.6; animation-timing-function: steps(1, end); }
  71.89%, 100% { opacity: 0; stroke-width: 4px; stroke-dasharray: 0.01 40; stroke-dashoffset: -11.6; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse .la-mouse__wheel, .la-mouse .la-mouse__fx-one, .la-mouse .la-mouse__fx-two { animation: none !important; } }
`

export function MouseIcon({ size = 24, animate, className, ...props }: MouseIconProps) {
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
      className={`la-mouse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect x="5" y="2" width="14" height="20" rx="7" />
      <path className="la-mouse__wheel" d="M12 6v4" />
      <path className="la-mouse__fx-one" d="M12 6v12" />
      <path className="la-mouse__fx-two" d="M12 6v12" />
    </svg>
  )
}

export default MouseIcon
