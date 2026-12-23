import { useId, type SVGProps } from 'react'

export interface FolderCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cranked: the cog ratchets round three hard clicks and winds a page up out of the folder a notch at a time, then lets go, spins back and the page drops in with a thud.
const css = `
.la-folder-cog { overflow: visible; }
.la-folder-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-folder-cog__fx-page { opacity: 0; }
.la-folder-cog:hover .la-folder-cog__cog, .la-folder-cog.la-on .la-folder-cog__cog { animation: la-folder-cog-crank 1.2s both; }
.la-folder-cog:hover .la-folder-cog__fx-page, .la-folder-cog.la-on .la-folder-cog__fx-page { animation: la-folder-cog-lift 1.2s both; }
.la-folder-cog:hover .la-folder-cog__folder, .la-folder-cog.la-on .la-folder-cog__folder { animation: la-folder-cog-thud 1.2s both; }
@keyframes la-folder-cog-crank {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  13%, 18% { transform: rotate(60deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  31%, 36% { transform: rotate(120deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  49%, 62% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { transform: none; }
}
@keyframes la-folder-cog-lift {
  0% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  13%, 18% { transform: translateY(-5.5px); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  31%, 36% { transform: translateY(-9.5px); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  49%, 62% { transform: translateY(-13.5px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  77%, 100% { transform: none; opacity: 0; }
}
@keyframes la-folder-cog-thud {
  0%, 75% { transform: none; animation-timing-function: steps(1, end); }
  76% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-cog .la-folder-cog__cog, .la-folder-cog .la-folder-cog__fx-page, .la-folder-cog .la-folder-cog__folder { animation: none !important; } }
`

export function FolderCogIcon({ size = 24, animate, className, ...props }: FolderCogIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-folder-cog-slot-${uid}`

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
      className={`la-folder-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={slotId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="19.7" fill="white" />
        </mask>
      </defs>
      <g className="la-folder-cog__folder">
        <g mask={`url(#${slotId})`}>
          <path className="la-folder-cog__fx-page" d="M12.8 24V9a1 1 0 0 1 1-1h3.4l2.8 2.8V24" />
        </g>
        <path d="M10.3 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.98a2 2 0 0 1 1.69.9l.66 1.2A2 2 0 0 0 12 6h8a2 2 0 0 1 2 2v3.3" />
        <g className="la-folder-cog__cog">
          <path d="m14.305 19.53.923-.382" />
          <path d="m15.228 16.852-.923-.383" />
          <path d="m16.852 15.228-.383-.923" />
          <path d="m16.852 20.772-.383.924" />
          <path d="m19.148 15.228.383-.923" />
          <path d="m19.53 21.696-.382-.924" />
          <path d="m20.772 16.852.924-.383" />
          <path d="m20.772 19.148.924.383" />
          <circle cx="18" cy="18" r="3" />
        </g>
      </g>
    </svg>
  )
}

export default FolderCogIcon
