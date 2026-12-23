import type { SVGProps } from 'react'

export interface FolderCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Code opens up: the brackets squeeze and spring apart, a slash is typed between them, and they close up again.
const css = `
.la-folder-code__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-code__fx-slash { opacity: 0; }
.la-folder-code:hover .la-folder-code__folder, .la-folder-code.la-on .la-folder-code__folder { animation: la-folder-code-hop .42s both; }
.la-folder-code:hover .la-folder-code__left, .la-folder-code.la-on .la-folder-code__left { animation: la-folder-code-left 1.05s both; }
.la-folder-code:hover .la-folder-code__right, .la-folder-code.la-on .la-folder-code__right { animation: la-folder-code-right 1.05s both; }
.la-folder-code:hover .la-folder-code__fx-slash, .la-folder-code.la-on .la-folder-code__fx-slash { animation: la-folder-code-type 1.05s both; }
@keyframes la-folder-code-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-code-left {
  0%, 10% { transform: none; animation-timing-function: ease-in-out; }
  26% { transform: translateX(0.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 66% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-folder-code-right {
  0%, 10% { transform: none; animation-timing-function: ease-in-out; }
  26% { transform: translateX(-0.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 66% { transform: translateX(3px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-folder-code-type {
  0%, 40% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.85; opacity: 0; animation-timing-function: steps(1, end); }
  40.1% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.85; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 64% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: steps(1, end); }
  68%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-code .la-folder-code__folder, .la-folder-code .la-folder-code__left, .la-folder-code .la-folder-code__right, .la-folder-code .la-folder-code__fx-slash { animation: none !important; } }
`

export function FolderCodeIcon({ size = 24, animate, className, ...props }: FolderCodeIconProps) {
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
      className={`la-folder-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-folder-code__folder">
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z" />
        <path className="la-folder-code__left" d="M10 10.5 8 13l2 2.5" />
        <path className="la-folder-code__right" d="m14 10.5 2 2.5-2 2.5" />
        <path className="la-folder-code__fx-slash" pathLength={1} d="m11 15.5 2-5" />
      </g>
    </svg>
  )
}

export default FolderCodeIcon
