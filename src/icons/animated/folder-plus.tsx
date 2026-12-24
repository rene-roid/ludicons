import { useId, type SVGProps } from 'react'

export interface FolderPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New folder: the plus is pressed in, and a brand new folder springs up from behind the first, shines solid for a moment, and slips back behind it.
const css = `
.la-folder-plus { overflow: visible; }
.la-folder-plus__plus { transform-box: view-box; transform-origin: 12px 13px; }
.la-folder-plus__fx-new { opacity: 0; }
.la-folder-plus:hover .la-folder-plus__plus, .la-folder-plus.la-on .la-folder-plus__plus { animation: la-folder-plus-press 1.05s both; }
.la-folder-plus:hover .la-folder-plus__fx-new, .la-folder-plus.la-on .la-folder-plus__fx-new { animation: la-folder-plus-new 1.05s both; }
.la-folder-plus:hover .la-folder-plus__folder, .la-folder-plus.la-on .la-folder-plus__folder { animation: la-folder-plus-press-in 1.05s both; }
@keyframes la-folder-plus-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  14%, 20% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 100% { transform: none; }
}
@keyframes la-folder-plus-new {
  0%, 20% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 66% { transform: translate(5.5px, -5.5px); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  92% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  93%, 100% { transform: none; opacity: 0; }
}
@keyframes la-folder-plus-press-in {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  14%, 20% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-plus .la-folder-plus__plus, .la-folder-plus .la-folder-plus__fx-new, .la-folder-plus .la-folder-plus__folder { animation: none !important; } }
`

export function FolderPlusIcon({ size = 24, animate, className, ...props }: FolderPlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frontId = `la-folder-plus-front-${uid}`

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
      className={`la-folder-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={frontId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" fill="black" stroke="black" strokeWidth={4.6} />
        </mask>
      </defs>
      <g mask={`url(#${frontId})`}>
        <path className="la-folder-plus__fx-new" d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" fill="currentColor" />
      </g>
      <g className="la-folder-plus__folder">
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        <g className="la-folder-plus__plus">
          <path d="M12 10v6" />
          <path d="M9 13h6" />
        </g>
      </g>
    </svg>
  )
}

export default FolderPlusIcon
