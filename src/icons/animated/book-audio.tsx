import type { SVGProps } from 'react'

export interface BookAudioIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud, bouncing once before it settles. While it is up it shrinks a little
// (stroke-width kept at 2), so the raised corner stays in the frame.
// Audiobook: after the thud it starts playing, and the three level bars bounce against each other, the middle one
// down while the sides jump up, and back, dying away.
const css = `
.la-book-audio__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-audio__mid, .la-book-audio__side-l, .la-book-audio__side-r { transform-box: fill-box; transform-origin: center; }
.la-book-audio:hover .la-book-audio__body, .la-book-audio.la-on .la-book-audio__body { animation: la-book-audio-tip 1s both; }
.la-book-audio:hover .la-book-audio__mid, .la-book-audio.la-on .la-book-audio__mid { animation: la-book-audio-mid 1s both; }
.la-book-audio:hover .la-book-audio__side-l, .la-book-audio.la-on .la-book-audio__side-l { animation: la-book-audio-side 1s both; }
.la-book-audio:hover .la-book-audio__side-r, .la-book-audio.la-on .la-book-audio__side-r { animation: la-book-audio-side 1s .04s both; }
@keyframes la-book-audio-tip {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52% { transform: translateX(7.36px) rotate(2.4deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  58% { transform: none; stroke-width: 2px; animation-timing-function: ease-out; }
  63% { transform: translateX(7.36px) rotate(0.6deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: ease-in; }
  68%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-audio-mid {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  56% { transform: scaleY(0.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { transform: scaleY(1.18); animation-timing-function: ease-in-out; }
  74% { transform: scaleY(0.6); animation-timing-function: ease-in-out; }
  82% { transform: scaleY(1.08); animation-timing-function: ease-in-out; }
  89% { transform: scaleY(0.92); animation-timing-function: ease-in-out; }
  95%, 100% { transform: none; }
}
@keyframes la-book-audio-side {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  56% { transform: scaleY(1.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { transform: scaleY(0.55); animation-timing-function: ease-in-out; }
  74% { transform: scaleY(1.55); animation-timing-function: ease-in-out; }
  82% { transform: scaleY(0.82); animation-timing-function: ease-in-out; }
  89% { transform: scaleY(1.1); animation-timing-function: ease-in-out; }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-audio .la-book-audio__body, .la-book-audio .la-book-audio__mid, .la-book-audio .la-book-audio__side-l, .la-book-audio .la-book-audio__side-r { animation: none !important; } }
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
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-audio__side-l" d="M8 8v3" />
        <path className="la-book-audio__mid" d="M12 6v7" />
        <path className="la-book-audio__side-r" d="M16 8v3" />
      </g>
    </svg>
  )
}

export default BookAudioIcon
