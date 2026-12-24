import type { SVGProps } from 'react'

export interface CameraOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No photos: the slash pulls back up into its corner and the camera heals whole; like in camera, the lens zooms in
// on somebody who breaks into a smile, but before the flash can go off the slash strikes down across it, the smile
// is gone and the lens shuts back to its size.
const css = `
.la-camera-off .la-camera-off__fx-lens, .la-camera-off .la-camera-off__fx-tl, .la-camera-off .la-camera-off__fx-br, .la-camera-off .la-camera-off__fx-eyes, .la-camera-off .la-camera-off__fx-smile { opacity: 0; }
.la-camera-off .la-camera-off__lens { transform-box: view-box; transform-origin: 12px 13px; }
.la-camera-off:hover .la-camera-off__thud, .la-camera-off.la-on .la-camera-off__thud { animation: la-camera-off-thud 1.04s both; }
.la-camera-off:hover .la-camera-off__slash, .la-camera-off.la-on .la-camera-off__slash { animation: la-camera-off-slash 1.04s both; }
.la-camera-off:hover .la-camera-off__lens, .la-camera-off.la-on .la-camera-off__lens { animation: la-camera-off-lens 1.04s both; }
.la-camera-off:hover .la-camera-off__fx-br, .la-camera-off.la-on .la-camera-off__fx-br { animation: la-camera-off-br 1.04s both; }
.la-camera-off:hover .la-camera-off__fx-lens, .la-camera-off.la-on .la-camera-off__fx-lens { animation: la-camera-off-fx-lens 1.04s both; }
.la-camera-off:hover .la-camera-off__fx-tl, .la-camera-off.la-on .la-camera-off__fx-tl { animation: la-camera-off-tl 1.04s both; }
.la-camera-off:hover .la-camera-off__fx-eyes, .la-camera-off.la-on .la-camera-off__fx-eyes { animation: la-camera-off-eyes 1.04s both; }
.la-camera-off:hover .la-camera-off__fx-smile, .la-camera-off.la-on .la-camera-off__fx-smile { animation: la-camera-off-smile 1.04s both; }
@keyframes la-camera-off-thud {
  0%, 61.54% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.87% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.81%, 100% { transform: none; }
}
@keyframes la-camera-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  10% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  52.88% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.54%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-camera-off-lens {
  0%, 10.58% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  30.77%, 61.54% { transform: scale(1.6); stroke-width: 1.2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86.54%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-camera-off-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.33% { opacity: 1; animation-timing-function: steps(1, end); }
  60.58%, 100% { opacity: 0; }
}
@keyframes la-camera-off-fx-lens {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.21% { opacity: 1; animation-timing-function: steps(1, end); }
  58.85%, 100% { opacity: 0; }
}
@keyframes la-camera-off-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.17% { opacity: 1; animation-timing-function: steps(1, end); }
  56.25%, 100% { opacity: 0; }
}
@keyframes la-camera-off-eyes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25.96% { opacity: 1; animation-timing-function: steps(1, end); }
  58.85%, 100% { opacity: 0; }
}
@keyframes la-camera-off-smile {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: steps(1, end); }
  30.77% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.23% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  58.85%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-camera-off .la-camera-off__thud, .la-camera-off .la-camera-off__slash, .la-camera-off .la-camera-off__lens, .la-camera-off .la-camera-off__fx-br, .la-camera-off .la-camera-off__fx-lens, .la-camera-off .la-camera-off__fx-tl, .la-camera-off .la-camera-off__fx-eyes, .la-camera-off .la-camera-off__fx-smile { animation: none !important; } }
`

export function CameraOffIcon({ size = 24, animate, className, ...props }: CameraOffIconProps) {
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
      className={`la-camera-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-camera-off__thud">
        <g className="la-camera-off__lens">
          <path d="M14.564 14.558a3 3 0 1 1-4.122-4.121" />
          <path className="la-camera-off__fx-lens" d="M10.442 10.437a3 3 0 0 1 4.122 4.121" />
        </g>
        <path d="M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175" />
        <path d="M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344" />
        <path className="la-camera-off__fx-tl" d="M6.816 6.825A2 2 0 0 0 7.756 5.952l.489-.904A2 2 0 0 1 9.695 4.024" />
        <path className="la-camera-off__fx-br" d="M22 16.344V18a2 2 0 0 1-2 2" />
        <path className="la-camera-off__fx-eyes" strokeWidth="1.4" d="M10.3 11.6v.4M13.7 11.6v.4" />
        <path className="la-camera-off__fx-smile" pathLength={1} strokeWidth="1.4" d="M9.8 14.2q2.2 2.4 4.4 0" />
        <path className="la-camera-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default CameraOffIcon
