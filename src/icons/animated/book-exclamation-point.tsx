import type { SVGProps } from 'react'

export interface BookExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud, bouncing once before it settles. While it is up it shrinks a little
// (stroke-width kept at 2), so the raised corner stays in the frame.
// Alarm: right after the thud the ! crouches and leaps up stretched, then slams back down with a squash that
// bounces the dot.
const css = `
.la-book-exclamation-point__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-exclamation-point__stem { transform-box: view-box; transform-origin: 12px 9px; }
.la-book-exclamation-point__dot { transform-box: fill-box; transform-origin: center; }
.la-book-exclamation-point:hover .la-book-exclamation-point__body, .la-book-exclamation-point.la-on .la-book-exclamation-point__body { animation: la-book-exclamation-point-tip 1s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__stem, .la-book-exclamation-point.la-on .la-book-exclamation-point__stem { animation: la-book-exclamation-point-leap 1s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__dot, .la-book-exclamation-point.la-on .la-book-exclamation-point__dot { animation: la-book-exclamation-point-hop 1s both; }
@keyframes la-book-exclamation-point-tip {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52% { transform: translateX(7.36px) rotate(2.4deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  58% { transform: none; stroke-width: 2px; animation-timing-function: ease-out; }
  63% { transform: translateX(7.36px) rotate(0.6deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: ease-in; }
  68%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-exclamation-point-leap {
  0%, 47% { transform: none; animation-timing-function: ease-in-out; }
  53% { transform: scaleY(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61%, 66% { transform: translateY(-1.1px) scaleY(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74% { transform: translateY(.6px) scaleY(.72); animation-timing-function: ease-out; }
  82% { transform: translateY(-.5px) scaleY(1.08); animation-timing-function: ease-in-out; }
  89% { transform: scaleY(.96); animation-timing-function: ease-in-out; }
  95%, 100% { transform: none; }
}
@keyframes la-book-exclamation-point-hop {
  0%, 74% { transform: none; animation-timing-function: ease-out; }
  80% { transform: translateY(-1px); animation-timing-function: ease-in; }
  86% { transform: none; animation-timing-function: ease-out; }
  90% { transform: translateY(-.4px); animation-timing-function: ease-in; }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-exclamation-point .la-book-exclamation-point__body, .la-book-exclamation-point .la-book-exclamation-point__stem, .la-book-exclamation-point .la-book-exclamation-point__dot { animation: none !important; } }
`

export function BookExclamationPointIcon({ size = 24, animate, className, ...props }: BookExclamationPointIconProps) {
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
      className={`la-book-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-exclamation-point__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-exclamation-point__stem" d="M12 6v3" />
        <path className="la-book-exclamation-point__dot" d="M12 13h.01" />
      </g>
    </svg>
  )
}

export default BookExclamationPointIcon
