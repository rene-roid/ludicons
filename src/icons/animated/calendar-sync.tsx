import { type SVGProps, useId } from 'react'

export interface CalendarSyncIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Syncing up: the two round arrows wind back and race each other round, and every time they come half way another
// page is turned up over the rings, two of them, until the calendar has caught up; the arrows roll to a stop.
const css = `
.la-calendar-sync .la-calendar-sync__fx-leaf { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-sync .la-calendar-sync__arrows { transform-box: view-box; transform-origin: 16px 16px; }
.la-calendar-sync .la-calendar-sync__fx-leaf { opacity: 0; }
.la-calendar-sync:hover .la-calendar-sync__page, .la-calendar-sync.la-on .la-calendar-sync__page { animation: la-calendar-sync-page 1.25s both; }
.la-calendar-sync:hover .la-calendar-sync__fx-leaf, .la-calendar-sync.la-on .la-calendar-sync__fx-leaf { animation: la-calendar-sync-show-leaf 1.25s both; }
.la-calendar-sync:hover .la-calendar-sync__head, .la-calendar-sync.la-on .la-calendar-sync__head { animation: la-calendar-sync-head 1.25s both; }
.la-calendar-sync:hover .la-calendar-sync__arrows, .la-calendar-sync.la-on .la-calendar-sync__arrows { animation: la-calendar-sync-arrows 1.25s both; }
@keyframes la-calendar-sync-page {
  0% { transform: none; animation-timing-function: linear; }
  38.4% { transform: none; animation-timing-function: ease-out; }
  41.6% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  41.6% { transform: none; animation-timing-function: linear; }
  68% { transform: none; animation-timing-function: ease-out; }
  71.2% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  83.2%, 100% { transform: none; }
}
@keyframes la-calendar-sync-show-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  21.768% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  38.4% { opacity: 1; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  39.2% { opacity: 0; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  41.6% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  51.368% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  68% { opacity: 1; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  68.8%, 100% { opacity: 0; transform: translateY(-12px) skewY(0deg); }
}
@keyframes la-calendar-sync-head {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  12% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  21.768% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  34.176% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  34.44% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  38.4% { opacity: 1; transform: none; animation-timing-function: linear; }
  41.6% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  51.368% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  63.776% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  64.04% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  68%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-sync-arrows {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(25deg) scale(.9); animation-timing-function: cubic-bezier(.5, 0, .85, .85); }
  24% { transform: rotate(-80deg) scale(.82); animation-timing-function: linear; }
  51.2% { transform: rotate(-290deg) scale(.82); animation-timing-function: cubic-bezier(.25, .5, .6, .9); }
  68% { transform: rotate(-345deg) scale(.93); animation-timing-function: cubic-bezier(.3, .2, .4, 1); }
  79.2% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-sync .la-calendar-sync__page, .la-calendar-sync .la-calendar-sync__fx-leaf, .la-calendar-sync .la-calendar-sync__head, .la-calendar-sync .la-calendar-sync__arrows { animation: none !important; } }
`

export function CalendarSyncIcon({ size = 24, animate, className, ...props }: CalendarSyncIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-calendar-sync${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-calendar-sync-beside-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle cx="16" cy="16" r="7.4" fill="#000" stroke="none" />
          <path fill="#000" stroke="none" d="M16 9.5h8V24h-8z" />
        </mask>
      </defs>
      <g className="la-calendar-sync__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <path d="M21 8.517V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.517" />
        <path className="la-calendar-sync__head" d="M3 9h4" />
        <g mask={`url(#la-calendar-sync-beside-${uid})`}>
          <path className="la-calendar-sync__fx-leaf" d="M3 21h18" />
        </g>
      </g>
      <g className="la-calendar-sync__arrows">
        <path d="M11 10v4h4" />
        <path d="m11 14 1.535-1.605a5 5 0 0 1 8 1.5" />
        <path d="m21 18-1.535 1.605a5 5 0 0 1-8-1.5" />
        <path d="M21 22v-4h-4" />
      </g>
    </svg>
  )
}

export default CalendarSyncIcon
