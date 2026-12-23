import type { SVGProps } from 'react'

export interface KayakIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Paddling: the double paddle digs in on one side and then the other, each stroke shoving the kayak forward and swinging
// its bow the other way, then it glides back to rest.
const css = `
.la-kayak__hull, .la-kayak__paddle { transform-box: view-box; transform-origin: 12px 12px; }
.la-kayak:hover .la-kayak__hull, .la-kayak.la-on .la-kayak__hull { animation: la-kayak-surge 1.2s both; }
.la-kayak:hover .la-kayak__paddle, .la-kayak.la-on .la-kayak__paddle { animation: la-kayak-paddle 1.2s both; }
@keyframes la-kayak-paddle {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  16% { transform: rotate(-19deg); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  42% { transform: rotate(19deg); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  70% { transform: rotate(-19deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-kayak-surge {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translate(-1px, 1px) rotate(4deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42% { transform: translate(.9px, -.9px) rotate(-7deg); animation-timing-function: ease-in-out; }
  70% { transform: translate(.5px, -.5px) rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-kayak .la-kayak__hull, .la-kayak .la-kayak__paddle { animation: none !important; } }
`

export function KayakIcon({ size = 24, animate, className, ...props }: KayakIconProps) {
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
      className={`la-kayak${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-kayak__hull" d="M20.97 3.61a.45.45 0 0 0-.58-.58C10.2 6.6 6.6 10.2 3.03 20.39a.45.45 0 0 0 .58.58C13.8 17.4 17.4 13.8 20.97 3.61" />
      <g className="la-kayak__paddle">
        <path d="M18 17a1 1 0 0 0-1 1v1a2 2 0 1 0 2-2z" />
        <path d="m6.707 6.707 10.586 10.586" />
        <path d="M7 5a2 2 0 1 0-2 2h1a1 1 0 0 0 1-1z" />
      </g>
    </svg>
  )
}

export default KayakIcon
