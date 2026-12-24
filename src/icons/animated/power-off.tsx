import { useId, type SVGProps } from 'react'

export interface PowerOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Powered on, then cut off: the slash pulls back, the healed power key boots like its sibling (the upright goes in,
// the ring spins, the button lights up solid), and the slash strikes through it: the light
// opens up from the middle and is gone.
const css = `
.la-power-off .la-power-off__fx-on, .la-power-off .la-power-off__fx-light { opacity: 0; }
.la-power-off .la-power-off__fx-ring, .la-power-off .la-power-off__fx-stem { opacity: 0; }
.la-power-off:hover .la-power-off__fx-ring, .la-power-off.la-on .la-power-off__fx-ring, .la-power-off:hover .la-power-off__fx-stem, .la-power-off.la-on .la-power-off__fx-stem { opacity: 1; }
.la-power-off .la-power-off__fx-stem, .la-power-off .la-power-off__fx-ring, .la-power-off .la-power-off__fx-light { transform-box: view-box; transform-origin: 12px 13px; }
.la-power-off:hover .la-power-off__slash, .la-power-off.la-on .la-power-off__slash { animation: la-power-off-slash 1.2s both; }
.la-power-off:hover .la-power-off__cut, .la-power-off.la-on .la-power-off__cut { animation: la-power-off-cut 1.2s both; }
.la-power-off:hover .la-power-off__off, .la-power-off.la-on .la-power-off__off { animation: la-power-off-off 1.2s both; }
.la-power-off:hover .la-power-off__fx-on, .la-power-off.la-on .la-power-off__fx-on { animation: la-power-off-fx-on 1.2s both; }
.la-power-off:hover .la-power-off__fx-stem, .la-power-off.la-on .la-power-off__fx-stem { animation: la-power-off-fx-stem 1.2s both; }
.la-power-off:hover .la-power-off__fx-ring, .la-power-off.la-on .la-power-off__fx-ring { animation: la-power-off-fx-ring 1.2s both; }
.la-power-off:hover .la-power-off__fx-light, .la-power-off.la-on .la-power-off__fx-light { animation: la-power-off-fx-light 1.2s both; }
.la-power-off .la-power-off__hole { transform-box: view-box; transform-origin: 12px 13px; }
.la-power-off:hover .la-power-off__hole, .la-power-off.la-on .la-power-off__hole { animation: la-power-off-hole 1.2s both; }
@keyframes la-power-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; opacity: 1; animation-timing-function: steps(1, end); }
  14.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; opacity: 0; animation-timing-function: steps(1, end); }
  67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-power-off-cut {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; opacity: 0; animation-timing-function: steps(1, end); }
  67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-power-off-off {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14% { opacity: 0; animation-timing-function: steps(1, end); }
  67%, 100% { opacity: 1; }
}
@keyframes la-power-off-fx-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; }
}
@keyframes la-power-off-fx-stem {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21%, 46% { transform: translateY(6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52%, 100% { transform: none; }
}
@keyframes la-power-off-fx-ring {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  50% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  50.1%, 100% { transform: none; }
}
@keyframes la-power-off-fx-light {
  0% { opacity: 0; transform: scale(.45); animation-timing-function: steps(1, end); }
  51% { opacity: 1; transform: scale(.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 97% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-power-off-hole {
  0%, 72% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-power-off .la-power-off__slash, .la-power-off .la-power-off__cut, .la-power-off .la-power-off__off, .la-power-off .la-power-off__fx-on, .la-power-off .la-power-off__fx-stem, .la-power-off .la-power-off__fx-ring, .la-power-off .la-power-off__fx-light, .la-power-off .la-power-off__hole { animation: none !important; } }
`

export function PowerOffIcon({ size = 24, animate, className, ...props }: PowerOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const stemId = `la-power-off-stem-${uid}`
  const cutId = `la-power-off-cut-${uid}`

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
      className={`la-power-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={stemId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path d="M12 0v12" stroke="black" strokeWidth={5.6} />
          <circle className="la-power-off__hole" cx="12" cy="13" r="10.5" fill="black" stroke="none" />
        </mask>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-power-off__cut" pathLength={1} d="m2 2 20 20" stroke="black" strokeWidth={5.6} />
        </mask>
      </defs>
      <g className="la-power-off__off">
        <path d="M18.36 6.64A9 9 0 0 1 20.77 15" />
        <path d="M6.16 6.16a9 9 0 1 0 12.68 12.68" />
        <path d="M12 2v4" />
      </g>
      {/* the whole power key, switched on */}
      <g className="la-power-off__fx-on" mask={`url(#${cutId})`}>
        <g mask={`url(#${stemId})`}>
          <circle className="la-power-off__fx-light" cx="12" cy="13" r="9.5" fill="currentColor" stroke="none" />
        </g>
        <path className="la-power-off__fx-stem" d="M12 2v10" />
        <path className="la-power-off__fx-ring" d="M18.4 6.6a9 9 0 1 1-12.77.04" />
      </g>
      <path className="la-power-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default PowerOffIcon
