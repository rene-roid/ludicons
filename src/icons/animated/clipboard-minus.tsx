import { useId, type SVGProps } from 'react'

export interface ClipboardMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Struck out: the minus is drawn back while a word is scribbled on the board; then it slashes right across the
// word, and the word, cut loose by the stroke, drops off the foot of the page. Only the stroke is left.
const css = `
.la-clipboard-minus .la-clipboard-minus__fx-word { opacity: 0; }
.la-clipboard-minus .la-clipboard-minus__fx-drop { opacity: 0; transform-box: view-box; transform-origin: 12px 14px; }
.la-clipboard-minus .la-clipboard-minus__fx-slash { opacity: 0; }
.la-clipboard-minus:hover .la-clipboard-minus__all, .la-clipboard-minus.la-on .la-clipboard-minus__all { animation: la-clipboard-minus-all 1.1s both; }
.la-clipboard-minus:hover .la-clipboard-minus__bar, .la-clipboard-minus.la-on .la-clipboard-minus__bar { animation: la-clipboard-minus-bar 1.1s both; }
.la-clipboard-minus:hover .la-clipboard-minus__fx-slash, .la-clipboard-minus.la-on .la-clipboard-minus__fx-slash { animation: la-clipboard-minus-slash 1.1s both; }
.la-clipboard-minus:hover .la-clipboard-minus__fx-drop, .la-clipboard-minus.la-on .la-clipboard-minus__fx-drop { animation: la-clipboard-minus-drop 1.1s both; }
.la-clipboard-minus:hover .la-clipboard-minus__fx-word, .la-clipboard-minus.la-on .la-clipboard-minus__fx-word { animation: la-clipboard-minus-word 1.1s both; }
@keyframes la-clipboard-minus-all {
  0%, 48% { transform: none; animation-timing-function: ease-out; }
  51%, 56% { transform: translateY(1px); animation-timing-function: ease-out; }
  64%, 100% { transform: none; }
}
@keyframes la-clipboard-minus-bar {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: steps(1, end); }
  11.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  86%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-clipboard-minus-slash {
  0%, 43.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  44% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: linear; }
  50%, 68% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86% { opacity: 1; stroke-dasharray: .667 3; stroke-dashoffset: -.1667; animation-timing-function: steps(1, end); }
  86.1%, 100% { opacity: 0; stroke-dasharray: .667 3; stroke-dashoffset: -.1667; }
}
@keyframes la-clipboard-minus-drop {
  0%, 47% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, .3, .9, .8); }
  74% { opacity: 1; transform: translateY(11.5px) rotate(14deg); animation-timing-function: steps(1, end); }
  74.1%, 100% { opacity: 0; transform: translateY(11.5px) rotate(14deg); }
}
@keyframes la-clipboard-minus-word {
  0%, 11% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  11.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34%, 74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  74.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-minus .la-clipboard-minus__all, .la-clipboard-minus .la-clipboard-minus__bar, .la-clipboard-minus .la-clipboard-minus__fx-slash, .la-clipboard-minus .la-clipboard-minus__fx-drop, .la-clipboard-minus .la-clipboard-minus__fx-word { animation: none !important; } }
`

export function ClipboardMinusIcon({ size = 24, animate, className, ...props }: ClipboardMinusIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-clipboard-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clipboard-minus-page-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="5" y="7" width="14" height="13.5" fill="#fff" stroke="none" />
          <path className="la-clipboard-minus__fx-slash" pathLength={1} d="M7.5 14h9" stroke="#000" strokeWidth={3.8} />
        </mask>
      </defs>
      <g className="la-clipboard-minus__all">
        <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <g mask={`url(#la-clipboard-minus-page-${id})`}>
          <g className="la-clipboard-minus__fx-drop">
            <path className="la-clipboard-minus__fx-word" pathLength={1} d="M7.5 15.5c1-6 2.4-6 3 -1.5s2 4.5 3 0 2.2-4 3 .5" />
          </g>
        </g>
        <path className="la-clipboard-minus__bar" pathLength={1} d="M9 14h6" />
        <path className="la-clipboard-minus__fx-slash" pathLength={1} d="M7.5 14h9" />
      </g>
    </svg>
  )
}

export default ClipboardMinusIcon
