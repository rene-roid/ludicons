import type { SVGProps } from 'react'

export interface CamcorderOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Recording cut: the slash pulls back along itself and the camcorder heals behind it (each gap closes as the tip
// passes); it starts rolling like camcorder (the lens irises to a pinhole and snaps wide, the record button dips it a
// pixel, the record light blinks on); on the second blink the slash strikes back across it: the light dies at once,
// the camcorder thuds a pixel, the lens shuts and its gap opens again.
const css = `
.la-camcorder-off .la-camcorder-off__fx-rec, .la-camcorder-off .la-camcorder-off__fx-ring-t, .la-camcorder-off .la-camcorder-off__fx-ring-r, .la-camcorder-off .la-camcorder-off__fx-lens, .la-camcorder-off .la-camcorder-off__fx-base { opacity: 0; }
.la-camcorder-off .la-camcorder-off__lens { transform-box: view-box; transform-origin: 8px 10px; }
.la-camcorder-off:hover .la-camcorder-off__thud, .la-camcorder-off.la-on .la-camcorder-off__thud { animation: la-camcorder-off-thud 1.2s both; }
.la-camcorder-off:hover .la-camcorder-off__cam, .la-camcorder-off.la-on .la-camcorder-off__cam { animation: la-camcorder-off-dip 1.2s both; }
.la-camcorder-off:hover .la-camcorder-off__lens, .la-camcorder-off.la-on .la-camcorder-off__lens { animation: la-camcorder-off-lens 1.2s both; }
.la-camcorder-off:hover .la-camcorder-off__fx-rec, .la-camcorder-off.la-on .la-camcorder-off__fx-rec { animation: la-camcorder-off-rec 1.2s steps(1, end) both; }
.la-camcorder-off:hover .la-camcorder-off__fx-base, .la-camcorder-off.la-on .la-camcorder-off__fx-base { animation: la-camcorder-off-base 1.2s steps(1, end) both; }
.la-camcorder-off:hover .la-camcorder-off__fx-ring-r, .la-camcorder-off.la-on .la-camcorder-off__fx-ring-r { animation: la-camcorder-off-ring-r 1.2s steps(1, end) both; }
.la-camcorder-off:hover .la-camcorder-off__fx-lens, .la-camcorder-off.la-on .la-camcorder-off__fx-lens { animation: la-camcorder-off-fx-lens 1.2s steps(1, end) both; }
.la-camcorder-off:hover .la-camcorder-off__fx-ring-t, .la-camcorder-off.la-on .la-camcorder-off__fx-ring-t { animation: la-camcorder-off-ring-t 1.2s steps(1, end) both; }
.la-camcorder-off:hover .la-camcorder-off__slash, .la-camcorder-off.la-on .la-camcorder-off__slash { animation: la-camcorder-off-slash 1.2s both; }
@keyframes la-camcorder-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  16% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  16.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  73.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-camcorder-off-base {
  0% { opacity: 0; }
  9.89% { opacity: 1; }
  79.43%, 100% { opacity: 0; }
}
@keyframes la-camcorder-off-ring-r {
  0% { opacity: 0; }
  11.6% { opacity: 1; }
  78.9%, 100% { opacity: 0; }
}
@keyframes la-camcorder-off-fx-lens {
  0% { opacity: 0; }
  13.63% { opacity: 1; }
  88.4%, 100% { opacity: 0; }
}
@keyframes la-camcorder-off-ring-t {
  0% { opacity: 0; }
  15.39% { opacity: 1; }
  75.72%, 100% { opacity: 0; }
}
@keyframes la-camcorder-off-lens {
  0%, 15.83% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.83% { transform: scale(.5); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.83%, 80% { transform: scale(1.45); stroke-width: .9px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88.33%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-camcorder-off-dip {
  0%, 41.83% { transform: none; animation-timing-function: steps(1, end); }
  41.93%, 46.83% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.83%, 100% { transform: none; }
}
@keyframes la-camcorder-off-rec {
  0% { opacity: 0; }
  42.83% { opacity: 1; }
  61.83% { opacity: 0; }
  69.83% { opacity: 1; }
  80%, 100% { opacity: 0; }
}
@keyframes la-camcorder-off-thud {
  0%, 79.9% { transform: none; animation-timing-function: steps(1, end); }
  80%, 84% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-camcorder-off .la-camcorder-off__thud, .la-camcorder-off .la-camcorder-off__cam, .la-camcorder-off .la-camcorder-off__lens, .la-camcorder-off .la-camcorder-off__fx-rec, .la-camcorder-off .la-camcorder-off__fx-base, .la-camcorder-off .la-camcorder-off__fx-ring-r, .la-camcorder-off .la-camcorder-off__fx-lens, .la-camcorder-off .la-camcorder-off__fx-ring-t, .la-camcorder-off .la-camcorder-off__slash { animation: none !important; } }
`

export function CamcorderOffIcon({ size = 24, animate, className, ...props }: CamcorderOffIconProps) {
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
      className={`la-camcorder-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-camcorder-off__thud">
        <g className="la-camcorder-off__cam">
          <g className="la-camcorder-off__lens">
            <path d="M10 10a2 2 0 1 1-2-2" />
            <path className="la-camcorder-off__fx-lens" d="M8 8a2 2 0 0 1 2 2" />
          </g>
          <path d="M10.002 4.344A6 6 0 0 1 13.659 8H20a2 2 0 0 1 2 2v4a2 2 0 0 1-.767 1.575" />
          <path d="M12 14.472V18a2 2 0 0 1-2 2H5.914a2 2 0 0 1-2-2v-3.606" />
          <path d="M12 16h4" />
          <path d="M13.123 13.123a6 6 0 1 1-8.246-8.246" />
          {/* stand-ins that heal the cuts while the slash is away */}
          <path className="la-camcorder-off__fx-ring-t" d="M4.877 4.877A6 6 0 0 1 10.002 4.344" />
          <path className="la-camcorder-off__fx-ring-r" d="M13.659 8A6 6 0 0 1 13.123 13.123" />
          <path className="la-camcorder-off__fx-base" d="M16 16h4a2 2 0 0 0 1.233-.425" />
          {/* the record light, in the body */}
          <circle className="la-camcorder-off__fx-rec" cx="17.8" cy="12" r="2" fill="currentColor" stroke="none" />
        </g>
        <path className="la-camcorder-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default CamcorderOffIcon
