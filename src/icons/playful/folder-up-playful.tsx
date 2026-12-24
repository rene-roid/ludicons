import { useId, type SVGProps } from 'react'

export interface FolderUpPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lift-off: the folder opens, the arrow rises onto the edge and fires its engine, blasts off out of the folder and is gone, small, up in the sky; the folder claps shut and the next arrow is raised onto the launch pad.
const css = `
.la-folder-up-playful { overflow: visible; }
.la-folder-up-playful__fx-flap { transform-box: view-box; transform-origin: 12px 20px; }
.la-folder-up-playful__fx-flap, .la-folder-up-playful__fx-back, .la-folder-up-playful__fx-inside { opacity: 0; }
.la-folder-up-playful__fx-inside-arrow, .la-folder-up-playful__hole { transform-box: view-box; transform-origin: 12px 13px; }
.la-folder-up-playful__fx-inside-fire { transform-box: view-box; transform-origin: 12px 16.5px; }
.la-folder-up-playful:hover .la-folder-up-playful__closed, .la-folder-up-playful.la-on .la-folder-up-playful__closed { animation: la-folder-up-playful-swap 1.2s steps(1, end) both; }
.la-folder-up-playful:hover .la-folder-up-playful__fx-back, .la-folder-up-playful.la-on .la-folder-up-playful__fx-back { animation: la-folder-up-playful-show 1.2s steps(1, end) both; }
.la-folder-up-playful:hover .la-folder-up-playful__fx-flap, .la-folder-up-playful.la-on .la-folder-up-playful__fx-flap { animation: la-folder-up-playful-flap 1.2s both; }
.la-folder-up-playful:hover .la-folder-up-playful__folder, .la-folder-up-playful.la-on .la-folder-up-playful__folder { animation: la-folder-up-playful-recoil 1.2s both; }
.la-folder-up-playful:hover .la-folder-up-playful__fx-inside, .la-folder-up-playful.la-on .la-folder-up-playful__fx-inside { animation: la-folder-up-playful-inside 1.2s steps(1, end) both; }
.la-folder-up-playful:hover .la-folder-up-playful__fx-inside-arrow, .la-folder-up-playful.la-on .la-folder-up-playful__fx-inside-arrow { animation: la-folder-up-playful-launch 1.2s both; }
.la-folder-up-playful:hover .la-folder-up-playful__hole, .la-folder-up-playful.la-on .la-folder-up-playful__hole { animation: la-folder-up-playful-launch 1.2s both; }
.la-folder-up-playful:hover .la-folder-up-playful__fx-inside-fire, .la-folder-up-playful.la-on .la-folder-up-playful__fx-inside-fire { animation: la-folder-up-playful-fire 1.2s steps(1, end) both; }
.la-folder-up-playful:hover .la-folder-up-playful__arrow, .la-folder-up-playful.la-on .la-folder-up-playful__arrow { animation: la-folder-up-playful-reload 1.2s both; }
@keyframes la-folder-up-playful-swap {
  0% { opacity: 1; }
  3% { opacity: 0; }
  68%, 100% { opacity: 1; }
}
@keyframes la-folder-up-playful-show {
  0% { opacity: 0; }
  3% { opacity: 1; }
  68%, 100% { opacity: 0; }
}
@keyframes la-folder-up-playful-flap {
  0% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 0; animation-timing-function: steps(1, end); }
  3% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%, 61% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.9% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 1; animation-timing-function: steps(1, end); }
  68%, 100% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 0; }
}
@keyframes la-folder-up-playful-recoil {
  0%, 26% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  46%, 67% { transform: none; animation-timing-function: steps(1, end); }
  68% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-folder-up-playful-inside {
  0% { opacity: 0; }
  3% { opacity: 1; }
  58%, 100% { opacity: 0; }
}
@keyframes la-folder-up-playful-launch {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  17%, 27% { transform: translateY(-9px); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  42% { transform: translateY(-18px); animation-timing-function: cubic-bezier(.3, .4, .7, .8); }
  55%, 99% { transform: translateY(-25px) scale(.15); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-folder-up-playful-fire {
  0% { transform: scale(0); }
  13% { transform: scale(.6); }
  18% { transform: scale(.85); }
  24% { transform: scale(1.1); }
  30% { transform: scale(.85); }
  36% { transform: scale(1.15); }
  42% { transform: scale(.9); }
  48%, 100% { transform: scale(1.1); }
}
@keyframes la-folder-up-playful-reload {
  0% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  3% { transform: translateY(11px); opacity: 0; animation-timing-function: steps(1, end); }
  70% { transform: translateY(11px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-up-playful .la-folder-up-playful__closed, .la-folder-up-playful .la-folder-up-playful__fx-back, .la-folder-up-playful .la-folder-up-playful__fx-flap, .la-folder-up-playful .la-folder-up-playful__folder, .la-folder-up-playful .la-folder-up-playful__fx-inside, .la-folder-up-playful .la-folder-up-playful__fx-inside-arrow, .la-folder-up-playful .la-folder-up-playful__hole, .la-folder-up-playful .la-folder-up-playful__fx-inside-fire, .la-folder-up-playful .la-folder-up-playful__arrow { animation: none !important; } }
`

export function FolderUpPlayfulIcon({ size = 24, animate, className, ...props }: FolderUpPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-folder-up-playful-behind-${uid}`
  const holeId = `la-folder-up-playful-hole-${uid}`
  const floorId = `la-folder-up-playful-floor-${uid}`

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
      className={`la-folder-up-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={behindId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="25" fill="white" />
        </mask>
        <mask id={holeId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <g className="la-folder-up-playful__hole" stroke="black" strokeWidth={5}>
          <path d="M12 10v9" />
          <path d="m9 13 3-3 3 3" />
          </g>
        </mask>
        <mask id={floorId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="3" y="4" width="18" height="15" fill="white" />
        </mask>
      </defs>
      <g className="la-folder-up-playful__folder">
        <g className="la-folder-up-playful__closed">
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        </g>
        <g mask={`url(#${floorId})`}>
          <g className="la-folder-up-playful__arrow">
            <path d="M12 10v6" />
            <path d="m9 13 3-3 3 3" />
          </g>
        </g>
        <g mask={`url(#${holeId})`}>
          <path className="la-folder-up-playful__fx-back" d="M20 12V8a2 2 0 0 0-2-2h-5.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2" />
        </g>
        <g mask={`url(#${behindId})`}>
          <g className="la-folder-up-playful__fx-inside">
            <g className="la-folder-up-playful__fx-inside-arrow">
              <path className="la-folder-up-playful__fx-inside-shaft" d="M12 10v6" />
              <path className="la-folder-up-playful__fx-inside-head" d="m9 13 3-3 3 3" />
              <path className="la-folder-up-playful__fx-inside-fire" d="M9.8 18.6c0-1.2 1-1.8 2.2-1.8s2.2.6 2.2 1.8c0 1.8-1.4 2.6-2.2 4.4-.8-1.8-2.2-2.6-2.2-4.4z" fill="currentColor" stroke="none" />
            </g>
          </g>
        </g>
        <path className="la-folder-up-playful__fx-flap" d="M6 16.5l1.1-3.2A2 2 0 0 1 9 12H20a2 2 0 0 1 1.94 2.5l-1 4A2 2 0 0 1 19 20H4" />
      </g>
    </svg>
  )
}

export default FolderUpPlayfulIcon
