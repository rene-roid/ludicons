import { type SVGProps, useId } from 'react'

export interface SearchExclamationPointPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shark! The exclamation mark goes under and through the glass there is nothing but sea; a fin crosses it from
// left to right, far away; then it comes back, much closer; and the exclamation mark shoots up out of the water
// and the glass flashes an alarm, solid black, twice.
const css = `
.la-search-exclamation-point-playful .la-search-exclamation-point-playful__fx-far { transform-box: view-box; transform-origin: 0px 0px; }
.la-search-exclamation-point-playful .la-search-exclamation-point-playful__fx-near { transform-box: view-box; transform-origin: 0px 0px; }
.la-search-exclamation-point-playful .la-search-exclamation-point-playful__fx-sea, .la-search-exclamation-point-playful .la-search-exclamation-point-playful__fx-far, .la-search-exclamation-point-playful .la-search-exclamation-point-playful__fx-near, .la-search-exclamation-point-playful .la-search-exclamation-point-playful__fx-ink { opacity: 0; }
.la-search-exclamation-point-playful:hover .la-search-exclamation-point-playful__lens, .la-search-exclamation-point-playful.la-on .la-search-exclamation-point-playful__lens { animation: la-search-exclamation-point-playful-lens 1.52s both; }
.la-search-exclamation-point-playful:hover .la-search-exclamation-point-playful__mark, .la-search-exclamation-point-playful.la-on .la-search-exclamation-point-playful__mark { animation: la-search-exclamation-point-playful-mark 1.52s both; }
.la-search-exclamation-point-playful:hover .la-search-exclamation-point-playful__fx-sea, .la-search-exclamation-point-playful.la-on .la-search-exclamation-point-playful__fx-sea { animation: la-search-exclamation-point-playful-show-sea 1.52s both; }
.la-search-exclamation-point-playful:hover .la-search-exclamation-point-playful__fx-far, .la-search-exclamation-point-playful.la-on .la-search-exclamation-point-playful__fx-far { animation: la-search-exclamation-point-playful-show-far 1.52s both; }
.la-search-exclamation-point-playful:hover .la-search-exclamation-point-playful__fx-near, .la-search-exclamation-point-playful.la-on .la-search-exclamation-point-playful__fx-near { animation: la-search-exclamation-point-playful-show-near 1.52s both; }
.la-search-exclamation-point-playful:hover .la-search-exclamation-point-playful__fx-ink, .la-search-exclamation-point-playful.la-on .la-search-exclamation-point-playful__fx-ink { animation: la-search-exclamation-point-playful-show-ink 1.52s both; }
.la-search-exclamation-point-playful:hover .la-search-exclamation-point-playful__level, .la-search-exclamation-point-playful.la-on .la-search-exclamation-point-playful__level { animation: la-search-exclamation-point-playful-level 1.52s both; }
.la-search-exclamation-point-playful:hover .la-search-exclamation-point-playful__air, .la-search-exclamation-point-playful.la-on .la-search-exclamation-point-playful__air { animation: la-search-exclamation-point-playful-air 1.52s both; }
@keyframes la-search-exclamation-point-playful-lens {
  0% { transform: none; animation-timing-function: linear; }
  61.184% { transform: none; animation-timing-function: steps(1, end); }
  61.25% { transform: translate(-1px, .6px); animation-timing-function: steps(1, end); }
  64.145% { transform: translate(1px, -.6px); animation-timing-function: steps(1, end); }
  67.105% { transform: translate(-1px, .6px); animation-timing-function: steps(1, end); }
  70.066% { transform: none; animation-timing-function: steps(1, end); }
  74.342% { transform: translate(1px, -.6px); animation-timing-function: steps(1, end); }
  77.303% { transform: translate(-1px, .6px); animation-timing-function: steps(1, end); }
  80.263%, 100% { transform: none; }
}
@keyframes la-search-exclamation-point-playful-mark {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.868% { transform: translateY(15px); animation-timing-function: steps(1, end); }
  61.184%, 100% { transform: none; }
}
@keyframes la-search-exclamation-point-playful-show-sea {
  0% { opacity: 0; transform: translateX(0); animation-timing-function: steps(1, end); }
  5.921% { opacity: 1; transform: translateX(0); animation-timing-function: linear; }
  61.184% { opacity: 1; transform: translateX(-10.8px); animation-timing-function: steps(1, end); }
  61.25%, 100% { opacity: 0; transform: none; }
}
@keyframes la-search-exclamation-point-playful-show-far {
  0% { opacity: 0; transform: translate(0, 14.2px) scale(.7); animation-timing-function: steps(1, end); }
  10.526% { opacity: 1; transform: translate(0, 14.2px) scale(.7); animation-timing-function: linear; }
  31.579% { opacity: 1; transform: translate(22px, 14.2px) scale(.7); animation-timing-function: steps(1, end); }
  31.645%, 100% { opacity: 0; transform: none; }
}
@keyframes la-search-exclamation-point-playful-show-near {
  0% { opacity: 0; transform: translate(25px, 14.6px) scale(-1.5, 1.5); animation-timing-function: steps(1, end); }
  32.895% { opacity: 1; transform: translate(25px, 14.6px) scale(-1.5, 1.5); animation-timing-function: cubic-bezier(.2, .5, .7, .6); }
  61.184% { opacity: 1; transform: translate(2px, 14.6px) scale(-1.5, 1.5); animation-timing-function: steps(1, end); }
  61.25%, 100% { opacity: 0; transform: none; }
}
@keyframes la-search-exclamation-point-playful-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  61.184% { opacity: 1; animation-timing-function: steps(1, end); }
  69.737% { opacity: 0; animation-timing-function: steps(1, end); }
  74.342% { opacity: 1; animation-timing-function: steps(1, end); }
  93.421%, 100% { opacity: 0; }
}
@keyframes la-search-exclamation-point-playful-level {
  0% { transform: none; animation-timing-function: linear; }
  80.263% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  93.421% { transform: translateY(18px); animation-timing-function: steps(1, end); }
  96.053%, 100% { transform: none; }
}
@keyframes la-search-exclamation-point-playful-air {
  0% { transform: none; animation-timing-function: steps(1, end); }
  61.184% { transform: translateY(-20px); animation-timing-function: steps(1, end); }
  69.737% { transform: none; animation-timing-function: steps(1, end); }
  74.342% { transform: translateY(-20px); animation-timing-function: steps(1, end); }
  80.197% { transform: none; animation-timing-function: steps(1, end); }
  80.263% { transform: translateY(-20px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  93.421% { transform: translateY(-2px); animation-timing-function: steps(1, end); }
  93.487%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-search-exclamation-point-playful .la-search-exclamation-point-playful__lens, .la-search-exclamation-point-playful .la-search-exclamation-point-playful__mark, .la-search-exclamation-point-playful .la-search-exclamation-point-playful__fx-sea, .la-search-exclamation-point-playful .la-search-exclamation-point-playful__fx-far, .la-search-exclamation-point-playful .la-search-exclamation-point-playful__fx-near, .la-search-exclamation-point-playful .la-search-exclamation-point-playful__fx-ink, .la-search-exclamation-point-playful .la-search-exclamation-point-playful__level, .la-search-exclamation-point-playful .la-search-exclamation-point-playful__air { animation: none !important; } }
`

