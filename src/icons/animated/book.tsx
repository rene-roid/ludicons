import { useId, type SVGProps } from 'react'

export interface BookIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened (shared by the closed books): the book pulls back to make room while its front half, page edges and all,
// swings over the spine to the left like book-open's page turn, so it lies open on two thick halves; then the
// front half swings back, the book comes forward again and it slams shut with a jolt. The swinging half is a
// stand-in copy of Lucide's outline; a mask moving with it uncovers the page underneath.
const css = `
.la-book__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book__book { transform-box: view-box; transform-origin: 4px 12px; }
.la-book__cover, .la-book__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book__fx-lid, .la-book__fx-text { opacity: 0; }
.la-book__fx-leaf-text { opacity: 0; }
.la-book:hover .la-book__body, .la-book.la-on .la-book__body { animation: la-book-jolt 1.1s both; }
.la-book:hover .la-book__book, .la-book.la-on .la-book__book { animation: la-book-zoom 1.1s both; }
.la-book:hover .la-book__cover, .la-book.la-on .la-book__cover { animation: la-book-swing 1.1s both; }
.la-book:hover .la-book__shade, .la-book.la-on .la-book__shade { animation: la-book-swing 1.1s both; }
.la-book:hover .la-book__fx-lid, .la-book.la-on .la-book__fx-lid { animation: la-book-lid 1.1s linear both; }
.la-book:hover .la-book__fx-text, .la-book.la-on .la-book__fx-text { animation: la-book-text 1.1s linear both; }
.la-book:hover .la-book__fx-leaf-text, .la-book.la-on .la-book__fx-leaf-text { animation: la-book-leaf-text 1.1s linear both; }
@keyframes la-book-zoom {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18.18% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; }
  50.91% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  69.09%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-swing {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  9.09% { transform: skewY(-5deg) scaleX(0.88); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  21.82% { transform: skewY(-6deg) scaleX(0.04); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  33.64% { transform: skewY(2.5deg) scaleX(-1.03); animation-timing-function: ease-in-out; }
  38.18% { transform: skewY(-1deg) scaleX(-0.99); animation-timing-function: ease-in-out; }
  41.82% { transform: scaleX(-1); animation-timing-function: ease-in-out; }
  47.27% { transform: skewY(6deg) scaleX(-0.86); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  56.36% { transform: scaleX(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.27% { transform: skewY(-2.5deg) scaleX(1.04); animation-timing-function: ease-out; }
  71.82% { transform: skewY(1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  78.18%, 100% { transform: none; }
}
@keyframes la-book-lid {
  0%, 1.82% { opacity: 0; }
  1.92%, 77.27% { opacity: 1; }
  77.37%, 100% { opacity: 0; }
}
@keyframes la-book-text {
  0%, 10.91% { opacity: 0; }
  11.01%, 67.27% { opacity: 1; }
  67.37%, 100% { opacity: 0; }
}
@keyframes la-book-jolt {
  0%, 0% { transform: none; }
  66.82% { transform: none; animation-timing-function: ease-out; }
  70.91% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  78.18% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  86.36% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  94.55%, 100% { transform: none; }
}
@keyframes la-book-leaf-text {
  0%, 21.64% { opacity: 0; }
  21.74%, 56.36% { opacity: 1; }
  56.46%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-book .la-book__body, .la-book .la-book__book, .la-book .la-book__cover, .la-book .la-book__shade, .la-book .la-book__fx-lid, .la-book .la-book__fx-text, .la-book .la-book__fx-leaf-text { animation: none !important; } }
`

export function BookIcon({ size = 24, animate, className, ...props }: BookIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-book-shade-${uid}`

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
      className={`la-book${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-20" y="-4" width="48" height="32">
          <rect x="-20" y="-4" width="48" height="32" fill="white" />
          <rect className="la-book__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book__body">
        <g className="la-book__book">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <path className="la-book__fx-text" d="M8 7h8M8 12h6" mask={`url(#${shadeId})`} />
          <g className="la-book__cover">
            <path className="la-book__fx-lid" d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
            <path className="la-book__fx-leaf-text" d="M8 7h8M8 12h6" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookIcon
