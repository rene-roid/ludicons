import { useId, type SVGProps } from 'react'

export interface BookAudioIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumbed through (shared by the closed books): a thumb peels the cover's bottom-right corner up as the book
// tips toward it, the corner flutters as the pages riffle past, then slaps flat and the book rocks back level.
// The fold is a flap that grows from the corner (scale s about 20,17, stroke-width 2/s so it keeps its weight)
// while a mask cuts the corner off along the same fold line (cut line x + y = 39 − (2 + F)s), on the same stops.
// Audiobook: once the book slaps shut it starts playing, and the three level bars bounce against each other,
// the middle one down while the sides jump up, and back, dying away.
const css = `
.la-book-audio__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-audio__fx-flap { opacity: 0; }
.la-book-audio__fx-flap-fold { transform-box: view-box; transform-origin: 20px 17px; }
.la-book-audio__cut { transform-box: view-box; transform-origin: 0 0; }
.la-book-audio__cover { transform-box: view-box; transform-origin: 20px 17px; transform: scale(0); }
.la-book-audio__mid, .la-book-audio__side-l, .la-book-audio__side-r { transform-box: fill-box; transform-origin: center; }
.la-book-audio:hover .la-book-audio__body, .la-book-audio.la-on .la-book-audio__body { animation: la-book-audio-tip 1.2s both; }
.la-book-audio:hover .la-book-audio__fx-flap, .la-book-audio.la-on .la-book-audio__fx-flap { animation: la-book-audio-show 1.2s linear both; }
.la-book-audio:hover .la-book-audio__fx-flap-fold, .la-book-audio.la-on .la-book-audio__fx-flap-fold { animation: la-book-audio-flap 1.2s both; }
.la-book-audio:hover .la-book-audio__cut, .la-book-audio.la-on .la-book-audio__cut { animation: la-book-audio-cut 1.2s both; }
.la-book-audio:hover .la-book-audio__cover, .la-book-audio.la-on .la-book-audio__cover { animation: la-book-audio-cover 1.2s both; }
.la-book-audio:hover .la-book-audio__mid, .la-book-audio.la-on .la-book-audio__mid { animation: la-book-audio-mid 1.2s both; }
.la-book-audio:hover .la-book-audio__side-l, .la-book-audio.la-on .la-book-audio__side-l { animation: la-book-audio-side 1.2s both; }
.la-book-audio:hover .la-book-audio__side-r, .la-book-audio.la-on .la-book-audio__side-r { animation: la-book-audio-side 1.2s .05s both; }
@keyframes la-book-audio-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  16.67% { transform: rotate(-3deg); }
  30% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.83% { transform: rotate(2.5deg); animation-timing-function: ease-in-out; }
  44.17% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  53.33% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  63.33%, 100% { transform: none; }
}
@keyframes la-book-audio-show {
  0%, 2.5% { opacity: 0; }
  2.6%, 35% { opacity: 1; }
  35.1%, 100% { opacity: 0; }
}
@keyframes la-book-audio-flap {
  0%, 2.5% { transform: scale(0.62); stroke-width: 3.23px; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  23.33% { transform: scale(0.75); stroke-width: 2.67px; animation-timing-function: ease-in-out; }
  30% { transform: none; stroke-width: 2px; animation-timing-function: ease-in; }
  35%, 100% { transform: scale(0.8); stroke-width: 2.5px; }
}
@keyframes la-book-audio-cut {
  0%, 2.5% { transform: none; }
  2.6% { transform: translateX(-4.34px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: translateX(-7px); animation-timing-function: ease-in-out; }
  23.33% { transform: translateX(-5.25px); animation-timing-function: ease-in-out; }
  30% { transform: translateX(-7px); animation-timing-function: ease-in; }
  35% { transform: translateX(-5.6px); }
  35.1%, 100% { transform: none; }
}
@keyframes la-book-audio-cover {
  0%, 2.5% { transform: scale(0); }
  2.6% { transform: scale(0.62); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: none; animation-timing-function: ease-in-out; }
  23.33% { transform: scale(0.75); animation-timing-function: ease-in-out; }
  30% { transform: none; animation-timing-function: ease-in; }
  35% { transform: scale(0.8); }
  35.1%, 100% { transform: scale(0); }
}
@keyframes la-book-audio-mid {
  0%, 35.83% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  44.17% { transform: scaleY(.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33% { transform: scaleY(1.18); animation-timing-function: ease-in-out; }
  62.5% { transform: scaleY(.6); animation-timing-function: ease-in-out; }
  71.67% { transform: scaleY(1.08); animation-timing-function: ease-in-out; }
  80% { transform: scaleY(.9); animation-timing-function: ease-in-out; }
  88.33%, 100% { transform: none; }
}
@keyframes la-book-audio-side {
  0%, 35.83% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  44.17% { transform: scaleY(1.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33% { transform: scaleY(.55); animation-timing-function: ease-in-out; }
  62.5% { transform: scaleY(1.55); animation-timing-function: ease-in-out; }
  71.67% { transform: scaleY(.8); animation-timing-function: ease-in-out; }
  80% { transform: scaleY(1.12); animation-timing-function: ease-in-out; }
  88.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-audio .la-book-audio__body, .la-book-audio .la-book-audio__fx-flap, .la-book-audio .la-book-audio__fx-flap-fold, .la-book-audio .la-book-audio__cut, .la-book-audio .la-book-audio__cover, .la-book-audio .la-book-audio__mid, .la-book-audio .la-book-audio__side-l, .la-book-audio .la-book-audio__side-r { animation: none !important; } }
`

export function BookAudioIcon({ size = 24, animate, className, ...props }: BookAudioIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-book-audio-cut-${uid}`
  const coverId = `la-book-audio-cover-${uid}`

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
        <mask id={cutId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <path className="la-book-audio__cut" d="M21 18H40V-1z" fill="black" stroke="none" />
        </mask>
        <mask id={coverId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-audio__cover" x="14.65" y="11.65" width="6.85" height="6.85" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-audio__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" mask={`url(#${cutId})`} />
        <g mask={`url(#${coverId})`}>
          <path className="la-book-audio__side-l" d="M8 8v3" />
          <path className="la-book-audio__mid" d="M12 6v7" />
          <path className="la-book-audio__side-r" d="M16 8v3" />
        </g>
        <g className="la-book-audio__fx-flap">
          <g className="la-book-audio__fx-flap-fold">
            <path className="la-book-audio__fx-flap-crease" d="M15 17 20 12" />
            <path className="la-book-audio__fx-flap-curl" d="M15 17Q14.65 12.85 15.35 12.35 15.85 11.65 20 12" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookAudioIcon
