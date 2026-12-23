import type { SVGProps } from 'react'

export interface ClipboardTypeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing: the T draws in its arms and is a text cursor; it jumps to the start of the line, types a word in three
// strokes, blinks, backspaces over it and opens its arms into the T again.
const css = `
.la-clipboard-type .la-clipboard-type__fx-left { opacity: 0; }
.la-clipboard-type .la-clipboard-type__fx-right { opacity: 0; }
.la-clipboard-type .la-clipboard-type__fx-word { opacity: 0; }
.la-clipboard-type:hover .la-clipboard-type__caret, .la-clipboard-type.la-on .la-clipboard-type__caret { animation: la-clipboard-type-caret 1.35s both; }
.la-clipboard-type:hover .la-clipboard-type__blink, .la-clipboard-type.la-on .la-clipboard-type__blink { animation: la-clipboard-type-blink 1.35s both; }
.la-clipboard-type:hover .la-clipboard-type__top, .la-clipboard-type.la-on .la-clipboard-type__top { animation: la-clipboard-type-top 1.35s both; }
.la-clipboard-type:hover .la-clipboard-type__fx-left, .la-clipboard-type.la-on .la-clipboard-type__fx-left { animation: la-clipboard-type-left 1.35s both; }
.la-clipboard-type:hover .la-clipboard-type__fx-right, .la-clipboard-type.la-on .la-clipboard-type__fx-right { animation: la-clipboard-type-right 1.35s both; }
.la-clipboard-type:hover .la-clipboard-type__fx-word, .la-clipboard-type.la-on .la-clipboard-type__fx-word { animation: la-clipboard-type-word 1.35s both; }
@keyframes la-clipboard-type-caret {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19%, 24% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 32% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  36%, 40% { transform: translateX(1.5px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  44%, 62% { transform: translateX(4px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-clipboard-type-blink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  50% { opacity: 0; animation-timing-function: steps(1, end); }
  56%, 100% { opacity: 1; }
}
@keyframes la-clipboard-type-top {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1% { opacity: 0; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 1; }
}
@keyframes la-clipboard-type-left {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  .1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  11%, 80% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.75; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  95% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-clipboard-type-right {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  .1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  11%, 80% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.75; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  95% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-clipboard-type-word {
  0%, 24% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  24.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 32% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  36%, 40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.5; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  44%, 62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  74.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-type .la-clipboard-type__caret, .la-clipboard-type .la-clipboard-type__blink, .la-clipboard-type .la-clipboard-type__top, .la-clipboard-type .la-clipboard-type__fx-left, .la-clipboard-type .la-clipboard-type__fx-right, .la-clipboard-type .la-clipboard-type__fx-word { animation: none !important; } }
`

export function ClipboardTypeIcon({ size = 24, animate, className, ...props }: ClipboardTypeIconProps) {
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
      className={`la-clipboard-type${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path className="la-clipboard-type__fx-word" pathLength={1} d="M8 14h5" />
      <g className="la-clipboard-type__caret">
        <g className="la-clipboard-type__blink">
          <path className="la-clipboard-type__top" d="M9 12v-1h6v1" />
          <path className="la-clipboard-type__fx-left" pathLength={1} d="M12 11h-3v1" />
          <path className="la-clipboard-type__fx-right" pathLength={1} d="M12 11h3v1" />
          <path d="M11 17h2" />
          <path d="M12 11v6" />
        </g>
      </g>
    </svg>
  )
}

export default ClipboardTypeIcon
