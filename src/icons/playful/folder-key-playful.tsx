import { useId, type SVGProps } from 'react'

export interface FolderKeyPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unlocked: the key is turned hard over in the corner and a sparkling treasure rises out of the folder, glints, and sinks back in as the key locks up again.
const css = `
.la-folder-key-playful { overflow: visible; }
.la-folder-key-playful__key { transform-box: view-box; transform-origin: 19px 20px; }
.la-folder-key-playful__fx-star { transform-box: view-box; transform-origin: 15.5px 11px; opacity: 0; }
.la-folder-key-playful:hover .la-folder-key-playful__key, .la-folder-key-playful.la-on .la-folder-key-playful__key { animation: la-folder-key-playful-turn 1.15s both; }
.la-folder-key-playful:hover .la-folder-key-playful__fx-star, .la-folder-key-playful.la-on .la-folder-key-playful__fx-star { animation: la-folder-key-playful-shine 1.15s both; }
@keyframes la-folder-key-playful-turn {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  28%, 60% { transform: rotate(-62deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-folder-key-playful-shine {
  0%, 26% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: translateY(-12px) rotate(90deg); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  52% { transform: translateY(-12px) rotate(90deg) scale(.7); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  61% { transform: translateY(-12px) rotate(90deg); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { transform: rotate(90deg); opacity: 1; animation-timing-function: steps(1, end); }
  77%, 100% { transform: rotate(90deg); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-key-playful .la-folder-key-playful__key, .la-folder-key-playful .la-folder-key-playful__fx-star { animation: none !important; } }
`

export function FolderKeyPlayfulIcon({ size = 24, animate, className, ...props }: FolderKeyPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-folder-key-playful-slot-${uid}`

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
      className={`la-folder-key-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={slotId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="19.7" fill="white" />
        </mask>
      </defs>
      <g mask={`url(#${slotId})`}>
        <path className="la-folder-key-playful__fx-star" d="M15.5 6.2Q16.268 10.232 20.3 11Q16.268 11.768 15.5 15.8Q14.732 11.768 10.7 11Q14.732 10.232 15.5 6.2Z" fill="currentColor" strokeWidth={1} />
      </g>
      <path d="M13 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.36" />
      <g className="la-folder-key-playful__key">
        <path d="M19 12v6" />
        <path d="M19 14h2" />
        <circle cx="19" cy="20" r="2" />
      </g>
    </svg>
  )
}

export default FolderKeyPlayfulIcon
