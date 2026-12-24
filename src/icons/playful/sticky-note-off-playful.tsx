import type { SVGProps } from 'react'

export interface StickyNoteOffPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flipbook: someone has doodled on the corner of the pad. A thumb riffles the pages, the folded corner springing flat
// and up again with every one, and the little stick figure jumps for joy, but only until the slash strikes through
// the pad: the riffling stops dead and the page is blank. The cuts are healed by stand-ins while the slash is away.
const css = `
.la-sticky-note-off-playful .la-sticky-note-off-playful__fx-flat { opacity: 0; }
.la-sticky-note-off-playful .la-sticky-note-off-playful__fx-stand { opacity: 0; }
.la-sticky-note-off-playful .la-sticky-note-off-playful__fx-crouch { opacity: 0; }
.la-sticky-note-off-playful .la-sticky-note-off-playful__fx-jump { opacity: 0; }
.la-sticky-note-off-playful .la-sticky-note-off-playful__fx-gap-tl { opacity: 0; }
.la-sticky-note-off-playful .la-sticky-note-off-playful__fx-gap-br { opacity: 0; }
.la-sticky-note-off-playful:hover .la-sticky-note-off-playful__note, .la-sticky-note-off-playful.la-on .la-sticky-note-off-playful__note { animation: la-sticky-note-off-playful-folded 1.2s step-end both; }
.la-sticky-note-off-playful:hover .la-sticky-note-off-playful__fx-flat, .la-sticky-note-off-playful.la-on .la-sticky-note-off-playful__fx-flat { animation: la-sticky-note-off-playful-flat 1.2s step-end both; }
.la-sticky-note-off-playful:hover .la-sticky-note-off-playful__fx-stand, .la-sticky-note-off-playful.la-on .la-sticky-note-off-playful__fx-stand { animation: la-sticky-note-off-playful-stand 1.2s step-end both; }
.la-sticky-note-off-playful:hover .la-sticky-note-off-playful__fx-crouch, .la-sticky-note-off-playful.la-on .la-sticky-note-off-playful__fx-crouch { animation: la-sticky-note-off-playful-crouch 1.2s step-end both; }
.la-sticky-note-off-playful:hover .la-sticky-note-off-playful__fx-jump, .la-sticky-note-off-playful.la-on .la-sticky-note-off-playful__fx-jump { animation: la-sticky-note-off-playful-jump 1.2s step-end both; }
.la-sticky-note-off-playful:hover .la-sticky-note-off-playful__fx-gap-tl, .la-sticky-note-off-playful.la-on .la-sticky-note-off-playful__fx-gap-tl { animation: la-sticky-note-off-playful-gap-tl 1.2s step-end both; }
.la-sticky-note-off-playful:hover .la-sticky-note-off-playful__fx-gap-br, .la-sticky-note-off-playful.la-on .la-sticky-note-off-playful__fx-gap-br { animation: la-sticky-note-off-playful-gap-br 1.2s step-end both; }
.la-sticky-note-off-playful:hover .la-sticky-note-off-playful__slash, .la-sticky-note-off-playful.la-on .la-sticky-note-off-playful__slash { animation: la-sticky-note-off-playful-slash 1.2s both; }
.la-sticky-note-off-playful:hover .la-sticky-note-off-playful__pad, .la-sticky-note-off-playful.la-on .la-sticky-note-off-playful__pad { animation: la-sticky-note-off-playful-nail 1.2s both; }
@keyframes la-sticky-note-off-playful-folded {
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
  63.75%, 100% { opacity: 1; }
}
@keyframes la-sticky-note-off-playful-flat {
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
  63.75%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-off-playful-stand {
  0% { opacity: 0; }
  15.83% { opacity: 1; }
  26.67%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-off-playful-crouch {
  0% { opacity: 0; }
  26.67% { opacity: 1; }
  37.5% { opacity: 0; }
  48.33% { opacity: 1; }
  59.17%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-off-playful-jump {
  0% { opacity: 0; }
  37.5% { opacity: 1; }
  48.33% { opacity: 0; }
  59.17% { opacity: 1; }
  66.67%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-off-playful-gap-tl {
  0% { opacity: 0; }
  13.75% { opacity: 1; }
  59.58%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-off-playful-gap-br {
  0% { opacity: 0; }
  6.67% { opacity: 1; }
  65.83%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-off-playful-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  15% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: linear; }
  57.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  66.67%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-sticky-note-off-playful-nail {
  0% { transform: none; }
  65% { transform: none; }
  66.67% { transform: translate(1px, 1px); animation-timing-function: linear; }
  73.33% { transform: translate(1px, 1px); animation-timing-function: ease-out; }
  85%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-sticky-note-off-playful .la-sticky-note-off-playful__note, .la-sticky-note-off-playful .la-sticky-note-off-playful__fx-flat, .la-sticky-note-off-playful .la-sticky-note-off-playful__fx-stand, .la-sticky-note-off-playful .la-sticky-note-off-playful__fx-crouch, .la-sticky-note-off-playful .la-sticky-note-off-playful__fx-jump, .la-sticky-note-off-playful .la-sticky-note-off-playful__fx-gap-tl, .la-sticky-note-off-playful .la-sticky-note-off-playful__fx-gap-br, .la-sticky-note-off-playful .la-sticky-note-off-playful__slash, .la-sticky-note-off-playful .la-sticky-note-off-playful__pad { animation: none !important; } }
`

export function StickyNoteOffPlayfulIcon({ size = 24, animate, className, ...props }: StickyNoteOffPlayfulIconProps) {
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
      className={`la-sticky-note-off-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sticky-note-off-playful__pad">
        <g className="la-sticky-note-off-playful__note">
          <path d="M15 3v5a1 1 0 0 0 1 1h5" />
          <path d="M8.656 3H15a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 21 9v6.344" />
        </g>
        <path d="M3.586 3.586A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.414-.586" />
        <path className="la-sticky-note-off-playful__fx-gap-tl" d="M3.586 3.586A2 2 0 0 1 5 3h3.656" />
        <path className="la-sticky-note-off-playful__fx-gap-br" d="M21 15.344V19a2 2 0 0 1-.586 1.414" />
        <path className="la-sticky-note-off-playful__fx-flat" d="M8.656 3H19a2 2 0 0 1 2 2v10.344" />
        <g strokeWidth={1.6}>
          <path className="la-sticky-note-off-playful__fx-stand" d="M8.7 8.6a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M9.5 11V14.4M7.2 13.7L9.5 11.4L11.8 13.7M8.1 18L9.5 14.4L10.9 18" />
          <path className="la-sticky-note-off-playful__fx-crouch" d="M8.7 10.6a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M9.5 13V15.2M6.4 11.6L9.5 13.3L12.6 11.6M8 18L7.2 16.4L9.5 15.2L11.8 16.4L11 18" />
          <path className="la-sticky-note-off-playful__fx-jump" d="M8.7 6.6a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M9.5 9V12M6.5 7L9.5 9.6L12.5 7M6.8 15L9.5 12L12.2 15" />
        </g>
      </g>
      <path className="la-sticky-note-off-playful__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default StickyNoteOffPlayfulIcon
