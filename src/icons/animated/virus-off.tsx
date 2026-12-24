import type { SVGProps } from 'react'

export interface VirusOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Vaccinated: the slash pulls out and the virus is whole again; its spots swell and split, five, then seven, as the
// crown winds round, and just as it is packed full and ready to burst the slash strikes and it is wiped out.
const css = `
.la-virus-off__fx-whole, .la-virus-off__fx-spots { opacity: 0; }
.la-virus-off__fx-cell-1, .la-virus-off__fx-cell-2, .la-virus-off__fx-cell-3, .la-virus-off__fx-cell-4, .la-virus-off__fx-cell-5, .la-virus-off__fx-cell-6, .la-virus-off__fx-cell-7 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-virus-off__crown { transform-box: view-box; transform-origin: 12px 12px; }
.la-virus-off:hover .la-virus-off__jolt, .la-virus-off.la-on .la-virus-off__jolt { animation: la-virus-off-jolt 1.08s both; }
.la-virus-off:hover .la-virus-off__cut, .la-virus-off.la-on .la-virus-off__cut { animation: la-virus-off-cut 1.08s both; }
.la-virus-off:hover .la-virus-off__fx-whole, .la-virus-off.la-on .la-virus-off__fx-whole { animation: la-virus-off-whole 1.08s both; }
.la-virus-off:hover .la-virus-off__crown, .la-virus-off.la-on .la-virus-off__crown { animation: la-virus-off-crown 1.08s both; }
.la-virus-off:hover .la-virus-off__fx-spots, .la-virus-off.la-on .la-virus-off__fx-spots { animation: la-virus-off-spots 1.08s both; }
.la-virus-off:hover .la-virus-off__slash, .la-virus-off.la-on .la-virus-off__slash { animation: la-virus-off-slash 1.08s both; }
.la-virus-off:hover .la-virus-off__fx-cell-1, .la-virus-off.la-on .la-virus-off__fx-cell-1 { animation: la-virus-off-cell-1 1.08s both; }
.la-virus-off:hover .la-virus-off__fx-cell-2, .la-virus-off.la-on .la-virus-off__fx-cell-2 { animation: la-virus-off-cell-2 1.08s both; }
.la-virus-off:hover .la-virus-off__fx-cell-3, .la-virus-off.la-on .la-virus-off__fx-cell-3 { animation: la-virus-off-cell-3 1.08s both; }
.la-virus-off:hover .la-virus-off__fx-cell-4, .la-virus-off.la-on .la-virus-off__fx-cell-4 { animation: la-virus-off-cell-4 1.08s both; }
.la-virus-off:hover .la-virus-off__fx-cell-5, .la-virus-off.la-on .la-virus-off__fx-cell-5 { animation: la-virus-off-cell-5 1.08s both; }
.la-virus-off:hover .la-virus-off__fx-cell-6, .la-virus-off.la-on .la-virus-off__fx-cell-6 { animation: la-virus-off-cell-6 1.08s both; }
.la-virus-off:hover .la-virus-off__fx-cell-7, .la-virus-off.la-on .la-virus-off__fx-cell-7 { animation: la-virus-off-cell-7 1.08s both; }
@keyframes la-virus-off-jolt {
  0%, 66.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.3% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.74%, 100% { transform: none; }
}
@keyframes la-virus-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.19% { opacity: 0; animation-timing-function: steps(1, end); }
  66.67%, 100% { opacity: 1; }
}
@keyframes la-virus-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.19% { opacity: 1; animation-timing-function: steps(1, end); }
  66.67%, 100% { opacity: 0; }
}
@keyframes la-virus-off-crown {
  0%, 11.11% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.74% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  66.67%, 100% { transform: none; }
}
@keyframes la-virus-off-spots {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12.04%, 100% { opacity: 0; }
}
@keyframes la-virus-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.19% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  10.28% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  59.26% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.67%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-virus-off-cell-1 {
  0% { opacity: 0; transform: translate(0px, -0.95px) scale(.6); animation-timing-function: steps(1, end); }
  12.04% { opacity: 1; transform: translate(0px, -0.95px) scale(.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  66.67%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-off-cell-2 {
  0% { opacity: 0; transform: translate(-1.42px, -0.03px) scale(.6); animation-timing-function: steps(1, end); }
  12.04% { opacity: 1; transform: translate(-1.42px, -0.03px) scale(.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  66.67%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-off-cell-3 {
  0% { opacity: 0; transform: translate(0.42px, 1.98px) scale(.6); animation-timing-function: steps(1, end); }
  12.04% { opacity: 1; transform: translate(0.42px, 1.98px) scale(.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  66.67%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-off-cell-4 {
  0% { opacity: 0; transform: translate(-3.42px, 1.98px) scale(.9); animation-timing-function: steps(1, end); }
  25.93% { opacity: 1; transform: translate(-3.42px, 1.98px) scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  66.67%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-off-cell-5 {
  0% { opacity: 0; transform: translate(6.84px, -3.94px) scale(.9); animation-timing-function: steps(1, end); }
  25.93% { opacity: 1; transform: translate(6.84px, -3.94px) scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  66.67%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-off-cell-6 {
  0% { opacity: 0; transform: translate(-3.42px, 1.97px) scale(.9); animation-timing-function: steps(1, end); }
  37.04% { opacity: 1; transform: translate(-3.42px, 1.97px) scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.07% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  66.67%, 100% { opacity: 0; transform: none; }
}
@keyframes la-virus-off-cell-7 {
  0% { opacity: 0; transform: translate(0px, 3.95px) scale(.9); animation-timing-function: steps(1, end); }
  37.04% { opacity: 1; transform: translate(0px, 3.95px) scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.07% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  66.67%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-virus-off .la-virus-off__jolt, .la-virus-off .la-virus-off__cut, .la-virus-off .la-virus-off__fx-whole, .la-virus-off .la-virus-off__crown, .la-virus-off .la-virus-off__fx-spots, .la-virus-off .la-virus-off__slash, .la-virus-off .la-virus-off__fx-cell-1, .la-virus-off .la-virus-off__fx-cell-2, .la-virus-off .la-virus-off__fx-cell-3, .la-virus-off .la-virus-off__fx-cell-4, .la-virus-off .la-virus-off__fx-cell-5, .la-virus-off .la-virus-off__fx-cell-6, .la-virus-off .la-virus-off__fx-cell-7 { animation: none !important; } }
`

export function VirusOffIcon({ size = 24, animate, className, ...props }: VirusOffIconProps) {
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
      className={`la-virus-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-virus-off__jolt">
        <g className="la-virus-off__cut">
          <path d="M10.01 10h.01" />
          <path d="M12 14.991h.01" />
          <path d="M12 22v-3" />
          <path d="M12 2v3" />
          <path d="M13 22h-2" />
          <path d="M13 2h-2" />
          <path d="m16.5 19.794-1-1.733" />
          <path d="m16.5 4.205-1 1.732" />
          <path d="M18.891 13.235a7 7 0 0 0-8.126-8.126" />
          <path d="m19.794 7.5-1.732 1" />
          <path d="M2 12h3" />
          <path d="M2 13v-2" />
          <path d="M22 12h-3" />
          <path d="M22 13v-2" />
          <path d="m4.206 16.5 1.732-1" />
          <path d="m4.206 7.5 1.732 1" />
          <path d="M7.05 7.05a7 7 0 0 0 9.9 9.9" />
          <path d="m7.5 19.794 1-1.733" />
          <path d="M9 12h.01" />
        </g>
        <g className="la-virus-off__fx-whole">
          <g className="la-virus-off__crown">
            <path className="la-virus-off__fx-whole-spike" d="M12 22v-3" />
            <path className="la-virus-off__fx-whole-spike" d="M12 2v3" />
            <path className="la-virus-off__fx-whole-spike" d="M13 22h-2" />
            <path className="la-virus-off__fx-whole-spike" d="M13 2h-2" />
            <path className="la-virus-off__fx-whole-spike" d="m16.5 19.794-1-1.733" />
            <path className="la-virus-off__fx-whole-spike" d="m16.5 4.205-1 1.732" />
            <path className="la-virus-off__fx-whole-spike" d="m19.794 16.5-1.732-1" />
            <path className="la-virus-off__fx-whole-spike" d="m19.794 7.5-1.732 1" />
            <path className="la-virus-off__fx-whole-spike" d="M2 12h3" />
            <path className="la-virus-off__fx-whole-spike" d="M2 13v-2" />
            <path className="la-virus-off__fx-whole-spike" d="M22 12h-3" />
            <path className="la-virus-off__fx-whole-spike" d="M22 13v-2" />
            <path className="la-virus-off__fx-whole-spike" d="m4.206 16.5 1.732-1" />
            <path className="la-virus-off__fx-whole-spike" d="m4.206 7.5 1.732 1" />
            <path className="la-virus-off__fx-whole-spike" d="m7.5 19.794 1-1.733" />
            <path className="la-virus-off__fx-whole-spike" d="m7.5 4.205 1 1.732" />
          </g>
          <circle className="la-virus-off__fx-whole-ring" cx="12" cy="12" r="7" />
          <path className="la-virus-off__fx-spots" d="M12 15h.01M10 10h.01M9 12h.01" />
          <circle className="la-virus-off__fx-cell-1" cx="12" cy="15.95" r="1.7" fill="currentColor" stroke="none" />
          <circle className="la-virus-off__fx-cell-2" cx="15.42" cy="10.03" r="1.7" fill="currentColor" stroke="none" />
          <circle className="la-virus-off__fx-cell-3" cx="8.58" cy="10.02" r="1.7" fill="currentColor" stroke="none" />
          <circle className="la-virus-off__fx-cell-4" cx="15.42" cy="13.97" r="1.7" fill="currentColor" stroke="none" />
          <circle className="la-virus-off__fx-cell-5" cx="8.58" cy="13.97" r="1.7" fill="currentColor" stroke="none" />
          <circle className="la-virus-off__fx-cell-6" cx="12" cy="8.05" r="1.7" fill="currentColor" stroke="none" />
          <circle className="la-virus-off__fx-cell-7" cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
        </g>
        <path className="la-virus-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default VirusOffIcon
