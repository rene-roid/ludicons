import { type SVGProps, useId } from 'react'

export interface BookUserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud. The thud shakes the person off the cover: they drop out of sight behind the
// pages, peek up on the left to see whether it is safe, duck, and pop back up in their place.
const css = `
.la-book-user .la-book-user__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-user:hover .la-book-user__body, .la-book-user.la-on .la-book-user__body { animation: la-book-user-tip 1.2s both; }
.la-book-user:hover .la-book-user__person, .la-book-user.la-on .la-book-user__person { animation: la-book-user-hide 1.2s both; }
@keyframes la-book-user-tip {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  22.5% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  27.5% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.17%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-user-hide {
  0%, 33.75% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.5% { transform: translateY(12.5px); animation-timing-function: steps(1, end); }
  48.33% { transform: translate(-3px, 12.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.67%, 66.67% { transform: translate(-3px, 6.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.5% { transform: translate(-3px, 12.5px); animation-timing-function: steps(1, end); }
  77.5% { transform: translateY(12.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.83%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-user .la-book-user__body, .la-book-user .la-book-user__person { animation: none !important; } }
`

export function BookUserIcon({ size = 24, animate, className, ...props }: BookUserIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-book-user-page-${uid}`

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
        <clipPath id={pageId}>
          <rect width="24" height="16.5" />
        </clipPath>
      </defs>
      <g className="la-book-user__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g clipPath={`url(#${pageId})`}>
          <g className="la-book-user__person">
            <path d="M15 13a3 3 0 1 0-6 0" />
            <circle cx="12" cy="8" r="2" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookUserIcon
