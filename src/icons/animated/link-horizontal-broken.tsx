import { type SVGProps } from 'react'

export interface LinkHorizontalBrokenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Broken: the two halves meet and make one closed link, it is pulled, and it gives way and the halves part again,
// like link-broken.
const css = `
.la-link-horizontal-broken .la-link-horizontal-broken__fx-l, .la-link-horizontal-broken .la-link-horizontal-broken__fx-r { opacity: 0; }
.la-link-horizontal-broken:hover .la-link-horizontal-broken__whole, .la-link-horizontal-broken.la-on .la-link-horizontal-broken__whole { animation: la-link-horizontal-broken-whole 0.94s both; }
.la-link-horizontal-broken:hover .la-link-horizontal-broken__fx-l, .la-link-horizontal-broken.la-on .la-link-horizontal-broken__fx-l { animation: la-link-horizontal-broken-l 0.94s both; }
.la-link-horizontal-broken:hover .la-link-horizontal-broken__fx-r, .la-link-horizontal-broken.la-on .la-link-horizontal-broken__fx-r { animation: la-link-horizontal-broken-r 0.94s both; }
@keyframes la-link-horizontal-broken-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  95.85%, 100% { opacity: 1; }
}
@keyframes la-link-horizontal-broken-l {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.79%, 46.81% { opacity: 1; transform: translateX(3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.09% { opacity: 1; transform: translateX(-1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.74% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.85%, 100% { opacity: 0; transform: none; }
}
@keyframes la-link-horizontal-broken-r {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.79%, 46.81% { opacity: 1; transform: translateX(-3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.09% { opacity: 1; transform: translateX(1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.74% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.85%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-link-horizontal-broken .la-link-horizontal-broken__whole, .la-link-horizontal-broken .la-link-horizontal-broken__fx-l, .la-link-horizontal-broken .la-link-horizontal-broken__fx-r { animation: none !important; } }
`

export function LinkHorizontalBrokenIcon({ size = 24, animate, className, ...props }: LinkHorizontalBrokenIconProps) {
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
      className={`la-link-horizontal-broken${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-link-horizontal-broken__whole" d="M15 7h2a5 5 0 0 1 0 10h-2m-6 0H7A5 5 0 0 1 7 7h2" />
      <path className="la-link-horizontal-broken__fx-l" d="M9 17H7A5 5 0 0 1 7 7h2" />
      <path className="la-link-horizontal-broken__fx-r" d="M15 7h2a5 5 0 0 1 0 10h-2" />
    </svg>
  )
}

export default LinkHorizontalBrokenIcon
