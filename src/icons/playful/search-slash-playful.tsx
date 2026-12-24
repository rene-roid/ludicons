import { type SVGProps } from 'react'

export interface SearchSlashPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No results: the slash swings level and sinks to become a flat mouth, two eyes open over it in the glass and look for
// it, left, then right, then blink; nothing there, and the mouth drops into a frown. Then the eyes close and the mouth
// swings back up into the slash.
const css = `
.la-search-slash-playful .la-search-slash-playful__fx-eye, .la-search-slash-playful .la-search-slash-playful__fx-frown { opacity: 0; }
.la-search-slash-playful .la-search-slash-playful__slash { transform-box: view-box; transform-origin: 11px 11px; }
.la-search-slash-playful .la-search-slash-playful__fx-eye { transform-box: fill-box; transform-origin: center; }
.la-search-slash-playful:hover .la-search-slash-playful__slash, .la-search-slash-playful.la-on .la-search-slash-playful__slash { animation: la-search-slash-playful-slash 1.3s both; }
.la-search-slash-playful:hover .la-search-slash-playful__look, .la-search-slash-playful.la-on .la-search-slash-playful__look { animation: la-search-slash-playful-look 1.3s both; }
.la-search-slash-playful:hover .la-search-slash-playful__fx-eye, .la-search-slash-playful.la-on .la-search-slash-playful__fx-eye { animation: la-search-slash-playful-show-eye 1.3s both; }
.la-search-slash-playful:hover .la-search-slash-playful__fx-frown, .la-search-slash-playful.la-on .la-search-slash-playful__fx-frown { animation: la-search-slash-playful-show-frown 1.3s both; }
.la-search-slash-playful:hover .la-search-slash-playful__lens, .la-search-slash-playful.la-on .la-search-slash-playful__lens { animation: la-search-slash-playful-lens 1.3s both; }
@keyframes la-search-slash-playful-slash {
  0% { opacity: 1; transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.62% { opacity: 1; transform: translateY(3.4px) rotate(45deg); stroke-dasharray: .64 2; stroke-dashoffset: -.18; animation-timing-function: steps(1, end); }
  58.46% { opacity: 0; transform: translateY(3.4px) rotate(45deg); stroke-dasharray: .64 2; stroke-dashoffset: -.18; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: translateY(3.4px) rotate(45deg); stroke-dasharray: .64 2; stroke-dashoffset: -.18; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.08%, 100% { opacity: 1; transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-search-slash-playful-look {
  0%, 18.46% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.62%, 33.08% { transform: translateX(-1.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.77%, 49.23% { transform: translateX(1.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.15%, 100% { transform: none; }
}
@keyframes la-search-slash-playful-show-eye {
  0% { opacity: 0; transform: scaleY(.2); animation-timing-function: steps(1, end); }
  11.54% { opacity: 1; transform: scaleY(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.69%, 53.85% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.31% { opacity: 1; transform: scaleY(.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.54%, 76.15% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.77% { opacity: 1; transform: scaleY(.2); animation-timing-function: steps(1, end); }
  80.85%, 100% { opacity: 0; transform: scaleY(.2); }
}
@keyframes la-search-slash-playful-show-frown {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  58.46% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-search-slash-playful-lens {
  0%, 57.31% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.38%, 76.92% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.15%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-search-slash-playful .la-search-slash-playful__slash, .la-search-slash-playful .la-search-slash-playful__look, .la-search-slash-playful .la-search-slash-playful__fx-eye, .la-search-slash-playful .la-search-slash-playful__fx-frown, .la-search-slash-playful .la-search-slash-playful__lens { animation: none !important; } }
`

export function SearchSlashPlayfulIcon({ size = 24, animate, className, ...props }: SearchSlashPlayfulIconProps) {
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
      className={`la-search-slash-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-search-slash-playful__lens">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
        <g className="la-search-slash-playful__look">
          <path className="la-search-slash-playful__fx-eye" strokeWidth={2.6} d="M8.4 8.3v1.6" />
          <path className="la-search-slash-playful__fx-eye" strokeWidth={2.6} d="M13.6 8.3v1.6" />
          <path className="la-search-slash-playful__slash" pathLength={1} d="m13.5 8.5-5 5" />
          <path className="la-search-slash-playful__fx-frown" d="M8.3 15.1a3.2 3.2 0 0 1 5.4 0" />
        </g>
      </g>
    </svg>
  )
}

export default SearchSlashPlayfulIcon
