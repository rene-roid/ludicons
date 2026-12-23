import type { SVGProps } from 'react'

export interface LayoutPanelTopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switching tabs: the first tab of the header is picked and lights up, and the tile under it fills with its content; the pick moves
// to the second tab, the first tile empties and the second one fills; then it is all let go.
const css = `
.la-layout-panel-top .la-layout-panel-top__fx-pick, .la-layout-panel-top .la-layout-panel-top__fx-one, .la-layout-panel-top .la-layout-panel-top__fx-two { opacity: 0; transform-box: fill-box; }
.la-layout-panel-top .la-layout-panel-top__fx-one { transform-origin: left; }
.la-layout-panel-top .la-layout-panel-top__fx-two { transform-origin: left; }
.la-layout-panel-top .la-layout-panel-top__fx-pick { transform-origin: center; }
.la-layout-panel-top:hover .la-layout-panel-top__fx-pick, .la-layout-panel-top.la-on .la-layout-panel-top__fx-pick { animation: la-layout-panel-top-pick 1.2s both; }
.la-layout-panel-top:hover .la-layout-panel-top__fx-one, .la-layout-panel-top.la-on .la-layout-panel-top__fx-one { animation: la-layout-panel-top-one 1.2s both; }
.la-layout-panel-top:hover .la-layout-panel-top__fx-two, .la-layout-panel-top.la-on .la-layout-panel-top__fx-two { animation: la-layout-panel-top-two 1.2s both; }
@keyframes la-layout-panel-top-pick {
  0%, 3% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%, 44% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  58%, 86% { opacity: 1; transform: translateX(10px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  97%, 100% { opacity: 1; transform: translateX(10px) scale(0); }
}
@keyframes la-layout-panel-top-one {
  0%, 12% { opacity: 1; transform: scaleY(0); transform-origin: top; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  25% { opacity: 1; transform: none; transform-origin: top; animation-timing-function: steps(1, end); }
  46% { opacity: 1; transform: none; transform-origin: bottom; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  57%, 100% { opacity: 1; transform: scaleY(0); transform-origin: bottom; }
}
@keyframes la-layout-panel-top-two {
  0%, 56% { opacity: 1; transform: scaleY(0); transform-origin: top; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  69% { opacity: 1; transform: none; transform-origin: top; animation-timing-function: steps(1, end); }
  86% { opacity: 1; transform: none; transform-origin: bottom; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  97%, 100% { opacity: 1; transform: scaleY(0); transform-origin: bottom; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-panel-top .la-layout-panel-top__fx-pick, .la-layout-panel-top .la-layout-panel-top__fx-one, .la-layout-panel-top .la-layout-panel-top__fx-two { animation: none !important; } }
`

export function LayoutPanelTopIcon({ size = 24, animate, className, ...props }: LayoutPanelTopIconProps) {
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
      <rect className="la-layout-panel-top__fx-pick" x="3" y="3" width="8" height="7" fill="currentColor" stroke="none" />
      <rect className="la-layout-panel-top__fx-one" x="3" y="14" width="7" height="7" fill="currentColor" stroke="none" />
      <rect className="la-layout-panel-top__fx-two" x="14" y="14" width="7" height="7" fill="currentColor" stroke="none" />
      <rect width="18" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
    </svg>
  )
}

export default LayoutPanelTopIcon
