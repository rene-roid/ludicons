import { type SVGProps, useId } from 'react'

export interface WifiOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Connection lost: the slash is pulled back, the cut waves heal (__fx pieces) and are drawn into the dot, which
// bursts into a solid fan of signal as in wifi; then the slash strikes clean through it, everything is knocked along
// the cut, and the ink drains away from the cut until only the cut-up waves are left.
const css = `
.la-wifi-off .la-wifi-off__big, .la-wifi-off .la-wifi-off__mid, .la-wifi-off .la-wifi-off__small { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-off .la-wifi-off__fx-heal-far { opacity: 0; }
.la-wifi-off .la-wifi-off__fx-heal-near { opacity: 0; }
.la-wifi-off .la-wifi-off__dot { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-off .la-wifi-off__fx-fan { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-off .la-wifi-off__fx-fan { opacity: 0; }
.la-wifi-off .la-wifi-off__fx-ripple { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-off .la-wifi-off__fx-ripple { transform: scale(0); }
.la-wifi-off .la-wifi-off__fx-cut { opacity: 0; }
.la-wifi-off:hover .la-wifi-off__slash, .la-wifi-off.la-on .la-wifi-off__slash { animation: la-wifi-off-slash 1.25s both; }
.la-wifi-off:hover .la-wifi-off__big, .la-wifi-off.la-on .la-wifi-off__big { animation: la-wifi-off-big 1.25s both; }
.la-wifi-off:hover .la-wifi-off__mid, .la-wifi-off.la-on .la-wifi-off__mid { animation: la-wifi-off-mid 1.25s both; }
.la-wifi-off:hover .la-wifi-off__small, .la-wifi-off.la-on .la-wifi-off__small { animation: la-wifi-off-small 1.25s both; }
.la-wifi-off:hover .la-wifi-off__fx-heal-far, .la-wifi-off.la-on .la-wifi-off__fx-heal-far { animation: la-wifi-off-heal-far-show 1.25s both; }
.la-wifi-off:hover .la-wifi-off__fx-heal-near, .la-wifi-off.la-on .la-wifi-off__fx-heal-near { animation: la-wifi-off-heal-near-show 1.25s both; }
.la-wifi-off:hover .la-wifi-off__dot, .la-wifi-off.la-on .la-wifi-off__dot { animation: la-wifi-off-thump 1.25s both; }
.la-wifi-off:hover .la-wifi-off__fx-fan, .la-wifi-off.la-on .la-wifi-off__fx-fan { animation: la-wifi-off-fan 1.25s both; }
.la-wifi-off:hover .la-wifi-off__fx-ripple, .la-wifi-off.la-on .la-wifi-off__fx-ripple { animation: la-wifi-off-ripple 1.25s both; }
.la-wifi-off:hover .la-wifi-off__jolt, .la-wifi-off.la-on .la-wifi-off__jolt { animation: la-wifi-off-jolt 1.25s both; }
.la-wifi-off:hover .la-wifi-off__fx-cut, .la-wifi-off.la-on .la-wifi-off__fx-cut { animation: la-wifi-off-drain 1.25s both; }
@keyframes la-wifi-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  12% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  12.08% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  55.2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.8%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-wifi-off-big {
  0% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  15.2% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  18% { opacity: 1; transform: scale(0.929); stroke-width: 2.154; animation-timing-function: linear; }
  20.8% { opacity: 1; transform: scale(0.751); stroke-width: 2.663; animation-timing-function: linear; }
  23.6% { opacity: 1; transform: scale(0.484); stroke-width: 4.135; animation-timing-function: linear; }
  26.4% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  81.6% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  81.68%, 100% { opacity: 1; transform: none; stroke-width: 2; }
}
@keyframes la-wifi-off-mid {
  0% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  13.6% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  16% { opacity: 1; transform: scale(0.934); stroke-width: 2.141; animation-timing-function: linear; }
  18.4% { opacity: 1; transform: scale(0.77); stroke-width: 2.597; animation-timing-function: linear; }
  20.8% { opacity: 1; transform: scale(0.523); stroke-width: 3.822; animation-timing-function: linear; }
  23.2% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  81.6% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  81.68%, 100% { opacity: 1; transform: none; stroke-width: 2; }
}
@keyframes la-wifi-off-small {
  0% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  12% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  14.67% { opacity: 1; transform: scale(0.917); stroke-width: 2.181; animation-timing-function: linear; }
  17.33% { opacity: 1; transform: scale(0.711); stroke-width: 2.814; animation-timing-function: linear; }
  20% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  81.6% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  81.68%, 100% { opacity: 1; transform: none; stroke-width: 2; }
}
@keyframes la-wifi-off-heal-far-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; animation-timing-function: steps(1, end); }
  32%, 100% { opacity: 0; }
}
@keyframes la-wifi-off-heal-near-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.8% { opacity: 1; animation-timing-function: steps(1, end); }
  32%, 100% { opacity: 0; }
}
@keyframes la-wifi-off-thump {
  0% { transform: none; animation-timing-function: linear; }
  13.6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.6% { transform: scale(2.1); animation-timing-function: linear; }
  28% { transform: scale(2.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { transform: scale(1.3); animation-timing-function: linear; }
  60.8% { transform: scale(1.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.6%, 100% { transform: none; }
}
@keyframes la-wifi-off-fan {
  0% { opacity: 0; transform: scale(0.08); animation-timing-function: steps(1, end); }
  26.4% { opacity: 1; transform: scale(0.08); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 0; transform: none; }
}
@keyframes la-wifi-off-ripple {
  0% { transform: scale(0); animation-timing-function: linear; }
  36% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .3, .7, .8); }
  56% { transform: scale(1.5); animation-timing-function: steps(1, end); }
  56.08%, 100% { transform: scale(0); }
}
@keyframes la-wifi-off-jolt {
  0% { transform: none; animation-timing-function: linear; }
  60.32% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.8% { transform: translate(0.9px, 0.9px); animation-timing-function: linear; }
  69.6% { transform: translate(0.9px, 0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.2%, 100% { transform: none; }
}
@keyframes la-wifi-off-drain {
  0% { stroke-width: 5.2; opacity: 0; animation-timing-function: steps(1, end); }
  60.8% { stroke-width: 5.2; opacity: 1; animation-timing-function: linear; }
  69.6% { stroke-width: 5.2; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  90% { stroke-width: 24; opacity: 1; animation-timing-function: steps(1, end); }
  90.48%, 100% { stroke-width: 5.2; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-off .la-wifi-off__slash, .la-wifi-off .la-wifi-off__big, .la-wifi-off .la-wifi-off__mid, .la-wifi-off .la-wifi-off__small, .la-wifi-off .la-wifi-off__fx-heal-far, .la-wifi-off .la-wifi-off__fx-heal-near, .la-wifi-off .la-wifi-off__dot, .la-wifi-off .la-wifi-off__fx-fan, .la-wifi-off .la-wifi-off__fx-ripple, .la-wifi-off .la-wifi-off__jolt, .la-wifi-off .la-wifi-off__fx-cut { animation: none !important; } }
`

