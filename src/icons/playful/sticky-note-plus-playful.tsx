import type { SVGProps } from 'react'

export interface StickyNotePlusPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flipbook: someone has doodled on the corner of the pad. A thumb riffles the pages, the folded corner springing flat
// and up again with every one, and the little stick figure is on its own until the plus is punched in: plus one! A
// friend turns up, and they hop hand in hand; the last page is blank.
const css = `
.la-sticky-note-plus-playful .la-sticky-note-plus-playful__fx-flat { opacity: 0; }
.la-sticky-note-plus-playful .la-sticky-note-plus-playful__fx-one { opacity: 0; }
.la-sticky-note-plus-playful .la-sticky-note-plus-playful__fx-duo { opacity: 0; }
.la-sticky-note-plus-playful .la-sticky-note-plus-playful__fx-duojump { opacity: 0; }
.la-sticky-note-plus-playful:hover .la-sticky-note-plus-playful__note, .la-sticky-note-plus-playful.la-on .la-sticky-note-plus-playful__note { animation: la-sticky-note-plus-playful-folded 1.2s step-end both; }
.la-sticky-note-plus-playful:hover .la-sticky-note-plus-playful__fx-flat, .la-sticky-note-plus-playful.la-on .la-sticky-note-plus-playful__fx-flat { animation: la-sticky-note-plus-playful-flat 1.2s step-end both; }
.la-sticky-note-plus-playful:hover .la-sticky-note-plus-playful__fx-one, .la-sticky-note-plus-playful.la-on .la-sticky-note-plus-playful__fx-one { animation: la-sticky-note-plus-playful-one 1.2s step-end both; }
.la-sticky-note-plus-playful:hover .la-sticky-note-plus-playful__fx-duo, .la-sticky-note-plus-playful.la-on .la-sticky-note-plus-playful__fx-duo { animation: la-sticky-note-plus-playful-duo 1.2s step-end both; }
.la-sticky-note-plus-playful:hover .la-sticky-note-plus-playful__fx-duojump, .la-sticky-note-plus-playful.la-on .la-sticky-note-plus-playful__fx-duojump { animation: la-sticky-note-plus-playful-duojump 1.2s step-end both; }
.la-sticky-note-plus-playful:hover .la-sticky-note-plus-playful__symbol, .la-sticky-note-plus-playful.la-on .la-sticky-note-plus-playful__symbol { animation: la-sticky-note-plus-playful-symbol 1.2s both; }
@keyframes la-sticky-note-plus-playful-folded {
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
@keyframes la-sticky-note-plus-playful-flat {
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
@keyframes la-sticky-note-plus-playful-one {
  0% { opacity: 0; }
  5% { opacity: 1; }
  26.67%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-plus-playful-duo {
  0% { opacity: 0; }
  26.67% { opacity: 1; }
  37.5% { opacity: 0; }
  48.33% { opacity: 1; }
  59.17% { opacity: 0; }
  70% { opacity: 1; }
  80.83%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-plus-playful-duojump {
  0% { opacity: 0; }
  37.5% { opacity: 1; }
  48.33% { opacity: 0; }
  59.17% { opacity: 1; }
  70%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-plus-playful-symbol {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17% { transform: translate(-2px, -3px); animation-timing-function: linear; }
  18.33% { transform: translate(-2px, -3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25% { transform: translate(0, 1px); animation-timing-function: linear; }
  30% { transform: translate(0, 1px); animation-timing-function: ease-out; }
  40%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-sticky-note-plus-playful .la-sticky-note-plus-playful__note, .la-sticky-note-plus-playful .la-sticky-note-plus-playful__fx-flat, .la-sticky-note-plus-playful .la-sticky-note-plus-playful__fx-one, .la-sticky-note-plus-playful .la-sticky-note-plus-playful__fx-duo, .la-sticky-note-plus-playful .la-sticky-note-plus-playful__fx-duojump, .la-sticky-note-plus-playful .la-sticky-note-plus-playful__symbol { animation: none !important; } }
`

export function StickyNotePlusPlayfulIcon({ size = 24, animate, className, ...props }: StickyNotePlusPlayfulIconProps) {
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
      className={`la-sticky-note-plus-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sticky-note-plus-playful__note">
        <path d="M21 12.356V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.355" />
        <path d="M15 3v5a1 1 0 0 0 1 1h5" />
      </g>
      <path className="la-sticky-note-plus-playful__fx-flat" d="M21 12.356V9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.355" />
      <g strokeWidth={1.6}>
        <path className="la-sticky-note-plus-playful__fx-one" d="M6.1 9.2a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M6.9 11.4V14.6M5.4 14L6.9 11.8L8.4 14M5.95 18L6.9 14.6L7.85 18" />
        <path className="la-sticky-note-plus-playful__fx-duo" d="M6.1 9.2a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M6.9 11.4V14.6M5.4 14L6.9 11.8L9.4 13.6M5.95 18L6.9 14.6L7.85 18M10.8 9.2a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M11.6 11.4V14.6M12.9 14L11.6 11.8L9.4 13.6M10.65 18L11.6 14.6L12.55 18" />
        <path className="la-sticky-note-plus-playful__fx-duojump" d="M6.1 6.799999999999999a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M6.9 9V12.2M5.4 7L6.9 9.4L9.4 7.4M5.95 15.6L6.9 12.2L7.85 15.6M10.8 6.799999999999999a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M11.6 9V12.2M12.9 7L11.6 9.4L9.4 7.4M10.65 15.6L11.6 12.2L12.55 15.6" />
      </g>
      <g className="la-sticky-note-plus-playful__symbol">
        <path d="M18 15v6" />
        <path d="M21 18h-6" />
      </g>
    </svg>
  )
}

export default StickyNotePlusPlayfulIcon
