import type { SVGProps } from 'react'

export interface FileCodeCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Compiled, as in file-code: the two angle brackets draw apart, then close together into one piece, a solid diamond;
// it holds a beat, then opens back into code.
const css = `
.la-file-code-corner__fx-core { opacity: 0; }
.la-file-code-corner:hover .la-file-code-corner__left, .la-file-code-corner.la-on .la-file-code-corner__left { animation: la-file-code-corner-left 1s both; }
.la-file-code-corner:hover .la-file-code-corner__right, .la-file-code-corner.la-on .la-file-code-corner__right { animation: la-file-code-corner-right 1s both; }
.la-file-code-corner:hover .la-file-code-corner__fx-core, .la-file-code-corner.la-on .la-file-code-corner__fx-core { animation: la-file-code-corner-core 1s both; }
@keyframes la-file-code-corner-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 22% { transform: translateX(-0.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34%, 62% { transform: translateX(2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-file-code-corner-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 22% { transform: translateX(0.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34%, 62% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-file-code-corner-core {
  0%, 33.5% { opacity: 0; }
  33.6%, 63% { opacity: 1; }
  63.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-file-code-corner .la-file-code-corner__left, .la-file-code-corner .la-file-code-corner__right, .la-file-code-corner .la-file-code-corner__fx-core { animation: none !important; } }
`

export function FileCodeCornerIcon({ size = 24, animate, className, ...props }: FileCodeCornerIconProps) {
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
      className={`la-file-code-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-code-corner__fx-core" d="M7 16 4 19l3 3 3-3z" fill="currentColor" />
      <path className="la-file-code-corner__left" d="m5 16-3 3 3 3" />
      <path className="la-file-code-corner__right" d="m9 22 3-3-3-3" />
    </svg>
  )
}

export default FileCodeCornerIcon
