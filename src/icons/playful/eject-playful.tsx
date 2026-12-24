import type { SVGProps } from 'react'

export interface EjectPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ejector seat: the arrow is pressed down on its bar and fired out of the top of the frame, then comes sailing
// back down under a parachute, touches down, the chute folds up behind it and it swells back to size.
const css = `
.la-eject-playful .la-eject-playful__rig { transform-box: view-box; transform-origin: 12px 11px; }
.la-eject-playful { overflow: visible; }
.la-eject-playful .la-eject-playful__fx-chute, .la-eject-playful .la-eject-playful__fx-solid { opacity: 0; }
.la-eject-playful .la-eject-playful__fx-chute, .la-eject-playful .la-eject-playful__arrow { transform-box: view-box; transform-origin: 12px 14px; }
.la-eject-playful .la-eject-playful__fx-solid { transform-box: view-box; transform-origin: 12px 9.7px; }
.la-eject-playful .la-eject-playful__fx-chute { transform-origin: 12px -3px; }
.la-eject-playful:hover .la-eject-playful__arrow, .la-eject-playful.la-on .la-eject-playful__arrow { animation: la-eject-playful-arrow 1.35s both; }
.la-eject-playful:hover .la-eject-playful__bar, .la-eject-playful.la-on .la-eject-playful__bar { animation: la-eject-playful-bar 1.35s both; }
.la-eject-playful:hover .la-eject-playful__fx-solid, .la-eject-playful.la-on .la-eject-playful__fx-solid { animation: la-eject-playful-solid 1.35s both; }
.la-eject-playful:hover .la-eject-playful__fx-chute, .la-eject-playful.la-on .la-eject-playful__fx-chute { animation: la-eject-playful-chute 1.35s both; }
.la-eject-playful:hover .la-eject-playful__rig, .la-eject-playful.la-on .la-eject-playful__rig { animation: la-eject-playful-fold 1.35s both; }
@keyframes la-eject-playful-arrow {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.63%, 13.33% { opacity: 1; transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  24.44% { opacity: 1; transform: translate(0px, -17px); animation-timing-function: steps(1, end); }
  24.52% { opacity: 0; transform: translate(0px, -17px); animation-timing-function: steps(1, end); }
  72.59% { opacity: 1; transform: scale(.42); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.41%, 100% { opacity: 1; transform: none; }
}
@keyframes la-eject-playful-solid {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  72.59% { opacity: 1; transform: none; animation-timing-function: linear; }
  83.7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  97.04% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  97.11%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-eject-playful-chute {
  0% { opacity: 0; transform: translate(0px, -19px); animation-timing-function: steps(1, end); }
  29.63% { opacity: 1; transform: translate(0px, -19px) rotate(-7deg); animation-timing-function: cubic-bezier(.2, .5, .6, .8); }
  50.37% { opacity: 1; transform: translate(0px, -7px) rotate(6deg); animation-timing-function: cubic-bezier(.4, .4, .5, 1); }
  71.11% { opacity: 1; transform: translate(0px, 0px) rotate(0deg); animation-timing-function: linear; }
  85.93% { opacity: 1; transform: translate(0px, 0px) rotate(0deg); animation-timing-function: steps(1, end); }
  86%, 100% { opacity: 0; transform: none; }
}
@keyframes la-eject-playful-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.63%, 13.33% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.22% { transform: none; animation-timing-function: linear; }
  66.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.59% { transform: translate(0px, .8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.93%, 100% { transform: none; }
}
@keyframes la-eject-playful-fold {
  0%, 72.22% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  85.19% { transform: scale(0); animation-timing-function: steps(1, end); }
  86.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-eject-playful .la-eject-playful__rig, .la-eject-playful .la-eject-playful__arrow, .la-eject-playful .la-eject-playful__bar, .la-eject-playful .la-eject-playful__fx-solid, .la-eject-playful .la-eject-playful__fx-chute { animation: none !important; } }
`

export function EjectPlayfulIcon({ size = 24, animate, className, ...props }: EjectPlayfulIconProps) {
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
      className={`la-eject-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-eject-playful__arrow">
        <path d="M4 13a1 1 0 0 1-.72-1.695l7.257-7.668a2 2 0 0 1 2.926 0l7.256 7.668A1 1 0 0 1 20 13z" />
        <path className="la-eject-playful__fx-solid" fill="currentColor" stroke="none" d="M4 13a1 1 0 0 1-.72-1.695l7.257-7.668a2 2 0 0 1 2.926 0l7.256 7.668A1 1 0 0 1 20 13z" />
      </g>
      <rect className="la-eject-playful__bar" x="3" y="17" width="18" height="4" rx="1" />
      <g className="la-eject-playful__fx-chute">
        <g className="la-eject-playful__rig">
        <path className="la-eject-playful__fx-chute-canopy" fill="currentColor" strokeWidth={1} d="M3.5 5.5C3.5 2.5 7 .5 12 .5s8.5 2 8.5 5q-2.1-1.5-4.25 0-2.1-1.5-4.25 0-2.1-1.5-4.25 0-2.1-1.5-4.25 0z" />
        <path className="la-eject-playful__fx-chute-cords" strokeWidth={1.3} d="M4.3 6.5 12 10.5l7.7-4M12 6.5v4" />
        </g>
        <path className="la-eject-playful__fx-chute-seat" fill="currentColor" strokeWidth={1.2} d="M12 10 15.9 14H8.1z" />
      </g>
    </svg>
  )
}

export default EjectPlayfulIcon
