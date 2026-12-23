import type { SVGProps } from 'react'

export interface SquareLibraryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dominoes: the first book tips over and knocks the second, which shoves the leaning one up against the wall; they lie
// stacked a beat, then are stood back up in order and the last flops back into its lean. Each book turns about its own foot.
const css = `
.la-square-library .la-square-library__one { transform-box: view-box; transform-origin: 7px 17px; }
.la-square-library .la-square-library__two { transform-box: view-box; transform-origin: 11px 17px; }
.la-square-library .la-square-library__three { transform-box: view-box; transform-origin: 17px 17px; }
.la-square-library:hover .la-square-library__one, .la-square-library.la-on .la-square-library__one { animation: la-square-library-one 1.15s both; }
.la-square-library:hover .la-square-library__two, .la-square-library.la-on .la-square-library__two { animation: la-square-library-two 1.15s both; }
.la-square-library:hover .la-square-library__three, .la-square-library.la-on .la-square-library__three { animation: la-square-library-three 1.15s both; }
@keyframes la-square-library-one {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .9, .7); }
  17% { transform: rotate(12deg); animation-timing-function: linear; }
  33%, 48% { transform: rotate(23deg); animation-timing-function: ease-in-out; }
  74%, 100% { transform: none; }
}
@keyframes la-square-library-two {
  0%, 17% { transform: none; animation-timing-function: cubic-bezier(.4, .2, .8, .8); }
  33%, 53% { transform: rotate(23deg); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@keyframes la-square-library-three {
  0%, 26% { transform: none; animation-timing-function: linear; }
  34%, 60% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.6, 0, .4, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-library .la-square-library__one, .la-square-library .la-square-library__two, .la-square-library .la-square-library__three { animation: none !important; } }
`

export function SquareLibraryIcon({ size = 24, animate, className, ...props }: SquareLibraryIconProps) {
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
      className={`la-square-library${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-library__one" d="M7 7v10" />
      <path className="la-square-library__two" d="M11 7v10" />
      <path className="la-square-library__three" d="m15 7 2 10" />
    </svg>
  )
}

export default SquareLibraryIcon
