import type { SVGProps } from 'react'

export interface FolderMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Taken out: the minus draws back and rams along its own line into the right wall, knocking the folder aside, then slides home.
const css = `
.la-folder-minus__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-minus:hover .la-folder-minus__folder, .la-folder-minus.la-on .la-folder-minus__folder { animation: la-folder-minus-hop .42s both; }
.la-folder-minus:hover .la-folder-minus__minus, .la-folder-minus.la-on .la-folder-minus__minus { animation: la-folder-minus-ram 1s both; }
.la-folder-minus:hover .la-folder-minus__jolt, .la-folder-minus.la-on .la-folder-minus__jolt { animation: la-folder-minus-jolt 1s both; }
@keyframes la-folder-minus-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-minus-ram {
  0%, 12% { transform: none; animation-timing-function: ease-in-out; }
  32% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46%, 54% { transform: translateX(5px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-folder-minus-jolt {
  0%, 45% { transform: none; animation-timing-function: steps(1, end); }
  46% { transform: translateX(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-minus .la-folder-minus__folder, .la-folder-minus .la-folder-minus__minus, .la-folder-minus .la-folder-minus__jolt { animation: none !important; } }
`

export function FolderMinusIcon({ size = 24, animate, className, ...props }: FolderMinusIconProps) {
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
      className={`la-folder-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-folder-minus__folder">
        <g className="la-folder-minus__jolt">
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
          <path className="la-folder-minus__minus" d="M9 13h6" />
        </g>
      </g>
    </svg>
  )
}

export default FolderMinusIcon
