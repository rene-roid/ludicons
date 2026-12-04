import { useId, type SVGProps } from 'react'

export interface BookDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened and slammed (shared by the closed books): the front cover swings open on the spine, its free edge
// curling up as it narrows toward the spine (like book-open's page turn), showing a page of text underneath,
// then slams shut past flat and the book jolts. The cover is a stand-in for the parts of Lucide's outline that
// belong to it; a mask moving with it uncovers the page's lines.
// Downloading: after the slam the arrow winds up and stabs down into the book twice, and the book thuds under each push.
const css = `
.la-book-down__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-down__cover, .la-book-down__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-down__fx-lid, .la-book-down__fx-text { opacity: 0; }
.la-book-down__thud { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-down:hover .la-book-down__body, .la-book-down.la-on .la-book-down__body { animation: la-book-down-jolt 1.2s both; }
.la-book-down:hover .la-book-down__cover, .la-book-down.la-on .la-book-down__cover { animation: la-book-down-swing 1.2s both; }
.la-book-down:hover .la-book-down__shade, .la-book-down.la-on .la-book-down__shade { animation: la-book-down-swing 1.2s both; }
.la-book-down:hover .la-book-down__fx-lid, .la-book-down.la-on .la-book-down__fx-lid { animation: la-book-down-show 1.2s linear both; }
.la-book-down:hover .la-book-down__fx-text, .la-book-down.la-on .la-book-down__fx-text { animation: la-book-down-show 1.2s linear both; }
.la-book-down:hover .la-book-down__arrow, .la-book-down.la-on .la-book-down__arrow { animation: la-book-down-pump 1.2s both; }
.la-book-down:hover .la-book-down__thud, .la-book-down.la-on .la-book-down__thud { animation: la-book-down-thud 1.2s both; }
@keyframes la-book-down-swing {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  8.33% { transform: skewY(-3deg) scaleX(0.93); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  26.67% { transform: skewY(-14deg) scaleX(0.15); animation-timing-function: ease-out; }
  32.5% { transform: skewY(-11deg) scaleX(0.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { transform: skewY(2deg) scaleX(1.04); animation-timing-function: ease-out; }
  46.67% { transform: skewY(-1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  53.33%, 100% { transform: none; }
}
@keyframes la-book-down-show {
  0%, 1.67% { opacity: 0; }
  1.77%, 51.67% { opacity: 1; }
  51.77%, 100% { opacity: 0; }
}
@keyframes la-book-down-jolt {
  0%, 0% { transform: none; }
  40.42% { transform: none; animation-timing-function: ease-out; }
  44.17% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  51.67% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  60% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  68.33%, 100% { transform: none; }
}
@keyframes la-book-down-pump {
  0%, 43.33% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  53.33% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.33% { transform: translateY(1.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.83% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.83% { transform: translateY(1.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: translateY(-.4px); animation-timing-function: ease-in-out; }
  88.33%, 100% { transform: none; }
}
@keyframes la-book-down-thud {
  0%, 57.5% { transform: none; animation-timing-function: ease-out; }
  59.58% { transform: translateY(.5px); animation-timing-function: ease-in-out; }
  66.67% { transform: none; animation-timing-function: ease-out; }
  72.08% { transform: translateY(.6px); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-down .la-book-down__body, .la-book-down .la-book-down__cover, .la-book-down .la-book-down__shade, .la-book-down .la-book-down__fx-lid, .la-book-down .la-book-down__fx-text, .la-book-down .la-book-down__arrow, .la-book-down .la-book-down__thud { animation: none !important; } }
`

export function BookDownIcon({ size = 24, animate, className, ...props }: BookDownIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-book-down-shade-${uid}`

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
      className={`la-book-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-down__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-down__body">
        <g className="la-book-down__thud">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        </g>
        <path className="la-book-down__fx-text" d="M8 6.5h8M8 10h8M8 13.5h5" mask={`url(#${shadeId})`} />
        <g className="la-book-down__cover">
          <path className="la-book-down__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
          <g className="la-book-down__arrow">
          <path d="M12 13V7" />
          <path d="m9 10 3 3 3-3" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookDownIcon
