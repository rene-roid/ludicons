import { useId, type SVGProps } from 'react'

export interface BookHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened and slammed (shared by the closed books): the front cover swings open on the spine, its free edge
// curling up as it narrows toward the spine (like book-open's page turn), showing a page of text underneath,
// then slams shut past flat and the book jolts. The cover is a stand-in for the parts of Lucide's outline that
// belong to it; a mask moving with it uncovers the page's lines.
// A favourite: after the slam, the heart on the cover beats twice, lub-dub, and settles.
const css = `
.la-book-heart__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-heart__cover, .la-book-heart__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-heart__fx-lid, .la-book-heart__fx-text { opacity: 0; }
.la-book-heart__heart { transform-box: fill-box; transform-origin: 50% 70%; }
.la-book-heart:hover .la-book-heart__body, .la-book-heart.la-on .la-book-heart__body { animation: la-book-heart-jolt 1.2s both; }
.la-book-heart:hover .la-book-heart__cover, .la-book-heart.la-on .la-book-heart__cover { animation: la-book-heart-swing 1.2s both; }
.la-book-heart:hover .la-book-heart__shade, .la-book-heart.la-on .la-book-heart__shade { animation: la-book-heart-swing 1.2s both; }
.la-book-heart:hover .la-book-heart__fx-lid, .la-book-heart.la-on .la-book-heart__fx-lid { animation: la-book-heart-show 1.2s linear both; }
.la-book-heart:hover .la-book-heart__fx-text, .la-book-heart.la-on .la-book-heart__fx-text { animation: la-book-heart-show 1.2s linear both; }
.la-book-heart:hover .la-book-heart__heart, .la-book-heart.la-on .la-book-heart__heart { animation: la-book-heart-beat 1.2s both; }
@keyframes la-book-heart-swing {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  8.33% { transform: skewY(-3deg) scaleX(0.93); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  26.67% { transform: skewY(-14deg) scaleX(0.15); animation-timing-function: ease-out; }
  32.5% { transform: skewY(-11deg) scaleX(0.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { transform: skewY(2deg) scaleX(1.04); animation-timing-function: ease-out; }
  46.67% { transform: skewY(-1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  53.33%, 100% { transform: none; }
}
@keyframes la-book-heart-show {
  0%, 1.67% { opacity: 0; }
  1.77%, 51.67% { opacity: 1; }
  51.77%, 100% { opacity: 0; }
}
@keyframes la-book-heart-jolt {
  0%, 0% { transform: none; }
  40.42% { transform: none; animation-timing-function: ease-out; }
  44.17% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  51.67% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  60% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  68.33%, 100% { transform: none; }
}
@keyframes la-book-heart-beat {
  0%, 45% { transform: none; animation-timing-function: ease-in; }
  49.17% { transform: scale(.88, .84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.83% { transform: scale(1.28); animation-timing-function: ease-in-out; }
  62.5% { transform: scale(.95); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.33% { transform: scale(1.17); animation-timing-function: ease-in-out; }
  77.5% { transform: scale(.97); animation-timing-function: ease-in-out; }
  86.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-heart .la-book-heart__body, .la-book-heart .la-book-heart__cover, .la-book-heart .la-book-heart__shade, .la-book-heart .la-book-heart__fx-lid, .la-book-heart .la-book-heart__fx-text, .la-book-heart .la-book-heart__heart { animation: none !important; } }
`

export function BookHeartIcon({ size = 24, animate, className, ...props }: BookHeartIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-book-heart-shade-${uid}`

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
      className={`la-book-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-heart__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-heart__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-heart__fx-text" d="M8 6.5h8M8 10h8M8 13.5h5" mask={`url(#${shadeId})`} />
        <g className="la-book-heart__cover">
          <path className="la-book-heart__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
          <path className="la-book-heart__heart" d="M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        </g>
      </g>
    </svg>
  )
}

export default BookHeartIcon
