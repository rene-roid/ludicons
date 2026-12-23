import { useId, type SVGProps } from 'react'

export interface WrenchOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No repairs today: the slash pulls back and the wrench gets a nut in its jaws and starts to crank it like its
// sibling, but the slash strikes it down mid-turn and the nut is knocked flying.
const css = `
.la-wrench-off { overflow: visible; }
.la-wrench-off .la-wrench-off__fx-whole { opacity: 0; }
.la-wrench-off:hover .la-wrench-off__fx-whole, .la-wrench-off.la-on .la-wrench-off__fx-whole { opacity: 1; }
.la-wrench-off .la-wrench-off__fx-on { opacity: 0; }
.la-wrench-off__wrench { transform-box: view-box; transform-origin: 19px 5px; }
.la-wrench-off .la-wrench-off__fx-nut { transform-box: view-box; transform-origin: 19px 5px; opacity: 0; }
.la-wrench-off .la-wrench-off__fx-grip { transform-box: view-box; transform-origin: 19px 5px; transform: scale(0); }
.la-wrench-off:hover .la-wrench-off__slash, .la-wrench-off.la-on .la-wrench-off__slash { animation: la-wrench-off-slash 1.2s both; }
.la-wrench-off:hover .la-wrench-off__cut, .la-wrench-off.la-on .la-wrench-off__cut { animation: la-wrench-off-cut 1.2s both; }
.la-wrench-off:hover .la-wrench-off__off, .la-wrench-off.la-on .la-wrench-off__off { animation: la-wrench-off-off 1.2s both; }
.la-wrench-off:hover .la-wrench-off__fx-on, .la-wrench-off.la-on .la-wrench-off__fx-on { animation: la-wrench-off-on 1.2s both; }
.la-wrench-off:hover .la-wrench-off__wrench, .la-wrench-off.la-on .la-wrench-off__wrench { animation: la-wrench-off-wrench 1.2s both; }
.la-wrench-off:hover .la-wrench-off__fx-nut, .la-wrench-off.la-on .la-wrench-off__fx-nut { animation: la-wrench-off-nut 1.2s both; }
.la-wrench-off:hover .la-wrench-off__fx-grip, .la-wrench-off.la-on .la-wrench-off__fx-grip { animation: la-wrench-off-grip 1.2s both; }
@keyframes la-wrench-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; opacity: 1; animation-timing-function: steps(1, end); }
  12.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; opacity: 0; animation-timing-function: steps(1, end); }
  62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-wrench-off-cut {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; opacity: 0; animation-timing-function: steps(1, end); }
  62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-wrench-off-off {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12% { opacity: 0; animation-timing-function: steps(1, end); }
  70% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-wrench-off-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12% { opacity: 1; animation-timing-function: steps(1, end); }
  70% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-wrench-off-wrench {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56%, 100% { transform: none; }
}
@keyframes la-wrench-off-nut {
  0% { opacity: 0; transform: rotate(-60deg) scale(.3); animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: rotate(-60deg) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 28% { opacity: 1; transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 67% { opacity: 1; transform: rotate(39deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84% { opacity: 1; transform: translate(6px, -4px) rotate(160deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; transform: translate(9px, 8px) rotate(240deg) scale(.5); animation-timing-function: steps(1, end); }
  95.1%, 100% { opacity: 0; transform: translate(9px, 8px) rotate(240deg) scale(.5); }
}
@keyframes la-wrench-off-grip {
  0%, 12% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 69% { transform: none; animation-timing-function: steps(1, end); }
  70%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-wrench-off .la-wrench-off__slash, .la-wrench-off .la-wrench-off__cut, .la-wrench-off .la-wrench-off__off, .la-wrench-off .la-wrench-off__fx-on, .la-wrench-off .la-wrench-off__wrench, .la-wrench-off .la-wrench-off__fx-nut, .la-wrench-off .la-wrench-off__fx-grip { animation: none !important; } }
`

export function WrenchOffIcon({ size = 24, animate, className, ...props }: WrenchOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gripId = `la-wrench-off-grip-${uid}`
  const cutId = `la-wrench-off-cut-${uid}`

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
      className={`la-wrench-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={gripId} maskUnits="userSpaceOnUse" stroke="none" x="-8" y="-8" width="44" height="44">
          <rect x="-8" y="-8" width="44" height="44" fill="white" />
          <circle className="la-wrench-off__fx-grip" cx="19" cy="5" r="3.9" fill="black" />
        </mask>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="-8" y="-8" width="44" height="44">
          <rect x="-8" y="-8" width="44" height="44" fill="white" stroke="none" />
          <path className="la-wrench-off__cut" pathLength={1} d="m2 2 20 20" stroke="black" strokeWidth={5.6} />
        </mask>
      </defs>
      <g className="la-wrench-off__off">
        <path d="M10.747 5.093a6 6 0 0 1 6.841-2.882c.438.12.54.662.219.984L14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-2.882 6.842" />
        <path d="m13.5 13.5-7.88 7.88a1 1 0 0 1-2.999-3l7.88-7.88" />
      </g>
      {/* the whole wrench at work, and its nut */}
      <g className="la-wrench-off__fx-on" mask={`url(#${cutId})`}>
        <g mask={`url(#${gripId})`}>
          <path className="la-wrench-off__wrench la-wrench-off__fx-whole" d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />
        </g>
      </g>
      <path className="la-wrench-off__fx-nut" fill="currentColor" fillRule="evenodd" stroke="none" d="M22.10 5.00 20.55 7.68 17.45 7.68 15.90 5.00 17.45 2.32 20.55 2.32zM19 3.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 1 0 0-2.4z" />
      <path className="la-wrench-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default WrenchOffIcon
