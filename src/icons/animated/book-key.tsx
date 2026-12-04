import type { SVGProps } from 'react'

export interface BookKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened (shared by the closed books): the book pulls back to make room while its front cover swings all the way
// over the spine to the left, like book-open's page turn, showing the first page; then the cover swings back,
// the book comes forward again and the cover slams shut with a jolt. The cover is a stand-in for the parts of
// Lucide's outline that belong to it; a mask moving with it uncovers the page's lines.
// Unlocked: the key is pushed in and jiggled, then turned hard with a click and springs back; the book opens, and
// the cover slams shut again.
const css = `
.la-book-key__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-key__book { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-key__cover { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-key__fx-lid, .la-book-key__fx-foot { opacity: 0; }
.la-book-key__fx-fill { opacity: 0; }
.la-book-key__key { transform-box: view-box; transform-origin: 17px 3px; }
.la-book-key:hover .la-book-key__body, .la-book-key.la-on .la-book-key__body { animation: la-book-key-jolt 1.15s both; }
.la-book-key:hover .la-book-key__book, .la-book-key.la-on .la-book-key__book { animation: la-book-key-zoom 1.15s both; }
.la-book-key:hover .la-book-key__cover, .la-book-key.la-on .la-book-key__cover { animation: la-book-key-swing 1.15s both; }
.la-book-key:hover .la-book-key__fx-lid, .la-book-key.la-on .la-book-key__fx-lid { animation: la-book-key-lid 1.15s linear both; }
.la-book-key:hover .la-book-key__fx-foot, .la-book-key.la-on .la-book-key__fx-foot { animation: la-book-key-foot 1.15s linear both; }
.la-book-key:hover .la-book-key__fx-fill, .la-book-key.la-on .la-book-key__fx-fill { animation: la-book-key-fill 1.15s linear both; }
.la-book-key:hover .la-book-key__key, .la-book-key.la-on .la-book-key__key { animation: la-book-key-turn 1.15s both; }
@keyframes la-book-key-zoom {
  0%, 24.35% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  38.26% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; }
  63.3% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  77.22%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-key-swing {
  0%, 24.35% { transform: none; animation-timing-function: ease-in-out; }
  31.3% { transform: skewY(-5deg) scaleX(0.88); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  41.04% { transform: skewY(-6deg) scaleX(0.04); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  50.09% { transform: skewY(2.5deg) scaleX(-1.03); animation-timing-function: ease-in-out; }
  53.57% { transform: skewY(-1deg) scaleX(-0.99); animation-timing-function: ease-in-out; }
  56.35% { transform: scaleX(-1); animation-timing-function: ease-in-out; }
  60.52% { transform: skewY(6deg) scaleX(-0.86); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  67.48% { transform: scaleX(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.83% { transform: skewY(-2.5deg) scaleX(1.04); animation-timing-function: ease-out; }
  79.3% { transform: skewY(1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  84.17%, 100% { transform: none; }
}
@keyframes la-book-key-lid {
  0%, 25.74% { opacity: 0; }
  25.84%, 83.48% { opacity: 1; }
  83.58%, 100% { opacity: 0; }
}
@keyframes la-book-key-foot {
  0%, 34.78% { opacity: 0; }
  34.88%, 73.04% { opacity: 1; }
  73.14%, 100% { opacity: 0; }
}
@keyframes la-book-key-jolt {
  0%, 0% { transform: none; }
  75.48% { transform: none; animation-timing-function: ease-out; }
  78.61% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  84.17% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  90.43% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  96.7%, 100% { transform: none; }
}
@keyframes la-book-key-fill {
  0%, 40.87% { opacity: 0; }
  40.97%, 67.48% { opacity: 1; }
  67.58%, 100% { opacity: 0; }
}
@keyframes la-book-key-turn {
  0% { transform: none; animation-timing-function: ease-in-out; }
  6.09% { transform: translateY(-.7px) rotate(-10deg); animation-timing-function: ease-in-out; }
  12.17% { transform: translateY(-.7px) rotate(10deg); animation-timing-function: ease-in-out; }
  16.52% { transform: translateY(-.7px) rotate(-6deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  25.22% { transform: translateY(-.7px) rotate(50deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.83% { transform: translateY(-.7px) rotate(44deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.52% { transform: rotate(-6deg); animation-timing-function: ease-in-out; }
  42.61% { transform: rotate(3deg); animation-timing-function: ease-in-out; }
  48.7%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-key .la-book-key__body, .la-book-key .la-book-key__book, .la-book-key .la-book-key__cover, .la-book-key .la-book-key__fx-lid, .la-book-key .la-book-key__fx-foot, .la-book-key .la-book-key__fx-fill, .la-book-key .la-book-key__key { animation: none !important; } }
`

export function BookKeyIcon({ size = 24, animate, className, ...props }: BookKeyIconProps) {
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
      <g className="la-book-key__body">
        <g className="la-book-key__book">
<path d="M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15" />
<path d="M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />          <g className="la-book-key__key">
          <path d="M17 2v6" />
          <path d="M17 4h2" />
          <circle cx="17" cy="10" r="2" />
          </g>
          <g className="la-book-key__cover">
            <path className="la-book-key__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H13M20 15.2V17H6.5" />
            <path className="la-book-key__fx-foot" d="M6.5 17H4" />
            <path className="la-book-key__fx-fill" d="M13 2H19a1 1 0 0 1 1 1V15.2" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookKeyIcon
