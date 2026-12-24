import type { SVGProps } from 'react'

export interface FolderSymlinkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A link to the real one: the arrow draws back along its bend, shoots forward again and hits its target, a small
// solid folder that lights up at its tip; then the target goes out.
const css = `
.la-folder-symlink__fx-target { transform-box: view-box; transform-origin: 14px 13px; }
.la-folder-symlink__fx-shaft, .la-folder-symlink__fx-target { opacity: 0; }
.la-folder-symlink:hover .la-folder-symlink__outline, .la-folder-symlink.la-on .la-folder-symlink__outline { animation: la-folder-symlink-outline .95s both; }
.la-folder-symlink:hover .la-folder-symlink__all, .la-folder-symlink.la-on .la-folder-symlink__all { animation: la-folder-symlink-all .95s both; }
.la-folder-symlink:hover .la-folder-symlink__head, .la-folder-symlink.la-on .la-folder-symlink__head { animation: la-folder-symlink-head .95s both; }
.la-folder-symlink:hover .la-folder-symlink__fx-shaft, .la-folder-symlink.la-on .la-folder-symlink__fx-shaft { animation: la-folder-symlink-fx-shaft-show .95s steps(1, end) both; }
.la-folder-symlink:hover .la-folder-symlink__fx-target, .la-folder-symlink.la-on .la-folder-symlink__fx-target { animation: la-folder-symlink-fx-target .95s both, la-folder-symlink-fx-target-show .95s steps(1, end) both; }
@keyframes la-folder-symlink-outline {
  0% { stroke-dasharray: 74 90; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  21.053%, 26.316% { stroke-dasharray: 69.3 90; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.895%, 100% { stroke-dasharray: 74 90; }
}
@keyframes la-folder-symlink-all {
  0%, 36.316% { transform: none; animation-timing-function: steps(1, end); }
  37.895%, 42.105% { transform: translateX(1px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  63.158%, 100% { transform: none; }
}
@keyframes la-folder-symlink-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  21.053%, 26.316% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.895% { transform: translateX(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.947%, 100% { transform: none; }
}
@keyframes la-folder-symlink-fx-shaft-show {
  0% { opacity: 0; }
  26.316% { opacity: 1; }
  58.947%, 100% { opacity: 0; }
}
@keyframes la-folder-symlink-fx-target {
  0%, 36.316% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.368%, 77.895% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.526%, 100% { transform: scale(.2); }
}
@keyframes la-folder-symlink-fx-target-show {
  0% { opacity: 0; }
  36.316% { opacity: 1; }
  90.526%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-symlink .la-folder-symlink__outline, .la-folder-symlink .la-folder-symlink__all, .la-folder-symlink .la-folder-symlink__head, .la-folder-symlink .la-folder-symlink__fx-shaft, .la-folder-symlink .la-folder-symlink__fx-target { animation: none !important; } }
`

export function FolderSymlinkIcon({ size = 24, animate, className, ...props }: FolderSymlinkIconProps) {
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
      className={`la-folder-symlink${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-folder-symlink__all">
        <path className="la-folder-symlink__outline" d="M2 9.35V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7" />
        <g className="la-folder-symlink__head">
          <path className="la-folder-symlink__fx-shaft" d="M11 13H7" />
          <path d="m8 16 3-3-3-3" />
        </g>
        <path className="la-folder-symlink__fx-target" d="M14.5 10h2l1 1.1h2.1V16h-5.1z" fill="currentColor" strokeWidth="1" />
      </g>
    </svg>
  )
}

export default FolderSymlinkIcon
