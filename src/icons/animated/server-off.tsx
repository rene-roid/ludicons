import { type SVGProps, useId } from 'react'

export interface ServerOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Power cut: the slash pulls back, the cut racks heal and run solid with their lights blinking; then the slash
// strikes through them and everything goes dead, the last of the power running out of the bottom.
const css = `
.la-server-off__fx-on { opacity: 0; }
.la-server-off__fx-whole, .la-server-off__fx-lamp { opacity: 0; }
.la-server-off:hover .la-server-off__jolt, .la-server-off.la-on .la-server-off__jolt { animation: la-server-off-jolt 1.15s both; }
.la-server-off:hover .la-server-off__cut, .la-server-off.la-on .la-server-off__cut { animation: la-server-off-cut 1.15s both; }
.la-server-off:hover .la-server-off__fx-whole, .la-server-off.la-on .la-server-off__fx-whole { animation: la-server-off-whole 1.15s both; }
.la-server-off:hover .la-server-off__fx-on, .la-server-off.la-on .la-server-off__fx-on { animation: la-server-off-on 1.15s both; }
.la-server-off:hover .la-server-off__load1, .la-server-off.la-on .la-server-off__load1 { animation: la-server-off-load1 1.15s both; }
.la-server-off:hover .la-server-off__load2, .la-server-off.la-on .la-server-off__load2 { animation: la-server-off-load2 1.15s both; }
.la-server-off:hover .la-server-off__drain, .la-server-off.la-on .la-server-off__drain { animation: la-server-off-drain 1.15s both; }
.la-server-off:hover .la-server-off__a, .la-server-off.la-on .la-server-off__a { animation: la-server-off-a 1.15s both; }
.la-server-off:hover .la-server-off__b, .la-server-off.la-on .la-server-off__b { animation: la-server-off-b 1.15s both; }
.la-server-off:hover .la-server-off__fx-lamp, .la-server-off.la-on .la-server-off__fx-lamp { animation: la-server-off-lamp 1.15s both; }
.la-server-off:hover .la-server-off__led, .la-server-off.la-on .la-server-off__led { animation: la-server-off-led 1.15s both; }
.la-server-off:hover .la-server-off__slash, .la-server-off.la-on .la-server-off__slash { animation: la-server-off-slash 1.15s both; }
@keyframes la-server-off-jolt {
  0% { transform: none; animation-timing-function: steps(1, end); }
  67% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82% { transform: none; }
  100% { transform: none; }
}
@keyframes la-server-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  67% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  67% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-server-off-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16% { opacity: 1; animation-timing-function: steps(1, end); }
  94% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-server-off-load1 {
  0% { transform: translateX(-23px); animation-timing-function: steps(1, end); }
  16% { transform: translateX(-23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28% { transform: none; }
  100% { transform: none; }
}
@keyframes la-server-off-load2 {
  0% { transform: translateX(-23px); animation-timing-function: steps(1, end); }
  22% { transform: translateX(-23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34% { transform: none; }
  100% { transform: none; }
}
@keyframes la-server-off-drain {
  0% { transform: none; animation-timing-function: steps(1, end); }
  72% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@keyframes la-server-off-a {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  28% { opacity: 1; animation-timing-function: steps(1, end); }
  34.5% { opacity: 0; animation-timing-function: steps(1, end); }
  41% { opacity: 1; animation-timing-function: steps(1, end); }
  47.5% { opacity: 0; animation-timing-function: steps(1, end); }
  54% { opacity: 1; animation-timing-function: steps(1, end); }
  60.5% { opacity: 0; animation-timing-function: steps(1, end); }
  67% { opacity: 0; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 1; }
}
@keyframes la-server-off-b {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  28% { opacity: 0; animation-timing-function: steps(1, end); }
  34.5% { opacity: 1; animation-timing-function: steps(1, end); }
  41% { opacity: 0; animation-timing-function: steps(1, end); }
  47.5% { opacity: 1; animation-timing-function: steps(1, end); }
  54% { opacity: 0; animation-timing-function: steps(1, end); }
  60.5% { opacity: 1; animation-timing-function: steps(1, end); }
  67% { opacity: 0; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 1; }
}
@keyframes la-server-off-lamp {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  18.6% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-server-off-led {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  82% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  10.1% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-server-off .la-server-off__jolt, .la-server-off .la-server-off__cut, .la-server-off .la-server-off__fx-whole, .la-server-off .la-server-off__fx-on, .la-server-off .la-server-off__load1, .la-server-off .la-server-off__load2, .la-server-off .la-server-off__drain, .la-server-off .la-server-off__a, .la-server-off .la-server-off__b, .la-server-off .la-server-off__fx-lamp, .la-server-off .la-server-off__led, .la-server-off .la-server-off__slash { animation: none !important; } }
`

export function ServerOffIcon({ size = 24, animate, className, ...props }: ServerOffIconProps) {
  const id = `la-server-off-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-server-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-top`}><rect className="la-server-off__load1" x="0" y="0" width="24" height="12" /></clipPath>
        <clipPath id={`${id}-bottom`}><rect className="la-server-off__load2" x="0" y="12" width="24" height="12" /></clipPath>
        <clipPath id={`${id}-level`}><rect className="la-server-off__drain" x="0" y="0" width="24" height="24" /></clipPath>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <circle className="la-server-off__a" cx="6" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-off__b" cx="10" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-off__a" cx="14" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-off__b" cx="18" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-off__b" cx="6" cy="18" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-off__a" cx="10" cy="18" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-off__b" cx="14" cy="18" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server-off__a" cx="18" cy="18" r="1.3" fill="#000" stroke="none" />
          <path className="la-server-off__slash" pathLength={1} d="m2 2 20 20" stroke="#000" strokeWidth={6} />
        </mask>
      </defs>
      <g className="la-server-off__jolt">
        <g className="la-server-off__cut">
          <path d="M7 2h13a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-5" />
          <path d="M10 10 2.5 2.5C2 2 2 2.5 2 5v3a2 2 0 0 0 2 2z" />
          <path d="M22 17v-1a2 2 0 0 0-2-2h-1" />
          <path d="M4 14a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16.5l1-.5.5.5-8-8z" />
        </g>
        <path className="la-server-off__led" d="M6 18h.01" />
        <path className="la-server-off__fx-whole" d="M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" />
        <path className="la-server-off__fx-lamp" d="M6 6h.01M6 18h.01" />
        <g clipPath={`url(#${id}-level)`}>
          <g mask={`url(#${id}-face)`}>
            <g clipPath={`url(#${id}-top)`}><path className="la-server-off__fx-on" fill="currentColor" stroke="none" d="M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" /></g>
            <g clipPath={`url(#${id}-bottom)`}><path className="la-server-off__fx-on" fill="currentColor" stroke="none" d="M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" /></g>
          </g>
        </g>
        <path className="la-server-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default ServerOffIcon
