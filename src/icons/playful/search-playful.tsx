import { type SVGProps, useId } from 'react'

export interface SearchPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the trail: something has been walking here, one footprint, two footprints, three footprints come through the
// glass; and there at the end of the trail is the little bird, right up against the lens. It blinks, says cheep,
// cheep, and ducks away again.
const css = `
.la-search-playful .la-search-playful__eyes { transform-box: view-box; transform-origin: 11px 9.6px; }
.la-search-playful .la-search-playful__fx-beak { transform-box: view-box; transform-origin: 11px 12.6px; }
.la-search-playful .la-search-playful__fx-print-1, .la-search-playful .la-search-playful__fx-print-2, .la-search-playful .la-search-playful__fx-print-3, .la-search-playful .la-search-playful__fx-bird, .la-search-playful .la-search-playful__fx-shut, .la-search-playful .la-search-playful__fx-open { opacity: 0; }
.la-search-playful:hover .la-search-playful__lens, .la-search-playful.la-on .la-search-playful__lens { animation: la-search-playful-lens 1.5s both; }
.la-search-playful:hover .la-search-playful__trail, .la-search-playful.la-on .la-search-playful__trail { animation: la-search-playful-trail 1.5s both; }
.la-search-playful:hover .la-search-playful__fx-print-1, .la-search-playful.la-on .la-search-playful__fx-print-1 { animation: la-search-playful-show-print-1 1.5s both; }
.la-search-playful:hover .la-search-playful__fx-print-2, .la-search-playful.la-on .la-search-playful__fx-print-2 { animation: la-search-playful-show-print-2 1.5s both; }
.la-search-playful:hover .la-search-playful__fx-print-3, .la-search-playful.la-on .la-search-playful__fx-print-3 { animation: la-search-playful-show-print-3 1.5s both; }
.la-search-playful:hover .la-search-playful__bird, .la-search-playful.la-on .la-search-playful__bird { animation: la-search-playful-bird 1.5s both; }
.la-search-playful:hover .la-search-playful__fx-bird, .la-search-playful.la-on .la-search-playful__fx-bird { animation: la-search-playful-show-bird 1.5s both; }
.la-search-playful:hover .la-search-playful__eyes, .la-search-playful.la-on .la-search-playful__eyes { animation: la-search-playful-eyes 1.5s both; }
.la-search-playful:hover .la-search-playful__fx-shut, .la-search-playful.la-on .la-search-playful__fx-shut { animation: la-search-playful-show-shut 1.5s both; }
.la-search-playful:hover .la-search-playful__fx-open, .la-search-playful.la-on .la-search-playful__fx-open { animation: la-search-playful-show-open 1.5s both; }
@keyframes la-search-playful-lens {
  0% { transform: none; animation-timing-function: linear; }
  41.333% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52%, 100% { transform: none; }
}
@keyframes la-search-playful-trail {
  0% { transform: none; animation-timing-function: linear; }
  28.667% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.333% { transform: translateY(-15px); animation-timing-function: steps(1, end); }
  40%, 100% { transform: none; }
}
@keyframes la-search-playful-show-print-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.667% { opacity: 1; animation-timing-function: steps(1, end); }
  37.333%, 100% { opacity: 0; }
}
@keyframes la-search-playful-show-print-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.333% { opacity: 1; animation-timing-function: steps(1, end); }
  37.333%, 100% { opacity: 0; }
}
@keyframes la-search-playful-show-print-3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  37.333%, 100% { opacity: 0; }
}
@keyframes la-search-playful-bird {
  0% { transform: translateY(15px); animation-timing-function: linear; }
  31.333% { transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.333% { transform: none; animation-timing-function: linear; }
  82.667% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.333% { transform: translateY(15px); animation-timing-function: steps(1, end); }
  94%, 100% { transform: none; }
}
@keyframes la-search-playful-show-bird {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.333% { opacity: 1; animation-timing-function: steps(1, end); }
  91.333%, 100% { opacity: 0; }
}
@keyframes la-search-playful-eyes {
  0% { transform: none; animation-timing-function: linear; }
  50.667% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.333% { transform: scale(1, .12); animation-timing-function: linear; }
  56.667% { transform: scale(1, .12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-search-playful-show-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.333% { opacity: 1; animation-timing-function: steps(1, end); }
  64% { opacity: 0; animation-timing-function: steps(1, end); }
  69.333% { opacity: 1; animation-timing-function: steps(1, end); }
  73.333% { opacity: 0; animation-timing-function: steps(1, end); }
  78.667% { opacity: 1; animation-timing-function: steps(1, end); }
  91.333%, 100% { opacity: 0; }
}
@keyframes la-search-playful-show-open {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  64% { opacity: 1; animation-timing-function: steps(1, end); }
  69.333% { opacity: 0; animation-timing-function: steps(1, end); }
  73.333% { opacity: 1; animation-timing-function: steps(1, end); }
  78.667%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-search-playful .la-search-playful__lens, .la-search-playful .la-search-playful__trail, .la-search-playful .la-search-playful__fx-print-1, .la-search-playful .la-search-playful__fx-print-2, .la-search-playful .la-search-playful__fx-print-3, .la-search-playful .la-search-playful__bird, .la-search-playful .la-search-playful__fx-bird, .la-search-playful .la-search-playful__eyes, .la-search-playful .la-search-playful__fx-shut, .la-search-playful .la-search-playful__fx-open { animation: none !important; } }
`

export function SearchPlayfulIcon({ size = 24, animate, className, ...props }: SearchPlayfulIconProps) {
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
      className={`la-search-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-search-playful-glass-${uid}`}>
          <circle cx="11" cy="11" r="7" />
        </clipPath>
      </defs>
      <g className="la-search-playful__lens">
        <path d="m21 21-4.34-4.34" />
        <circle cx="11" cy="11" r="8" />
      </g>
      <g clipPath={`url(#la-search-playful-glass-${uid})`}>
        <g className="la-search-playful__trail" strokeWidth={1.4}>
          <path className="la-search-playful__fx-print-1" transform="translate(7.6 14.2) rotate(8)" d="M0 2.7V-2.6M0 .7-2.5-1.7M0 .7 2.5-1.7" />
          <path className="la-search-playful__fx-print-2" transform="translate(14.4 12) rotate(14)" d="M0 2.7V-2.6M0 .7-2.5-1.7M0 .7 2.5-1.7" />
          <path className="la-search-playful__fx-print-3" transform="translate(9.9 7.4) rotate(8)" d="M0 2.7V-2.6M0 .7-2.5-1.7M0 .7 2.5-1.7" />
        </g>
        <g className="la-search-playful__bird">
          <g fill="currentColor" stroke="none">
            <g className="la-search-playful__eyes">
              <circle className="la-search-playful__fx-bird" cx="7.7" cy="9.6" r="1.4" />
              <circle className="la-search-playful__fx-bird" cx="14.3" cy="9.6" r="1.4" />
            </g>
            <path className="la-search-playful__fx-shut" d="m11 10.9 2.4 1.7L11 15.2l-2.4-2.6z" />
            <path className="la-search-playful__fx-open" d="m11 9.9 2.6 2.1H8.4zM8.4 13.4h5.2L11 16.6z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default SearchPlayfulIcon
