import { useId, type SVGProps } from 'react'

export interface LayoutPanelLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sidebar moved to the other side: the panel slides over to the right, in front of the two tiles, which slip out
// from behind it into the space it left; a beat later the panel goes back. The mask hides the tiles where the panel
// covers them.
const css = `
.la-layout-panel-left:hover .la-layout-panel-left__panel, .la-layout-panel-left.la-on .la-layout-panel-left__panel { animation: la-layout-panel-left-panel 1.2s both; }
.la-layout-panel-left:hover .la-layout-panel-left__tiles, .la-layout-panel-left.la-on .la-layout-panel-left__tiles { animation: la-layout-panel-left-tiles 1.2s both; }
.la-layout-panel-left:hover .la-layout-panel-left__cover, .la-layout-panel-left.la-on .la-layout-panel-left__cover { animation: la-layout-panel-left-panel 1.2s both; }
@keyframes la-layout-panel-left-panel {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13% { transform: translate(-1.2px, 0); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  42%, 53% { transform: translate(11px, 0); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-layout-panel-left-tiles {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13% { transform: translate(1.2px, 0); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  42%, 53% { transform: translate(-11px, 0); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-panel-left .la-layout-panel-left__panel, .la-layout-panel-left .la-layout-panel-left__tiles, .la-layout-panel-left .la-layout-panel-left__cover { animation: none !important; } }
`

export function LayoutPanelLeftIcon({ size = 24, animate, className, ...props }: LayoutPanelLeftIconProps) {
  const maskId = `la-layout-panel-left-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      className={`la-layout-panel-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-layout-panel-left__cover" x="1" y="0" width="11" height="24" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g className="la-layout-panel-left__tiles">
          <rect width="7" height="7" x="14" y="3" rx="1" />
          <rect width="7" height="7" x="14" y="14" rx="1" />
        </g>
      </g>
      <rect className="la-layout-panel-left__panel" width="7" height="18" x="3" y="3" rx="1" />
    </svg>
  )
}

export default LayoutPanelLeftIcon
