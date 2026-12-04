import { useId, type SVGProps } from 'react'

export interface BookKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened and slammed (shared by the closed books): the front cover swings open on the spine, its free edge
// curling up as it narrows toward the spine (like book-open's page turn), showing a page of text underneath,
// then slams shut past flat and the book jolts. The cover is a stand-in for the parts of Lucide's outline that
// belong to it; a mask moving with it uncovers the page's lines.
// Unlocked: the key is pushed in and jiggled, then turned hard with a click and springs back; the cover swings
// open and slams shut.
const css = `
.la-book-key__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-key__cover, .la-book-key__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-key__fx-lid, .la-book-key__fx-text { opacity: 0; }
.la-book-key__key { transform-box: view-box; transform-origin: 17px 3px; }
.la-book-key:hover .la-book-key__body, .la-book-key.la-on .la-book-key__body { animation: la-book-key-jolt 1.25s both; }
.la-book-key:hover .la-book-key__cover, .la-book-key.la-on .la-book-key__cover { animation: la-book-key-swing 1.25s both; }
.la-book-key:hover .la-book-key__shade, .la-book-key.la-on .la-book-key__shade { animation: la-book-key-swing 1.25s both; }
.la-book-key:hover .la-book-key__fx-lid, .la-book-key.la-on .la-book-key__fx-lid { animation: la-book-key-show 1.25s linear both; }
.la-book-key:hover .la-book-key__fx-text, .la-book-key.la-on .la-book-key__fx-text { animation: la-book-key-show 1.25s linear both; }
.la-book-key:hover .la-book-key__key, .la-book-key.la-on .la-book-key__key { animation: la-book-key-turn 1.25s both; }
@keyframes la-book-key-swing {
  0%, 0% { transform: none; }
  34.4% { transform: none; animation-timing-function: ease-in-out; }
  40% { transform: skewY(-3deg) scaleX(0.93); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  56% { transform: skewY(-14deg) scaleX(0.15); animation-timing-function: ease-out; }
  61.6% { transform: skewY(-11deg) scaleX(0.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69.6% { transform: skewY(2deg) scaleX(1.04); animation-timing-function: ease-out; }
  75.2% { transform: skewY(-1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  81.6%, 100% { transform: none; }
}
@keyframes la-book-key-show {
  0%, 35.2% { opacity: 0; }
  35.3%, 80% { opacity: 1; }
  80.1%, 100% { opacity: 0; }
}
@keyframes la-book-key-jolt {
  0%, 0% { transform: none; }
  69.2% { transform: none; animation-timing-function: ease-out; }
  72.8% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  80% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  88% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  96%, 100% { transform: none; }
}
@keyframes la-book-key-turn {
  0% { transform: none; animation-timing-function: ease-in-out; }
  7.2% { transform: translateY(-.7px) rotate(-10deg); animation-timing-function: ease-in-out; }
  14.4% { transform: translateY(-.7px) rotate(10deg); animation-timing-function: ease-in-out; }
  20% { transform: translateY(-.7px) rotate(-6deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  32% { transform: translateY(-.7px) rotate(34deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.2% { transform: translateY(-.7px) rotate(28deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.8% { transform: rotate(-6deg); animation-timing-function: ease-in-out; }
  51.2% { transform: rotate(3deg); animation-timing-function: ease-in-out; }
  57.6%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-key .la-book-key__body, .la-book-key .la-book-key__cover, .la-book-key .la-book-key__shade, .la-book-key .la-book-key__fx-lid, .la-book-key .la-book-key__fx-text, .la-book-key .la-book-key__key { animation: none !important; } }
`

export function BookKeyIcon({ size = 24, animate, className, ...props }: BookKeyIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-book-key-shade-${uid}`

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
      className={`la-book-key${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-key__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-key__body">
        <path d="M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15" />
        <path d="M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-key__fx-text" d="M8 6.5h5M8 10h5M8 13.5h4" mask={`url(#${shadeId})`} />
        <g className="la-book-key__key">
          <path d="M17 2v6" />
          <path d="M17 4h2" />
          <circle cx="17" cy="10" r="2" />
        </g>
        <g className="la-book-key__cover">
          <path className="la-book-key__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H13M20 15.2V17H6.5" />
        </g>
      </g>
    </svg>
  )
}

export default BookKeyIcon
