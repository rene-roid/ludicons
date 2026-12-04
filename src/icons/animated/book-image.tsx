import type { SVGProps } from 'react'

export interface BookImageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud, bouncing once before it settles. While it is up it shrinks a little
// (stroke-width kept at 2), so the raised corner stays in the frame.
// A pop-up picture: the thud presses the picture flat, and then the hill springs up past its height and the sun
// pops out, both wobbling to rest.
const css = `
.la-book-image__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-image__hill { transform-box: view-box; transform-origin: 12px 17px; }
.la-book-image__sun { transform-box: fill-box; transform-origin: center; }
.la-book-image:hover .la-book-image__body, .la-book-image.la-on .la-book-image__body { animation: la-book-image-tip 1s both; }
.la-book-image:hover .la-book-image__hill, .la-book-image.la-on .la-book-image__hill { animation: la-book-image-pop 1s both; }
.la-book-image:hover .la-book-image__sun, .la-book-image.la-on .la-book-image__sun { animation: la-book-image-sun 1s both; }
@keyframes la-book-image-tip {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52% { transform: translateX(7.36px) rotate(2.4deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  58% { transform: none; stroke-width: 2px; animation-timing-function: ease-out; }
  63% { transform: translateX(7.36px) rotate(0.6deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: ease-in; }
  68%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-image-pop {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { transform: scaleY(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: scaleY(1.35); animation-timing-function: ease-in-out; }
  69% { transform: scaleY(.88); animation-timing-function: ease-in-out; }
  78% { transform: scaleY(1.06); animation-timing-function: ease-in-out; }
  87%, 100% { transform: none; }
}
@keyframes la-book-image-sun {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 54% { transform: translateY(1.2px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { transform: translateY(-.8px) scale(1.3); animation-timing-function: ease-in-out; }
  74% { transform: scale(.9); animation-timing-function: ease-in-out; }
  83% { transform: scale(1.05); animation-timing-function: ease-in-out; }
  91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-image .la-book-image__body, .la-book-image .la-book-image__hill, .la-book-image .la-book-image__sun { animation: none !important; } }
`

export function BookImageIcon({ size = 24, animate, className, ...props }: BookImageIconProps) {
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
      className={`la-book-image${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-image__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-image__hill" d="m20 13.7-2.1-2.1a2 2 0 0 0-2.8 0L9.7 17" />
        <circle className="la-book-image__sun" cx="10" cy="8" r="2" />
      </g>
    </svg>
  )
}

export default BookImageIcon
