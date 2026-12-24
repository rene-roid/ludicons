import { useId, type SVGProps } from 'react'

export interface LaptopMinimalOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off: the slash pulls back into its corner, the laptop heals and its screen lights up solid; then the
// slash strikes through the light, which goes out from the cut to the corners.
const css = `
.la-laptop-minimal-off .la-laptop-minimal-off__fx-lid, .la-laptop-minimal-off .la-laptop-minimal-off__fx-corner, .la-laptop-minimal-off .la-laptop-minimal-off__fx-foot, .la-laptop-minimal-off .la-laptop-minimal-off__fx-light { opacity: 0; }
.la-laptop-minimal-off .la-laptop-minimal-off__fx-light { transform-box: view-box; transform-origin: 12px 10px; }
.la-laptop-minimal-off:hover .la-laptop-minimal-off__laptop, .la-laptop-minimal-off.la-on .la-laptop-minimal-off__laptop { animation: la-laptop-minimal-off-thud 1s both; }
.la-laptop-minimal-off:hover .la-laptop-minimal-off__slash, .la-laptop-minimal-off.la-on .la-laptop-minimal-off__slash { animation: la-laptop-minimal-off-slash 1s both; }
.la-laptop-minimal-off:hover .la-laptop-minimal-off__fx-light, .la-laptop-minimal-off.la-on .la-laptop-minimal-off__fx-light { animation: la-laptop-minimal-off-light 1s both; }
.la-laptop-minimal-off:hover .la-laptop-minimal-off__cut, .la-laptop-minimal-off.la-on .la-laptop-minimal-off__cut { animation: la-laptop-minimal-off-cut 1s both; }
.la-laptop-minimal-off:hover .la-laptop-minimal-off__fx-foot, .la-laptop-minimal-off.la-on .la-laptop-minimal-off__fx-foot { animation: la-laptop-minimal-off-foot 1s both; }
.la-laptop-minimal-off:hover .la-laptop-minimal-off__fx-corner, .la-laptop-minimal-off.la-on .la-laptop-minimal-off__fx-corner { animation: la-laptop-minimal-off-corner 1s both; }
.la-laptop-minimal-off:hover .la-laptop-minimal-off__fx-lid, .la-laptop-minimal-off.la-on .la-laptop-minimal-off__fx-lid { animation: la-laptop-minimal-off-lid 1s both; }
@keyframes la-laptop-minimal-off-thud {
  0% { transform: none; animation-timing-function: linear; }
  59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-laptop-minimal-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  49% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-laptop-minimal-off-light {
  0% { opacity: 0; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; transform: none; }
}
@keyframes la-laptop-minimal-off-cut {
  0% { opacity: 0; stroke-width: 6px; animation-timing-function: steps(1, end); }
  54% { opacity: 1; stroke-width: 6px; animation-timing-function: linear; }
  67% { opacity: 1; stroke-width: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { opacity: 1; stroke-width: 24px; }
}
@keyframes la-laptop-minimal-off-foot {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; animation-timing-function: steps(1, end); }
  58%, 100% { opacity: 0; }
}
@keyframes la-laptop-minimal-off-corner {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7% { opacity: 1; animation-timing-function: steps(1, end); }
  56.5%, 100% { opacity: 0; }
}
@keyframes la-laptop-minimal-off-lid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12% { opacity: 1; animation-timing-function: steps(1, end); }
  50.5%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-laptop-minimal-off .la-laptop-minimal-off__laptop, .la-laptop-minimal-off .la-laptop-minimal-off__slash, .la-laptop-minimal-off .la-laptop-minimal-off__fx-light, .la-laptop-minimal-off .la-laptop-minimal-off__cut, .la-laptop-minimal-off .la-laptop-minimal-off__fx-foot, .la-laptop-minimal-off .la-laptop-minimal-off__fx-corner, .la-laptop-minimal-off .la-laptop-minimal-off__fx-lid { animation: none !important; } }
`

export function LaptopMinimalOffIcon({ size = 24, animate, className, ...props }: LaptopMinimalOffIconProps) {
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
      className={`la-laptop-minimal-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-laptop-minimal-off-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-laptop-minimal-off__cut" stroke="#000" strokeWidth={6} d="m0 0 24 24" />
        </mask>
      </defs>
      <g className="la-laptop-minimal-off__laptop">
        <path d="M11 4h8a2 2 0 0 1 2 2v8" />
        <path d="M16 16H5a2 2 0 0 1-2-2V6a2 2 0 0 1 1-1.742" />
        <path className="la-laptop-minimal-off__fx-lid" d="M4 4.258A2 2 0 0 1 5 4h6" />
        <path className="la-laptop-minimal-off__fx-corner" d="M21 14a2 2 0 0 1-2 2h-3" />
        <path className="la-laptop-minimal-off__fx-foot" d="M20 20h2" />
        <g mask={`url(#la-laptop-minimal-off-lit-${uid})`}>
          <path className="la-laptop-minimal-off__fx-light" fill="currentColor" stroke="none" d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </g>
        <path className="la-laptop-minimal-off__slash" pathLength={1} d="m2 2 20 20" />
        <path d="M2 20h18" />
      </g>
    </svg>
  )
}

export default LaptopMinimalOffIcon
