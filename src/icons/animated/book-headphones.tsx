import type { SVGProps } from 'react'

export interface BookHeadphonesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened (shared by the closed books): the book pulls back to make room while its front cover swings all the way
// over the spine to the left, like book-open's page turn, showing the first page; then the cover swings back,
// the book comes forward again and the cover slams shut with a jolt. The cover is a stand-in for the parts of
// Lucide's outline that belong to it; a mask moving with it uncovers the page's lines.
// Listening: after the slam the music starts and the headphones nod to the beat, tipping one way and the other
// with a dip on each beat while the ear cups thump.
const css = `
.la-book-headphones__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-headphones__book { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-headphones__cover { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-headphones__fx-lid, .la-book-headphones__fx-foot { opacity: 0; }
.la-book-headphones__phones { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-headphones__cup { transform-box: fill-box; transform-origin: center; }
.la-book-headphones:hover .la-book-headphones__body, .la-book-headphones.la-on .la-book-headphones__body { animation: la-book-headphones-jolt 1.2s both; }
.la-book-headphones:hover .la-book-headphones__book, .la-book-headphones.la-on .la-book-headphones__book { animation: la-book-headphones-zoom 1.2s both; }
.la-book-headphones:hover .la-book-headphones__cover, .la-book-headphones.la-on .la-book-headphones__cover { animation: la-book-headphones-swing 1.2s both; }
.la-book-headphones:hover .la-book-headphones__fx-lid, .la-book-headphones.la-on .la-book-headphones__fx-lid { animation: la-book-headphones-lid 1.2s linear both; }
.la-book-headphones:hover .la-book-headphones__fx-foot, .la-book-headphones.la-on .la-book-headphones__fx-foot { animation: la-book-headphones-foot 1.2s linear both; }
.la-book-headphones:hover .la-book-headphones__phones, .la-book-headphones.la-on .la-book-headphones__phones { animation: la-book-headphones-bob 1.2s both; }
.la-book-headphones:hover .la-book-headphones__cup, .la-book-headphones.la-on .la-book-headphones__cup { animation: la-book-headphones-thump 1.2s both; }
@keyframes la-book-headphones-zoom {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  14.17% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; }
  39.67% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  53.83%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-headphones-swing {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  7.08% { transform: skewY(-5deg) scaleX(0.88); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  17% { transform: skewY(-6deg) scaleX(0.04); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  26.17% { transform: skewY(2.5deg) scaleX(-1.03); animation-timing-function: ease-in-out; }
  29.75% { transform: skewY(-1deg) scaleX(-0.99); animation-timing-function: ease-in-out; }
  32.58% { transform: scaleX(-1); animation-timing-function: ease-in-out; }
  36.83% { transform: skewY(6deg) scaleX(-0.86); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  43.92% { transform: scaleX(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.42% { transform: skewY(-2.5deg) scaleX(1.04); animation-timing-function: ease-out; }
  56% { transform: skewY(1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  60.92%, 100% { transform: none; }
}
@keyframes la-book-headphones-lid {
  0%, 1.42% { opacity: 0; }
  1.52%, 60.17% { opacity: 1; }
  60.27%, 100% { opacity: 0; }
}
@keyframes la-book-headphones-foot {
  0%, 10.67% { opacity: 0; }
  10.77%, 49.58% { opacity: 1; }
  49.68%, 100% { opacity: 0; }
}
@keyframes la-book-headphones-jolt {
  0%, 0% { transform: none; }
  52.08% { transform: none; animation-timing-function: ease-out; }
  55.25% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  60.92% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  67.33% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  73.67%, 100% { transform: none; }
}
@keyframes la-book-headphones-bob {
  0%, 54.08% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  63.25% { transform: translateY(.8px) rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  71.58% { transform: translateY(-.4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  79.92% { transform: translateY(.8px) rotate(14deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  88.25% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  94.92%, 100% { transform: none; }
}
@keyframes la-book-headphones-thump {
  0%, 59.08% { transform: none; animation-timing-function: ease-in; }
  63.25% { transform: scale(1.2); animation-timing-function: ease-out; }
  71.58% { transform: none; animation-timing-function: ease-in; }
  79.92% { transform: scale(1.18); animation-timing-function: ease-out; }
  88.25%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-headphones .la-book-headphones__body, .la-book-headphones .la-book-headphones__book, .la-book-headphones .la-book-headphones__cover, .la-book-headphones .la-book-headphones__fx-lid, .la-book-headphones .la-book-headphones__fx-foot, .la-book-headphones .la-book-headphones__phones, .la-book-headphones .la-book-headphones__cup { animation: none !important; } }
`

export function BookHeadphonesIcon({ size = 24, animate, className, ...props }: BookHeadphonesIconProps) {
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
      <g className="la-book-headphones__body">
        <g className="la-book-headphones__book">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <g className="la-book-headphones__phones">
          <path d="M8 12v-2a4 4 0 0 1 8 0v2" />
          <circle className="la-book-headphones__cup" cx="15" cy="12" r="1" />
          <circle className="la-book-headphones__cup" cx="9" cy="12" r="1" />
          </g>
          <g className="la-book-headphones__cover">
            <path className="la-book-headphones__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
            <path className="la-book-headphones__fx-foot" d="M6.5 17H4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookHeadphonesIcon
