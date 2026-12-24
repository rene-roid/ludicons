import { type SVGProps, useId } from 'react'

export interface FolderSymlinkPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A symlink is a wormhole: a black hole opens in the folder, the arrow is drawn back and dives head first into it, line and all, and
// the hole swallows the lot and swells until the whole folder is solid: now you are in the real one, and the arrow comes out on the
// other side, white on black. Then the folder empties through the hole again.
// The shaft is part of the folder's outline, so a stand-in outline and a shaft of its own take over while it travels.
const css = `
.la-folder-symlink-playful .la-folder-symlink-playful__fx-shell, .la-folder-symlink-playful .la-folder-symlink-playful__fx-shaft, .la-folder-symlink-playful .la-folder-symlink-playful__fx-new { opacity: 0; }
.la-folder-symlink-playful .la-folder-symlink-playful__fx-hole { transform-box: view-box; transform-origin: 17px 13px; transform: scale(0); }
.la-folder-symlink-playful:hover .la-folder-symlink-playful__line, .la-folder-symlink-playful.la-on .la-folder-symlink-playful__line { animation: la-folder-symlink-playful-line 1.3s both; }
.la-folder-symlink-playful:hover .la-folder-symlink-playful__head, .la-folder-symlink-playful.la-on .la-folder-symlink-playful__head { animation: la-folder-symlink-playful-head 1.3s both; }
.la-folder-symlink-playful:hover .la-folder-symlink-playful__fx-shell, .la-folder-symlink-playful.la-on .la-folder-symlink-playful__fx-shell { animation: la-folder-symlink-playful-shell 1.3s both; }
.la-folder-symlink-playful:hover .la-folder-symlink-playful__fx-shaft, .la-folder-symlink-playful.la-on .la-folder-symlink-playful__fx-shaft { animation: la-folder-symlink-playful-shaft 1.3s both; }
.la-folder-symlink-playful:hover .la-folder-symlink-playful__fx-hole, .la-folder-symlink-playful.la-on .la-folder-symlink-playful__fx-hole { animation: la-folder-symlink-playful-hole 1.3s both; }
.la-folder-symlink-playful:hover .la-folder-symlink-playful__fx-new, .la-folder-symlink-playful.la-on .la-folder-symlink-playful__fx-new { animation: la-folder-symlink-playful-new 1.3s both; }
@keyframes la-folder-symlink-playful-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8.46% { opacity: 0; animation-timing-function: steps(1, end); }
  75.38%, 100% { opacity: 1; }
}
@keyframes la-folder-symlink-playful-head {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.38% { opacity: 1; transform: translateX(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.23% { opacity: 1; transform: translateX(9px); animation-timing-function: steps(1, end); }
  29.31% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  75.38%, 100% { opacity: 1; transform: none; }
}
@keyframes la-folder-symlink-playful-shell {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.46% { opacity: 1; animation-timing-function: steps(1, end); }
  75.38%, 100% { opacity: 0; }
}
@keyframes la-folder-symlink-playful-shaft {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  8.46% { opacity: 1; transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.38% { opacity: 1; transform: translateX(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.23% { opacity: 1; transform: translateX(9px); animation-timing-function: linear; }
  36.15% { opacity: 1; transform: translateX(17px); animation-timing-function: steps(1, end); }
  36.23%, 100% { opacity: 0; transform: none; }
}
@keyframes la-folder-symlink-playful-hole {
  0%, 4.62% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.15%, 33.08% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.46% { transform: scale(.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 75.38% { transform: scale(7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: scale(0); }
}
@keyframes la-folder-symlink-playful-new {
  0% { opacity: 0; transform: translateX(-13px); animation-timing-function: steps(1, end); }
  46.15% { opacity: 1; transform: translateX(-13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.08%, 90.77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.85%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-symlink-playful .la-folder-symlink-playful__line, .la-folder-symlink-playful .la-folder-symlink-playful__head, .la-folder-symlink-playful .la-folder-symlink-playful__fx-shell, .la-folder-symlink-playful .la-folder-symlink-playful__fx-shaft, .la-folder-symlink-playful .la-folder-symlink-playful__fx-hole, .la-folder-symlink-playful .la-folder-symlink-playful__fx-new { animation: none !important; } }
`

export function FolderSymlinkPlayfulIcon({ size = 24, animate, className, ...props }: FolderSymlinkPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const folderId = `la-folder-symlink-playful-folder-${uid}`
  const innerId = `la-folder-symlink-playful-inner-${uid}`
  const mouthId = `la-folder-symlink-playful-mouth-${uid}`
  const dryId = `la-folder-symlink-playful-dry-${uid}`
  const arrowId = `la-folder-symlink-playful-arrow-${uid}`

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
      className={`la-folder-symlink-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={folderId}>
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z" />
        </clipPath>
        <clipPath id={innerId}>
          <path d="M3 8h10v10H3z" />
        </clipPath>
        <clipPath id={mouthId}>
          <path d="M3 8h14.4v10H3z" />
        </clipPath>
        <mask id={dryId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g clipPath={`url(#${innerId})`}>
            <ellipse className="la-folder-symlink-playful__fx-hole" cx="17" cy="13" rx="2.6" ry="4.4" fill="black" stroke="none" />
          </g>
        </mask>
        <mask id={arrowId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-folder-symlink-playful__fx-new" stroke="black" d="M4 13h7M8 16l3-3-3-3" />
        </mask>
      </defs>
      <g mask={`url(#${dryId})`}>
        <path className="la-folder-symlink-playful__line" d="M2 9.35V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7" />
        <g clipPath={`url(#${mouthId})`}>
          <path className="la-folder-symlink-playful__head" d="m8 16 3-3-3-3" />
          <path className="la-folder-symlink-playful__fx-shaft" d="M4 13h7" />
        </g>
      </g>
      <path className="la-folder-symlink-playful__fx-shell" d="M4 13a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.67-.9l-.81-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v4.35" />
      <g clipPath={`url(#${folderId})`}>
        <g mask={`url(#${arrowId})`}>
          <ellipse className="la-folder-symlink-playful__fx-hole" cx="17" cy="13" rx="2.6" ry="4.4" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default FolderSymlinkPlayfulIcon
