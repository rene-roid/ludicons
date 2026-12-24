import { type SVGProps, useId } from 'react'

export interface FolderPlusCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added: a new page comes down into the folder, and the plus makes a quarter turn as it goes in.
const css = `
.la-folder-plus-corner { overflow: visible; }
.la-folder-plus-corner .la-folder-plus-corner__plus { transform-box: view-box; transform-origin: 19px 17px; }
.la-folder-plus-corner .la-folder-plus-corner__fx-page { opacity: 0; transform-box: view-box; transform-origin: 14.6px 8px; }
.la-folder-plus-corner:hover .la-folder-plus-corner__plus, .la-folder-plus-corner.la-on .la-folder-plus-corner__plus { animation: la-folder-plus-corner-plus 0.95s both; }
.la-folder-plus-corner:hover .la-folder-plus-corner__fx-page, .la-folder-plus-corner.la-on .la-folder-plus-corner__fx-page { animation: la-folder-plus-corner-page 0.95s both; }
@keyframes la-folder-plus-corner-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.89% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  80% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  80.21%, 100% { transform: none; }
}
@keyframes la-folder-plus-corner-page {
  0% { opacity: 0; transform: translateY(-9.5px) scale(.2); animation-timing-function: steps(1, end); }
  4.21% { opacity: 1; transform: translateY(-9.5px) scale(.2); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  28.42%, 35.79% { opacity: 1; transform: translateY(-9.5px); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  80% { opacity: 1; transform: translateY(3px); animation-timing-function: steps(1, end); }
  80.21%, 100% { opacity: 0; transform: translateY(3px); }
}
@media (prefers-reduced-motion: reduce) { .la-folder-plus-corner .la-folder-plus-corner__plus, .la-folder-plus-corner .la-folder-plus-corner__fx-page { animation: none !important; } }
`

export function FolderPlusCornerIcon({ size = 24, animate, className, ...props }: FolderPlusCornerIconProps) {
  const id = `la-folder-plus-corner-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <mask id={`${id}-slot`} maskUnits="userSpaceOnUse" x="-14" y="-14" width="52" height="52">
          <rect x="-14" y="-14" width="52" height="19.7" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-slot)`}>
        <path className="la-folder-plus-corner__fx-page" d="M12 5h3.4l2.2 2.2V12H12z" />
      </g>
      <g className="la-folder-plus-corner__plus">
        <path d="M16 17h6" />
        <path d="M19 14v6" />
      </g>
      <path d="M22 11.354V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9.354" />
    </svg>
  )
}

export default FolderPlusCornerIcon
