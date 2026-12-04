import { useId, type SVGProps } from 'react'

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
.la-book-audio__cover, .la-book-audio__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-audio__fx-lid, .la-book-audio__fx-foot, .la-book-audio__fx-text { opacity: 0; }
.la-book-audio__mid, .la-book-audio__side-l, .la-book-audio__side-r { transform-box: fill-box; transform-origin: center; }
.la-book-audio:hover .la-book-audio__body, .la-book-audio.la-on .la-book-audio__body { animation: la-book-audio-jolt 1.25s both; }
.la-book-audio:hover .la-book-audio__book, .la-book-audio.la-on .la-book-audio__book { animation: la-book-audio-zoom 1.25s both; }
.la-book-audio:hover .la-book-audio__cover, .la-book-audio.la-on .la-book-audio__cover { animation: la-book-audio-swing 1.25s both; }
.la-book-audio:hover .la-book-audio__shade, .la-book-audio.la-on .la-book-audio__shade { animation: la-book-audio-swing 1.25s both; }
.la-book-audio:hover .la-book-audio__fx-lid, .la-book-audio.la-on .la-book-audio__fx-lid { animation: la-book-audio-lid 1.25s linear both; }
.la-book-audio:hover .la-book-audio__fx-foot, .la-book-audio.la-on .la-book-audio__fx-foot { animation: la-book-audio-foot 1.25s linear both; }
.la-book-audio:hover .la-book-audio__fx-text, .la-book-audio.la-on .la-book-audio__fx-text { animation: la-book-audio-text 1.25s linear both; }
.la-book-audio:hover .la-book-audio__face, .la-book-audio.la-on .la-book-audio__face { animation: la-book-audio-face 1.25s linear both; }
.la-book-audio:hover .la-book-audio__mid, .la-book-audio.la-on .la-book-audio__mid { animation: la-book-audio-mid 1.25s both; }
.la-book-audio:hover .la-book-audio__side-l, .la-book-audio.la-on .la-book-audio__side-l { animation: la-book-audio-side 1.25s both; }
.la-book-audio:hover .la-book-audio__side-r, .la-book-audio.la-on .la-book-audio__side-r { animation: la-book-audio-side 1.25s .04s both; }
@keyframes la-book-audio-zoom {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  14.96% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; }
  46.24% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  59.84%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-audio-swing {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  7.52% { transform: skewY(-5deg) scaleX(0.88); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  18.4% { transform: skewY(-6deg) scaleX(0.04); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  28.56% { transform: skewY(2.5deg) scaleX(-1.03); animation-timing-function: ease-in-out; }
  32.64% { transform: skewY(-1deg) scaleX(-0.99); animation-timing-function: ease-in-out; }
  36.72% { transform: scaleX(-1); animation-timing-function: ease-in-out; }
  41.44% { transform: skewY(6deg) scaleX(-0.86); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  48.96% { transform: scaleX(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.48% { transform: skewY(-2.5deg) scaleX(1.04); animation-timing-function: ease-out; }
  62.56% { transform: skewY(1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  68%, 100% { transform: none; }
}
@keyframes la-book-audio-lid {
  0%, 1.36% { opacity: 0; }
  1.46%, 67.36% { opacity: 1; }
  67.46%, 100% { opacity: 0; }
}
@keyframes la-book-audio-foot {
  0%, 10.88% { opacity: 0; }
  10.98%, 55.76% { opacity: 1; }
  55.86%, 100% { opacity: 0; }
}
@keyframes la-book-audio-text {
  0%, 8.8% { opacity: 0; }
  8.9%, 58.48% { opacity: 1; }
  58.58%, 100% { opacity: 0; }
}
@keyframes la-book-audio-jolt {
  0%, 0% { transform: none; }
  58.16% { transform: none; animation-timing-function: ease-out; }
  61.2% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  67.36% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  74.08% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  80.96%, 100% { transform: none; }
}
@keyframes la-book-audio-face {
  0%, 18.24% { opacity: 1; }
  18.34%, 48.96% { opacity: 0; }
  49.06%, 100% { opacity: 1; }
}
@keyframes la-book-audio-mid {
  0%, 60.88% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  67.28% { transform: scaleY(0.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74.48% { transform: scaleY(1.18); animation-timing-function: ease-in-out; }
  81.68% { transform: scaleY(0.6); animation-timing-function: ease-in-out; }
  88.08% { transform: scaleY(1.08); animation-timing-function: ease-in-out; }
  93.68% { transform: scaleY(0.92); animation-timing-function: ease-in-out; }
  98.48%, 100% { transform: none; }
}
@keyframes la-book-audio-side {
  0%, 60.88% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  67.28% { transform: scaleY(1.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74.48% { transform: scaleY(0.55); animation-timing-function: ease-in-out; }
  81.68% { transform: scaleY(1.55); animation-timing-function: ease-in-out; }
  88.08% { transform: scaleY(0.82); animation-timing-function: ease-in-out; }
  93.68% { transform: scaleY(1.1); animation-timing-function: ease-in-out; }
  98.48%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-audio .la-book-audio__body, .la-book-audio .la-book-audio__book, .la-book-audio .la-book-audio__cover, .la-book-audio .la-book-audio__shade, .la-book-audio .la-book-audio__fx-lid, .la-book-audio .la-book-audio__fx-foot, .la-book-audio .la-book-audio__fx-text, .la-book-audio .la-book-audio__face, .la-book-audio .la-book-audio__mid, .la-book-audio .la-book-audio__side-l, .la-book-audio .la-book-audio__side-r { animation: none !important; } }
`

export function BookAudioIcon({ size = 24, animate, className, ...props }: BookAudioIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-book-audio-shade-${uid}`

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
      <defs>
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-20" y="-4" width="48" height="32">
          <rect x="-20" y="-4" width="48" height="32" fill="white" />
          <rect className="la-book-audio__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-audio__body">
        <g className="la-book-audio__book">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <path className="la-book-audio__fx-text" d="M8 7h8M8 12h6" mask={`url(#${shadeId})`} />
          <g className="la-book-audio__cover">
            <path className="la-book-audio__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
            <path className="la-book-audio__fx-foot" d="M6.5 17H4" />
            <g className="la-book-audio__face">
              <path className="la-book-audio__side-l" d="M8 8v3" />
              <path className="la-book-audio__mid" d="M12 6v7" />
              <path className="la-book-audio__side-r" d="M16 8v3" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookAudioIcon
