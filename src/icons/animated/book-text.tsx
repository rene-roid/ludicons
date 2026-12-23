import { type SVGProps, useId } from 'react'

export interface BookTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books).
// Written by hand: the lines scroll up off the cover, a pen comes down and writes the title in again, one line and
// then the longer one under it.
const css = `
.la-book-text .la-book-text__fx-pen { opacity: 0; }
.la-book-text .la-book-text__fx-pen { transform-box: view-box; transform-origin: 0px 0px; }
.la-book-text:hover .la-book-text__dip, .la-book-text.la-on .la-book-text__dip { animation: la-book-text-dip 1.15s both; }
.la-book-text:hover .la-book-text__lines, .la-book-text.la-on .la-book-text__lines { animation: la-book-text-lines 1.15s both; }
.la-book-text:hover .la-book-text__line1, .la-book-text.la-on .la-book-text__line1 { animation: la-book-text-line1 1.15s both; }
.la-book-text:hover .la-book-text__line2, .la-book-text.la-on .la-book-text__line2 { animation: la-book-text-line2 1.15s both; }
.la-book-text:hover .la-book-text__fx-pen, .la-book-text.la-on .la-book-text__fx-pen { animation: la-book-text-pen 1.15s both; }
@keyframes la-book-text-dip {
  0%, 24.35% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.26% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.87%, 100% { transform: none; }
}
@keyframes la-book-text-lines {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.78% { transform: translateY(-10px); animation-timing-function: steps(1, end); }
  17.39%, 100% { transform: none; }
}
@keyframes la-book-text-line1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.78% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  25.22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.87%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-book-text-line2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.78% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  48.7% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.83%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-book-text-pen {
  0% { opacity: 0; transform: translate(13px, 3px) scale(.5); animation-timing-function: steps(1, end); }
  14.78% { opacity: 1; transform: translate(13px, 3px) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { opacity: 1; transform: translate(8px, 7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.87% { opacity: 1; transform: translate(14px, 7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.7% { opacity: 1; transform: translate(8px, 11px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.83% { opacity: 1; transform: translate(16px, 11px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.26% { opacity: 1; transform: translate(18.5px, 7.5px) scale(.5); animation-timing-function: steps(1, end); }
  78.43%, 100% { opacity: 0; transform: translate(18.5px, 7.5px) scale(.5); }
}
@media (prefers-reduced-motion: reduce) { .la-book-text .la-book-text__dip, .la-book-text .la-book-text__lines, .la-book-text .la-book-text__line1, .la-book-text .la-book-text__line2, .la-book-text .la-book-text__fx-pen { animation: none !important; } }
`

export function BookTextIcon({ size = 24, animate, className, ...props }: BookTextIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-book-text-page-${uid}`
  const clearId = `la-book-text-clear-${uid}`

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
      className={`la-book-text${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={pageId}>
          <path d="M4.5 2.5h15V17h-15z" />
        </clipPath>
        <mask id={clearId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-book-text__fx-pen" fill="#000" stroke="#000" strokeWidth="2" d="m1.3-1.3 1-3.2 4.4-4.4 2.2 2.2-4.4 4.4z" />
        </mask>
      </defs>
      <g mask={`url(#${clearId})`}>
        <g className="la-book-text__dip">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <g clipPath={`url(#${pageId})`}>
            <g className="la-book-text__lines">
              <path className="la-book-text__line2" pathLength={1} d="M8 11h8" />
              <path className="la-book-text__line1" pathLength={1} d="M8 7h6" />
            </g>
          </g>
        </g>
      </g>
      <path className="la-book-text__fx-pen" fill="currentColor" stroke="none" d="M0 0l1-3.2 4.4-4.4 2.2 2.2-4.4 4.4z" />
    </svg>
  )
}

export default BookTextIcon
