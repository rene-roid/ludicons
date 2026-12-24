import { useId, type SVGProps } from 'react'

export interface FolderNetworkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shared over the network: two packets race in along the cable from both ends and meet in the node, which lights up; they go up the line and fill the whole folder, then it all runs back down and out along the cable again.
const css = `
.la-folder-network__fx-ink, .la-folder-network__fx-left, .la-folder-network__fx-right, .la-folder-network__fx-up { opacity: 0; }
.la-folder-network__fx-left, .la-folder-network__fx-right { transform-box: view-box; transform-origin: 12px 20px; }
.la-folder-network:hover .la-folder-network__fx-left, .la-folder-network.la-on .la-folder-network__fx-left { animation: la-folder-network-left 1.2s both; }
.la-folder-network:hover .la-folder-network__fx-right, .la-folder-network.la-on .la-folder-network__fx-right { animation: la-folder-network-right 1.2s both; }
.la-folder-network:hover .la-folder-network__node, .la-folder-network.la-on .la-folder-network__node { animation: la-folder-network-lit 1.2s steps(1, end) both; }
.la-folder-network:hover .la-folder-network__fx-up, .la-folder-network.la-on .la-folder-network__fx-up { animation: la-folder-network-up 1.2s both; }
.la-folder-network:hover .la-folder-network__fx-ink, .la-folder-network.la-on .la-folder-network__fx-ink { animation: la-folder-network-show 1.2s steps(1, end) both; }
.la-folder-network:hover .la-folder-network__level, .la-folder-network.la-on .la-folder-network__level { animation: la-folder-network-fill 1.2s both; }
@keyframes la-folder-network-left {
  0% { transform: translateX(-9px) scale(.2); opacity: 0; animation-timing-function: steps(1, end); }
  2% { transform: translateX(-9px) scale(.2); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9% { transform: translateX(-9px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  25% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  25.1% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  80% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.3, .3, .4, 1); }
  94% { transform: translateX(-9px); opacity: 1; animation-timing-function: ease-in; }
  99% { transform: translateX(-9px) scale(.2); opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: translateX(-9px) scale(.2); opacity: 0; }
}
@keyframes la-folder-network-right {
  0% { transform: translateX(9px) scale(.2); opacity: 0; animation-timing-function: steps(1, end); }
  2% { transform: translateX(9px) scale(.2); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9% { transform: translateX(9px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  25% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  25.1% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  80% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.3, .3, .4, 1); }
  94% { transform: translateX(9px); opacity: 1; animation-timing-function: ease-in; }
  99% { transform: translateX(9px) scale(.2); opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: translateX(9px) scale(.2); opacity: 0; }
}
@keyframes la-folder-network-lit {
  0% { fill: transparent; }
  25% { fill: currentColor; }
  82%, 100% { fill: transparent; }
}
@keyframes la-folder-network-up {
  0%, 27% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  27.1% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .8, .7); }
  36% { transform: translateY(-6px); opacity: 1; animation-timing-function: steps(1, end); }
  36.1%, 100% { transform: translateY(-6px); opacity: 0; }
}
@keyframes la-folder-network-show {
  0% { opacity: 0; }
  34% { opacity: 1; }
  79%, 100% { opacity: 0; }
}
@keyframes la-folder-network-fill {
  0%, 35% { transform: none; animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  52%, 64% { transform: translateY(-14px); animation-timing-function: cubic-bezier(.6, 0, .7, .7); }
  79%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-network .la-folder-network__fx-left, .la-folder-network .la-folder-network__fx-right, .la-folder-network .la-folder-network__node, .la-folder-network .la-folder-network__fx-up, .la-folder-network .la-folder-network__fx-ink, .la-folder-network .la-folder-network__level { animation: none !important; } }
`

export function FolderNetworkIcon({ size = 24, animate, className, ...props }: FolderNetworkIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const levelId = `la-folder-network-level-${uid}`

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
      className={`la-folder-network${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={levelId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect className="la-folder-network__level" x="0" y="15" width="24" height="16" fill="white" />
        </mask>
      </defs>
      <path d="M12 14v4" />
      <path d="M17 4a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z" />
      <g mask={`url(#${levelId})`}>
        <path className="la-folder-network__fx-ink" d="M17 4a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z" fill="currentColor" />
      </g>
      <path d="M21 20h-7" />
      <path d="M3 20h7" />
      <circle className="la-folder-network__node" cx="12" cy="20" r="2" />
      <circle className="la-folder-network__fx-left" cx="12" cy="20" r="2.6" fill="currentColor" stroke="none" />
      <circle className="la-folder-network__fx-right" cx="12" cy="20" r="2.6" fill="currentColor" stroke="none" />
      <circle className="la-folder-network__fx-up" cx="12" cy="20" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default FolderNetworkIcon
