import type { SVGProps } from 'react'

export interface BookKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud, bouncing once before it settles. While it is up it shrinks a little
// (stroke-width kept at 2), so the raised corner stays in the frame.
// Unlocked: after the thud the key is jiggled, then turned hard with a click and springs back.
const css = `
.la-book-key__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-key__key { transform-box: view-box; transform-origin: 17px 3px; }
.la-book-key:hover .la-book-key__body, .la-book-key.la-on .la-book-key__body { animation: la-book-key-tip 1s both; }
.la-book-key:hover .la-book-key__key, .la-book-key.la-on .la-book-key__key { animation: la-book-key-turn 1s both; }
@keyframes la-book-key-tip {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52% { transform: translateX(7.36px) rotate(2.4deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  58% { transform: none; stroke-width: 2px; animation-timing-function: ease-out; }
  63% { transform: translateX(7.36px) rotate(0.6deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: ease-in; }
  68%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-key-turn {
  0%, 47% { transform: none; animation-timing-function: ease-in-out; }
  53% { transform: translateY(-.7px) rotate(-10deg); animation-timing-function: ease-in-out; }
  59% { transform: translateY(-.7px) rotate(8deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  69% { transform: translateY(-.7px) rotate(50deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72% { transform: translateY(-.7px) rotate(44deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83% { transform: rotate(-6deg); animation-timing-function: ease-in-out; }
  90% { transform: rotate(3deg); animation-timing-function: ease-in-out; }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-key .la-book-key__body, .la-book-key .la-book-key__key { animation: none !important; } }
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
        <path d="M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15" />
        <path d="M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g className="la-book-key__key">
        <path d="M17 2v6" />
        <path d="M17 4h2" />
        <circle cx="17" cy="10" r="2" />
        </g>
      </g>
    </svg>
  )
}

export default BookKeyIcon
