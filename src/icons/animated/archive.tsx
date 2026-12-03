import { type SVGProps } from 'react'

export interface ArchiveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The lid flips open on its left hinge, the box dips as something is filed in, then the lid shuts with a thud.
const css = `
.la-archive__lid { transform-box: view-box; transform-origin: 2px 8px; }
.la-archive__box { transform-box: view-box; transform-origin: 12px 21px; }
.la-archive:hover .la-archive__lid, .la-archive.la-on .la-archive__lid { animation: la-archive-lid 1s ease-in-out both; }
.la-archive:hover .la-archive__box, .la-archive.la-on .la-archive__box { animation: la-archive-box 1s ease-in-out both; }
@keyframes la-archive-lid {
  0%, 100% { transform: none; }
  22%, 46% { transform: rotate(-6deg); animation-timing-function: ease-in; }
  60% { transform: rotate(.6deg); animation-timing-function: ease-out; }
  70% { transform: rotate(-1.6deg); animation-timing-function: ease-in; }
  80% { transform: none; }
}
@keyframes la-archive-box {
  0%, 28%, 50%, 100% { transform: none; }
  36% { transform: translateY(.6px); }
  62% { transform: translateY(.5px) scaleX(1.02); }
  74% { transform: translateY(-.2px); }
}
@media (prefers-reduced-motion: reduce) { .la-archive .la-archive__lid, .la-archive .la-archive__box { animation: none !important; } }
`

export function ArchiveIcon({ size = 24, animate, className, ...props }: ArchiveIconProps) {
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
      className={`la-archive${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-archive__box">
        <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
        <path d="M10 12h4" />
      </g>
      <rect className="la-archive__lid" width="20" height="5" x="2" y="3" rx="1" />
    </svg>
  )
}

export default ArchiveIcon
