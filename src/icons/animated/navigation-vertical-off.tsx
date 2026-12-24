import { type SVGProps, useId } from 'react'

export interface NavigationVerticalOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signal lost: the slash pulls out, the cuts heal and the arrow sets off along its route like navigation-vertical, a
// solid marker drawing the road behind it; just before the last corner the slash strikes it, the road is gone and it
// is thrown back to where it was.
const css = `
.la-navigation-vertical-off .la-navigation-vertical-off__fx-whole, .la-navigation-vertical-off .la-navigation-vertical-off__fx-trail, .la-navigation-vertical-off .la-navigation-vertical-off__fx-solid, .la-navigation-vertical-off .la-navigation-vertical-off__fx-slot { opacity: 0; }
.la-navigation-vertical-off .la-navigation-vertical-off__arrow { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-navigation-vertical-off:hover .la-navigation-vertical-off__slash, .la-navigation-vertical-off.la-on .la-navigation-vertical-off__slash { animation: la-navigation-vertical-off-slash 1.1s both; }
.la-navigation-vertical-off:hover .la-navigation-vertical-off__jolt, .la-navigation-vertical-off.la-on .la-navigation-vertical-off__jolt { animation: la-navigation-vertical-off-jolt 1.1s both; }
.la-navigation-vertical-off:hover .la-navigation-vertical-off__cut, .la-navigation-vertical-off.la-on .la-navigation-vertical-off__cut { animation: la-navigation-vertical-off-cut 1.1s both; }
.la-navigation-vertical-off:hover .la-navigation-vertical-off__fx-whole, .la-navigation-vertical-off.la-on .la-navigation-vertical-off__fx-whole { animation: la-navigation-vertical-off-prop-whole 1.1s both; }
.la-navigation-vertical-off:hover .la-navigation-vertical-off__fx-slot, .la-navigation-vertical-off.la-on .la-navigation-vertical-off__fx-slot { animation: la-navigation-vertical-off-prop-slot 1.1s both; }
.la-navigation-vertical-off:hover .la-navigation-vertical-off__fx-solid, .la-navigation-vertical-off.la-on .la-navigation-vertical-off__fx-solid { animation: la-navigation-vertical-off-prop-solid 1.1s both; }
.la-navigation-vertical-off:hover .la-navigation-vertical-off__arrow, .la-navigation-vertical-off.la-on .la-navigation-vertical-off__arrow { animation: la-navigation-vertical-off-arrow 1.1s both; }
.la-navigation-vertical-off:hover .la-navigation-vertical-off__fx-trail, .la-navigation-vertical-off.la-on .la-navigation-vertical-off__fx-trail { animation: la-navigation-vertical-off-prop-trail 1.1s both; }
@keyframes la-navigation-vertical-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  10.09% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  56.36% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.73%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-navigation-vertical-off-jolt {
  0% { transform: none; animation-timing-function: linear; }
  62.73% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.27% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.45%, 100% { transform: none; }
}
@keyframes la-navigation-vertical-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  81.82% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-navigation-vertical-off-prop-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  81.82% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-navigation-vertical-off-prop-slot {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  62.73% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-navigation-vertical-off-prop-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.91% { opacity: 1; animation-timing-function: steps(1, end); }
  62.73% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-navigation-vertical-off-arrow {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  11.82% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.27% { transform: translate(-6.5px, 6px) rotate(0deg) scale(.4); stroke-width: 3.5px; animation-timing-function: linear; }
  32.34% { transform: translate(-6.5px, 2.91px) rotate(0.7deg) scale(.4); stroke-width: 3.5px; animation-timing-function: linear; }
  37.4% { transform: translate(-5.42px, 0.18px) rotate(53.1deg) scale(.4); stroke-width: 3.5px; animation-timing-function: linear; }
  42.47% { transform: translate(-2.61px, -0.5px) rotate(89.55deg) scale(.4); stroke-width: 3.5px; animation-timing-function: linear; }
  47.53% { transform: translate(0.18px, -0.5px) rotate(90deg) scale(.4); stroke-width: 3.5px; animation-timing-function: linear; }
  52.6% { transform: translate(2.75px, -0.52px) rotate(86.2deg) scale(.4); stroke-width: 3.5px; animation-timing-function: linear; }
  57.66% { transform: translate(5px, -1.07px) rotate(61.79deg) scale(.4); stroke-width: 3.5px; animation-timing-function: linear; }
  62.73% { transform: translate(5.9px, -1.9px) rotate(34deg) scale(.4); stroke-width: 3.5px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81.82%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-navigation-vertical-off-prop-trail {
  0% { opacity: 0; stroke-dasharray: 0.01 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  27.27% { opacity: 1; stroke-dasharray: 0.01 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  32.34% { opacity: 1; stroke-dasharray: 0.14 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  37.4% { opacity: 1; stroke-dasharray: 0.27 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  42.47% { opacity: 1; stroke-dasharray: 0.4 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  47.53% { opacity: 1; stroke-dasharray: 0.52 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  52.6% { opacity: 1; stroke-dasharray: 0.63 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  57.66% { opacity: 1; stroke-dasharray: 0.74 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  62.64% { opacity: 1; stroke-dasharray: 0.79 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  62.73%, 100% { opacity: 0; stroke-dasharray: 0.79 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-navigation-vertical-off .la-navigation-vertical-off__slash, .la-navigation-vertical-off .la-navigation-vertical-off__jolt, .la-navigation-vertical-off .la-navigation-vertical-off__cut, .la-navigation-vertical-off .la-navigation-vertical-off__fx-whole, .la-navigation-vertical-off .la-navigation-vertical-off__fx-slot, .la-navigation-vertical-off .la-navigation-vertical-off__fx-solid, .la-navigation-vertical-off .la-navigation-vertical-off__arrow, .la-navigation-vertical-off .la-navigation-vertical-off__fx-trail { animation: none !important; } }
`

