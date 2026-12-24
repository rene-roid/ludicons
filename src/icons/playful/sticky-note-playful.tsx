import type { SVGProps } from 'react'

export interface StickyNotePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flipbook: someone has doodled on the corner of the pad. A thumb riffles the pages, the folded corner springing flat
// and up again with every one, and the little stick figure crouches and jumps for joy, twice, and waves goodbye; the
// last page is blank.
const css = `
.la-sticky-note-playful .la-sticky-note-playful__fx-flat { opacity: 0; }
.la-sticky-note-playful .la-sticky-note-playful__fx-stand { opacity: 0; }
.la-sticky-note-playful .la-sticky-note-playful__fx-crouch { opacity: 0; }
.la-sticky-note-playful .la-sticky-note-playful__fx-jump { opacity: 0; }
.la-sticky-note-playful .la-sticky-note-playful__fx-wave { opacity: 0; }
.la-sticky-note-playful:hover .la-sticky-note-playful__note, .la-sticky-note-playful.la-on .la-sticky-note-playful__note { animation: la-sticky-note-playful-folded 1.2s step-end both; }
.la-sticky-note-playful:hover .la-sticky-note-playful__fx-flat, .la-sticky-note-playful.la-on .la-sticky-note-playful__fx-flat { animation: la-sticky-note-playful-flat 1.2s step-end both; }
.la-sticky-note-playful:hover .la-sticky-note-playful__fx-stand, .la-sticky-note-playful.la-on .la-sticky-note-playful__fx-stand { animation: la-sticky-note-playful-stand 1.2s step-end both; }
.la-sticky-note-playful:hover .la-sticky-note-playful__fx-crouch, .la-sticky-note-playful.la-on .la-sticky-note-playful__fx-crouch { animation: la-sticky-note-playful-crouch 1.2s step-end both; }
.la-sticky-note-playful:hover .la-sticky-note-playful__fx-jump, .la-sticky-note-playful.la-on .la-sticky-note-playful__fx-jump { animation: la-sticky-note-playful-jump 1.2s step-end both; }
.la-sticky-note-playful:hover .la-sticky-note-playful__fx-wave, .la-sticky-note-playful.la-on .la-sticky-note-playful__fx-wave { animation: la-sticky-note-playful-wave 1.2s step-end both; }
@keyframes la-sticky-note-playful-folded {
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
@keyframes la-sticky-note-playful-flat {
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
@keyframes la-sticky-note-playful-stand {
  0% { opacity: 0; }
  5% { opacity: 1; }
  15.83%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-playful-crouch {
  0% { opacity: 0; }
  15.83% { opacity: 1; }
  26.67% { opacity: 0; }
  37.5% { opacity: 1; }
  48.33%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-playful-jump {
  0% { opacity: 0; }
  26.67% { opacity: 1; }
  37.5% { opacity: 0; }
  48.33% { opacity: 1; }
  59.17%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-playful-wave {
  0% { opacity: 0; }
  59.17% { opacity: 1; }
  80.83%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sticky-note-playful .la-sticky-note-playful__note, .la-sticky-note-playful .la-sticky-note-playful__fx-flat, .la-sticky-note-playful .la-sticky-note-playful__fx-stand, .la-sticky-note-playful .la-sticky-note-playful__fx-crouch, .la-sticky-note-playful .la-sticky-note-playful__fx-jump, .la-sticky-note-playful .la-sticky-note-playful__fx-wave { animation: none !important; } }
`

export function StickyNotePlayfulIcon({ size = 24, animate, className, ...props }: StickyNotePlayfulIconProps) {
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
      className={`la-sticky-note-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sticky-note-playful__note">
        <path d="M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" />
        <path d="M15 3v5a1 1 0 0 0 1 1h5" />
      </g>
      <path className="la-sticky-note-playful__fx-flat" d="M21 9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" />
      <g strokeWidth={1.6}>
        <path className="la-sticky-note-playful__fx-stand" d="M8.7 8.6a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M9.5 11V14.4M7.2 13.7L9.5 11.4L11.8 13.7M8.1 18L9.5 14.4L10.9 18" />
        <path className="la-sticky-note-playful__fx-crouch" d="M8.7 10.6a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M9.5 13V15.2M6.4 11.6L9.5 13.3L12.6 11.6M8 18L7.2 16.4L9.5 15.2L11.8 16.4L11 18" />
        <path className="la-sticky-note-playful__fx-jump" d="M8.7 6.6a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M9.5 9V12M6.5 7L9.5 9.6L12.5 7M6.8 15L9.5 12L12.2 15" />
        <path className="la-sticky-note-playful__fx-wave" d="M8.7 8.6a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M9.5 11V14.4M7.2 13.7L9.5 11.4L12.5 8.8M8.1 18L9.5 14.4L10.9 18" />
      </g>
    </svg>
  )
}

export default StickyNotePlayfulIcon
