import type { SVGProps } from 'react'

export interface TextCursorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Selecting text: the I-beam glides to the left, then drags across to the right with a solid selection growing behind
// it; the selection is dropped in one step and the I-beam glides back to the middle. The selection is one bar that
// grows from its left edge on the same keyframes as the beam.
const css = `
.la-text-cursor .la-text-cursor__fx-selection { transform-box: view-box; transform-origin: 2px 12px; opacity: 0; }
.la-text-cursor:hover .la-text-cursor__beam, .la-text-cursor.la-on .la-text-cursor__beam { animation: la-text-cursor-drag 1.2s both; }
.la-text-cursor:hover .la-text-cursor__fx-selection, .la-text-cursor.la-on .la-text-cursor__fx-selection { animation: la-text-cursor-select 1.2s both, la-text-cursor-shown 1.2s steps(1, end) both; }
@keyframes la-text-cursor-drag {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  22%, 26% { transform: translateX(-5.5px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  60%, 72% { transform: translateX(5.5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-text-cursor-select {
  0%, 26% { transform: scaleX(0.1); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  60%, 100% { transform: scaleX(1); }
}
@keyframes la-text-cursor-shown {
  0% { opacity: 0; }
  30% { opacity: 1; }
  73%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-text-cursor .la-text-cursor__beam, .la-text-cursor .la-text-cursor__fx-selection { animation: none !important; } }
`

export function TextCursorIcon({ size = 24, animate, className, ...props }: TextCursorIconProps) {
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
      className={`la-text-cursor${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-text-cursor__fx-selection" x="2" y="7" width="13" height="10" fill="currentColor" stroke="none" />
      <g className="la-text-cursor__beam">
        <path d="M17 22h-1a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4h1" />
        <path d="M7 22h1a4 4 0 0 0 4-4" />
        <path d="M7 2h1a4 4 0 0 1 4 4" />
      </g>
    </svg>
  )
}

export default TextCursorIcon
