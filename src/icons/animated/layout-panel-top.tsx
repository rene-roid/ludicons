import { useId, type SVGProps } from 'react'

export interface LayoutPanelTopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Header moved to the bottom: the panel slides down in front of the two tiles, which slip out from behind it into
// the space it left; a beat later the panel goes back up. The mask hides the tiles where the panel covers them.
const css = `
.la-layout-panel-top:hover .la-layout-panel-top__panel, .la-layout-panel-top.la-on .la-layout-panel-top__panel { animation: la-layout-panel-top-panel 1.2s both; }
.la-layout-panel-top:hover .la-layout-panel-top__tiles, .la-layout-panel-top.la-on .la-layout-panel-top__tiles { animation: la-layout-panel-top-tiles 1.2s both; }
.la-layout-panel-top:hover .la-layout-panel-top__cover, .la-layout-panel-top.la-on .la-layout-panel-top__cover { animation: la-layout-panel-top-panel 1.2s both; }
@keyframes la-layout-panel-top-panel {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13% { transform: translate(0, -1.2px); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  42%, 53% { transform: translate(0, 11px); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-layout-panel-top-tiles {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13% { transform: translate(0, 1.2px); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  42%, 53% { transform: translate(0, -11px); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-panel-top .la-layout-panel-top__panel, .la-layout-panel-top .la-layout-panel-top__tiles, .la-layout-panel-top .la-layout-panel-top__cover { animation: none !important; } }
`

export function LayoutPanelTopIcon({ size = 24, animate, className, ...props }: LayoutPanelTopIconProps) {
  const maskId = `la-layout-panel-top-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      className={`la-layout-panel-top${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-layout-panel-top__cover" x="0" y="1" width="24" height="11" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g className="la-layout-panel-top__tiles">
          <rect width="7" height="7" x="3" y="14" rx="1" />
          <rect width="7" height="7" x="14" y="14" rx="1" />
        </g>
      </g>
      <rect className="la-layout-panel-top__panel" width="18" height="7" x="3" y="3" rx="1" />
    </svg>
  )
}

export default LayoutPanelTopIcon