export function NavigationVerticalOffIcon({ size = 24, animate, className, ...props }: NavigationVerticalOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-navigation-vertical-off-slot-${uid}`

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
      className={`la-navigation-vertical-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={slotId} maskUnits="userSpaceOnUse" stroke="none" x="-12" y="-12" width="48" height="48" >
          <rect x="-12" y="-12" width="48" height="48" fill="white" stroke="none" />
          <path className="la-navigation-vertical-off__fx-slot" stroke="black" strokeWidth={3.2} d="m5 2.8 17 17" />
        </mask>
      </defs>
      <g className="la-navigation-vertical-off__jolt">
        <g className="la-navigation-vertical-off__cut">
          <path d="m10.26 4.6.81-1.98a1 1 0 0 1 1.86 0l3.25 7.9" />
          <path d="M20 19.97a1 1 0 0 1-1.43.93l-5.28-2.5a3 3 0 0 0-2.58 0l-5.28 2.5a1 1 0 0 1-1.36-1.28L8.61 8.61" />
        </g>
        <path className="la-navigation-vertical-off__fx-trail" pathLength={1} d="M5.5 18.5V15.5C5.5 12.7 7 12 9.5 12H14C17 12 18.5 11 18.5 8.5V6" />
        <g mask={`url(#${slotId})`}>
          <g className="la-navigation-vertical-off__arrow">
            <path className="la-navigation-vertical-off__fx-solid" fill="currentColor" stroke="none" d="M5.43 20.9a1 1 0 0 1-1.36-1.28l7-17a1 1 0 0 1 1.85 0l7 17a1 1 0 0 1-1.35 1.28l-5.28-2.5a3 3 0 0 0-2.58 0z" />
            <path className="la-navigation-vertical-off__fx-whole" d="M5.43 20.9a1 1 0 0 1-1.36-1.28l7-17a1 1 0 0 1 1.85 0l7 17a1 1 0 0 1-1.35 1.28l-5.28-2.5a3 3 0 0 0-2.58 0z" />
          </g>
        </g>
        <path className="la-navigation-vertical-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default NavigationVerticalOffIcon
