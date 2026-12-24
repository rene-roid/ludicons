import type { SVGProps } from 'react'

export interface FolderBoxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A package is put in the folder: the box is lifted with its seams drawn in, and as it is set down with a thud the seams
// shoot out from its front corner to the edges: closed and packed. The top seam is one line, so it parts from its middle.
const css = `
.la-folder-box__fx-seam-l, .la-folder-box__fx-seam-r { opacity: 0; }
.la-folder-box:hover .la-folder-box__box, .la-folder-box.la-on .la-folder-box__box { animation: la-folder-box-box .68s both; }
.la-folder-box:hover .la-folder-box__folder, .la-folder-box.la-on .la-folder-box__folder { animation: la-folder-box-folder .68s both; }
.la-folder-box:hover .la-folder-box__top, .la-folder-box.la-on .la-folder-box__top { animation: la-folder-box-top .68s steps(1, end) both; }
.la-folder-box:hover .la-folder-box__fx-seam-l, .la-folder-box.la-on .la-folder-box__fx-seam-l, .la-folder-box:hover .la-folder-box__fx-seam-r, .la-folder-box.la-on .la-folder-box__fx-seam-r, .la-folder-box:hover .la-folder-box__front, .la-folder-box.la-on .la-folder-box__front { animation: la-folder-box-seam-l .68s both; }
@keyframes la-folder-box-box {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.47%, 33.82% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.53% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.59%, 100% { transform: none; }
}
@keyframes la-folder-box-folder {
  0%, 48.53% { transform: none; animation-timing-function: steps(1, end); }
  48.68% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.53%, 100% { transform: none; }
}
@keyframes la-folder-box-top {
  0% { opacity: 0; }
  86.91%, 100% { opacity: 1; }
}
@keyframes la-folder-box-seam-l {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.06% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  22.21%, 48.53% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  48.68% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  86.76%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-box .la-folder-box__box, .la-folder-box .la-folder-box__folder, .la-folder-box .la-folder-box__top, .la-folder-box .la-folder-box__fx-seam-l, .la-folder-box .la-folder-box__fx-seam-r, .la-folder-box .la-folder-box__front { animation: none !important; } }
`

export function FolderBoxIcon({ size = 24, animate, className, ...props }: FolderBoxIconProps) {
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
      className={`la-folder-box${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-folder-box__folder" d="M8.25 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.95" />
      <g className="la-folder-box__box">
        <path d="M12.995 13.014a2 2 0 0 0-.995 1.73v3.516a2 2 0 0 0 .996 1.73l3 1.74a2 2 0 0 0 2.008 0l3-1.74A2 2 0 0 0 22 18.26v-3.517a2 2 0 0 0-.995-1.73l-3-1.742a2 2 0 0 0-1.892-.064z" />
        <path className="la-folder-box__top" d="M12.264 13.752 17 16.5l4.737-2.748" />
        <path className="la-folder-box__fx-seam-l" pathLength={1} d="M17 16.5l-4.736-2.748" />
        <path className="la-folder-box__fx-seam-r" pathLength={1} d="M17 16.5l4.737-2.748" />
        <path className="la-folder-box__front" pathLength={1} d="M17 16.5V22" />
      </g>
    </svg>
  )
}

export default FolderBoxIcon
