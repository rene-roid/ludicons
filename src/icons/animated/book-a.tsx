import { useId, type SVGProps } from 'react'

export interface BookAIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened and slammed (shared by the closed books): the front cover swings open on the spine, its free edge
// curling up as it narrows toward the spine (like book-open's page turn), showing a page of text underneath,
// then slams shut past flat and the book jolts. The cover is a stand-in for the parts of Lucide's outline that
// belong to it; a mask moving with it uncovers the page's lines.
// Lettered: the A is rubbed out while the book is open, and after the slam it is written again in one stroke up
// and down, and the crossbar is struck across.
const css = `
.la-book-a__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-a__cover, .la-book-a__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-a__fx-lid, .la-book-a__fx-text { opacity: 0; }
.la-book-a:hover .la-book-a__body, .la-book-a.la-on .la-book-a__body { animation: la-book-a-jolt 1.2s both; }
.la-book-a:hover .la-book-a__cover, .la-book-a.la-on .la-book-a__cover { animation: la-book-a-swing 1.2s both; }
.la-book-a:hover .la-book-a__shade, .la-book-a.la-on .la-book-a__shade { animation: la-book-a-swing 1.2s both; }
.la-book-a:hover .la-book-a__fx-lid, .la-book-a.la-on .la-book-a__fx-lid { animation: la-book-a-show 1.2s linear both; }
.la-book-a:hover .la-book-a__fx-text, .la-book-a.la-on .la-book-a__fx-text { animation: la-book-a-show 1.2s linear both; }
.la-book-a:hover .la-book-a__legs, .la-book-a.la-on .la-book-a__legs { animation: la-book-a-legs 1.2s both; }
.la-book-a:hover .la-book-a__bar, .la-book-a.la-on .la-book-a__bar { animation: la-book-a-bar 1.2s both; }
@keyframes la-book-a-swing {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  8.33% { transform: skewY(-3deg) scaleX(0.93); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  26.67% { transform: skewY(-14deg) scaleX(0.15); animation-timing-function: ease-out; }
  32.5% { transform: skewY(-11deg) scaleX(0.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { transform: skewY(2deg) scaleX(1.04); animation-timing-function: ease-out; }
  46.67% { transform: skewY(-1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  53.33%, 100% { transform: none; }
}
@keyframes la-book-a-show {
  0%, 1.67% { opacity: 0; }
  1.77%, 51.67% { opacity: 1; }
  51.77%, 100% { opacity: 0; }
}
@keyframes la-book-a-jolt {
  0%, 0% { transform: none; }
  40.42% { transform: none; animation-timing-function: ease-out; }
  44.17% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  51.67% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  60% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  68.33%, 100% { transform: none; }
}
@keyframes la-book-a-legs {
  0%, 3.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  19.17%, 44.17% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  68.33%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-book-a-bar {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  7.5%, 70% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  80%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-book-a .la-book-a__body, .la-book-a .la-book-a__cover, .la-book-a .la-book-a__shade, .la-book-a .la-book-a__fx-lid, .la-book-a .la-book-a__fx-text, .la-book-a .la-book-a__legs, .la-book-a .la-book-a__bar { animation: none !important; } }
`

export function BookAIcon({ size = 24, animate, className, ...props }: BookAIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-book-a-shade-${uid}`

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
      className={`la-book-a${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-a__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-a__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-a__fx-text" d="M8 6.5h8M8 10h8M8 13.5h5" mask={`url(#${shadeId})`} />
        <g className="la-book-a__cover">
          <path className="la-book-a__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
          <path className="la-book-a__legs" pathLength={1} d="m8 13 4-7 4 7" />
          <path className="la-book-a__bar" pathLength={1} d="M9.1 11h5.7" />
        </g>
      </g>
    </svg>
  )
}

export default BookAIcon
