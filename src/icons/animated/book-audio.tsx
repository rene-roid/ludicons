import type { SVGProps } from 'react'

export interface BookAudioIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened (shared by the closed books): the book pulls back to make room while its front cover swings all the way
// over the spine to the left, like book-open's page turn, showing the first page; then the cover swings back,
// the book comes forward again and the cover slams shut with a jolt. The cover is a stand-in for the parts of
// Lucide's outline that belong to it; a mask moving with it uncovers the page's lines.
// Audiobook: after the slam it starts playing, and the three level bars bounce against each other, the middle one
// down while the sides jump up, and back, dying away.
const css = `
.la-book-audio__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-audio__book { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-audio__cover { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-audio__fx-lid, .la-book-audio__fx-foot { opacity: 0; }
.la-book-audio__mid, .la-book-audio__side-l, .la-book-audio__side-r { transform-box: fill-box; transform-origin: center; }
.la-book-audio:hover .la-book-audio__body, .la-book-audio.la-on .la-book-audio__body { animation: la-book-audio-jolt 1.2s both; }
.la-book-audio:hover .la-book-audio__book, .la-book-audio.la-on .la-book-audio__book { animation: la-book-audio-zoom 1.2s both; }
.la-book-audio:hover .la-book-audio__cover, .la-book-audio.la-on .la-book-audio__cover { animation: la-book-audio-swing 1.2s both; }
.la-book-audio:hover .la-book-audio__fx-lid, .la-book-audio.la-on .la-book-audio__fx-lid { animation: la-book-audio-lid 1.2s linear both; }
.la-book-audio:hover .la-book-audio__fx-foot, .la-book-audio.la-on .la-book-audio__fx-foot { animation: la-book-audio-foot 1.2s linear both; }
.la-book-audio:hover .la-book-audio__mid, .la-book-audio.la-on .la-book-audio__mid { animation: la-book-audio-mid 1.2s both; }
.la-book-audio:hover .la-book-audio__side-l, .la-book-audio.la-on .la-book-audio__side-l { animation: la-book-audio-side 1.2s both; }
.la-book-audio:hover .la-book-audio__side-r, .la-book-audio.la-on .la-book-audio__side-r { animation: la-book-audio-side 1.2s .04s both; }
@keyframes la-book-audio-zoom {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  14.17% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; }
  39.67% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  53.83%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-audio-swing {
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
@keyframes la-book-audio-lid {
  0%, 1.42% { opacity: 0; }
  1.52%, 60.17% { opacity: 1; }
  60.27%, 100% { opacity: 0; }
}
@keyframes la-book-audio-foot {
  0%, 10.67% { opacity: 0; }
  10.77%, 49.58% { opacity: 1; }
  49.68%, 100% { opacity: 0; }
}
@keyframes la-book-audio-jolt {
  0%, 0% { transform: none; }
  52.08% { transform: none; animation-timing-function: ease-out; }
  55.25% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  60.92% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  67.33% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  73.67%, 100% { transform: none; }
}
@keyframes la-book-audio-mid {
  0%, 54.92% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  61.58% { transform: scaleY(0.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.08% { transform: scaleY(1.18); animation-timing-function: ease-in-out; }
  76.58% { transform: scaleY(0.6); animation-timing-function: ease-in-out; }
  83.25% { transform: scaleY(1.08); animation-timing-function: ease-in-out; }
  89.08% { transform: scaleY(0.92); animation-timing-function: ease-in-out; }
  94.08%, 100% { transform: none; }
}
@keyframes la-book-audio-side {
  0%, 54.92% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  61.58% { transform: scaleY(1.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.08% { transform: scaleY(0.55); animation-timing-function: ease-in-out; }
  76.58% { transform: scaleY(1.55); animation-timing-function: ease-in-out; }
  83.25% { transform: scaleY(0.82); animation-timing-function: ease-in-out; }
  89.08% { transform: scaleY(1.1); animation-timing-function: ease-in-out; }
  94.08%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-audio .la-book-audio__body, .la-book-audio .la-book-audio__book, .la-book-audio .la-book-audio__cover, .la-book-audio .la-book-audio__fx-lid, .la-book-audio .la-book-audio__fx-foot, .la-book-audio .la-book-audio__mid, .la-book-audio .la-book-audio__side-l, .la-book-audio .la-book-audio__side-r { animation: none !important; } }
`

export function BookAudioIcon({ size = 24, animate, className, ...props }: BookAudioIconProps) {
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
      className={`la-book-audio${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-audio__body">
        <g className="la-book-audio__book">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <path className="la-book-audio__side-l" d="M8 8v3" />
          <path className="la-book-audio__mid" d="M12 6v7" />
          <path className="la-book-audio__side-r" d="M16 8v3" />
          <g className="la-book-audio__cover">
            <path className="la-book-audio__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
            <path className="la-book-audio__fx-foot" d="M6.5 17H4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookAudioIcon
