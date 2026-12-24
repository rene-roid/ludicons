import type { SVGProps } from 'react'

export interface FileTypeCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Trying on typefaces, as in file-type: the T is struck again in a fat slab serif, then in a flourish of handwriting, then as a hollow outline,
// and is itself again.
const css = `
.la-file-type-corner__tee { transform-box: view-box; transform-origin: 7px 18px; }
.la-file-type-corner__fx-slab, .la-file-type-corner__fx-hand, .la-file-type-corner__fx-line { transform-box: view-box; transform-origin: 12px 15px; }
.la-file-type-corner__fx-slab, .la-file-type-corner__fx-hand, .la-file-type-corner__fx-line { opacity: 0; }
.la-file-type-corner:hover .la-file-type-corner__tee, .la-file-type-corner.la-on .la-file-type-corner__tee { animation: la-file-type-corner-plain 1.15s both; }
.la-file-type-corner:hover .la-file-type-corner__fx-slab, .la-file-type-corner.la-on .la-file-type-corner__fx-slab { animation: la-file-type-corner-slab 1.15s both; }
.la-file-type-corner:hover .la-file-type-corner__fx-hand, .la-file-type-corner.la-on .la-file-type-corner__fx-hand { animation: la-file-type-corner-hand 1.15s both; }
.la-file-type-corner:hover .la-file-type-corner__fx-line, .la-file-type-corner.la-on .la-file-type-corner__fx-line { animation: la-file-type-corner-line 1.15s both; }
@keyframes la-file-type-corner-slab {
  0% { opacity: 0; transform: scale(.86); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: scale(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19%, 32.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  33%, 100% { opacity: 0; transform: none; }
}
@keyframes la-file-type-corner-hand {
  0% { opacity: 0; transform: scale(.86); animation-timing-function: steps(1, end); }
  33% { opacity: 1; transform: scale(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 55.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  56%, 100% { opacity: 0; transform: none; }
}
@keyframes la-file-type-corner-line {
  0% { opacity: 0; transform: scale(.86); animation-timing-function: steps(1, end); }
  56% { opacity: 1; transform: scale(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65%, 78.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  79%, 100% { opacity: 0; transform: none; }
}
@keyframes la-file-type-corner-plain {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  9.9% { opacity: 1; transform: scale(.86); animation-timing-function: steps(1, end); }
  10%, 78.9% { opacity: 0; transform: scale(.86); animation-timing-function: steps(1, end); }
  79% { opacity: 1; transform: scale(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-type-corner .la-file-type-corner__tee, .la-file-type-corner .la-file-type-corner__fx-slab, .la-file-type-corner .la-file-type-corner__fx-hand, .la-file-type-corner .la-file-type-corner__fx-line { animation: none !important; } }
`

export function FileTypeCornerIcon({ size = 24, animate, className, ...props }: FileTypeCornerIconProps) {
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
      className={`la-file-type-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 22h6a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v6" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g className="la-file-type-corner__tee">
        <path d="M3 16v-1.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 .5.5V16" />
        <path d="M6 22h2" />
        <path d="M7 14v8" />
      </g>
      <g transform="translate(-5 3)">
        <path className="la-file-type-corner__fx-slab" d="M6.4 9.9h11.2v4.3h-2.1v-1.5h-1.7v5.3h1.1v2.4H9.1V18h1.1v-5.3H8.5v1.5H6.4z" fill="currentColor" stroke="none" />
        <path className="la-file-type-corner__fx-hand" strokeWidth={2.2} d="M6.9 13.2c.4-2.2 2-2.9 4.4-2.3s4.4.9 6-.9M13.4 11.4c-.5 3.4-1.4 8-3.8 8-1.3 0-1.9-.8-1.7-1.9" />
        <path className="la-file-type-corner__fx-line" strokeWidth={1.7} d="M7.2 10.6h9.6v3.6h-2.9v5.4h-3.8v-5.4H7.2z" />
      </g>
    </svg>
  )
}

export default FileTypeCornerIcon
