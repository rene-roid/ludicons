import { useId, type SVGProps } from 'react'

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
.la-book-key__cover, .la-book-key__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-key__fx-lid, .la-book-key__fx-foot, .la-book-key__fx-text { opacity: 0; }
.la-book-key__fx-fill { opacity: 0; }
.la-book-key__key { transform-box: view-box; transform-origin: 17px 3px; }
.la-book-key:hover .la-book-key__body, .la-book-key.la-on .la-book-key__body { animation: la-book-key-jolt 1.25s both; }
.la-book-key:hover .la-book-key__book, .la-book-key.la-on .la-book-key__book { animation: la-book-key-zoom 1.25s both; }
.la-book-key:hover .la-book-key__cover, .la-book-key.la-on .la-book-key__cover { animation: la-book-key-swing 1.25s both; }
.la-book-key:hover .la-book-key__shade, .la-book-key.la-on .la-book-key__shade { animation: la-book-key-swing 1.25s both; }
.la-book-key:hover .la-book-key__fx-lid, .la-book-key.la-on .la-book-key__fx-lid { animation: la-book-key-lid 1.25s linear both; }
.la-book-key:hover .la-book-key__fx-foot, .la-book-key.la-on .la-book-key__fx-foot { animation: la-book-key-foot 1.25s linear both; }
.la-book-key:hover .la-book-key__fx-text, .la-book-key.la-on .la-book-key__fx-text { animation: la-book-key-text 1.25s linear both; }
.la-book-key:hover .la-book-key__fx-fill, .la-book-key.la-on .la-book-key__fx-fill { animation: la-book-key-fill 1.25s linear both; }
.la-book-key:hover .la-book-key__key, .la-book-key.la-on .la-book-key__key { animation: la-book-key-turn 1.25s both; }
@keyframes la-book-key-zoom {
  0%, 22.4% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  36.48% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; }
  65.92% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  78.72%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-key-swing {
  0%, 22.4% { transform: none; animation-timing-function: ease-in-out; }
  29.44% { transform: skewY(-5deg) scaleX(0.88); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  39.68% { transform: skewY(-6deg) scaleX(0.04); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  49.28% { transform: skewY(2.5deg) scaleX(-1.03); animation-timing-function: ease-in-out; }
  53.12% { transform: skewY(-1deg) scaleX(-0.99); animation-timing-function: ease-in-out; }
  56.96% { transform: scaleX(-1); animation-timing-function: ease-in-out; }
  61.44% { transform: skewY(6deg) scaleX(-0.86); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  68.48% { transform: scaleX(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.44% { transform: skewY(-2.5deg) scaleX(1.04); animation-timing-function: ease-out; }
  81.28% { transform: skewY(1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  86.4%, 100% { transform: none; }
}
@keyframes la-book-key-lid {
  0%, 23.68% { opacity: 0; }
  23.78%, 85.76% { opacity: 1; }
  85.86%, 100% { opacity: 0; }
}
@keyframes la-book-key-foot {
  0%, 32.64% { opacity: 0; }
  32.74%, 74.88% { opacity: 1; }
  74.98%, 100% { opacity: 0; }
}
@keyframes la-book-key-text {
  0%, 30.72% { opacity: 0; }
  30.82%, 77.44% { opacity: 1; }
  77.54%, 100% { opacity: 0; }
}
@keyframes la-book-key-jolt {
  0%, 0% { transform: none; }
  77.12% { transform: none; animation-timing-function: ease-out; }
  80% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  85.76% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  92.16% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  98.56%, 100% { transform: none; }
}
@keyframes la-book-key-fill {
  0%, 39.52% { opacity: 0; }
  39.62%, 68.48% { opacity: 1; }
  68.58%, 100% { opacity: 0; }
}
@keyframes la-book-key-turn {
  0% { transform: none; animation-timing-function: ease-in-out; }
  5.6% { transform: translateY(-.7px) rotate(-10deg); animation-timing-function: ease-in-out; }
  11.2% { transform: translateY(-.7px) rotate(10deg); animation-timing-function: ease-in-out; }
  15.2% { transform: translateY(-.7px) rotate(-6deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  23.2% { transform: translateY(-.7px) rotate(34deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.6% { transform: translateY(-.7px) rotate(28deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.6% { transform: rotate(-6deg); animation-timing-function: ease-in-out; }
  39.2% { transform: rotate(3deg); animation-timing-function: ease-in-out; }
  44.8%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-key .la-book-key__body, .la-book-key .la-book-key__book, .la-book-key .la-book-key__cover, .la-book-key .la-book-key__shade, .la-book-key .la-book-key__fx-lid, .la-book-key .la-book-key__fx-foot, .la-book-key .la-book-key__fx-text, .la-book-key .la-book-key__fx-fill, .la-book-key .la-book-key__key { animation: none !important; } }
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
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-20" y="-4" width="48" height="32">
          <rect x="-20" y="-4" width="48" height="32" fill="white" />
          <rect className="la-book-key__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-key__body">
        <g className="la-book-key__book">
<path d="M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15" />
<path d="M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />          <path className="la-book-key__fx-text" d="M8 7h5M8 12h4" mask={`url(#${shadeId})`} />
          <g className="la-book-key__key">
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