export function SearchExclamationPointPlayfulIcon({ size = 24, animate, className, ...props }: SearchExclamationPointPlayfulIconProps) {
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
      className={`la-search-exclamation-point-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-search-exclamation-point-playful-glass-${uid}`}>
          <circle cx="11" cy="11" r="7" />
        </clipPath>
        <clipPath id={`la-search-exclamation-point-playful-wet-${uid}`}>
          <path className="la-search-exclamation-point-playful__level" d="M0 2h24v20H0z" />
        </clipPath>
        <clipPath id={`la-search-exclamation-point-playful-dry-${uid}`}>
          <path className="la-search-exclamation-point-playful__air" d="M0-2h24v24H0z" />
        </clipPath>
        <mask id={`la-search-exclamation-point-playful-bang-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="2.6" d="M11 6.8v4.4M11 15.1h.01" />
        </mask>
      </defs>
      <g className="la-search-exclamation-point-playful__lens">
        <g clipPath={`url(#la-search-exclamation-point-playful-glass-${uid})`}>
          <g clipPath={`url(#la-search-exclamation-point-playful-dry-${uid})`}>
            <g className="la-search-exclamation-point-playful__mark">
              <path d="M11 7v4" />
              <path d="M11 15h.01" />
            </g>
          </g>
          <path className="la-search-exclamation-point-playful__fx-sea" strokeWidth={1.8} d="M2 15.2q1.35-1.7 2.7 0t2.7 0 2.7 0 2.7 0 2.7 0 2.7 0 2.7 0 2.7 0 2.7 0 2.7 0 2.7 0" />
          <path className="la-search-exclamation-point-playful__fx-far" fill="currentColor" stroke="none" d="M-3.2 0C-1.9-1.3-.8-4.1 1.9-5.2 1.2-3.2 1.7-1.3 3.2 0z" />
          <path className="la-search-exclamation-point-playful__fx-near" fill="currentColor" stroke="none" d="M-3.2 0C-1.9-1.3-.8-4.1 1.9-5.2 1.2-3.2 1.7-1.3 3.2 0z" />
        </g>
        <g mask={`url(#la-search-exclamation-point-playful-bang-${uid})`}>
          <g clipPath={`url(#la-search-exclamation-point-playful-wet-${uid})`}>
            <circle className="la-search-exclamation-point-playful__fx-ink" cx="11" cy="11" r="8" fill="currentColor" stroke="none" />
          </g>
        </g>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </g>
    </svg>
  )
}

export default SearchExclamationPointPlayfulIcon
