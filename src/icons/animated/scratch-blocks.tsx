import type { SVGProps } from 'react'

export interface ScratchBlocksIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Your first program: the lower block is pulled off, dragged back and clicked onto the event block; then the script runs, each block
// lighting up in turn from the top down.
const css = `
.la-scratch-blocks { overflow: visible; }
.la-scratch-blocks .la-scratch-blocks__fx-hat, .la-scratch-blocks .la-scratch-blocks__fx-low, .la-scratch-blocks .la-scratch-blocks__fx-run-1, .la-scratch-blocks .la-scratch-blocks__fx-run-2 { opacity: 0; }
.la-scratch-blocks .la-scratch-blocks__fx-low { transform-box: view-box; transform-origin: 12px 16px; }
.la-scratch-blocks:hover .la-scratch-blocks__code, .la-scratch-blocks.la-on .la-scratch-blocks__code { animation: la-scratch-blocks-code 1.3s steps(1, end) both; }
.la-scratch-blocks:hover .la-scratch-blocks__fx-hat, .la-scratch-blocks.la-on .la-scratch-blocks__fx-hat { animation: la-scratch-blocks-on 1.3s steps(1, end) both, la-scratch-blocks-jolt 1.3s both; }
.la-scratch-blocks:hover .la-scratch-blocks__fx-low, .la-scratch-blocks.la-on .la-scratch-blocks__fx-low { animation: la-scratch-blocks-on 1.3s steps(1, end) both, la-scratch-blocks-drag 1.3s both; }
.la-scratch-blocks:hover .la-scratch-blocks__fx-run-1, .la-scratch-blocks.la-on .la-scratch-blocks__fx-run-1 { animation: la-scratch-blocks-run-1 1.3s steps(1, end) both; }
.la-scratch-blocks:hover .la-scratch-blocks__fx-run-2, .la-scratch-blocks.la-on .la-scratch-blocks__fx-run-2 { animation: la-scratch-blocks-run-2 1.3s steps(1, end) both; }
@keyframes la-scratch-blocks-code {
  0% { opacity: 1; }
  1.54% { opacity: 0; }
  93.85%, 100% { opacity: 1; }
}
@keyframes la-scratch-blocks-on {
  0% { opacity: 0; }
  1.54% { opacity: 1; }
  93.85%, 100% { opacity: 0; }
}
@keyframes la-scratch-blocks-jolt {
  0%, 38.46% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.54% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  52.31% { transform: none; }
  100% { transform: none; }
}
@keyframes la-scratch-blocks-drag {
  0%, 1.54% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.69% { transform: translate(4px, 5.5px) rotate(9deg); animation-timing-function: ease-in-out; }
  25.38% { transform: translate(3.4px, 5.5px) rotate(7deg); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  38.46% { transform: none; }
  100% { transform: none; }
}
@keyframes la-scratch-blocks-run-1 {
  0% { opacity: 0; }
  49.23% { opacity: 1; }
  66.15%, 100% { opacity: 0; }
}
@keyframes la-scratch-blocks-run-2 {
  0% { opacity: 0; }
  66.15% { opacity: 1; }
  83.08%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-scratch-blocks .la-scratch-blocks__code, .la-scratch-blocks .la-scratch-blocks__fx-hat, .la-scratch-blocks .la-scratch-blocks__fx-low, .la-scratch-blocks .la-scratch-blocks__fx-run-1, .la-scratch-blocks .la-scratch-blocks__fx-run-2 { animation: none !important; } }
`

export function ScratchBlocksIcon({ size = 24, animate, className, ...props }: ScratchBlocksIconProps) {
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
      className={`la-scratch-blocks${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-scratch-blocks__code">
        <path d="M19 5a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-5.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 20H5a2 2 0 0 1-2-2V5.286c0-.394.11-.785.36-1.09a6 6 0 0 1 9.168-.133C12.996 4.6 13.637 5 14.35 5z" />
        <path d="M21 12h-7.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 12H3" />
      </g>
      <g className="la-scratch-blocks__fx-hat">
        <path className="la-scratch-blocks__fx-hat-line" d="M21 12h-7.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 12H3V5.286c0-.394.11-.785.36-1.09a6 6 0 0 1 9.168-.133C12.996 4.6 13.637 5 14.35 5H19a2 2 0 0 1 2 2z" />
        <path className="la-scratch-blocks__fx-run-1" fill="currentColor" d="M21 12h-7.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 12H3V5.286c0-.394.11-.785.36-1.09a6 6 0 0 1 9.168-.133C12.996 4.6 13.637 5 14.35 5H19a2 2 0 0 1 2 2z" />
      </g>
      <g className="la-scratch-blocks__fx-low">
        <path className="la-scratch-blocks__fx-low-line" d="M21 12h-7.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 12H3v6a2 2 0 0 0 2 2h.586a1 1 0 0 1 .707.293l1.414 1.414A1 1 0 0 0 8.414 22h2.172a1 1 0 0 0 .707-.293l1.414-1.414A1 1 0 0 1 13.414 20H19a2 2 0 0 0 2-2z" />
        <path className="la-scratch-blocks__fx-run-2" fill="currentColor" d="M21 12h-7.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 12H3v6a2 2 0 0 0 2 2h.586a1 1 0 0 1 .707.293l1.414 1.414A1 1 0 0 0 8.414 22h2.172a1 1 0 0 0 .707-.293l1.414-1.414A1 1 0 0 1 13.414 20H19a2 2 0 0 0 2-2z" />
      </g>
    </svg>
  )
}

export default ScratchBlocksIcon
