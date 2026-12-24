import type { SVGProps } from 'react'

export interface StickyNoteMinusPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flipbook: someone has doodled on the corner of the pad. A thumb riffles the pages, the folded corner springing flat
// and up again with every one, and the little stick figure hops hand in hand with a friend until the minus is struck:
// minus one! The friend is gone, and the one left shrugs; the last page is blank.
const css = `
.la-sticky-note-minus-playful .la-sticky-note-minus-playful__fx-flat { opacity: 0; }
.la-sticky-note-minus-playful .la-sticky-note-minus-playful__fx-duo { opacity: 0; }
.la-sticky-note-minus-playful .la-sticky-note-minus-playful__fx-duojump { opacity: 0; }
.la-sticky-note-minus-playful .la-sticky-note-minus-playful__fx-one { opacity: 0; }
.la-sticky-note-minus-playful .la-sticky-note-minus-playful__fx-oneshrug { opacity: 0; }
.la-sticky-note-minus-playful:hover .la-sticky-note-minus-playful__note, .la-sticky-note-minus-playful.la-on .la-sticky-note-minus-playful__note { animation: la-sticky-note-minus-playful-folded 1.2s step-end both; }
.la-sticky-note-minus-playful:hover .la-sticky-note-minus-playful__fx-flat, .la-sticky-note-minus-playful.la-on .la-sticky-note-minus-playful__fx-flat { animation: la-sticky-note-minus-playful-flat 1.2s step-end both; }
.la-sticky-note-minus-playful:hover .la-sticky-note-minus-playful__fx-duo, .la-sticky-note-minus-playful.la-on .la-sticky-note-minus-playful__fx-duo { animation: la-sticky-note-minus-playful-duo 1.2s step-end both; }
.la-sticky-note-minus-playful:hover .la-sticky-note-minus-playful__fx-duojump, .la-sticky-note-minus-playful.la-on .la-sticky-note-minus-playful__fx-duojump { animation: la-sticky-note-minus-playful-duojump 1.2s step-end both; }
.la-sticky-note-minus-playful:hover .la-sticky-note-minus-playful__fx-one, .la-sticky-note-minus-playful.la-on .la-sticky-note-minus-playful__fx-one { animation: la-sticky-note-minus-playful-one 1.2s step-end both; }
.la-sticky-note-minus-playful:hover .la-sticky-note-minus-playful__fx-oneshrug, .la-sticky-note-minus-playful.la-on .la-sticky-note-minus-playful__fx-oneshrug { animation: la-sticky-note-minus-playful-oneshrug 1.2s step-end both; }
.la-sticky-note-minus-playful:hover .la-sticky-note-minus-playful__symbol, .la-sticky-note-minus-playful.la-on .la-sticky-note-minus-playful__symbol { animation: la-sticky-note-minus-playful-symbol 1.2s both; }
@keyframes la-sticky-note-minus-playful-folded {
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
@keyframes la-sticky-note-minus-playful-flat {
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
@keyframes la-sticky-note-minus-playful-duo {
  0% { opacity: 0; }
  5% { opacity: 1; }
  15.83% { opacity: 0; }
  26.67% { opacity: 1; }
  37.5%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-minus-playful-duojump {
  0% { opacity: 0; }
  15.83% { opacity: 1; }
  26.67%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-minus-playful-one {
  0% { opacity: 0; }
  37.5% { opacity: 1; }
  48.33% { opacity: 0; }
  70% { opacity: 1; }
  80.83%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-minus-playful-oneshrug {
  0% { opacity: 0; }
  48.33% { opacity: 1; }
  70%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-minus-playful-symbol {
  0% { stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17% { stroke-dasharray: .25 2.1; animation-timing-function: linear; }
  28.33% { stroke-dasharray: .25 2.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.83%, 100% { stroke-dasharray: 1.05 2.1; }
}
@media (prefers-reduced-motion: reduce) { .la-sticky-note-minus-playful .la-sticky-note-minus-playful__note, .la-sticky-note-minus-playful .la-sticky-note-minus-playful__fx-flat, .la-sticky-note-minus-playful .la-sticky-note-minus-playful__fx-duo, .la-sticky-note-minus-playful .la-sticky-note-minus-playful__fx-duojump, .la-sticky-note-minus-playful .la-sticky-note-minus-playful__fx-one, .la-sticky-note-minus-playful .la-sticky-note-minus-playful__fx-oneshrug, .la-sticky-note-minus-playful .la-sticky-note-minus-playful__symbol { animation: none !important; } }
`

export function StickyNoteMinusPlayfulIcon({ size = 24, animate, className, ...props }: StickyNoteMinusPlayfulIconProps) {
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
      className={`la-sticky-note-minus-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sticky-note-minus-playful__note">
        <path d="M21 14V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.35" />
        <path d="M15 3v5a1 1 0 0 0 1 1h5" />
      </g>
      <path className="la-sticky-note-minus-playful__fx-flat" d="M21 14V9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.35" />
      <g strokeWidth={1.6}>
        <path className="la-sticky-note-minus-playful__fx-duo" d="M6.1 9.2a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M6.9 11.4V14.6M5.4 14L6.9 11.8L9.4 13.6M5.95 18L6.9 14.6L7.85 18M10.8 9.2a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M11.6 11.4V14.6M12.9 14L11.6 11.8L9.4 13.6M10.65 18L11.6 14.6L12.55 18" />
        <path className="la-sticky-note-minus-playful__fx-duojump" d="M6.1 6.799999999999999a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M6.9 9V12.2M5.4 7L6.9 9.4L9.4 7.4M5.95 15.6L6.9 12.2L7.85 15.6M10.8 6.799999999999999a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M11.6 9V12.2M12.9 7L11.6 9.4L9.4 7.4M10.65 15.6L11.6 12.2L12.55 15.6" />
        <path className="la-sticky-note-minus-playful__fx-one" d="M6.1 9.2a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M6.9 11.4V14.6M5.4 14L6.9 11.8L8.4 14M5.95 18L6.9 14.6L7.85 18" />
        <path className="la-sticky-note-minus-playful__fx-oneshrug" d="M6.1 9.2a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M6.9 11.4V14.6M5 11.3L5.5 13.3L6.9 11.8L8.6 13.3L9.3 11.3M5.95 18L6.9 14.6L7.85 18" />
      </g>
      <path className="la-sticky-note-minus-playful__symbol" pathLength={1} d="M21 18h-6" />
    </svg>
  )
}

export default StickyNoteMinusPlayfulIcon
