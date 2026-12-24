import type { SVGProps } from 'react'

export interface ShareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shared: the arrow is pressed down deep into the box, which gives under it, and shoots up out of it on a long
// shaft that stretches from the floor of the box, and the tail follows it out.
const css = `
.la-share .la-share__fx-shaft { opacity: 0; }
.la-share:hover .la-share__box, .la-share.la-on .la-share__box { animation: la-share-box .9s both; }
.la-share:hover .la-share__head, .la-share.la-on .la-share__head { animation: la-share-head .9s both; }
.la-share:hover .la-share__shaft, .la-share.la-on .la-share__shaft { animation: la-share-swap .9s both; }
.la-share:hover .la-share__fx-shaft, .la-share.la-on .la-share__fx-shaft { animation: la-share-shaft .9s both; }
@keyframes la-share-box {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.44%, 30% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67%, 100% { transform: none; }
}
@keyframes la-share-head {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.44%, 30% { transform: translateY(8px); stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .1, .2, 1); }
  47.78%, 60% { transform: none; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.89%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-share-swap {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  99.89%, 100% { opacity: 1; }
}
@keyframes la-share-shaft {
  0% { opacity: 1; stroke-dasharray: 13 40; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.44%, 30% { opacity: 1; stroke-dasharray: 9 40; stroke-dashoffset: -8; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .1, .2, 1); }
  47.78%, 60% { opacity: 1; stroke-dasharray: 17 40; stroke-dashoffset: 0; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.89% { opacity: 1; stroke-dasharray: 13 40; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: steps(1, end); }
  99.89%, 100% { opacity: 0; stroke-dasharray: 13 40; stroke-dashoffset: 0; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-share .la-share__box, .la-share .la-share__head, .la-share .la-share__shaft, .la-share .la-share__fx-shaft { animation: none !important; } }
`

export function ShareIcon({ size = 24, animate, className, ...props }: ShareIconProps) {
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
      className={`la-share${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-share__shaft" d="M12 2v13" />
      <path className="la-share__fx-shaft" d="M12 2v17" />
      <path className="la-share__head" d="m16 6-4-4-4 4" />
      <path className="la-share__box" d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
    </svg>
  )
}

export default ShareIcon