export function WifiOffIcon({ size = 24, animate, className, ...props }: WifiOffIconProps) {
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
      className={`la-wifi-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-wifi-off-ripple-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle className="la-wifi-off__fx-ripple" cx="12" cy="20" r="12.2" stroke="#000" strokeWidth={2.4} />
          <path className="la-wifi-off__fx-cut" stroke="#000" d="m-4-4 32 32" />
        </mask>
      </defs>
      <g className="la-wifi-off__jolt">
        <g mask={`url(#la-wifi-off-ripple-${uid})`}>
          <path className="la-wifi-off__fx-fan" fill="currentColor" d="M12 20 2 8.82a15 15 0 0 1 20 0z" />
        </g>
        <g className="la-wifi-off__big">
          <path d="M2 8.82a15 15 0 0 1 4.177-2.643" />
          <path className="la-wifi-off__fx-heal-far" d="M6.177 6.177A15 15 0 0 1 10.712 5.056" />
          <path d="M22 8.82a15 15 0 0 0-11.288-3.764" />
        </g>
        <g className="la-wifi-off__mid">
          <path d="M5 12.859a10 10 0 0 1 5.17-2.69" />
          <path className="la-wifi-off__fx-heal-near" d="M10.17 10.169A10 10 0 0 1 16.993 11.336" />
          <path d="M19 12.859a10 10 0 0 0-2.007-1.523" />
        </g>
        <path className="la-wifi-off__small" d="M8.5 16.429a5 5 0 0 1 7 0" />
        <path className="la-wifi-off__dot" d="M12 20h.01" />
      </g>
      <path className="la-wifi-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default WifiOffIcon
