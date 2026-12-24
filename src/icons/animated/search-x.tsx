import { type SVGProps, useId } from 'react'

export interface SearchXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not that one either: the magnifier goes over one thing after another; a ball, no, the X is struck through it in
// white, one stroke, two strokes; a square, no, crossed out as well; and after that there is nothing left, and the
// X stands alone. The lens takes a knock from each X.
const css = `
.la-search-x .la-search-x__fx-things { opacity: 0; }
.la-search-x:hover .la-search-x__lens, .la-search-x.la-on .la-search-x__lens { animation: la-search-x-lens 1.28s both; }
.la-search-x:hover .la-search-x__one, .la-search-x.la-on .la-search-x__one { animation: la-search-x-one 1.28s both; }
.la-search-x:hover .la-search-x__two, .la-search-x.la-on .la-search-x__two { animation: la-search-x-two 1.28s both; }
.la-search-x:hover .la-search-x__cross, .la-search-x.la-on .la-search-x__cross { animation: la-search-x-cross 1.28s both; }
.la-search-x:hover .la-search-x__reel, .la-search-x.la-on .la-search-x__reel { animation: la-search-x-reel 1.28s both; }
.la-search-x:hover .la-search-x__fx-things, .la-search-x.la-on .la-search-x__fx-things { animation: la-search-x-show-things 1.28s both; }
.la-search-x:hover .la-search-x__mark, .la-search-x.la-on .la-search-x__mark { animation: la-search-x-mark 1.28s both; }
@keyframes la-search-x-lens {
  0% { transform: none; animation-timing-function: linear; }
  22.656% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.781% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.156% { transform: none; animation-timing-function: linear; }
  54.688% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.813% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.188% { transform: none; animation-timing-function: linear; }
  85.156% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.281% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.656%, 100% { transform: none; }
}
@keyframes la-search-x-one {
  0% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  10.156% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  16.406% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  21.094% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  42.188% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  48.438% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  53.125% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  74.219% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  78.906% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  83.594%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-search-x-two {
  0% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  10.156% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  22.266% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  26.953% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  42.188% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  54.297% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  58.984% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  74.219% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  84.766% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  89.453%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-search-x-cross {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.375% { transform: translateY(-16px); animation-timing-function: steps(1, end); }
  10.938% { transform: none; animation-timing-function: steps(1, end); }
  33.594% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.188% { transform: translateY(-16px); animation-timing-function: steps(1, end); }
  43.75% { transform: none; animation-timing-function: steps(1, end); }
  65.625% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.219% { transform: translateY(-16px); animation-timing-function: steps(1, end); }
  75.781%, 100% { transform: none; }
}
@keyframes la-search-x-reel {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.375% { transform: translateY(-16px); animation-timing-function: linear; }
  33.594% { transform: translateY(-16px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.188% { transform: translateY(-32px); animation-timing-function: linear; }
  65.625% { transform: translateY(-32px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.219% { transform: translateY(-48px); animation-timing-function: steps(1, end); }
  77.344%, 100% { transform: none; }
}
@keyframes la-search-x-show-things {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.078% { opacity: 1; animation-timing-function: steps(1, end); }
  74.219%, 100% { opacity: 0; }
}
@keyframes la-search-x-mark {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.766% { opacity: 0; animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-search-x .la-search-x__lens, .la-search-x .la-search-x__one, .la-search-x .la-search-x__two, .la-search-x .la-search-x__cross, .la-search-x .la-search-x__reel, .la-search-x .la-search-x__fx-things, .la-search-x .la-search-x__mark { animation: none !important; } }
`

export function SearchXIcon({ size = 24, animate, className, ...props }: SearchXIconProps) {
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
      className={`la-search-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-search-x-glass-${uid}`}>
          <circle cx="11" cy="11" r="7" />
        </clipPath>
        <mask id={`la-search-x-struck-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-search-x__cross" stroke="#000" strokeWidth="2.2">
            <path className="la-search-x__one" pathLength={1} d="m13.5 8.5-5 5" />
            <path className="la-search-x__two" pathLength={1} d="m8.5 8.5 5 5" />
          </g>
        </mask>
      </defs>
      <g className="la-search-x__lens">
        <g clipPath={`url(#la-search-x-glass-${uid})`}>
          <g mask={`url(#la-search-x-struck-${uid})`}>
            <g className="la-search-x__reel">
              <g fill="currentColor">
                <circle className="la-search-x__fx-things" cx="11" cy="27" r="3.9" />
                <path className="la-search-x__fx-things" transform="translate(0 32)" d="M7.6 7.6h6.8v6.8H7.6z" />
              </g>
            </g>
          </g>
          <g className="la-search-x__cross">
            <g className="la-search-x__mark">
              <path className="la-search-x__one" pathLength={1} d="m13.5 8.5-5 5" />
              <path className="la-search-x__two" pathLength={1} d="m8.5 8.5 5 5" />
            </g>
          </g>
        </g>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </g>
    </svg>
  )
}

export default SearchXIcon
