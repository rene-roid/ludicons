import { type SVGProps, useId } from 'react'

export interface PackageSearchPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Through the scanner: the lens slides over the box, growing, and looks right through the cardboard, and it is dark in there, and out of
// the dark two eyes look back at you: they open, look left, look right and blink. Then the lens goes home and it is a plain box again.
// The lens keeps its line weight while it grows; its glass and a clear edge round it are cut out of the box with a mask.
const css = `
.la-package-search-playful .la-package-search-playful__fx-whole, .la-package-search-playful .la-package-search-playful__fx-dark, .la-package-search-playful .la-package-search-playful__fx-look { opacity: 0; }
.la-package-search-playful .la-package-search-playful__lens { transform-box: view-box; transform-origin: 18.5px 16.5px; }
.la-package-search-playful .la-package-search-playful__fx-look-eyes { transform-box: view-box; transform-origin: 11.2px 12.6px; opacity: 0; }
.la-package-search-playful:hover .la-package-search-playful__notched, .la-package-search-playful.la-on .la-package-search-playful__notched { animation: la-package-search-playful-notched 1.4s both; }
.la-package-search-playful:hover .la-package-search-playful__fx-whole, .la-package-search-playful.la-on .la-package-search-playful__fx-whole { animation: la-package-search-playful-whole 1.4s both; }
.la-package-search-playful:hover .la-package-search-playful__lens, .la-package-search-playful.la-on .la-package-search-playful__lens { animation: la-package-search-playful-lens 1.4s both; }
.la-package-search-playful:hover .la-package-search-playful__fx-dark, .la-package-search-playful.la-on .la-package-search-playful__fx-dark { animation: la-package-search-playful-dark 1.4s both; }
.la-package-search-playful:hover .la-package-search-playful__fx-look, .la-package-search-playful.la-on .la-package-search-playful__fx-look { animation: la-package-search-playful-look 1.4s both; }
.la-package-search-playful:hover .la-package-search-playful__fx-look-eyes, .la-package-search-playful.la-on .la-package-search-playful__fx-look-eyes { animation: la-package-search-playful-look-eyes 1.4s both; }
@keyframes la-package-search-playful-notched {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.86% { opacity: 0; animation-timing-function: steps(1, end); }
  81.43%, 100% { opacity: 1; }
}
@keyframes la-package-search-playful-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.86% { opacity: 1; animation-timing-function: steps(1, end); }
  81.43%, 100% { opacity: 0; }
}
@keyframes la-package-search-playful-lens {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.57%, 65% { transform: translate(-7.3px, -3.9px) scale(2.25); stroke-width: 0.89; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.57%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-package-search-playful-dark {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.43% { opacity: 1; animation-timing-function: steps(1, end); }
  66.43%, 100% { opacity: 0; }
}
@keyframes la-package-search-playful-look {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  21.43%, 33.57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.86%, 45.71% { opacity: 1; transform: translateX(-1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.71%, 57.86% { opacity: 1; transform: translateX(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.43%, 100% { opacity: 1; transform: none; }
}
@keyframes la-package-search-playful-look-eyes {
  0%, 24.29% { opacity: 1; transform: scale(1, .1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 60.71% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63.57%, 100% { opacity: 1; transform: scale(1, .1); }
}
@media (prefers-reduced-motion: reduce) { .la-package-search-playful .la-package-search-playful__notched, .la-package-search-playful .la-package-search-playful__fx-whole, .la-package-search-playful .la-package-search-playful__lens, .la-package-search-playful .la-package-search-playful__fx-dark, .la-package-search-playful .la-package-search-playful__fx-look, .la-package-search-playful .la-package-search-playful__fx-look-eyes { animation: none !important; } }
`

export function PackageSearchPlayfulIcon({ size = 24, animate, className, ...props }: PackageSearchPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const glassId = `la-package-search-playful-glass-${uid}`
  const eyesId = `la-package-search-playful-eyes-${uid}`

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
      className={`la-package-search-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={glassId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-package-search-playful__lens" cx="18.5" cy="16.5" r="2.9" fill="black" stroke="black" />
        </mask>
        <mask id={eyesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-package-search-playful__fx-look">
            <g className="la-package-search-playful__fx-look-eyes" fill="black" stroke="none">
              <ellipse cx="9.3" cy="12.6" rx="1.15" ry="1.6" />
              <ellipse cx="13.1" cy="12.6" rx="1.15" ry="1.6" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#${glassId})`}>
        <path className="la-package-search-playful__notched" d="M21 10.498V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.98-.559" />
        <path className="la-package-search-playful__fx-whole" d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
        <path d="M12 22V12" />
        <path d="M3.29 7 12 12l8.71-5" />
        <path d="m7.5 4.27 8.997 5.148" />
      </g>
      <g mask={`url(#${eyesId})`}>
        <circle className="la-package-search-playful__fx-dark" cx="11.2" cy="12.6" r="5" fill="currentColor" stroke="none" />
      </g>
      <g className="la-package-search-playful__lens">
        <path d="M20.27 18.27 22 20" />
        <circle cx="18.5" cy="16.5" r="2.5" />
      </g>
    </svg>
  )
}

export default PackageSearchPlayfulIcon
