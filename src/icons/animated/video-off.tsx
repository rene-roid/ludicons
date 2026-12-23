import { type SVGProps, useId } from 'react'

export interface VideoOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut: the slash pulls out and the camera heals, a clapperboard arm comes up out of it and claps shut like on video,
// and the red light comes on; then the slash strikes through, the light and the clapper are gone at once, and the
// sign takes the blow.
const css = `
.la-video-off { overflow: visible; }
.la-video-off .la-video-off__fx-whole, .la-video-off .la-video-off__fx-rise, .la-video-off .la-video-off__fx-rec { opacity: 0; }
.la-video-off .la-video-off__arm { transform-box: view-box; transform-origin: 1.5px 3.8px; }
.la-video-off:hover .la-video-off__all, .la-video-off.la-on .la-video-off__all { animation: la-video-off-jolt 1.2s both; }
.la-video-off:hover .la-video-off__cam, .la-video-off.la-on .la-video-off__cam { animation: la-video-off-cam 1.2s both; }
.la-video-off:hover .la-video-off__cut, .la-video-off.la-on .la-video-off__cut { animation: la-video-off-cut 1.2s steps(1, end) both; }
.la-video-off:hover .la-video-off__fx-whole, .la-video-off.la-on .la-video-off__fx-whole { animation: la-video-off-whole 1.2s steps(1, end) both; }
.la-video-off:hover .la-video-off__fx-rise, .la-video-off.la-on .la-video-off__fx-rise { animation: la-video-off-rise 1.2s both; }
.la-video-off:hover .la-video-off__arm, .la-video-off.la-on .la-video-off__arm { animation: la-video-off-arm 1.2s both; }
.la-video-off:hover .la-video-off__fx-rec, .la-video-off.la-on .la-video-off__fx-rec { animation: la-video-off-rec 1.2s steps(1, end) both; }
.la-video-off:hover .la-video-off__slash, .la-video-off.la-on .la-video-off__slash { animation: la-video-off-slash 1.2s both; }
@keyframes la-video-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  11.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  12.5% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; }
  64.08% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  64.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  70.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-video-off-cut {
  0% { opacity: 1; }
  9.17% { opacity: 0; }
  68.75% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-video-off-whole {
  0% { opacity: 0; }
  9.17% { opacity: 1; }
  68.75% { opacity: 0; }
}
@keyframes la-video-off-jolt {
  0% { transform: none; }
  68.75% { transform: none; animation-timing-function: steps(1, end); }
  70.83% { transform: translate(1px, 1px); }
  77.5% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-video-off-cam {
  0% { transform: none; }
  8.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: translate(0px, 3px); }
  39.17% { transform: translate(0px, 3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.5% { transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.67% { transform: translate(0px, 3px); }
  61.67% { transform: translate(0px, 3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.75% { transform: none; }
  100% { transform: none; }
}
@keyframes la-video-off-rise {
  0% { opacity: 0; transform: translate(0px, 5px); }
  11.58% { opacity: 0; transform: translate(0px, 5px); }
  11.67% { opacity: 1; transform: translate(0px, 5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.83% { opacity: 1; transform: none; }
  61.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.33% { opacity: 1; transform: translate(0px, 5px); animation-timing-function: steps(1, end); }
  68.75% { opacity: 0; transform: translate(0px, 5px); }
  100% { opacity: 0; transform: translate(0px, 5px); }
}
@keyframes la-video-off-arm {
  0% { transform: none; }
  17.5% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30.83% { transform: rotate(-26deg); }
  34.17% { transform: rotate(-26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: none; }
  100% { transform: none; }
}
@keyframes la-video-off-rec {
  0% { opacity: 0; }
  41.67% { opacity: 1; }
  50.83% { opacity: 0; }
  57.5% { opacity: 1; }
  68.75% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-video-off .la-video-off__all, .la-video-off .la-video-off__cam, .la-video-off .la-video-off__cut, .la-video-off .la-video-off__fx-whole, .la-video-off .la-video-off__fx-rise, .la-video-off .la-video-off__arm, .la-video-off .la-video-off__fx-rec, .la-video-off .la-video-off__slash { animation: none !important; } }
`

export function VideoOffIcon({ size = 24, animate, className, ...props }: VideoOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const aboveId = `la-video-off-above-${uid}`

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
      className={`la-video-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the clapper comes up out of the top of the camera */}
        <clipPath id={aboveId}>
          <rect x="-4" y="-14" width="30" height="18.200" />
        </clipPath>
      </defs>
      <g className="la-video-off__all">
        <g className="la-video-off__cam">
          <g className="la-video-off__cut">
            <path d="M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196" />
            <path d="M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
          </g>
          {/* the uncut camera, shown only while the slash is away */}
          <g className="la-video-off__fx-whole">
            <path className="la-video-off__fx-whole-lens" d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
            <rect className="la-video-off__fx-whole-body" x="2" y="6" width="14" height="12" rx="2" />
          </g>
          <circle className="la-video-off__fx-rec" cx="9" cy="12" r="2.8" fill="currentColor" stroke="none" />
          <g clipPath={`url(#${aboveId})`}>
            <g className="la-video-off__fx-rise">
              <g className="la-video-off__arm">
                <path className="la-video-off__fx-rise-arm" fill="currentColor" stroke="none" d="M1.6.2h3.2L3.2 3.8H1zM6.5.2h3.6L8.5 3.8H4.9zM11.8.2h3.6L13.8 3.8h-3.6zM17 .2v3.6h-1.5z" />
              </g>
            </g>
          </g>
        </g>
        <path className="la-video-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default VideoOffIcon
