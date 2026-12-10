import type { SVGProps } from 'react'

export interface CameraOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No photos: the slash snaps back up into its corner and the camera heals whole for a moment (shoulder, lens,
// corner); it is raised and tipped back to shoot like camera, but the slash strikes back down before the
// shutter can fire, slamming it level: each cut opens the moment the slash reaches it, no flash, and the blow
// slams the whole sign flat under the slash for an instant before it springs back up.
const css = `
.la-camera-off__body { transform-box: view-box; transform-origin: 12px 20px; }
.la-camera-off__thud { transform-box: view-box; transform-origin: 12px 21px; }
.la-camera-off__fx-tl, .la-camera-off__fx-lens, .la-camera-off__fx-br { opacity: 0; }
.la-camera-off:hover .la-camera-off__thud, .la-camera-off.la-on .la-camera-off__thud { animation: la-camera-off-thud .8s both; }
.la-camera-off:hover .la-camera-off__body, .la-camera-off.la-on .la-camera-off__body { animation: la-camera-off-aim .8s both; }
.la-camera-off:hover .la-camera-off__slash, .la-camera-off.la-on .la-camera-off__slash { animation: la-camera-off-slash .8s both; }
.la-camera-off:hover .la-camera-off__fx-br, .la-camera-off.la-on .la-camera-off__fx-br { animation: la-camera-off-heal-br .8s steps(1, end) both; }
.la-camera-off:hover .la-camera-off__fx-lens, .la-camera-off.la-on .la-camera-off__fx-lens { animation: la-camera-off-heal-lens .8s steps(1, end) both; }
.la-camera-off:hover .la-camera-off__fx-tl, .la-camera-off.la-on .la-camera-off__fx-tl { animation: la-camera-off-heal-tl .8s steps(1, end) both; }
@keyframes la-camera-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  12%, 28% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-camera-off-heal-br { 0% { opacity: 0; } 5.6% { opacity: 1; } 35.8%, 100% { opacity: 0; } }
@keyframes la-camera-off-heal-lens { 0% { opacity: 0; } 9.4% { opacity: 1; } 34.2%, 100% { opacity: 0; } }
@keyframes la-camera-off-heal-tl { 0% { opacity: 0; } 10.6% { opacity: 1; } 32.8%, 100% { opacity: 0; } }
@keyframes la-camera-off-aim {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25%, 28% { transform: translateY(-.6px) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.5%, 100% { transform: none; }
}
@keyframes la-camera-off-thud {
  0%, 35% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39%, 42% { transform: translateY(.9px) scale(1.04, .86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-camera-off .la-camera-off__thud, .la-camera-off .la-camera-off__body, .la-camera-off .la-camera-off__slash, .la-camera-off .la-camera-off__fx-br, .la-camera-off .la-camera-off__fx-lens, .la-camera-off .la-camera-off__fx-tl { animation: none !important; } }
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
        <g className="la-camera-off__body">
          <path d="M14.564 14.558a3 3 0 1 1-4.122-4.121" />
          <path d="M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175" />
          <path d="M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344" />
          {/* the whole camera, shown only while the slash is away */}
          <path className="la-camera-off__fx-tl" d="M6.816 6.825A2 2 0 0 0 7.756 5.952l.489-.904A2 2 0 0 1 9.695 4.024" />
          <path className="la-camera-off__fx-lens" d="M10.442 10.437a3 3 0 0 1 4.122 4.121" />
          <path className="la-camera-off__fx-br" d="M22 16.344V18a2 2 0 0 1-2 2" />
        </g>
        <path className="la-camera-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default CameraOffIcon
