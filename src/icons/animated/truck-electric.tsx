import { useId, type SVGProps } from 'react'

export interface TruckElectricIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charging up: the bolt strikes down into the truck three times and every strike fills the body with a third more
// solid charge, until it is packed full round the bolt; it stands there charged, then the charge runs down again.
const css = `
.la-truck-electric__fx-charge { opacity: 0; transform-box: view-box; transform-origin: 8px 18.5px; }
.la-truck-electric:hover .la-truck-electric__bolt, .la-truck-electric.la-on .la-truck-electric__bolt { animation: la-truck-electric-strike 1.2s both; }
.la-truck-electric:hover .la-truck-electric__fx-charge, .la-truck-electric.la-on .la-truck-electric__fx-charge { animation: la-truck-electric-charge 1.2s both; }
@keyframes la-truck-electric-strike {
0% { transform: none; }
2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
9% { transform: translate(-.4px, -1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
14% { transform: translate(1.4px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
20% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
27% { transform: translate(-.4px, -1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
32% { transform: translate(1.4px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
38% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
45% { transform: translate(-.4px, -1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
50% { transform: translate(1.4px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
62%, 100% { transform: none; }
}
@keyframes la-truck-electric-charge {
0%, 13.9% { opacity: 0; transform: scaleY(0); }
14% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
22%, 32% { opacity: 1; transform: scaleY(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
40%, 50% { opacity: 1; transform: scaleY(.68); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
58%, 76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
96% { opacity: 1; transform: scaleY(.1); }
96.1%, 100% { opacity: 0; transform: scaleY(0); }
}
@media (prefers-reduced-motion: reduce) { .la-truck-electric .la-truck-electric__bolt, .la-truck-electric .la-truck-electric__fx-charge { animation: none !important; } }
`

export function TruckElectricIcon({ size = 24, animate, className, ...props }: TruckElectricIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bodyId = `la-truck-electric-body-${uid}`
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
      className={`la-truck-electric${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the body the charge fills: up to the walls, clear of the bolt and out of the wheel */}
        <mask id={bodyId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M9 5h3a2 2 0 0 1 2 2v12H3a1 1 0 0 1-1-1v-5l5.4-2.6z" fill="#fff" stroke="none" />
          <circle cx="7" cy="19" r="2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${bodyId})`}>
        <rect className="la-truck-electric__fx-charge" x="2" y="5" width="12" height="13.5" fill="currentColor" stroke="none" />
      </g>
      <path d="M14 19V7a2 2 0 0 0-2-2H9" />
      <path d="M15 19H9" />
      <path d="M19 19h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 9.38a1 1 0 0 0-.78-.38H14" />
      <path d="M2 13v5a1 1 0 0 0 1 1h2" />
      <path className="la-truck-electric__bolt" d="M4 3 2.15 5.15a.495.495 0 0 0 .35.86h2.15a.47.47 0 0 1 .35.86L3 9.02" />
      <circle cx="17" cy="19" r="2" />
      <circle cx="7" cy="19" r="2" />
    </svg>
  )
}

export default TruckElectricIcon
