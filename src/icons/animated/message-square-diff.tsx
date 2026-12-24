import type { SVGProps } from 'react'

export interface MessageSquareDiffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A suggested change: plus and minus step into the margin and the real diff appears beside them; the minus thumps and swallows its
// old line whole, then the plus writes the new one in.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-square-diff .la-message-square-diff__bubble { transform-box: view-box; transform-origin: 2.4px 21.6px; }
.la-message-square-diff .la-message-square-diff__minus, .la-message-square-diff .la-message-square-diff__plus { transform-box: fill-box; transform-origin: center; }
.la-message-square-diff .la-message-square-diff__fx-old, .la-message-square-diff .la-message-square-diff__fx-new { opacity: 0; }
.la-message-square-diff:hover .la-message-square-diff__bubble, .la-message-square-diff.la-on .la-message-square-diff__bubble { animation: la-message-square-diff-bubble 1.2s both; }
.la-message-square-diff:hover .la-message-square-diff__shift-a, .la-message-square-diff.la-on .la-message-square-diff__shift-a { animation: la-message-square-diff-shift-a 1.2s both; }
.la-message-square-diff:hover .la-message-square-diff__minus, .la-message-square-diff.la-on .la-message-square-diff__minus { animation: la-message-square-diff-minus 1.2s both; }
.la-message-square-diff:hover .la-message-square-diff__plus, .la-message-square-diff.la-on .la-message-square-diff__plus { animation: la-message-square-diff-plus 1.2s both; }
.la-message-square-diff:hover .la-message-square-diff__fx-old, .la-message-square-diff.la-on .la-message-square-diff__fx-old { animation: la-message-square-diff-old 1.2s both; }
.la-message-square-diff:hover .la-message-square-diff__fx-new, .la-message-square-diff.la-on .la-message-square-diff__fx-new { animation: la-message-square-diff-new 1.2s both; }
@keyframes la-message-square-diff-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 100% { transform: none; }
}
@keyframes la-message-square-diff-shift-a {
  0%, 7.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 80% { transform: translateX(-4.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: none; }
}
@keyframes la-message-square-diff-minus {
  0%, 33.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.17% { transform: scale(1.3); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.17%, 100% { transform: none; }
}
@keyframes la-message-square-diff-plus {
  0%, 49.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { transform: scale(1.25); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67%, 100% { transform: none; }
}
@keyframes la-message-square-diff-old {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.67%, 37.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: steps(1, end); }
  48.42%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; }
}
@keyframes la-message-square-diff-new {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: steps(1, end); }
  50.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65%, 75% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: steps(1, end); }
  84.25%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-diff .la-message-square-diff__bubble, .la-message-square-diff .la-message-square-diff__shift-a, .la-message-square-diff .la-message-square-diff__minus, .la-message-square-diff .la-message-square-diff__plus, .la-message-square-diff .la-message-square-diff__fx-old, .la-message-square-diff .la-message-square-diff__fx-new { animation: none !important; } }
`

export function MessageSquareDiffIcon({ size = 24, animate, className, ...props }: MessageSquareDiffIconProps) {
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
      className={`la-message-square-diff${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-square-diff__bubble">
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        <g className="la-message-square-diff__shift-a">
          <path className="la-message-square-diff__minus" d="M10 15h4" />
          <g className="la-message-square-diff__plus">
            <path d="M10 9h4" />
            <path d="M12 7v4" />
          </g>
        </g>
        <path className="la-message-square-diff__fx-old" pathLength={1} d="M12.4 15h5.4" />
        <path className="la-message-square-diff__fx-new" pathLength={1} d="M12.4 9h6" />
      </g>
    </svg>
  )
}

export default MessageSquareDiffIcon
