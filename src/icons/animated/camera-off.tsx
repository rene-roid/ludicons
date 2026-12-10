import type { SVGProps } from 'react'

export interface CameraOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No photos: the slash snaps back up into its corner and the camera heals whole for a moment (shoulder, lens,
// corner); the shutter is pressed and the sign dips under the finger like camera, but the slash strikes back
// down before the shutter can fire: each cut opens the moment the slash reaches it, no flash, and the blow
// slams the whole sign flat under the slash for an instant before it springs back up. The dip and the slam
// move the slash too, so the cuts always line up with it. The slash is hidden while it is shorter than its caps
// so it never shows as a lone dot.
const css = `
.la-camera-off__thud { transform-box: view-box; transform-origin: 12px 21px; }
.la-camera-off__fx-tl, .la-camera-off__fx-lens, .la-camera-off__fx-br { opacity: 0; }
.la-camera-off:hover .la-camera-off__thud, .la-camera-off.la-on .la-camera-off__thud { animation: la-camera-off-thud .8s both; }
.la-camera-off:hover .la-camera-off__gate, .la-camera-off.la-on .la-camera-off__gate { animation: la-camera-off-gate .8s steps(1, end) both; }
.la-camera-off:hover .la-camera-off__slash, .la-camera-off.la-on .la-camera-off__slash { animation: la-camera-off-slash .8s both; }
.la-camera-off:hover .la-camera-off__fx-br, .la-camera-off.la-on .la-camera-off__fx-br { animation: la-camera-off-heal-br .8s steps(1, end) both; }
.la-camera-off:hover .la-camera-off__fx-lens, .la-camera-off.la-on .la-camera-off__fx-lens { animation: la-camera-off-heal-lens .8s steps(1, end) both; }
.la-camera-off:hover .la-camera-off__fx-tl, .la-camera-off.la-on .la-camera-off__fx-tl { animation: la-camera-off-heal-tl .8s steps(1, end) both; }
@keyframes la-camera-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  12%, 44% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-camera-off-heal-br { 0% { opacity: 0; } 5.6% { opacity: 1; } 51.8%, 100% { opacity: 0; } }
@keyframes la-camera-off-heal-lens { 0% { opacity: 0; } 9.4% { opacity: 1; } 50.2%, 100% { opacity: 0; } }
@keyframes la-camera-off-heal-tl { 0% { opacity: 0; } 10.6% { opacity: 1; } 48.8%, 100% { opacity: 0; } }
@keyframes la-camera-off-gate { 0% { opacity: 1; } 11.6% { opacity: 0; } 47%, 100% { opacity: 1; } }
@keyframes la-camera-off-thud {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  22%, 40% { transform: translateY(1.6px); animation-timing-function: ease-in-out; }
  48% { transform: translateY(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55%, 58% { transform: translateY(.9px) scale(1.05, .82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-camera-off .la-camera-off__thud, .la-camera-off .la-camera-off__gate, .la-camera-off .la-camera-off__slash, .la-camera-off .la-camera-off__fx-br, .la-camera-off .la-camera-off__fx-lens, .la-camera-off .la-camera-off__fx-tl { animation: none !important; } }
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
        <g>
          <path d="M14.564 14.558a3 3 0 1 1-4.122-4.121" />
          <path d="M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175" />
          <path d="M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344" />
          {/* the whole camera, shown only while the slash is away */}
          <path className="la-camera-off__fx-tl" d="M6.816 6.825A2 2 0 0 0 7.756 5.952l.489-.904A2 2 0 0 1 9.695 4.024" />
          <path className="la-camera-off__fx-lens" d="M10.442 10.437a3 3 0 0 1 4.122 4.121" />
          <path className="la-camera-off__fx-br" d="M22 16.344V18a2 2 0 0 1-2 2" />
        </g>
        <g className="la-camera-off__gate">
          <path className="la-camera-off__slash" pathLength={1} d="m2 2 20 20" />
        </g>
      </g>
    </svg>
  )
}

export default CameraOffIcon
