import { useId, type SVGProps } from 'react'

export interface BookUserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud. While it is up it shrinks a little (stroke-width kept at 2), so the
// raised corner stays in the frame.
// Pop-up book: while the book is hoisted, the little person on the cover ducks down into the pages; after the thud
// they pop back up out of them, stretched by the rise, and settle. A mask (in defs) limits the figure to the
// cover between the top border's inner edge and the page band, so it sinks behind a real edge of the icon.
const css = `
.la-book-user__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-user__fig { transform-box: view-box; transform-origin: 12px 13px; }
.la-book-user:hover .la-book-user__body, .la-book-user.la-on .la-book-user__body { animation: la-book-user-tip 1s both; }
.la-book-user:hover .la-book-user__fig, .la-book-user.la-on .la-book-user__fig { animation: la-book-user-popup 1s both; }
@keyframes la-book-user-tip {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-user-popup {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.55, 0, .9, .45); }
  30%, 46% { transform: translateY(11.5px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  58% { transform: scale(.93, 1.1); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-user .la-book-user__body, .la-book-user .la-book-user__fig { animation: none !important; } }
`

export function BookUserIcon({ size = 24, animate, className, ...props }: BookUserIconProps) {
  const maskId = `la-book-user-cover-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-book-user${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="3" width="24" height="13" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-user__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g mask={`url(#${maskId})`}>
          <g className="la-book-user__fig">
            <path d="M15 13a3 3 0 1 0-6 0" />
            <circle cx="12" cy="8" r="2" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookUserIcon
