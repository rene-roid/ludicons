import type { SVGProps } from 'react'

export interface StickyNoteCheckPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flipbook: someone has doodled on the corner of the pad. A thumb riffles the pages, the folded corner springing flat
// and up again with every one, and the little stick figure watches the tick get flicked onto the note, then jumps for
// joy with its arms in the air; the last page is blank.
const css = `
.la-sticky-note-check-playful .la-sticky-note-check-playful__fx-flat { opacity: 0; }
.la-sticky-note-check-playful .la-sticky-note-check-playful__fx-stand { opacity: 0; }
.la-sticky-note-check-playful .la-sticky-note-check-playful__fx-crouch { opacity: 0; }
.la-sticky-note-check-playful .la-sticky-note-check-playful__fx-jump { opacity: 0; }
.la-sticky-note-check-playful .la-sticky-note-check-playful__fx-cheer { opacity: 0; }
.la-sticky-note-check-playful:hover .la-sticky-note-check-playful__note, .la-sticky-note-check-playful.la-on .la-sticky-note-check-playful__note { animation: la-sticky-note-check-playful-folded 1.2s step-end both; }
.la-sticky-note-check-playful:hover .la-sticky-note-check-playful__fx-flat, .la-sticky-note-check-playful.la-on .la-sticky-note-check-playful__fx-flat { animation: la-sticky-note-check-playful-flat 1.2s step-end both; }
.la-sticky-note-check-playful:hover .la-sticky-note-check-playful__fx-stand, .la-sticky-note-check-playful.la-on .la-sticky-note-check-playful__fx-stand { animation: la-sticky-note-check-playful-stand 1.2s step-end both; }
.la-sticky-note-check-playful:hover .la-sticky-note-check-playful__fx-crouch, .la-sticky-note-check-playful.la-on .la-sticky-note-check-playful__fx-crouch { animation: la-sticky-note-check-playful-crouch 1.2s step-end both; }
.la-sticky-note-check-playful:hover .la-sticky-note-check-playful__fx-jump, .la-sticky-note-check-playful.la-on .la-sticky-note-check-playful__fx-jump { animation: la-sticky-note-check-playful-jump 1.2s step-end both; }
.la-sticky-note-check-playful:hover .la-sticky-note-check-playful__fx-cheer, .la-sticky-note-check-playful.la-on .la-sticky-note-check-playful__fx-cheer { animation: la-sticky-note-check-playful-cheer 1.2s step-end both; }
.la-sticky-note-check-playful:hover .la-sticky-note-check-playful__symbol, .la-sticky-note-check-playful.la-on .la-sticky-note-check-playful__symbol { animation: la-sticky-note-check-playful-symbol 1.2s both; }
@keyframes la-sticky-note-check-playful-folded {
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
@keyframes la-sticky-note-check-playful-flat {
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
@keyframes la-sticky-note-check-playful-stand {
  0% { opacity: 0; }
  5% { opacity: 1; }
  15.83%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-check-playful-crouch {
  0% { opacity: 0; }
  15.83% { opacity: 1; }
  26.67% { opacity: 0; }
  37.5% { opacity: 1; }
  48.33%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-check-playful-jump {
  0% { opacity: 0; }
  26.67% { opacity: 1; }
  37.5% { opacity: 0; }
  48.33% { opacity: 1; }
  59.17%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-check-playful-cheer {
  0% { opacity: 0; }
  59.17% { opacity: 1; }
  80.83%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-check-playful-symbol {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17% { stroke-dasharray: .58 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  20.83% { stroke-dasharray: .58 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.5%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sticky-note-check-playful .la-sticky-note-check-playful__note, .la-sticky-note-check-playful .la-sticky-note-check-playful__fx-flat, .la-sticky-note-check-playful .la-sticky-note-check-playful__fx-stand, .la-sticky-note-check-playful .la-sticky-note-check-playful__fx-crouch, .la-sticky-note-check-playful .la-sticky-note-check-playful__fx-jump, .la-sticky-note-check-playful .la-sticky-note-check-playful__fx-cheer, .la-sticky-note-check-playful .la-sticky-note-check-playful__symbol { animation: none !important; } }
`

export function StickyNoteCheckPlayfulIcon({ size = 24, animate, className, ...props }: StickyNoteCheckPlayfulIconProps) {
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
      className={`la-sticky-note-check-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sticky-note-check-playful__note">
        <path d="M21 13V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6.5" />
        <path d="M15 3v5a1 1 0 0 0 1 1h5" />
      </g>
      <path className="la-sticky-note-check-playful__fx-flat" d="M21 13V9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6.5" />
      <g strokeWidth={1.6}>
        <path className="la-sticky-note-check-playful__fx-stand" d="M8.7 8.6a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M9.5 11V14.4M7.2 13.7L9.5 11.4L11.8 13.7M8.1 18L9.5 14.4L10.9 18" />
        <path className="la-sticky-note-check-playful__fx-crouch" d="M8.7 10.6a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M9.5 13V15.2M6.4 11.6L9.5 13.3L12.6 11.6M8 18L7.2 16.4L9.5 15.2L11.8 16.4L11 18" />
        <path className="la-sticky-note-check-playful__fx-jump" d="M8.7 6.6a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M9.5 9V12M6.5 7L9.5 9.6L12.5 7M6.8 15L9.5 12L12.2 15" />
        <path className="la-sticky-note-check-playful__fx-cheer" d="M8.7 8.6a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M9.5 11V14.4M6.5 8.6L9.5 11.6L12.5 8.6M7.9 18L9.5 14.4L11.1 18" />
      </g>
      <path className="la-sticky-note-check-playful__symbol" pathLength={1} d="m15 19 2 2 4-4" />
    </svg>
  )
}

export default StickyNoteCheckPlayfulIcon
