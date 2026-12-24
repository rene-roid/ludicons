import { type SVGProps, useId } from 'react'

export interface SearchCodePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Found the bug: the angle brackets slip away behind the rim, and a beetle comes scuttling up through the code,
// legs going; it stops in the middle, and clap, the two brackets shoot in from both sides and snap shut on it and
// it is gone. Fixed; the brackets go back to where they were.
const css = `
.la-search-code-playful .la-search-code-playful__fx-bug, .la-search-code-playful .la-search-code-playful__fx-legs-a, .la-search-code-playful .la-search-code-playful__fx-legs-b { opacity: 0; }
.la-search-code-playful:hover .la-search-code-playful__lens, .la-search-code-playful.la-on .la-search-code-playful__lens { animation: la-search-code-playful-lens 1.3s both; }
.la-search-code-playful:hover .la-search-code-playful__left, .la-search-code-playful.la-on .la-search-code-playful__left { animation: la-search-code-playful-left 1.3s both; }
.la-search-code-playful:hover .la-search-code-playful__right, .la-search-code-playful.la-on .la-search-code-playful__right { animation: la-search-code-playful-right 1.3s both; }
.la-search-code-playful:hover .la-search-code-playful__bug, .la-search-code-playful.la-on .la-search-code-playful__bug { animation: la-search-code-playful-bug 1.3s both; }
.la-search-code-playful:hover .la-search-code-playful__fx-bug, .la-search-code-playful.la-on .la-search-code-playful__fx-bug { animation: la-search-code-playful-show-bug 1.3s both; }
.la-search-code-playful:hover .la-search-code-playful__fx-legs-a, .la-search-code-playful.la-on .la-search-code-playful__fx-legs-a { animation: la-search-code-playful-show-legs-a 1.3s both; }
.la-search-code-playful:hover .la-search-code-playful__fx-legs-b, .la-search-code-playful.la-on .la-search-code-playful__fx-legs-b { animation: la-search-code-playful-show-legs-b 1.3s both; }
@keyframes la-search-code-playful-lens {
  0% { transform: none; animation-timing-function: linear; }
  57.308% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.385% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.615%, 100% { transform: none; }
}
@keyframes la-search-code-playful-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10% { transform: translateX(-6.5px); animation-timing-function: linear; }
  50% { transform: translateX(-6.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.692% { transform: translateX(1.6px); animation-timing-function: linear; }
  71.538% { transform: translateX(1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.615%, 100% { transform: none; }
}
@keyframes la-search-code-playful-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10% { transform: translateX(6.5px); animation-timing-function: linear; }
  50% { transform: translateX(6.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.692% { transform: translateX(-1.6px); animation-timing-function: linear; }
  71.538% { transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.615%, 100% { transform: none; }
}
@keyframes la-search-code-playful-bug {
  0% { transform: translateY(12px); animation-timing-function: linear; }
  10% { transform: translateY(12px); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  39.231%, 100% { transform: none; }
}
@keyframes la-search-code-playful-show-bug {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  56.769%, 100% { opacity: 0; }
}
@keyframes la-search-code-playful-show-legs-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  15% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  25% { opacity: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; animation-timing-function: steps(1, end); }
  35% { opacity: 0; animation-timing-function: steps(1, end); }
  40% { opacity: 1; animation-timing-function: steps(1, end); }
  45% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  55%, 100% { opacity: 0; }
}
@keyframes la-search-code-playful-show-legs-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15% { opacity: 1; animation-timing-function: steps(1, end); }
  20% { opacity: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; animation-timing-function: steps(1, end); }
  30% { opacity: 0; animation-timing-function: steps(1, end); }
  35% { opacity: 1; animation-timing-function: steps(1, end); }
  40% { opacity: 0; animation-timing-function: steps(1, end); }
  45% { opacity: 1; animation-timing-function: steps(1, end); }
  50%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-search-code-playful .la-search-code-playful__lens, .la-search-code-playful .la-search-code-playful__left, .la-search-code-playful .la-search-code-playful__right, .la-search-code-playful .la-search-code-playful__bug, .la-search-code-playful .la-search-code-playful__fx-bug, .la-search-code-playful .la-search-code-playful__fx-legs-a, .la-search-code-playful .la-search-code-playful__fx-legs-b { animation: none !important; } }
`

export function SearchCodePlayfulIcon({ size = 24, animate, className, ...props }: SearchCodePlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-search-code-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-search-code-playful-glass-${uid}`}>
          <circle cx="11" cy="11" r="7" />
        </clipPath>
      </defs>
      <g className="la-search-code-playful__lens">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </g>
      <g clipPath={`url(#la-search-code-playful-glass-${uid})`}>
        <g className="la-search-code-playful__bug">
          <g transform="translate(11 11)">
            <path className="la-search-code-playful__fx-bug" fill="currentColor" stroke="none" d="M0-3.3c1.1 0 1.7.7 1.8 1.5C2.5-1 2.7.1 2.5 1.2 2.2 2.7 1.2 3.7 0 3.7s-2.2-1-2.5-2.5C-2.7.1-2.5-1-1.8-1.8-1.7-2.6-1.1-3.3 0-3.3z" />
            <path className="la-search-code-playful__fx-bug" strokeWidth={1} d="M-.7-3.1-1.7-4.6M.7-3.1 1.7-4.6" />
            <path className="la-search-code-playful__fx-legs-a" strokeWidth={1.1} d="M-1.3 -1.2L-2.9 -2.7M1.3 -1.2L2.9 -1.8M-1.5 0.4L-3.2 -0.1M1.5 0.4L3.2 0.9M-1.3 1.7L-2.8 2.6M1.3 1.7L2.8 3.3" />
            <path className="la-search-code-playful__fx-legs-b" strokeWidth={1.1} d="M-1.3 -1.2L-2.9 -1.8M1.3 -1.2L2.9 -2.7M-1.5 0.4L-3.2 0.9M1.5 0.4L3.2 -0.1M-1.3 1.7L-2.8 3.3M1.3 1.7L2.8 2.6" />
          </g>
        </g>
      </g>
      <g clipPath={`url(#la-search-code-playful-glass-${uid})`}>
        <path className="la-search-code-playful__right" d="m13 13.5 2-2.5-2-2.5" />
        <path className="la-search-code-playful__left" d="M9 8.5 7 11l2 2.5" />
      </g>
    </svg>
  )
}

export default SearchCodePlayfulIcon
