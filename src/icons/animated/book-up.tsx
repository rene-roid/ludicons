import { useId, type SVGProps } from 'react'

export interface BookUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud. While it is up it shrinks a little (stroke-width kept at 2), so the
// raised corner stays in the frame.
// Uploaded: after the thud the arrow crouches and shoots straight up, out of the book behind the cover's top edge;
// a fresh arrow then rises up out of the pages into its place. A mask (in defs) limits the arrow to the cover
// between the top border's inner edge and the page band, so it slips behind real edges of the icon.
const css = `
.la-book-up__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-up:hover .la-book-up__body, .la-book-up.la-on .la-book-up__body { animation: la-book-up-tip 1s both; }
.la-book-up:hover .la-book-up__arrow, .la-book-up.la-on .la-book-up__arrow { animation: la-book-up-launch 1s both; }
@keyframes la-book-up-tip {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-up-launch {
  0%, 46% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.1, .9, .2, 1); }
  57.5% { transform: translateY(-12px); animation-timing-function: steps(1, end); }
  62% { transform: translateY(11px); animation-timing-function: cubic-bezier(.15, .85, .3, 1); }
  82%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-up .la-book-up__body, .la-book-up .la-book-up__arrow { animation: none !important; } }
`

export function BookUpIcon({ size = 24, animate, className, ...props }: BookUpIconProps) {
  const maskId = `la-book-up-cover-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-book-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="3" width="24" height="13" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-up__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g mask={`url(#${maskId})`}>
          <g className="la-book-up__arrow">
            <path d="M12 13V7" />
            <path d="m9 10 3-3 3 3" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookUpIcon
