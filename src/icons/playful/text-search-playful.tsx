import { type SVGProps, useId } from 'react'

export interface TextSearchPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The small print: the magnifying glass comes up close to the text and reads down it, and what looked like plain
// lines turns out to say, line by line, H, I, and a smiley face, which winks; then the glass goes back to its corner.
// The letters are on a strip that runs up behind the glass as it moves down; the lines are cut clear round it by a
// mask.
const css = `
.la-text-search-playful .la-text-search-playful__lens, .la-text-search-playful .la-text-search-playful__halo { transform-box: view-box; transform-origin: 17px 15px; }
.la-text-search-playful .la-text-search-playful__fx-letter, .la-text-search-playful .la-text-search-playful__fx-eye, .la-text-search-playful .la-text-search-playful__fx-wink { opacity: 0; }
.la-text-search-playful:hover .la-text-search-playful__lens, .la-text-search-playful.la-on .la-text-search-playful__lens { animation: la-text-search-playful-lens 1.6s both; }
.la-text-search-playful:hover .la-text-search-playful__halo, .la-text-search-playful.la-on .la-text-search-playful__halo { animation: la-text-search-playful-halo 1.6s both; }
.la-text-search-playful:hover .la-text-search-playful__reel, .la-text-search-playful.la-on .la-text-search-playful__reel { animation: la-text-search-playful-reel 1.6s both; }
.la-text-search-playful:hover .la-text-search-playful__fx-letter, .la-text-search-playful.la-on .la-text-search-playful__fx-letter { animation: la-text-search-playful-show-letter 1.6s both; }
.la-text-search-playful:hover .la-text-search-playful__fx-eye, .la-text-search-playful.la-on .la-text-search-playful__fx-eye { animation: la-text-search-playful-show-eye 1.6s both; }
.la-text-search-playful:hover .la-text-search-playful__fx-wink, .la-text-search-playful.la-on .la-text-search-playful__fx-wink { animation: la-text-search-playful-show-wink 1.6s both; }
@keyframes la-text-search-playful-lens {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.5%, 26.88% { transform: translate(-2px, -7.3px) scale(1.9); stroke-width: 1.05px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.5%, 46.88% { transform: translate(-2.5px, -3px) scale(1.9); stroke-width: 1.05px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.5%, 79.38% { transform: translate(-2.7px, 0.1px) scale(1.9); stroke-width: 1.05px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.5%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-text-search-playful-halo {
  0% { transform: none; stroke-width: 4.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.5%, 26.88% { transform: translate(-2px, -7.3px) scale(1.9); stroke-width: 2.3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.5%, 46.88% { transform: translate(-2.5px, -3px) scale(1.9); stroke-width: 2.3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.5%, 79.38% { transform: translate(-2.7px, 0.1px) scale(1.9); stroke-width: 2.3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.5%, 100% { transform: none; stroke-width: 4.2px; }
}
@keyframes la-text-search-playful-reel {
  0%, 6.88% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.5%, 26.88% { transform: translate(0px, -7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.5%, 46.88% { transform: translate(0px, -14px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.5%, 79.38% { transform: translate(0px, -21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.88% { transform: translate(0px, -27px); animation-timing-function: steps(1, end); }
  87.5%, 100% { transform: none; }
}
@keyframes la-text-search-playful-show-letter {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.88% { opacity: 1; animation-timing-function: steps(1, end); }
  86.88%, 100% { opacity: 0; }
}
@keyframes la-text-search-playful-show-eye {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.88% { opacity: 1; animation-timing-function: steps(1, end); }
  65% { opacity: 0; animation-timing-function: steps(1, end); }
  71.88% { opacity: 1; animation-timing-function: steps(1, end); }
  86.88%, 100% { opacity: 0; }
}
@keyframes la-text-search-playful-show-wink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  65% { opacity: 1; animation-timing-function: steps(1, end); }
  71.88%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-text-search-playful .la-text-search-playful__lens, .la-text-search-playful .la-text-search-playful__halo, .la-text-search-playful .la-text-search-playful__reel, .la-text-search-playful .la-text-search-playful__fx-letter, .la-text-search-playful .la-text-search-playful__fx-eye, .la-text-search-playful .la-text-search-playful__fx-wink { animation: none !important; } }
`

export function TextSearchPlayfulIcon({ size = 24, animate, className, ...props }: TextSearchPlayfulIconProps) {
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
      className={`la-text-search-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-text-search-playful-glass-${uid}`}>
          <circle cx="17" cy="15" r="2.5" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-text-search-playful-clear-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-text-search-playful__halo" stroke="#000" fill="#000">
            <circle cx="17" cy="15" r="3" />
            <path d="m21 19-1.9-1.9" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-text-search-playful-clear-${uid})`}>
        <path d="M21 5H3" />
        <path d="M10 12H3" />
        <path d="M10 19H3" />
      </g>
      <g className="la-text-search-playful__lens">
        <circle cx="17" cy="15" r="3" />
        <path d="m21 19-1.9-1.9" />
        <g clipPath={`url(#la-text-search-playful-glass-${uid})`}>
          <g className="la-text-search-playful__reel" strokeWidth={1}>
            <path className="la-text-search-playful__fx-letter" d="M15.8 20.5v3M18.2 20.5v3M15.8 22h2.4" />
            <path className="la-text-search-playful__fx-letter" d="M17 27.5v3M16.1 27.5h1.8M16.1 30.5h1.8" />
            <path className="la-text-search-playful__fx-letter" d="M15.95 35v.3M15.6 36.7a1.75 1.75 0 0 0 2.8 0" />
            <path className="la-text-search-playful__fx-eye" d="M18.05 35v.3" />
            <path className="la-text-search-playful__fx-wink" d="M17.6 35.2h.95" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default TextSearchPlayfulIcon
