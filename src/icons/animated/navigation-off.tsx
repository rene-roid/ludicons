import { type SVGProps, useId } from 'react'

export interface NavigationOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signal lost: the slash pulls out, the cuts heal and the arrow sets off along its route like navigation, a solid
// marker drawing the road behind it; half way the slash strikes, the road is gone and the arrow is thrown back to
// where it was.
const css = `
.la-navigation-off .la-navigation-off__arrow { transform-box: view-box; transform-origin: 12.5px 11.5px; }
.la-navigation-off .la-navigation-off__fx-whole { opacity: 0; }
.la-navigation-off .la-navigation-off__fx-trail, .la-navigation-off .la-navigation-off__fx-solid { opacity: 0; }
.la-navigation-off .la-navigation-off__fx-slot { opacity: 0; }
.la-navigation-off:hover .la-navigation-off__fx-solid, .la-navigation-off.la-on .la-navigation-off__fx-solid { animation: la-navigation-off-solid 1.1s both; }
.la-navigation-off:hover .la-navigation-off__slash, .la-navigation-off.la-on .la-navigation-off__slash { animation: la-navigation-off-slash 1.1s both; }
.la-navigation-off:hover .la-navigation-off__jolt, .la-navigation-off.la-on .la-navigation-off__jolt { animation: la-navigation-off-jolt 1.1s both; }
.la-navigation-off:hover .la-navigation-off__fx-whole, .la-navigation-off.la-on .la-navigation-off__fx-whole { animation: la-navigation-off-whole-show 1.1s both; }
.la-navigation-off:hover .la-navigation-off__cut, .la-navigation-off.la-on .la-navigation-off__cut { animation: la-navigation-off-cut-hide 1.1s both; }
.la-navigation-off:hover .la-navigation-off__fx-slot, .la-navigation-off.la-on .la-navigation-off__fx-slot { animation: la-navigation-off-slot 1.1s both; }
.la-navigation-off:hover .la-navigation-off__arrow, .la-navigation-off.la-on .la-navigation-off__arrow { animation: la-navigation-off-drive 1.1s both; }
.la-navigation-off:hover .la-navigation-off__fx-trail, .la-navigation-off.la-on .la-navigation-off__fx-trail { animation: la-navigation-off-trail 1.1s both; }
@keyframes la-navigation-off-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.91% { opacity: 1; animation-timing-function: steps(1, end); }
  62.73%, 100% { opacity: 0; }
}
@keyframes la-navigation-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  10.09% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  56.36% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.73%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-navigation-off-jolt {
  0% { transform: none; animation-timing-function: linear; }
  62.73% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.27% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.45%, 100% { transform: none; }
}
@keyframes la-navigation-off-whole-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  81.82%, 100% { opacity: 0; }
}
@keyframes la-navigation-off-cut-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  81.82%, 100% { opacity: 1; }
}
@keyframes la-navigation-off-slot {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  62.73%, 100% { opacity: 1; }
}
@keyframes la-navigation-off-drive {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  11.82% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  27.27% { transform: translate(-7px, 7px) rotate(45deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  30.5% { transform: translate(-5.08px, 7px) rotate(45deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  33.72% { transform: translate(-3.2px, 6.95px) rotate(37.67deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  36.94% { transform: translate(-1.53px, 6.29px) rotate(4.38deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  40.17% { transform: translate(-0.69px, 4.82px) rotate(-30.7deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  43.39% { transform: translate(-0.5px, 3.23px) rotate(-43.94deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  46.61% { transform: translate(-0.5px, 1.79px) rotate(-45deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  49.83% { transform: translate(-0.5px, 0.54px) rotate(-45deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  53.06% { transform: translate(-0.5px, -0.49px) rotate(-45deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  56.28% { transform: translate(-0.5px, -1.26px) rotate(-45deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  59.5% { transform: translate(-0.5px, -1.75px) rotate(-43.86deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  62.73% { transform: translate(-0.49px, -1.92px) rotate(-43.02deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81.82%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-navigation-off-trail {
  0% { opacity: 0; stroke-dasharray: 0.01 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  27.27% { opacity: 1; stroke-dasharray: 0.01 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  30.5% { opacity: 1; stroke-dasharray: 0.08 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  33.72% { opacity: 1; stroke-dasharray: 0.17 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  36.94% { opacity: 1; stroke-dasharray: 0.25 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  40.17% { opacity: 1; stroke-dasharray: 0.32 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  43.39% { opacity: 1; stroke-dasharray: 0.39 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  46.61% { opacity: 1; stroke-dasharray: 0.46 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  49.83% { opacity: 1; stroke-dasharray: 0.51 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  53.06% { opacity: 1; stroke-dasharray: 0.56 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  56.28% { opacity: 1; stroke-dasharray: 0.59 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  59.5% { opacity: 1; stroke-dasharray: 0.61 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  62.64% { opacity: 1; stroke-dasharray: 0.62 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  62.73%, 100% { opacity: 0; stroke-dasharray: 0.62 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-navigation-off .la-navigation-off__fx-solid, .la-navigation-off .la-navigation-off__slash, .la-navigation-off .la-navigation-off__jolt, .la-navigation-off .la-navigation-off__fx-whole, .la-navigation-off .la-navigation-off__cut, .la-navigation-off .la-navigation-off__fx-slot, .la-navigation-off .la-navigation-off__arrow, .la-navigation-off .la-navigation-off__fx-trail { animation: none !important; } }
`

export function NavigationOffIcon({ size = 24, animate, className, ...props }: NavigationOffIconProps) {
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
      className={`la-navigation-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-navigation-off-slot-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <path className="la-navigation-off__fx-slot" stroke="#000" strokeWidth={6.4} strokeLinecap="butt" d="m4 4 16 16" />
        </mask>
      </defs>
      <g className="la-navigation-off__jolt">
        <g className="la-navigation-off__cut">
          <path d="m11.9 6.25 7.72-3.18a1 1 0 0 1 1.3 1.31l-3.17 7.71" />
          <path d="m16.1 16.1-2.17 5.28a1 1 0 0 1-1.87-.04l-2.03-5.58a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8L7.9 7.9" />
        </g>
        <path className="la-navigation-off__fx-trail" pathLength={1} d="M5.5 18.5H8.5C11.3 18.5 12 17 12 14.5V10C12 7 13 5.5 15.5 5.5H18" />
        <g className="la-navigation-off__fx-whole" mask={`url(#la-navigation-off-slot-${uid})`}>
          <g className="la-navigation-off__arrow">
            <path className="la-navigation-off__fx-solid" fill="currentColor" stroke="none" d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
            <path className="la-navigation-off__fx-whole-shape" d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
          </g>
        </g>
        <path className="la-navigation-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default NavigationOffIcon
