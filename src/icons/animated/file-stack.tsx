import { useId, type SVGProps } from 'react'

export interface FileStackIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Gathered up and dealt out again: the front page turns solid and is slid down over the second and then the third, until the whole
// stack is one page; then it is dealt back out, and leaves a page behind at every step.
// A mask riding with the solid page keeps a clear edge round it, as wide as the gaps in the icon.
const css = `
.la-file-stack__fx-card, .la-file-stack__fx-mid, .la-file-stack__fx-back { opacity: 0; }
.la-file-stack:hover .la-file-stack__front, .la-file-stack.la-on .la-file-stack__front { animation: la-file-stack-front 1.2s both; }
.la-file-stack:hover .la-file-stack__mid, .la-file-stack.la-on .la-file-stack__mid { animation: la-file-stack-mid 1.2s both; }
.la-file-stack:hover .la-file-stack__back, .la-file-stack.la-on .la-file-stack__back { animation: la-file-stack-back 1.2s both; }
.la-file-stack:hover .la-file-stack__fx-card, .la-file-stack.la-on .la-file-stack__fx-card { animation: la-file-stack-move 1.2s both, la-file-stack-show 1.2s both; }
.la-file-stack:hover .la-file-stack__fx-mid, .la-file-stack.la-on .la-file-stack__fx-mid { animation: la-file-stack-whole-mid 1.2s both; }
.la-file-stack:hover .la-file-stack__fx-back, .la-file-stack.la-on .la-file-stack__fx-back { animation: la-file-stack-whole-back 1.2s both; }
@keyframes la-file-stack-move {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  18%, 21% { transform: translate(-5px, 5px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  33%, 48% { transform: translate(-10px, 10px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  60%, 63% { transform: translate(-5px, 5px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  75%, 100% { transform: none; }
}
@keyframes la-file-stack-show {
  0%, 3% { opacity: 0; }
  3.1%, 84% { opacity: 1; }
  84.1%, 100% { opacity: 0; }
}
@keyframes la-file-stack-front {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.1% { opacity: 0; animation-timing-function: steps(1, end); }
  74.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-stack-mid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.1% { opacity: 0; animation-timing-function: steps(1, end); }
  74.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-stack-back {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  18% { opacity: 0; animation-timing-function: steps(1, end); }
  63% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-stack-whole-mid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; animation-timing-function: steps(1, end); }
  21% { opacity: 0; animation-timing-function: steps(1, end); }
  60% { opacity: 1; animation-timing-function: steps(1, end); }
  75% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-stack-whole-back {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18% { opacity: 1; animation-timing-function: steps(1, end); }
  33% { opacity: 0; animation-timing-function: steps(1, end); }
  48% { opacity: 1; animation-timing-function: steps(1, end); }
  63% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-file-stack .la-file-stack__front, .la-file-stack .la-file-stack__mid, .la-file-stack .la-file-stack__back, .la-file-stack .la-file-stack__fx-card, .la-file-stack .la-file-stack__fx-mid, .la-file-stack .la-file-stack__fx-back { animation: none !important; } }
`

export function FileStackIcon({ size = 24, animate, className, ...props }: FileStackIconProps) {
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
      className={`la-file-stack${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-stack-clear-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-file-stack__fx-card" d="M21 6a2 2 0 0 0-.586-1.414l-2-2A2 2 0 0 0 17 2h-3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1z" fill="#000" stroke="#000" strokeWidth={6} />
        </mask>
      </defs>
      <path className="la-file-stack__back" d="M11 21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1" />
      <path className="la-file-stack__mid" d="M16 16a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1" />
      <path className="la-file-stack__front" d="M21 6a2 2 0 0 0-.586-1.414l-2-2A2 2 0 0 0 17 2h-3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1z" />
      <g mask={`url(#la-file-stack-clear-${id})`}>
        <path className="la-file-stack__fx-back" d="M11 16a2 2 0 0 0-.586-1.414l-2-2a2 2 0 0 0-1.414-.586h-3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1z" />
        <path className="la-file-stack__fx-mid" d="M16 11a2 2 0 0 0-.586-1.414l-2-2a2 2 0 0 0-1.414-.586h-3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1z" />
      </g>
      <path className="la-file-stack__fx-card" d="M21 6a2 2 0 0 0-.586-1.414l-2-2A2 2 0 0 0 17 2h-3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1z" fill="currentColor" />
    </svg>
  )
}

export default FileStackIcon
