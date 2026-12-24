import { useId, type SVGProps } from 'react'

export interface FolderUserPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Is anybody home? The person takes a leap and drops into their own folder, pokes their head out over the edge, looks left, looks right, then hops out again and lands back in their corner.
const css = `
.la-folder-user-playful { overflow: visible; }
.la-folder-user-playful__person, .la-folder-user-playful__clear, .la-folder-user-playful__fx-in { transform-box: view-box; transform-origin: 18px 15px; }
.la-folder-user-playful__fx-in, .la-folder-user-playful__fx-in-eyes, .la-folder-user-playful__fx-heal { opacity: 0; }
.la-folder-user-playful:hover .la-folder-user-playful__person, .la-folder-user-playful.la-on .la-folder-user-playful__person { animation: la-folder-user-playful-leap 1.2s both; }
.la-folder-user-playful:hover .la-folder-user-playful__clear, .la-folder-user-playful.la-on .la-folder-user-playful__clear { animation: la-folder-user-playful-leap 1.2s both; }
.la-folder-user-playful:hover .la-folder-user-playful__fx-in, .la-folder-user-playful.la-on .la-folder-user-playful__fx-in { animation: la-folder-user-playful-peek 1.2s both; }
.la-folder-user-playful:hover .la-folder-user-playful__fx-in-eyes, .la-folder-user-playful.la-on .la-folder-user-playful__fx-in-eyes { animation: la-folder-user-playful-look 1.2s both; }
.la-folder-user-playful:hover .la-folder-user-playful__fx-heal, .la-folder-user-playful.la-on .la-folder-user-playful__fx-heal { animation: la-folder-user-playful-heal 1.2s both; }
.la-folder-user-playful:hover .la-folder-user-playful__folder, .la-folder-user-playful.la-on .la-folder-user-playful__folder { animation: la-folder-user-playful-thud 1.2s both; }
@keyframes la-folder-user-playful-leap {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  6% { transform: translateY(.9px); opacity: 1; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  22% { transform: translate(-2px, -20px) scale(1.2); opacity: 1; animation-timing-function: steps(1, end); }
  22.1% { transform: translate(-2px, -20px) scale(1.2); opacity: 0; animation-timing-function: steps(1, end); }
  77% { transform: translate(-2px, -20px) scale(1.2); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  91% { transform: none; opacity: 1; }
  100% { transform: none; opacity: 1; }
}
@keyframes la-folder-user-playful-peek {
  0% { transform: translate(-2px, -20px) scale(1.2); opacity: 0; animation-timing-function: steps(1, end); }
  22% { transform: translate(-2px, -20px) scale(1.2); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  32%, 35% { transform: translate(-2px, -3px) scale(1.2); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43%, 63% { transform: translate(-2px, -12.4px) scale(1.2); opacity: 1; animation-timing-function: ease-in-out; }
  66% { transform: translate(-2px, -11px) scale(1.2); opacity: 1; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  77% { transform: translate(-2px, -20px) scale(1.2); opacity: 1; animation-timing-function: steps(1, end); }
  77.1%, 100% { transform: translate(-2px, -20px) scale(1.2); opacity: 0; }
}
@keyframes la-folder-user-playful-look {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  33% { transform: translateX(-.55px); opacity: 1; animation-timing-function: steps(1, end); }
  50% { transform: translateX(-.55px); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  55%, 64% { transform: translateX(.55px); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  68% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  77%, 100% { transform: none; opacity: 0; }
}
@keyframes la-folder-user-playful-heal {
  0% { opacity: 0; stroke-dasharray: 0 60; animation-timing-function: steps(1, end); }
  9% { opacity: 1; stroke-dasharray: 0 60; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  22%, 74% { opacity: 1; stroke-dasharray: 21.7 60; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  84% { opacity: 1; stroke-dasharray: 0 60; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; stroke-dasharray: 0 60; }
}
@keyframes la-folder-user-playful-thud {
  0%, 90% { transform: none; animation-timing-function: steps(1, end); }
  91% { transform: translateY(0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  99%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-user-playful .la-folder-user-playful__person, .la-folder-user-playful .la-folder-user-playful__clear, .la-folder-user-playful .la-folder-user-playful__fx-in, .la-folder-user-playful .la-folder-user-playful__fx-in-eyes, .la-folder-user-playful .la-folder-user-playful__fx-heal, .la-folder-user-playful .la-folder-user-playful__folder { animation: none !important; } }
`

export function FolderUserPlayfulIcon({ size = 24, animate, className, ...props }: FolderUserPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-folder-user-playful-slot-${uid}`
  const clearId = `la-folder-user-playful-clear-${uid}`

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
      className={`la-folder-user-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={slotId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="19.7" fill="white" />
        </mask>
        <mask id={clearId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <g className="la-folder-user-playful__clear" fill="black" stroke="black" strokeWidth={4.6}>
          <path d="M22 22a4 4 0 0 0-8 0" />
          <circle cx="18" cy="15" r="3" />
          </g>
        </mask>
      </defs>
      <g className="la-folder-user-playful__folder">
        <g mask={`url(#${slotId})`}>
          <g className="la-folder-user-playful__fx-in" strokeWidth={1.75}>
            <path className="la-folder-user-playful__fx-in-body" d="M22 22a4 4 0 0 0-8 0" />
            <circle className="la-folder-user-playful__fx-in-head" cx="18" cy="15" r="3" />
            <path className="la-folder-user-playful__fx-in-eyes" strokeWidth={1.4} d="M17.05 14.9v.01M18.95 14.9v.01" />
          </g>
        </g>
        <g mask={`url(#${clearId})`}>
          <path d="M10.254 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.255" />
          <path className="la-folder-user-playful__fx-heal" d="M22 9.255V18a2 2 0 0 1-2 2h-9.746" />
        </g>
      </g>
      <g className="la-folder-user-playful__person">
        <path d="M22 22a4 4 0 0 0-8 0" />
        <circle cx="18" cy="15" r="3" />
      </g>
    </svg>
  )
}

export default FolderUserPlayfulIcon
