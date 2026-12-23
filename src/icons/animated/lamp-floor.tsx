import { useId } from 'react'
import type { SVGProps } from 'react'

export interface LampFloorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Who is there? The floor lamp comes on, its solid cone of light drops to the floor, and there, cut out of the light,
// sits a cat, flicking its tail and turning an ear, until it goes dark again.
const css = `
.la-lamp-floor .la-lamp-floor__fx-stub { opacity: 0; }
.la-lamp-floor .la-lamp-floor__fx-cone { opacity: 0; transform-box: view-box; transform-origin: 12px 11.4px; }
.la-lamp-floor .la-lamp-floor__eye { transform-box: fill-box; transform-origin: center; }
.la-lamp-floor .la-lamp-floor__tail { transform-box: view-box; transform-origin: 15px 21px; }
.la-lamp-floor:hover .la-lamp-floor__fx-cone, .la-lamp-floor.la-on .la-lamp-floor__fx-cone { animation: la-lamp-floor-cone 1.3s both; }
.la-lamp-floor:hover .la-lamp-floor__pole, .la-lamp-floor.la-on .la-lamp-floor__pole { animation: la-lamp-floor-pole 1.3s both; }
.la-lamp-floor:hover .la-lamp-floor__fx-stub, .la-lamp-floor.la-on .la-lamp-floor__fx-stub { animation: la-lamp-floor-stub 1.3s both; }
.la-lamp-floor:hover .la-lamp-floor__eye, .la-lamp-floor.la-on .la-lamp-floor__eye { animation: la-lamp-floor-eye 1.3s both; }
.la-lamp-floor:hover .la-lamp-floor__tail, .la-lamp-floor.la-on .la-lamp-floor__tail { animation: la-lamp-floor-tail 1.3s both; }
@keyframes la-lamp-floor-cone {
  0% { opacity: 0; transform: scale(.55, .1); animation-timing-function: steps(1, end); }
  8% { opacity: 1; transform: scale(.55, .1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17% { opacity: 1; transform: none; animation-timing-function: linear; }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; transform: scale(.55, .1); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: scale(.55, .1); }
}
@keyframes la-lamp-floor-pole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  16% { opacity: 0; animation-timing-function: steps(1, end); }
  81%, 100% { opacity: 1; }
}
@keyframes la-lamp-floor-stub {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16% { opacity: 1; animation-timing-function: steps(1, end); }
  81%, 100% { opacity: 0; }
}
@keyframes la-lamp-floor-eye {
  0%, 44% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47% { transform: scaleY(.1); animation-timing-function: linear; }
  50% { transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55%, 100% { transform: none; }
}
@keyframes la-lamp-floor-tail {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-lamp-floor .la-lamp-floor__fx-cone, .la-lamp-floor .la-lamp-floor__pole, .la-lamp-floor .la-lamp-floor__fx-stub, .la-lamp-floor .la-lamp-floor__eye, .la-lamp-floor .la-lamp-floor__tail { animation: none !important; } }
`

export function LampFloorIcon({ size = 24, animate, className, ...props }: LampFloorIconProps) {
  const id = `la-lamp-floor-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-lamp-floor${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cat`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path fill="#000" stroke="none" d="M9.3 12.8 11 14.2H13L14.7 12.8V16.3C14.7 17.2 14.2 17.9 13.6 18.3 15 19.1 15.7 20.3 15.7 21.8H8.3C8.3 20.3 9 19.1 10.4 18.3 9.8 17.9 9.3 17.2 9.3 16.3Z" />
          <path className="la-lamp-floor__tail" stroke="#000" strokeWidth={1.5} d="M15 21.05H16.8Q18.5 21 18.5 19.3V18.6" />
          <circle className="la-lamp-floor__eye" cx="10.85" cy="15.9" r=".62" fill="#fff" stroke="none" />
          <circle className="la-lamp-floor__eye" cx="13.15" cy="15.9" r=".62" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <path className="la-lamp-floor__pole" d="M12 10v12" />
      <path d="M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z" />
      <path className="la-lamp-floor__pole" d="M9 22h6" />
      <path className="la-lamp-floor__fx-stub" d="M12 10v1.6" />
      <path className="la-lamp-floor__fx-cone" fill="currentColor" mask={`url(#${id}-cat)`} d="M7.2 12.4H16.8L22 22H2z" />
    </svg>
  )
}

export default LampFloorIcon
