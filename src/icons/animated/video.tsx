import type { SVGProps } from 'react'

export interface VideoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Recording: the camera tilts up to find its shot while the record light comes on inside the body, then sweeps slowly down over
// the scene with the light blinking, and levels out as the light goes off. The body turns about its own middle.
const css = `
.la-video__cam { transform-box: view-box; transform-origin: 9px 12px; }
.la-video__fx-rec { opacity: 0; }
.la-video:hover .la-video__cam, .la-video.la-on .la-video__cam { animation: la-video-pan 1.15s both; }
.la-video:hover .la-video__fx-rec, .la-video.la-on .la-video__fx-rec { animation: la-video-rec 1.15s steps(1, end) both; }
@keyframes la-video-pan {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 30% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  60%, 66% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-video-rec {
  0% { opacity: 0; }
  12% { opacity: 1; }
  32% { opacity: 0; }
  42% { opacity: 1; }
  62% { opacity: 0; }
  72% { opacity: 1; }
  88%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-video .la-video__cam, .la-video .la-video__fx-rec { animation: none !important; } }
`

export function VideoIcon({ size = 24, animate, className, ...props }: VideoIconProps) {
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
      className={`la-video${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-video__cam">
        <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
        <rect x="2" y="6" width="14" height="12" rx="2" />
        {/* the record light */}
        <circle className="la-video__fx-rec" cx="9" cy="12" r="2.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default VideoIcon
