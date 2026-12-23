import type { SVGProps } from 'react'

export interface HeartPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// More love: the plus backs off and punches into the heart, which clenches under the push and beats back twice,
// lub-dub.
const css = `
.la-heart-plus .la-heart-plus__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-heart-plus .la-heart-plus__plus { transform-box: view-box; transform-origin: 18px 15px; }
.la-heart-plus:hover .la-heart-plus__heart, .la-heart-plus.la-on .la-heart-plus__heart { animation: la-heart-plus-beat 1.1s both; }
.la-heart-plus:hover .la-heart-plus__plus, .la-heart-plus.la-on .la-heart-plus__plus { animation: la-heart-plus-push 1.1s both; }
@keyframes la-heart-plus-beat {
  0%, 6% { transform: none; stroke-width: 2px; animation-timing-function: ease-in; }
  19%, 21% { transform: scale(.8); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31%, 34% { transform: scale(1.07); stroke-width: 1.9px; animation-timing-function: ease-in-out; }
  45%, 47% { transform: scale(.85); stroke-width: 2.3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57%, 61% { transform: scale(1.07); stroke-width: 1.9px; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  94%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-heart-plus-push {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11% { transform: translate(1.6px, 1px) rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19%, 22% { transform: translate(-2.6px, -1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33%, 36% { transform: translate(1.2px, .6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  56%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-heart-plus .la-heart-plus__heart, .la-heart-plus .la-heart-plus__plus { animation: none !important; } }
`

export function HeartPlusIcon({ size = 24, animate, className, ...props }: HeartPlusIconProps) {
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
      className={`la-heart-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-heart-plus__heart" d="m14.479 19.374-.971.939a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1-.219 1.49" />
      <g className="la-heart-plus__plus">
        <path d="M15 15h6" />
        <path d="M18 12v6" />
      </g>
    </svg>
  )
}

export default HeartPlusIcon
