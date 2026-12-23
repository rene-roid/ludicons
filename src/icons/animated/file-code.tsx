import type { SVGProps } from 'react'

export interface FileCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Compiled: the two angle brackets draw apart, then slam together into one piece, a solid diamond, so hard that sparks fly off
// it in every direction; it holds a beat, then opens back into code.
const css = `
.la-file-code__fx-core, .la-file-code__fx-ray { opacity: 0; }
.la-file-code:hover .la-file-code__left, .la-file-code.la-on .la-file-code__left { animation: la-file-code-left 1s both; }
.la-file-code:hover .la-file-code__right, .la-file-code.la-on .la-file-code__right { animation: la-file-code-right 1s both; }
.la-file-code:hover .la-file-code__fx-core, .la-file-code.la-on .la-file-code__fx-core { animation: la-file-code-core 1s both; }
.la-file-code:hover .la-file-code__fx-ray, .la-file-code.la-on .la-file-code__fx-ray { animation: la-file-code-ray 1s both; }
@keyframes la-file-code-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 22% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34%, 62% { transform: translateX(2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-file-code-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 22% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34%, 62% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-file-code-core {
  0%, 33.5% { opacity: 0; }
  33.6%, 63% { opacity: 1; }
  63.1%, 100% { opacity: 0; }
}
@keyframes la-file-code-ray {
  0%, 34% { opacity: 0; stroke-dasharray: .01 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  34.1% { opacity: 1; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  58% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.85; animation-timing-function: steps(1, end); }
  58.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -.85; }
}
@media (prefers-reduced-motion: reduce) { .la-file-code .la-file-code__left, .la-file-code .la-file-code__right, .la-file-code .la-file-code__fx-core, .la-file-code .la-file-code__fx-ray { animation: none !important; } }
`

export function FileCodeIcon({ size = 24, animate, className, ...props }: FileCodeIconProps) {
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
      className={`la-file-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-code__fx-core" d="M12 12.5 10 15l2 2.5 2-2.5z" fill="currentColor" />
      <path className="la-file-code__left" d="M10 12.5 8 15l2 2.5" />
      <path className="la-file-code__right" d="m14 12.5 2 2.5-2 2.5" />
      <path className="la-file-code__fx-ray" pathLength={1} d="M8.4 11.98L6.94 10.76" />
      <path className="la-file-code__fx-ray" pathLength={1} d="M15.6 11.98L17.06 10.76" />
      <path className="la-file-code__fx-ray" pathLength={1} d="M15.6 18.02L17.06 19.24" />
      <path className="la-file-code__fx-ray" pathLength={1} d="M8.4 18.02L6.94 19.24" />
    </svg>
  )
}

export default FileCodeIcon
