import { type SVGProps, useId } from 'react'

export interface MouseRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Right click: the button is pressed and turns solid, and the context menu drops out of it over the mouse, black with three white
// entries; the highlight runs down them, one, two, three, the last one is clicked and blinks, and the menu is gone.
// The menu, drawn fatter in a mask, keeps a clear edge round it.
const css = `
.la-mouse-right .la-mouse-right__button { transform-box: view-box; transform-origin: 17px 4px; }
.la-mouse-right .la-mouse-right__fx-menu { opacity: 0; transform-box: view-box; transform-origin: 17px 6px; }
.la-mouse-right .la-mouse-right__fx-pick { opacity: 0; }
.la-mouse-right:hover .la-mouse-right__knock, .la-mouse-right.la-on .la-mouse-right__knock { animation: la-mouse-right-knock 1.35s both; }
.la-mouse-right:hover .la-mouse-right__button, .la-mouse-right.la-on .la-mouse-right__button { animation: la-mouse-right-button 1.35s both; }
.la-mouse-right:hover .la-mouse-right__fx-menu, .la-mouse-right.la-on .la-mouse-right__fx-menu { animation: la-mouse-right-menu 1.35s both; }
.la-mouse-right:hover .la-mouse-right__fx-pick, .la-mouse-right.la-on .la-mouse-right__fx-pick { animation: la-mouse-right-pick 1.35s both; }
@keyframes la-mouse-right-knock {
  0%, 4.37% { transform: none; animation-timing-function: steps(1, end); }
  4.44% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.56%, 100% { transform: none; }
}
@keyframes la-mouse-right-button {
  0%, 1.48% { transform: none; fill: transparent; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  5.19%, 14.81% { transform: scale(1.3); fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 100% { transform: none; fill: transparent; }
}
@keyframes la-mouse-right-menu {
  0% { opacity: 0; transform: scale(.15); animation-timing-function: steps(1, end); }
  12.59% { opacity: 1; transform: scale(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.7%, 83.7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.59% { opacity: 1; transform: scale(.15); animation-timing-function: steps(1, end); }
  92.67%, 100% { opacity: 0; transform: scale(.15); }
}
@keyframes la-mouse-right-pick {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  24.44% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  37.78% { opacity: 1; transform: translateY(3.6px); animation-timing-function: steps(1, end); }
  51.11% { opacity: 1; transform: translateY(7.2px); animation-timing-function: steps(1, end); }
  63.7% { opacity: 0; transform: translateY(7.2px); animation-timing-function: steps(1, end); }
  68.89% { opacity: 1; transform: translateY(7.2px); animation-timing-function: steps(1, end); }
  74.07% { opacity: 0; transform: translateY(7.2px); animation-timing-function: steps(1, end); }
  79.26%, 100% { opacity: 1; transform: translateY(7.2px); }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-right .la-mouse-right__knock, .la-mouse-right .la-mouse-right__button, .la-mouse-right .la-mouse-right__fx-menu, .la-mouse-right .la-mouse-right__fx-pick { animation: none !important; } }
`

export function MouseRightIcon({ size = 24, animate, className, ...props }: MouseRightIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-mouse-right-behind-${uid}`
  const entriesId = `la-mouse-right-entries-${uid}`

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
      className={`la-mouse-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={behindId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-mouse-right__fx-menu" x="4" y="7.6" width="16" height="15.4" rx="2" fill="black" stroke="black" strokeWidth={3} />
        </mask>
        <mask id={entriesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path d="M7.8 11.7h8.4M7.8 15.3h8.4M7.8 18.9h8.4" stroke="black" strokeWidth={1.6} />
          <g className="la-mouse-right__fx-pick">
            <path d="M6.6 11.7h10.8" stroke="black" strokeWidth={3.4} />
            <path d="M7.8 11.7h8.4" stroke="white" strokeWidth={1.6} />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${behindId})`}>
        <g className="la-mouse-right__knock">
          <path d="M12 7.318V10" />
          <path d="M19 10v5a7 7 0 0 1-14 0V9c0-3.527 2.608-6.515 6-7" />
          <circle className="la-mouse-right__button" cx="17" cy="4" r="2" />
        </g>
      </g>
      <g className="la-mouse-right__fx-menu">
        <g mask={`url(#${entriesId})`}>
          <rect className="la-mouse-right__fx-menu-body" x="4" y="7.6" width="16" height="15.4" rx="2" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default MouseRightIcon
