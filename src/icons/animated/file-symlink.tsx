import { useId, type SVGProps } from 'react'

export interface FileSymlinkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A shortcut: the arrow draws back and a solid little file pops up at its point, the one it stands for; the arrow taps it, and it
// opens, growing until it fills the whole page with the arrow white on it; then it opens up from the middle until only the outline is left.
// Fold and arrow swap from ink to paper at the edge of the growing file: two masks share it.
const css = `
.la-file-symlink .la-file-symlink__hole { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-file-symlink__fx-open-file { transform-box: view-box; transform-origin: 15.3px 14.7px; }
.la-file-symlink__fx-page, .la-file-symlink__fx-shaft, .la-file-symlink__fx-open { opacity: 0; }
.la-file-symlink:hover .la-file-symlink__page, .la-file-symlink.la-on .la-file-symlink__page { animation: la-file-symlink-page-gone 1.2s both; }
.la-file-symlink:hover .la-file-symlink__head, .la-file-symlink.la-on .la-file-symlink__head { animation: la-file-symlink-draw 1.2s both; }
.la-file-symlink:hover .la-file-symlink__fx-page, .la-file-symlink.la-on .la-file-symlink__fx-page { animation: la-file-symlink-page-show 1.2s both; }
.la-file-symlink:hover .la-file-symlink__fx-shaft, .la-file-symlink.la-on .la-file-symlink__fx-shaft { animation: la-file-symlink-shaft 1.2s both, la-file-symlink-page-show 1.2s both; }
.la-file-symlink:hover .la-file-symlink__fx-open, .la-file-symlink.la-on .la-file-symlink__fx-open { animation: la-file-symlink-show 1.2s both; }
.la-file-symlink:hover .la-file-symlink__fx-open-file, .la-file-symlink.la-on .la-file-symlink__fx-open-file { animation: la-file-symlink-open 1.2s both; }
.la-file-symlink:hover .la-file-symlink__hole, .la-file-symlink.la-on .la-file-symlink__hole { animation: la-file-symlink-hole 1.2s both; }
@keyframes la-file-symlink-hole {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 99.9% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-file-symlink-page-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2% { opacity: 0; animation-timing-function: steps(1, end); }
  95% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-symlink-page-show {
  0%, 1.9% { opacity: 0; }
  2%, 95% { opacity: 1; }
  95.1%, 100% { opacity: 0; }
}
@keyframes la-file-symlink-draw {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13%, 30% { transform: translateX(-4.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-file-symlink-shaft {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  13%, 30% { stroke-dasharray: .42 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37% { stroke-dasharray: .62 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  60%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-file-symlink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.1% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@keyframes la-file-symlink-open {
  0%, 12% { transform: scale(.14); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23%, 36% { transform: scale(.38); animation-timing-function: steps(1, end); }
  36.1% { transform: translateX(.7px) scale(.36); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  58%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-symlink .la-file-symlink__page, .la-file-symlink .la-file-symlink__head, .la-file-symlink .la-file-symlink__fx-page, .la-file-symlink .la-file-symlink__fx-shaft, .la-file-symlink .la-file-symlink__fx-open, .la-file-symlink .la-file-symlink__fx-open-file, .la-file-symlink .la-file-symlink__hole { animation: none !important; } }
`

export function FileSymlinkIcon({ size = 24, animate, className, ...props }: FileSymlinkIconProps) {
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
      className={`la-file-symlink${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-symlink-ink-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path d="M14 2v5a1 1 0 0 0 1 1h5" />
            <path className="la-file-symlink__fx-shaft" pathLength={1} d="M6 15h7" />
            <path className="la-file-symlink__head" d="m10 18 3-3-3-3" />
            <path className="la-file-symlink__hole" d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" fill="#000" />
          </g>
        </mask>
        <mask id={`la-file-symlink-line-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-file-symlink__fx-open">
            <path className="la-file-symlink__fx-open-file" d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" fill="#000" stroke="#000" />
          </g>
          <path className="la-file-symlink__hole" d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" fill="#fff" stroke="#fff" />
        </mask>
      </defs>
      <path className="la-file-symlink__page" d="M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7" />
      <path className="la-file-symlink__fx-page" d="M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2" />
      <g mask={`url(#la-file-symlink-ink-${id})`}>
        <g className="la-file-symlink__fx-open">
          <path className="la-file-symlink__fx-open-file" d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" fill="currentColor" stroke="currentColor" />
        </g>
      </g>
      <g mask={`url(#la-file-symlink-line-${id})`}>
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path className="la-file-symlink__fx-shaft" pathLength={1} d="M6 15h7" />
        <path className="la-file-symlink__head" d="m10 18 3-3-3-3" />
      </g>
    </svg>
  )
}

export default FileSymlinkIcon
