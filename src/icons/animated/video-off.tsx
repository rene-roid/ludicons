import type { SVGProps } from 'react'

export interface VideoOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No filming: the slash pulls out and the camera heals, tilts up like video with its record light on; then the slash strikes
// through, the light goes out at once, the camera drops level and the whole sign takes the blow.
const css = `
.la-video-off__cam { transform-box: view-box; transform-origin: 9px 12px; }
.la-video-off__fx-whole, .la-video-off__fx-rec { opacity: 0; }
.la-video-off:hover .la-video-off__all, .la-video-off.la-on .la-video-off__all { animation: la-video-off-jolt 1.1s both; }
.la-video-off:hover .la-video-off__cam, .la-video-off.la-on .la-video-off__cam { animation: la-video-off-pan 1.1s both; }
.la-video-off:hover .la-video-off__cut, .la-video-off.la-on .la-video-off__cut { animation: la-video-off-cut 1.1s steps(1, end) both; }
.la-video-off:hover .la-video-off__fx-whole, .la-video-off.la-on .la-video-off__fx-whole { animation: la-video-off-whole 1.1s steps(1, end) both; }
.la-video-off:hover .la-video-off__fx-rec, .la-video-off.la-on .la-video-off__fx-rec { animation: la-video-off-rec 1.1s steps(1, end) both; }
.la-video-off:hover .la-video-off__slash, .la-video-off.la-on .la-video-off__slash { animation: la-video-off-slash 1.1s both; }
@keyframes la-video-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  14%, 53% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  53.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  60%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-video-off-cut {
  0% { opacity: 1; }
  10%, 57.9% { opacity: 0; }
  58%, 100% { opacity: 1; }
}
@keyframes la-video-off-whole {
  0% { opacity: 0; }
  10%, 57.9% { opacity: 1; }
  58%, 100% { opacity: 0; }
}
@keyframes la-video-off-jolt {
  0%, 58% { transform: none; animation-timing-function: steps(1, end); }
  60%, 69% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-video-off-pan {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32%, 51% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 100% { transform: none; }
}
@keyframes la-video-off-rec {
  0% { opacity: 0; }
  20% { opacity: 1; }
  34% { opacity: 0; }
  42% { opacity: 1; }
  58%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-video-off .la-video-off__all, .la-video-off .la-video-off__cam, .la-video-off .la-video-off__cut, .la-video-off .la-video-off__fx-whole, .la-video-off .la-video-off__fx-rec, .la-video-off .la-video-off__slash { animation: none !important; } }
`

export function VideoOffIcon({ size = 24, animate, className, ...props }: VideoOffIconProps) {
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
      <g className="la-video-off__all">
        <g className="la-video-off__cam">
          <g className="la-video-off__cut">
            <path d="M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196" />
            <path d="M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
          </g>
          {/* the uncut camera and its record light, shown only while the slash is away */}
          <g>
            <path className="la-video-off__fx-whole" d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
            <rect className="la-video-off__fx-whole" x="2" y="6" width="14" height="12" rx="2" />
          </g>
          <circle className="la-video-off__fx-rec" cx="9" cy="12" r="2.5" fill="currentColor" stroke="none" />
        </g>
        <path className="la-video-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default VideoOffIcon
