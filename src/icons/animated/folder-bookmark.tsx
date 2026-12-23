import { useId, type SVGProps } from 'react'

export interface FolderBookmarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saved: the ribbon is reeled up into the top edge and shoots back down longer and solid, with a jolt, then the ink drains up and it slides home.
const css = `
.la-folder-bookmark__fx-ribbon, .la-folder-bookmark__fx-ink { opacity: 0; }
.la-folder-bookmark:hover .la-folder-bookmark__ribbon, .la-folder-bookmark.la-on .la-folder-bookmark__ribbon { animation: la-folder-bookmark-swap 1s steps(1, end) both; }
.la-folder-bookmark:hover .la-folder-bookmark__fx-ribbon, .la-folder-bookmark.la-on .la-folder-bookmark__fx-ribbon { animation: la-folder-bookmark-show 1s steps(1, end) both; }
.la-folder-bookmark:hover .la-folder-bookmark__move, .la-folder-bookmark.la-on .la-folder-bookmark__move { animation: la-folder-bookmark-reel 1s both; }
.la-folder-bookmark:hover .la-folder-bookmark__fx-ink, .la-folder-bookmark.la-on .la-folder-bookmark__fx-ink { animation: la-folder-bookmark-ink 1s both; }
.la-folder-bookmark:hover .la-folder-bookmark__folder, .la-folder-bookmark.la-on .la-folder-bookmark__folder { animation: la-folder-bookmark-thud 1s both; }
@keyframes la-folder-bookmark-swap {
  0% { opacity: 0; }
  93%, 100% { opacity: 1; }
}
@keyframes la-folder-bookmark-show {
  0% { opacity: 1; }
  93%, 100% { opacity: 0; }
}
@keyframes la-folder-bookmark-reel {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  20% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  36%, 60% { transform: translateY(2.8px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-folder-bookmark-ink {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  20%, 60% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  91% { transform: translateY(-10px); opacity: 1; animation-timing-function: steps(1, end); }
  92%, 100% { transform: translateY(-10px); opacity: 0; }
}
@keyframes la-folder-bookmark-thud {
  0%, 35% { transform: none; animation-timing-function: steps(1, end); }
  36% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-bookmark .la-folder-bookmark__ribbon, .la-folder-bookmark .la-folder-bookmark__fx-ribbon, .la-folder-bookmark .la-folder-bookmark__move, .la-folder-bookmark .la-folder-bookmark__fx-ink, .la-folder-bookmark .la-folder-bookmark__folder { animation: none !important; } }
`

export function FolderBookmarkIcon({ size = 24, animate, className, ...props }: FolderBookmarkIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const underId = `la-folder-bookmark-under-${uid}`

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
      className={`la-folder-bookmark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={underId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="0" y="6" width="24" height="18" fill="white" />
        </mask>
      </defs>
      <g className="la-folder-bookmark__folder">
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z" />
        <path className="la-folder-bookmark__ribbon" d="M12 6v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834a.25.25 0 0 0 .406-.195V6" />
        <g mask={`url(#${underId})`}>
          <g className="la-folder-bookmark__move">
            <path className="la-folder-bookmark__fx-ink" d="M12-12V13.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834a.25.25 0 0 0 .406-.195V-12Z" fill="currentColor" stroke="none" />
            <path className="la-folder-bookmark__fx-ribbon" d="M12-12V13.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834a.25.25 0 0 0 .406-.195V-12" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default FolderBookmarkIcon
