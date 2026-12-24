import type { SVGProps } from 'react'

export interface StickyNoteXPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flipbook: someone has doodled on the corner of the pad. A thumb riffles the pages, the folded corner springing flat
// and up again with every one, and the little stick figure sees the X stamped on the note and throws its own arms
// into an X over its head: no, no! The last page is blank.
const css = `
.la-sticky-note-x-playful .la-sticky-note-x-playful__fx-flat { opacity: 0; }
.la-sticky-note-x-playful .la-sticky-note-x-playful__fx-stand { opacity: 0; }
.la-sticky-note-x-playful .la-sticky-note-x-playful__fx-spread { opacity: 0; }
.la-sticky-note-x-playful .la-sticky-note-x-playful__fx-cross { opacity: 0; }
.la-sticky-note-x-playful .la-sticky-note-x-playful__symbol { transform-box: view-box; transform-origin: 18.5px 18.5px; }
.la-sticky-note-x-playful:hover .la-sticky-note-x-playful__note, .la-sticky-note-x-playful.la-on .la-sticky-note-x-playful__note { animation: la-sticky-note-x-playful-folded 1.2s step-end both; }
.la-sticky-note-x-playful:hover .la-sticky-note-x-playful__fx-flat, .la-sticky-note-x-playful.la-on .la-sticky-note-x-playful__fx-flat { animation: la-sticky-note-x-playful-flat 1.2s step-end both; }
.la-sticky-note-x-playful:hover .la-sticky-note-x-playful__fx-stand, .la-sticky-note-x-playful.la-on .la-sticky-note-x-playful__fx-stand { animation: la-sticky-note-x-playful-stand 1.2s step-end both; }
.la-sticky-note-x-playful:hover .la-sticky-note-x-playful__fx-spread, .la-sticky-note-x-playful.la-on .la-sticky-note-x-playful__fx-spread { animation: la-sticky-note-x-playful-spread 1.2s step-end both; }
.la-sticky-note-x-playful:hover .la-sticky-note-x-playful__fx-cross, .la-sticky-note-x-playful.la-on .la-sticky-note-x-playful__fx-cross { animation: la-sticky-note-x-playful-cross 1.2s step-end both; }
.la-sticky-note-x-playful:hover .la-sticky-note-x-playful__symbol, .la-sticky-note-x-playful.la-on .la-sticky-note-x-playful__symbol { animation: la-sticky-note-x-playful-symbol 1.2s both; }
@keyframes la-sticky-note-x-playful-folded {
  0% { opacity: 1; }
  5% { opacity: 0; }
  9.58% { opacity: 1; }
  15.83% { opacity: 0; }
  20.42% { opacity: 1; }
  26.67% { opacity: 0; }
  31.25% { opacity: 1; }
  37.5% { opacity: 0; }
  42.08% { opacity: 1; }
  48.33% { opacity: 0; }
  52.92% { opacity: 1; }
  59.17% { opacity: 0; }
  63.75% { opacity: 1; }
  70% { opacity: 0; }
  74.58% { opacity: 1; }
  80.83% { opacity: 0; }
  85.42%, 100% { opacity: 1; }
}
@keyframes la-sticky-note-x-playful-flat {
  0% { opacity: 0; }
  5% { opacity: 1; }
  9.58% { opacity: 0; }
  15.83% { opacity: 1; }
  20.42% { opacity: 0; }
  26.67% { opacity: 1; }
  31.25% { opacity: 0; }
  37.5% { opacity: 1; }
  42.08% { opacity: 0; }
  48.33% { opacity: 1; }
  52.92% { opacity: 0; }
  59.17% { opacity: 1; }
  63.75% { opacity: 0; }
  70% { opacity: 1; }
  74.58% { opacity: 0; }
  80.83% { opacity: 1; }
  85.42%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-x-playful-stand {
  0% { opacity: 0; }
  5% { opacity: 1; }
  15.83%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-x-playful-spread {
  0% { opacity: 0; }
  15.83% { opacity: 1; }
  26.67% { opacity: 0; }
  37.5% { opacity: 1; }
  48.33% { opacity: 0; }
  59.17% { opacity: 1; }
  70%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-x-playful-cross {
  0% { opacity: 0; }
  26.67% { opacity: 1; }
  37.5% { opacity: 0; }
  48.33% { opacity: 1; }
  59.17% { opacity: 0; }
  70% { opacity: 1; }
  80.83%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-x-playful-symbol {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17% { transform: translate(-1.5px, -2px) rotate(-25deg); animation-timing-function: linear; }
  18.33% { transform: translate(-1.5px, -2px) rotate(-25deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25% { transform: translate(.5px, .8px); animation-timing-function: linear; }
  30% { transform: translate(.5px, .8px); animation-timing-function: ease-out; }
  40%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-sticky-note-x-playful .la-sticky-note-x-playful__note, .la-sticky-note-x-playful .la-sticky-note-x-playful__fx-flat, .la-sticky-note-x-playful .la-sticky-note-x-playful__fx-stand, .la-sticky-note-x-playful .la-sticky-note-x-playful__fx-spread, .la-sticky-note-x-playful .la-sticky-note-x-playful__fx-cross, .la-sticky-note-x-playful .la-sticky-note-x-playful__symbol { animation: none !important; } }
`

export function StickyNoteXPlayfulIcon({ size = 24, animate, className, ...props }: StickyNoteXPlayfulIconProps) {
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
      className={`la-sticky-note-x-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sticky-note-x-playful__note">
        <path d="M21 12V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7" />
        <path d="M15 3v5a1 1 0 0 0 1 1h5" />
      </g>
      <path className="la-sticky-note-x-playful__fx-flat" d="M21 12V9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7" />
      <g strokeWidth={1.6}>
        <path className="la-sticky-note-x-playful__fx-stand" d="M8.7 8.6a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M9.5 11V14.4M7.2 13.7L9.5 11.4L11.8 13.7M8.1 18L9.5 14.4L10.9 18" />
        <path className="la-sticky-note-x-playful__fx-spread" d="M8.7 9.2a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M9.5 11.6V14.6M6.4 11.8L12.6 11.8M7.9 18L9.5 14.6L11.1 18" />
        <path className="la-sticky-note-x-playful__fx-cross" d="M8.7 11.2a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M9.5 13.6V15.4M11.2 6.6L6.3 10.6L9.5 13.9L12.7 10.6L7.8 6.6M7.9 18.2L9.5 15.4L11.1 18.2" />
      </g>
      <g className="la-sticky-note-x-playful__symbol">
        <path d="m16 16 5 5" />
        <path d="m21 16-5 5" />
      </g>
    </svg>
  )
}

export default StickyNoteXPlayfulIcon
