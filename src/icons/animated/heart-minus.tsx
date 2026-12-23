import type { SVGProps } from 'react'

export interface HeartMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A little love taken away: the minus reaches into the heart, which clenches round it, and is pulled back out,
// and the heart beats on, lub-dub.
const css = `
.la-heart-minus .la-heart-minus__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-heart-minus:hover .la-heart-minus__heart, .la-heart-minus.la-on .la-heart-minus__heart { animation: la-heart-minus-beat 1.1s both; }
.la-heart-minus:hover .la-heart-minus__minus, .la-heart-minus.la-on .la-heart-minus__minus { animation: la-heart-minus-take 1.1s both; }
@keyframes la-heart-minus-beat {
  0%, 6% { transform: none; stroke-width: 2px; animation-timing-function: ease-in; }
  19%, 21% { transform: scale(.8); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31%, 34% { transform: scale(1.07); stroke-width: 1.9px; animation-timing-function: ease-in-out; }
  45%, 47% { transform: scale(.85); stroke-width: 2.3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57%, 61% { transform: scale(1.07); stroke-width: 1.9px; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  94%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-heart-minus-take {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 22% { transform: translateX(-6.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33%, 40% { transform: translateX(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  56%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-heart-minus .la-heart-minus__heart, .la-heart-minus .la-heart-minus__minus { animation: none !important; } }
`

export function HeartMinusIcon({ size = 24, animate, className, ...props }: HeartMinusIconProps) {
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
      className={`la-heart-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-heart-minus__heart" d="m14.876 18.99-1.368 1.323a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1-.244 1.572" />
      <path className="la-heart-minus__minus" d="M15 15h6" />
    </svg>
  )
}

export default HeartMinusIcon
