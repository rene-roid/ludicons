import type { SVGProps } from 'react'

export interface BookHeadphonesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud, bouncing once before it settles. While it is up it shrinks a little
// (stroke-width kept at 2), so the raised corner stays in the frame.
// Listening: after the thud the music starts and the headphones nod to the beat, tipping one way and the other
// with a dip on each beat while the ear cups thump.
const css = `
.la-book-headphones__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-headphones__phones { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-headphones__cup { transform-box: fill-box; transform-origin: center; }
.la-book-headphones:hover .la-book-headphones__body, .la-book-headphones.la-on .la-book-headphones__body { animation: la-book-headphones-tip 1s both; }
.la-book-headphones:hover .la-book-headphones__phones, .la-book-headphones.la-on .la-book-headphones__phones { animation: la-book-headphones-bob 1s both; }
.la-book-headphones:hover .la-book-headphones__cup, .la-book-headphones.la-on .la-book-headphones__cup { animation: la-book-headphones-thump 1s both; }
@keyframes la-book-headphones-tip {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52% { transform: translateX(7.36px) rotate(2.4deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  58% { transform: none; stroke-width: 2px; animation-timing-function: ease-out; }
  63% { transform: translateX(7.36px) rotate(0.6deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: ease-in; }
  68%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-headphones-bob {
  0%, 47% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  58% { transform: translateY(.8px) rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  68% { transform: translateY(-.4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  78% { transform: translateY(.8px) rotate(14deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  88% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  96%, 100% { transform: none; }
}
@keyframes la-book-headphones-thump {
  0%, 53% { transform: none; animation-timing-function: ease-in; }
  58% { transform: scale(1.2); animation-timing-function: ease-out; }
  68% { transform: none; animation-timing-function: ease-in; }
  78% { transform: scale(1.18); animation-timing-function: ease-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-headphones .la-book-headphones__body, .la-book-headphones .la-book-headphones__phones, .la-book-headphones .la-book-headphones__cup { animation: none !important; } }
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
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g className="la-book-headphones__phones">
        <path d="M8 12v-2a4 4 0 0 1 8 0v2" />
        <circle className="la-book-headphones__cup" cx="15" cy="12" r="1" />
        <circle className="la-book-headphones__cup" cx="9" cy="12" r="1" />
        </g>
      </g>
    </svg>
  )
}

export default BookHeadphonesIcon
