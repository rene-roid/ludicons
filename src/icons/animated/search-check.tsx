import { type SVGProps, useId } from 'react'

export interface SearchCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Is this it? No. The magnifier goes over one thing after another, a triangle, a square, and then a star: that is
// the one; the glass goes solid black and the tick is flicked across it in white, and then the ink runs out.
const css = `
.la-search-check .la-search-check__fx-flood { transform-box: view-box; transform-origin: 11px 11px; }
.la-search-check .la-search-check__fx-cut, .la-search-check .la-search-check__fx-things, .la-search-check .la-search-check__fx-flood { opacity: 0; }
.la-search-check:hover .la-search-check__lens, .la-search-check.la-on .la-search-check__lens { animation: la-search-check-lens 1.56s both; }
.la-search-check:hover .la-search-check__reel, .la-search-check.la-on .la-search-check__reel { animation: la-search-check-reel 1.56s both; }
.la-search-check:hover .la-search-check__mark, .la-search-check.la-on .la-search-check__mark { animation: la-search-check-mark 1.56s both; }
.la-search-check:hover .la-search-check__air, .la-search-check.la-on .la-search-check__air { animation: la-search-check-air 1.56s both; }
.la-search-check:hover .la-search-check__fx-things, .la-search-check.la-on .la-search-check__fx-things { animation: la-search-check-show-things 1.56s both; }
.la-search-check:hover .la-search-check__fx-flood, .la-search-check.la-on .la-search-check__fx-flood { animation: la-search-check-show-flood 1.56s both; }
.la-search-check:hover .la-search-check__level, .la-search-check.la-on .la-search-check__level { animation: la-search-check-level 1.56s both; }
.la-search-check:hover .la-search-check__tick, .la-search-check.la-on .la-search-check__tick { animation: la-search-check-tick 1.56s both; }
.la-search-check:hover .la-search-check__fx-cut, .la-search-check.la-on .la-search-check__fx-cut { animation: la-search-check-show-cut 1.56s both; }
@keyframes la-search-check-lens {
  0% { transform: none; animation-timing-function: linear; }
  35.897% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.462% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.154% { transform: none; animation-timing-function: linear; }
  56.41% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.974% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.667%, 100% { transform: none; }
}
@keyframes la-search-check-reel {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.333% { transform: translateY(-16px); animation-timing-function: linear; }
  16.026% { transform: translateY(-16px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.718% { transform: translateY(-32px); animation-timing-function: linear; }
  31.41% { transform: translateY(-32px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.103% { transform: translateY(-48px); animation-timing-function: linear; }
  57.692% { transform: translateY(-48px); animation-timing-function: steps(1, end); }
  57.756%, 100% { transform: none; }
}
@keyframes la-search-check-mark {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8.974% { opacity: 0; animation-timing-function: steps(1, end); }
  76.923%, 100% { opacity: 1; }
}
@keyframes la-search-check-air {
  0% { transform: none; animation-timing-function: steps(1, end); }
  76.923% { transform: translateY(-20px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  91.026% { transform: translateY(-2px); animation-timing-function: steps(1, end); }
  91.09%, 100% { transform: none; }
}
@keyframes la-search-check-show-things {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.064% { opacity: 1; animation-timing-function: steps(1, end); }
  56.41%, 100% { opacity: 0; }
}
@keyframes la-search-check-show-flood {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  46.154% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  55.769% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  91.026%, 100% { opacity: 0; transform: none; }
}
@keyframes la-search-check-level {
  0% { transform: none; animation-timing-function: linear; }
  76.923% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  91.026% { transform: translateY(18px); animation-timing-function: steps(1, end); }
  93.59%, 100% { transform: none; }
}
@keyframes la-search-check-tick {
  0% { stroke-dasharray: .02 2; animation-timing-function: steps(1, end); }
  57.051% { stroke-dasharray: .02 2; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  63.462%, 100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-search-check-show-cut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  57.051% { opacity: 1; animation-timing-function: steps(1, end); }
  91.026%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-search-check .la-search-check__lens, .la-search-check .la-search-check__reel, .la-search-check .la-search-check__mark, .la-search-check .la-search-check__air, .la-search-check .la-search-check__fx-things, .la-search-check .la-search-check__fx-flood, .la-search-check .la-search-check__level, .la-search-check .la-search-check__tick, .la-search-check .la-search-check__fx-cut { animation: none !important; } }
`

export function SearchCheckIcon({ size = 24, animate, className, ...props }: SearchCheckIconProps) {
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
      className={`la-search-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-search-check-glass-${uid}`}>
          <circle cx="11" cy="11" r="7" />
        </clipPath>
        <clipPath id={`la-search-check-wet-${uid}`}>
          <path className="la-search-check__level" d="M0 2h24v20H0z" />
        </clipPath>
        <clipPath id={`la-search-check-dry-${uid}`}>
          <path className="la-search-check__air" d="M0-2h24v24H0z" />
        </clipPath>
        <mask id={`la-search-check-ok-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-search-check__fx-cut la-search-check__tick" pathLength={1} stroke="#000" strokeWidth="2.2" d="m8 11 2 2 4-4" />
        </mask>
      </defs>
      <g className="la-search-check__lens">
        <g clipPath={`url(#la-search-check-glass-${uid})`}>
          <g className="la-search-check__reel">
            <g clipPath={`url(#la-search-check-dry-${uid})`}>
              <path className="la-search-check__mark" d="m8 11 2 2 4-4" />
            </g>
            <g fill="currentColor">
              <path className="la-search-check__fx-things" transform="translate(0 16)" d="M11 7.2 15.2 14.4H6.8z" />
              <path className="la-search-check__fx-things" transform="translate(0 32)" d="M7.6 7.6h6.8v6.8H7.6z" />
              <path className="la-search-check__fx-things" transform="translate(0 48)" strokeWidth={1.2} d="m11 6.2 1.5 3.2 3.5.4-2.6 2.4.7 3.5-3.1-1.7-3.1 1.7.7-3.5L6 9.8l3.5-.4z" />
            </g>
          </g>
        </g>
        <g mask={`url(#la-search-check-ok-${uid})`}>
          <g clipPath={`url(#la-search-check-wet-${uid})`}>
            <circle className="la-search-check__fx-flood" cx="11" cy="11" r="8" fill="currentColor" stroke="none" />
          </g>
        </g>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </g>
    </svg>
  )
}

export default SearchCheckIcon
