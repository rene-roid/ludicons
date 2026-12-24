import { useId, type SVGProps } from 'react'

export interface FolderPlusCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Add, add: the plus lights up like a button when it is pressed and a page drops from above into the folder with a thud; it is pressed again and in goes another.
const css = `
.la-folder-plus-corner { overflow: visible; }
.la-folder-plus-corner__fx-button, .la-folder-plus-corner__fx-p1, .la-folder-plus-corner__fx-p2 { opacity: 0; }
.la-folder-plus-corner__fx-button { transform-box: view-box; transform-origin: 19px 17px; }
.la-folder-plus-corner:hover .la-folder-plus-corner__fx-button, .la-folder-plus-corner.la-on .la-folder-plus-corner__fx-button { animation: la-folder-plus-corner-button 1.15s both; }
.la-folder-plus-corner:hover .la-folder-plus-corner__plus, .la-folder-plus-corner.la-on .la-folder-plus-corner__plus { animation: la-folder-plus-corner-plus 1.15s steps(1, end) both; }
.la-folder-plus-corner:hover .la-folder-plus-corner__fx-p1, .la-folder-plus-corner.la-on .la-folder-plus-corner__fx-p1 { animation: la-folder-plus-corner-drop-1 1.15s both; }
.la-folder-plus-corner:hover .la-folder-plus-corner__fx-p2, .la-folder-plus-corner.la-on .la-folder-plus-corner__fx-p2 { animation: la-folder-plus-corner-drop-2 1.15s both; }
.la-folder-plus-corner:hover .la-folder-plus-corner__folder, .la-folder-plus-corner.la-on .la-folder-plus-corner__folder { animation: la-folder-plus-corner-thud 1.15s both; }
@keyframes la-folder-plus-corner-button {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  4% { transform: scale(.86); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  22% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  38% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  42% { transform: scale(.86); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  60% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@keyframes la-folder-plus-corner-plus {
  0% { opacity: 1; }
  4% { opacity: 0; }
  22% { opacity: 1; }
  42% { opacity: 0; }
  60%, 100% { opacity: 1; }
}
@keyframes la-folder-plus-corner-drop-1 {
  0% { transform: translateY(-17px); opacity: 0; animation-timing-function: steps(1, end); }
  10% { transform: translateY(-17px); opacity: 1; animation-timing-function: cubic-bezier(.4, .1, .9, .6); }
  36% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  36.1%, 100% { transform: none; opacity: 0; }
}
@keyframes la-folder-plus-corner-drop-2 {
  0% { transform: translateY(-17px); opacity: 0; animation-timing-function: steps(1, end); }
  48% { transform: translateY(-17px); opacity: 1; animation-timing-function: cubic-bezier(.4, .1, .9, .6); }
  74% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  74.1%, 100% { transform: none; opacity: 0; }
}
@keyframes la-folder-plus-corner-thud {
  0%, 35.9% { transform: none; animation-timing-function: steps(1, end); }
  36% { transform: translateY(1.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: none; animation-timing-function: steps(1, end); }
  73.9% { transform: none; animation-timing-function: steps(1, end); }
  74% { transform: translateY(1.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-plus-corner .la-folder-plus-corner__fx-button, .la-folder-plus-corner .la-folder-plus-corner__plus, .la-folder-plus-corner .la-folder-plus-corner__fx-p1, .la-folder-plus-corner .la-folder-plus-corner__fx-p2, .la-folder-plus-corner .la-folder-plus-corner__folder { animation: none !important; } }
`

export function FolderPlusCornerIcon({ size = 24, animate, className, ...props }: FolderPlusCornerIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-folder-plus-corner-slot-${uid}`
  const cutId = `la-folder-plus-corner-cut-${uid}`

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
      className={`la-folder-plus-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={slotId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="19.7" fill="white" />
        </mask>
        <mask id={cutId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <path d="M16 17h6M19 14v6" stroke="black" />
        </mask>
      </defs>
      <g className="la-folder-plus-corner__folder">
        <g mask={`url(#${slotId})`}>
          <path className="la-folder-plus-corner__fx-p1" d="M13 7h4.4l2 2v6h-6.4z" />
          <path className="la-folder-plus-corner__fx-p2" d="M13 7h4.4l2 2v6h-6.4z" />
        </g>
        <path d="M22 11.354V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9.354" />
        <g className="la-folder-plus-corner__plus">
          <path d="M16 17h6" />
          <path d="M19 14v6" />
        </g>
        <g mask={`url(#${cutId})`}>
          <circle className="la-folder-plus-corner__fx-button" cx="19" cy="17" r="4.7" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default FolderPlusCornerIcon
