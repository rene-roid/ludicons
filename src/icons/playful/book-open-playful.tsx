import { type SVGProps, useId } from 'react'

export interface BookOpenPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A pop-up book: a page lifts off the right, arches up over the spine (hinged on it, rising as it stands up) and flops
// onto the left page with a bump, and out of the fold a castle stands up; then it folds flat into the book again. The
// turning page is a stand-in that starts on the right page and ends exactly on the left page.
const css = `
.la-book-open-playful .la-book-open-playful__fx-page, .la-book-open-playful .la-book-open-playful__fx-castle, .la-book-open-playful .la-book-open-playful__fx-hole { opacity: 0; }
.la-book-open-playful .la-book-open-playful__fx-page-leaf { transform-box: view-box; transform-origin: 12px 13px; }
.la-book-open-playful .la-book-open-playful__fx-castle, .la-book-open-playful .la-book-open-playful__fx-hole { transform-box: view-box; transform-origin: 12px 17px; }
.la-book-open-playful:hover .la-book-open-playful__body, .la-book-open-playful.la-on .la-book-open-playful__body { animation: la-book-open-playful-body 1.25s both; }
.la-book-open-playful:hover .la-book-open-playful__fx-page, .la-book-open-playful.la-on .la-book-open-playful__fx-page { animation: la-book-open-playful-show-page 1.25s both; }
.la-book-open-playful:hover .la-book-open-playful__fx-page-leaf, .la-book-open-playful.la-on .la-book-open-playful__fx-page-leaf { animation: la-book-open-playful-show-page-leaf 1.25s both; }
.la-book-open-playful:hover .la-book-open-playful__fx-castle, .la-book-open-playful.la-on .la-book-open-playful__fx-castle, .la-book-open-playful:hover .la-book-open-playful__fx-hole, .la-book-open-playful.la-on .la-book-open-playful__fx-hole { animation: la-book-open-playful-show-castle 1.25s both; }
@keyframes la-book-open-playful-body {
  0%, 28.8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.4% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.8%, 83.2% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88% { transform: translateY(.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.8%, 100% { transform: none; }
}
@keyframes la-book-open-playful-show-page {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.64% { opacity: 1; animation-timing-function: steps(1, end); }
  45.6%, 100% { opacity: 0; }
}
@keyframes la-book-open-playful-show-page-leaf {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { transform: skewY(-9deg) scaleX(.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19.2% { transform: skewY(-5deg) scaleX(.04); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4% { transform: skewY(2.5deg) scaleX(-1.02); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.8%, 100% { transform: scaleX(-1); }
}
@keyframes la-book-open-playful-show-castle {
  0% { opacity: 0; transform: scaleY(.05); animation-timing-function: steps(1, end); }
  37.6% { opacity: 1; transform: scaleY(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.2%, 75.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; transform: scaleY(.05); animation-timing-function: steps(1, end); }
  88.08%, 100% { opacity: 0; transform: scaleY(.05); }
}
@media (prefers-reduced-motion: reduce) { .la-book-open-playful .la-book-open-playful__body, .la-book-open-playful .la-book-open-playful__fx-page, .la-book-open-playful .la-book-open-playful__fx-page-leaf, .la-book-open-playful .la-book-open-playful__fx-castle, .la-book-open-playful .la-book-open-playful__fx-hole { animation: none !important; } }
`

export function BookOpenPlayfulIcon({ size = 24, animate, className, ...props }: BookOpenPlayfulIconProps) {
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
      className={`la-book-open-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36" id={`la-book-open-playful-behind-${uid}`}>
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <path className="la-book-open-playful__fx-hole" fill="#000" stroke="#000" strokeWidth={3} d="M6 8.2h12V17H6z" />
        </mask>
      </defs>
      <g className="la-book-open-playful__body">
        <g mask={`url(#la-book-open-playful-behind-${uid})`}>
          <path d="M12 5v16" />
          <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />
          <g className="la-book-open-playful__fx-page">
            <path className="la-book-open-playful__fx-page-leaf" d="M12 5A5 5 0 0 1 16 3.002L20.001 3A2 2 0 0 1 22 5V17A2 2 0 0 1 20.001 19H16A5 5 0 0 0 12 21" />
          </g>
        </g>
        <path className="la-book-open-playful__fx-castle" fill="currentColor" stroke="none" d="M6 17V8.2h2.7v2h2v-2h2.6v2h2v-2H18V17h-4.2v-2.3a1.8 1.8 0 0 0-3.6 0V17z" />
      </g>
    </svg>
  )
}

export default BookOpenPlayfulIcon
