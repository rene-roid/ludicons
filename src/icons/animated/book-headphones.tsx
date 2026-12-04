import { useId, type SVGProps } from 'react'

export interface BookHeadphonesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened and slammed (shared by the closed books): the front cover swings open on the spine, its free edge
// curling up as it narrows toward the spine (like book-open's page turn), showing a page of text underneath,
// then slams shut past flat and the book jolts. The cover is a stand-in for the parts of Lucide's outline that
// belong to it; a mask moving with it uncovers the page's lines.
// Listening: after the slam the music starts and the headphones nod to the beat, tipping one way and the other
// with a dip on each beat while the ear cups thump.
const css = `
.la-book-headphones__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-headphones__cover, .la-book-headphones__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-headphones__fx-lid, .la-book-headphones__fx-text { opacity: 0; }
.la-book-headphones__phones { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-headphones__cup { transform-box: fill-box; transform-origin: center; }
.la-book-headphones:hover .la-book-headphones__body, .la-book-headphones.la-on .la-book-headphones__body { animation: la-book-headphones-jolt 1.2s both; }
.la-book-headphones:hover .la-book-headphones__cover, .la-book-headphones.la-on .la-book-headphones__cover { animation: la-book-headphones-swing 1.2s both; }
.la-book-headphones:hover .la-book-headphones__shade, .la-book-headphones.la-on .la-book-headphones__shade { animation: la-book-headphones-swing 1.2s both; }
.la-book-headphones:hover .la-book-headphones__fx-lid, .la-book-headphones.la-on .la-book-headphones__fx-lid { animation: la-book-headphones-show 1.2s linear both; }
.la-book-headphones:hover .la-book-headphones__fx-text, .la-book-headphones.la-on .la-book-headphones__fx-text { animation: la-book-headphones-show 1.2s linear both; }
.la-book-headphones:hover .la-book-headphones__phones, .la-book-headphones.la-on .la-book-headphones__phones { animation: la-book-headphones-bob 1.2s both; }
.la-book-headphones:hover .la-book-headphones__cup, .la-book-headphones.la-on .la-book-headphones__cup { animation: la-book-headphones-thump 1.2s both; }
@keyframes la-book-headphones-swing {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  8.33% { transform: skewY(-3deg) scaleX(0.93); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  26.67% { transform: skewY(-14deg) scaleX(0.15); animation-timing-function: ease-out; }
  32.5% { transform: skewY(-11deg) scaleX(0.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { transform: skewY(2deg) scaleX(1.04); animation-timing-function: ease-out; }
  46.67% { transform: skewY(-1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  53.33%, 100% { transform: none; }
}
@keyframes la-book-headphones-show {
  0%, 1.67% { opacity: 0; }
  1.77%, 51.67% { opacity: 1; }
  51.77%, 100% { opacity: 0; }
}
@keyframes la-book-headphones-jolt {
  0%, 0% { transform: none; }
  40.42% { transform: none; animation-timing-function: ease-out; }
  44.17% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  51.67% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  60% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  68.33%, 100% { transform: none; }
}
@keyframes la-book-headphones-bob {
  0%, 43.33% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  53.33% { transform: translateY(.8px) rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  63.33% { transform: translateY(-.4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  73.33% { transform: translateY(.8px) rotate(14deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  83.33% { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  92.5%, 100% { transform: none; }
}
@keyframes la-book-headphones-thump {
  0%, 48.33% { transform: none; animation-timing-function: ease-in; }
  53.33% { transform: scale(1.2); animation-timing-function: ease-out; }
  63.33% { transform: none; animation-timing-function: ease-in; }
  73.33% { transform: scale(1.18); animation-timing-function: ease-out; }
  83.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-headphones .la-book-headphones__body, .la-book-headphones .la-book-headphones__cover, .la-book-headphones .la-book-headphones__shade, .la-book-headphones .la-book-headphones__fx-lid, .la-book-headphones .la-book-headphones__fx-text, .la-book-headphones .la-book-headphones__phones, .la-book-headphones .la-book-headphones__cup { animation: none !important; } }
`

export function BookHeadphonesIcon({ size = 24, animate, className, ...props }: BookHeadphonesIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-book-headphones-shade-${uid}`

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
      className={`la-book-headphones${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-headphones__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-headphones__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-headphones__fx-text" d="M8 6.5h8M8 10h8M8 13.5h5" mask={`url(#${shadeId})`} />
        <g className="la-book-headphones__cover">
          <path className="la-book-headphones__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
          <g className="la-book-headphones__phones">
          <path d="M8 12v-2a4 4 0 0 1 8 0v2" />
          <circle className="la-book-headphones__cup" cx="15" cy="12" r="1" />
          <circle className="la-book-headphones__cup" cx="9" cy="12" r="1" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookHeadphonesIcon
