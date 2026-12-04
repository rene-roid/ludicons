import type { SVGProps } from 'react'

export interface BookOpenTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reading on: the right page lifts and turns over the spine with its two lines of text, flopping onto the left
// page so its lines land on the left ones; the next page is blank for a beat, then its lines are written in.
// The turning page and its lines are stand-ins that end exactly on the left page.
const css = `
.la-book-open-text__fx-page { opacity: 0; }
.la-book-open-text__fx-page-leaf { transform-box: view-box; transform-origin: 12px 13px; }
.la-book-open-text:hover .la-book-open-text__body, .la-book-open-text.la-on .la-book-open-text__body { animation: la-book-open-text-thud 1.15s both; }
.la-book-open-text:hover .la-book-open-text__fx-page, .la-book-open-text.la-on .la-book-open-text__fx-page { animation: la-book-open-text-show 1.15s linear both; }
.la-book-open-text:hover .la-book-open-text__fx-page-leaf, .la-book-open-text.la-on .la-book-open-text__fx-page-leaf { animation: la-book-open-text-turn 1.15s both; }
.la-book-open-text:hover .la-book-open-text__line-1, .la-book-open-text.la-on .la-book-open-text__line-1 { animation: la-book-open-text-write-1 1.15s both; }
.la-book-open-text:hover .la-book-open-text__line-2, .la-book-open-text.la-on .la-book-open-text__line-2 { animation: la-book-open-text-write-2 1.15s both; }
@keyframes la-book-open-text-thud {
  0% { transform: none; }
  32.17% { transform: none; animation-timing-function: ease-in; }
  38.26% { transform: translateY(0.7px); animation-timing-function: ease-out; }
  46.09% { transform: translateY(-0.24px); animation-timing-function: ease-in-out; }
  54.78%, 100% { transform: none; }
}
@keyframes la-book-open-text-show {
  0%, 0.7% { opacity: 0; }
  0.8%, 52.17% { opacity: 1; }
  52.27%, 100% { opacity: 0; }
}
@keyframes la-book-open-text-turn {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  7.65% { transform: skewY(-9deg) scaleX(.8); animation-timing-function: cubic-bezier(.55, 0, .8, .5); }
  21.04% { transform: skewY(-5deg) scaleX(.04); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  38.26% { transform: skewY(2.5deg) scaleX(-1.02); animation-timing-function: ease-in-out; }
  45.22% { transform: skewY(-1deg) scaleX(-.99); animation-timing-function: ease-in-out; }
  52.17%, 100% { transform: scaleX(-1); }
}
@keyframes la-book-open-text-write-1 {
  0%, 0.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  0.8%, 45.22% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  60.87%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-book-open-text-write-2 {
  0%, 0.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  0.8%, 57.39% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  73.04%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-book-open-text .la-book-open-text__body, .la-book-open-text .la-book-open-text__fx-page, .la-book-open-text .la-book-open-text__fx-page-leaf, .la-book-open-text .la-book-open-text__line-1, .la-book-open-text .la-book-open-text__line-2 { animation: none !important; } }
`

export function BookOpenTextIcon({ size = 24, animate, className, ...props }: BookOpenTextIconProps) {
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
      className={`la-book-open-text${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-open-text__body">
        <path d="M12 5v16" />
        <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />
        <path d="M6 13h2" />
        <path d="M6 9h2" />
        <path className="la-book-open-text__line-1" pathLength={1} d="M16 9h2" />
        <path className="la-book-open-text__line-2" pathLength={1} d="M16 13h2" />
        <g className="la-book-open-text__fx-page">
          <g className="la-book-open-text__fx-page-leaf">
            <path className="la-book-open-text__fx-page-leaf-edge" d="M12 5A5 5 0 0 1 16 3.002L20.001 3A2 2 0 0 1 22 5V17A2 2 0 0 1 20.001 19H16A5 5 0 0 0 12 21" />
            <path className="la-book-open-text__fx-page-leaf-text" d="M16 9h2M16 13h2" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookOpenTextIcon
