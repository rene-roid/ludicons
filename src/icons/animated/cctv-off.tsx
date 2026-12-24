import { useId, type SVGProps } from 'react'

export interface CctvOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off: the slash pulls back into its corner and the camera heals, switches on, its body solid with a
// white record light, and begins its sweep as in cctv; then the slash strikes and it goes dead on the spot.
const css = `
.la-cctv-off .la-cctv-off__cam { transform-box: view-box; transform-origin: 9px 15px; }
.la-cctv-off .la-cctv-off__fx-ink, .la-cctv-off .la-cctv-off__fx-top, .la-cctv-off .la-cctv-off__fx-side, .la-cctv-off .la-cctv-off__fx-lens { opacity: 0; }
.la-cctv-off:hover .la-cctv-off__thud, .la-cctv-off.la-on .la-cctv-off__thud { animation: la-cctv-off-thud 1s both; }
.la-cctv-off:hover .la-cctv-off__slash, .la-cctv-off.la-on .la-cctv-off__slash { animation: la-cctv-off-slash 1s both; }
.la-cctv-off:hover .la-cctv-off__cam, .la-cctv-off.la-on .la-cctv-off__cam { animation: la-cctv-off-pan 1s both; }
.la-cctv-off:hover .la-cctv-off__fx-ink, .la-cctv-off.la-on .la-cctv-off__fx-ink { animation: la-cctv-off-on 1s both; }
.la-cctv-off:hover .la-cctv-off__lamp, .la-cctv-off.la-on .la-cctv-off__lamp { animation: la-cctv-off-lamp 1s both; }
.la-cctv-off:hover .la-cctv-off__dot, .la-cctv-off.la-on .la-cctv-off__dot { animation: la-cctv-off-dot 1s both; }
.la-cctv-off:hover .la-cctv-off__fx-lens, .la-cctv-off.la-on .la-cctv-off__fx-lens { animation: la-cctv-off-lens 1s both; }
.la-cctv-off:hover .la-cctv-off__fx-side, .la-cctv-off.la-on .la-cctv-off__fx-side { animation: la-cctv-off-side 1s both; }
.la-cctv-off:hover .la-cctv-off__fx-top, .la-cctv-off.la-on .la-cctv-off__fx-top { animation: la-cctv-off-top 1s both; }
@keyframes la-cctv-off-thud {
  0% { transform: none; animation-timing-function: linear; }
  69% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-cctv-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  59% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cctv-off-pan {
  0% { transform: none; animation-timing-function: linear; }
  10% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  59% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69%, 100% { transform: none; }
}
@keyframes la-cctv-off-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 1; animation-timing-function: steps(1, end); }
  65%, 100% { opacity: 0; }
}
@keyframes la-cctv-off-lamp {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  35% { opacity: 0; animation-timing-function: steps(1, end); }
  45%, 100% { opacity: 1; }
}
@keyframes la-cctv-off-dot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  22% { opacity: 0; animation-timing-function: steps(1, end); }
  65%, 100% { opacity: 1; }
}
@keyframes la-cctv-off-lens {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  69%, 100% { opacity: 0; }
}
@keyframes la-cctv-off-side {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; animation-timing-function: steps(1, end); }
  67.5%, 100% { opacity: 0; }
}
@keyframes la-cctv-off-top {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.5% { opacity: 1; animation-timing-function: steps(1, end); }
  62%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cctv-off .la-cctv-off__thud, .la-cctv-off .la-cctv-off__slash, .la-cctv-off .la-cctv-off__cam, .la-cctv-off .la-cctv-off__fx-ink, .la-cctv-off .la-cctv-off__lamp, .la-cctv-off .la-cctv-off__dot, .la-cctv-off .la-cctv-off__fx-lens, .la-cctv-off .la-cctv-off__fx-side, .la-cctv-off .la-cctv-off__fx-top { animation: none !important; } }
`

export function CctvOffIcon({ size = 24, animate, className, ...props }: CctvOffIconProps) {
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
      className={`la-cctv-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-cctv-off-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-cctv-off__lamp" stroke="#000" strokeWidth={3} d="M7.2 9.1h.01" />
        </mask>
      </defs>
      <g className="la-cctv-off__thud">
        <g className="la-cctv-off__cam">
          <path d="m12.309 6.652 4.797 2.401a1 1 0 0 1 .447 1.341l-.501 1.001.605.605h2.725a1 1 0 0 1 .894 1.447l-.724 1.448" />
          <path d="m15.166 15.166-.719 1.439a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.9 2.9 0 0 1 .873-1.037" />
          <path className="la-cctv-off__dot" d="M7 9h.01" />
          <path className="la-cctv-off__fx-top" d="M4.563 4.563A2.92 2.92 0 0 1 7.61 4.3l4.699 2.352" />
          <path className="la-cctv-off__fx-side" d="M17.052 11.395 15.166 15.166" />
          <path className="la-cctv-off__fx-lens" d="M20.552 14.895l-1.31 2.621a1 1 0 0 1-1.708.134l-2.124-2.97" />
          <g mask={`url(#la-cctv-off-ink-${uid})`}>
            <path className="la-cctv-off__fx-ink" fill="currentColor" d="M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z" />
          </g>
        </g>
        <path d="M2 19h3.76a2 2 0 0 0 1.8-1.1l1.441-2.902" />
        <path className="la-cctv-off__slash" pathLength={1} d="m2 2 20 20" />
        <path d="M2 21v-4" />
      </g>
    </svg>
  )
}

export default CctvOffIcon
