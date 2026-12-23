import { useId, type SVGProps } from 'react'

export interface ZapOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Power cut: the slash pulls back, the healed bolt charges up solid and flashes its comic-book burst twice like its
// sibling, and the slash strikes through it and kills it dead.
const css = `
.la-zap-off .la-zap-off__fx-whole { opacity: 0; }
.la-zap-off:hover .la-zap-off__fx-whole, .la-zap-off.la-on .la-zap-off__fx-whole { opacity: 1; }
.la-zap-off .la-zap-off__fx-on, .la-zap-off .la-zap-off__fx-solid, .la-zap-off .la-zap-off__fx-burst { opacity: 0; }
.la-zap-off .la-zap-off__fx-burst { transform-box: view-box; transform-origin: 12px 12px; }
.la-zap-off:hover .la-zap-off__slash, .la-zap-off.la-on .la-zap-off__slash { animation: la-zap-off-slash 1.2s both; }
.la-zap-off:hover .la-zap-off__cut, .la-zap-off.la-on .la-zap-off__cut { animation: la-zap-off-cut 1.2s both; }
.la-zap-off:hover .la-zap-off__off, .la-zap-off.la-on .la-zap-off__off { animation: la-zap-off-off 1.2s both; }
.la-zap-off:hover .la-zap-off__fx-on, .la-zap-off.la-on .la-zap-off__fx-on { animation: la-zap-off-on 1.2s both; }
.la-zap-off:hover .la-zap-off__fx-solid, .la-zap-off.la-on .la-zap-off__fx-solid { animation: la-zap-off-solid 1.2s both; }
.la-zap-off:hover .la-zap-off__charge, .la-zap-off.la-on .la-zap-off__charge { animation: la-zap-off-charge 1.2s both; }
.la-zap-off:hover .la-zap-off__fx-burst, .la-zap-off.la-on .la-zap-off__fx-burst { animation: la-zap-off-burst 1.2s both; }
@keyframes la-zap-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; opacity: 1; animation-timing-function: steps(1, end); }
  12.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; opacity: 0; animation-timing-function: steps(1, end); }
  74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-zap-off-cut {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; opacity: 0; animation-timing-function: steps(1, end); }
  74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-zap-off-off {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12% { opacity: 0; animation-timing-function: steps(1, end); }
  82% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-zap-off-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12% { opacity: 1; animation-timing-function: steps(1, end); }
  30% { opacity: 0; animation-timing-function: steps(1, end); }
  45% { opacity: 1; animation-timing-function: steps(1, end); }
  51% { opacity: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; animation-timing-function: steps(1, end); }
  82% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-zap-off-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17% { opacity: 1; animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; }
}
@keyframes la-zap-off-charge {
  0%, 17% { transform: translateY(-24px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27%, 100% { transform: none; }
}
@keyframes la-zap-off-burst {
  0% { opacity: 0; transform: scale(.82); animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: scale(.82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  45% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  51% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  62%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zap-off .la-zap-off__slash, .la-zap-off .la-zap-off__cut, .la-zap-off .la-zap-off__off, .la-zap-off .la-zap-off__fx-on, .la-zap-off .la-zap-off__fx-solid, .la-zap-off .la-zap-off__charge, .la-zap-off .la-zap-off__fx-burst { animation: none !important; } }
`

export function ZapOffIcon({ size = 24, animate, className, ...props }: ZapOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const chargeId = `la-zap-off-charge-${uid}`
  const cutId = `la-zap-off-cut-${uid}`
  const holeId = `la-zap-off-hole-${uid}`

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
      className={`la-zap-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={chargeId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect className="la-zap-off__charge" width="24" height="24" fill="white" />
        </mask>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-zap-off__cut" pathLength={1} d="m2 2 20 20" stroke="black" strokeWidth={5.6} />
        </mask>
        <mask id={holeId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path transform="translate(3.84 3.84) scale(.68)" fill="black" stroke="black" strokeWidth={1.2} d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
        </mask>
      </defs>
      <g className="la-zap-off__off">
        <path d="M10.768 5.111 13.44 2.44a1.5 1.5 0 0 1 2.474 1.561l-1.633 4.625" />
        <path d="m18.889 13.232.672-.672A1.5 1.5 0 0 0 18.5 10h-2.844" />
        <path d="m7.94 7.94-3.5 3.499A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l5.5-5.5" />
      </g>
      {/* the whole bolt, live, and its burst */}
      <g className="la-zap-off__fx-on" mask={`url(#${cutId})`}>
        <path className="la-zap-off__fx-whole" d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
        <g mask={`url(#${chargeId})`}>
          <path className="la-zap-off__fx-solid" fill="currentColor" d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
        </g>
      </g>
      <path className="la-zap-off__fx-burst" fill="currentColor" strokeWidth={1} mask={`url(#${holeId})`} d="M12.00 0.50 14.44 4.49 18.05 3.67 18.39 7.36 22.94 8.45 19.90 12.00 21.80 15.18 18.39 16.64 18.76 21.30 14.44 19.51 12.00 22.30 9.56 19.51 5.24 21.30 5.61 16.64 2.20 15.18 4.10 12.00 1.06 8.45 5.61 7.36 5.95 3.67 9.56 4.49z" />
      <path className="la-zap-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default ZapOffIcon
