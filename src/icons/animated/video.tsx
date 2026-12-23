import { type SVGProps, useId } from 'react'

export interface VideoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lights, camera, action: a clapperboard arm comes up out of the top of the camera, swings open and claps shut with a
// jolt, and the red light comes on, blinking while it films.
const css = `
.la-video { overflow: visible; }
.la-video .la-video__fx-rise, .la-video .la-video__fx-rec { opacity: 0; }
.la-video .la-video__arm { transform-box: view-box; transform-origin: 1.5px 3.8px; }
.la-video:hover .la-video__cam, .la-video.la-on .la-video__cam { animation: la-video-cam 1.2s both; }
.la-video:hover .la-video__fx-rise, .la-video.la-on .la-video__fx-rise { animation: la-video-rise 1.2s both; }
.la-video:hover .la-video__arm, .la-video.la-on .la-video__arm { animation: la-video-arm 1.2s both; }
.la-video:hover .la-video__fx-rec, .la-video.la-on .la-video__fx-rec { animation: la-video-rec 1.2s steps(1, end) both; }
@keyframes la-video-cam {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.5% { transform: translate(0px, 3px); }
  30.83% { transform: translate(0px, 3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.17% { transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { transform: translate(0px, 3px); }
  71.67% { transform: translate(0px, 3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: none; }
  100% { transform: none; }
}
@keyframes la-video-rise {
  0% { opacity: 0; transform: translate(0px, 5px); }
  3.25% { opacity: 0; transform: translate(0px, 5px); }
  3.33% { opacity: 1; transform: translate(0px, 5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.5% { opacity: 1; transform: none; }
  68.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.33% { opacity: 1; transform: translate(0px, 5px); animation-timing-function: steps(1, end); }
  78.42% { opacity: 0; transform: translate(0px, 5px); }
  100% { opacity: 0; transform: translate(0px, 5px); }
}
@keyframes la-video-arm {
  0% { transform: none; }
  9.17% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22.5% { transform: rotate(-26deg); }
  25.83% { transform: rotate(-26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-video-rec {
  0% { opacity: 0; }
  33.33% { opacity: 1; }
  45% { opacity: 0; }
  53.33% { opacity: 1; }
  65% { opacity: 0; }
  73.33% { opacity: 1; }
  90% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-video .la-video__cam, .la-video .la-video__fx-rise, .la-video .la-video__arm, .la-video .la-video__fx-rec { animation: none !important; } }
`

export function VideoIcon({ size = 24, animate, className, ...props }: VideoIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const aboveId = `la-video-above-${uid}`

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
      <defs>
        {/* the clapper comes up out of the top of the camera */}
        <clipPath id={aboveId}>
          <rect x="-4" y="-14" width="30" height="18.200" />
        </clipPath>
      </defs>
      <g className="la-video__cam">
        <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
        <rect x="2" y="6" width="14" height="12" rx="2" />
        <circle className="la-video__fx-rec" cx="9" cy="12" r="2.8" fill="currentColor" stroke="none" />
        <g clipPath={`url(#${aboveId})`}>
          <g className="la-video__fx-rise">
            <g className="la-video__arm">
              <path className="la-video__fx-rise-arm" fill="currentColor" stroke="none" d="M1.6.2h3.2L3.2 3.8H1zM6.5.2h3.6L8.5 3.8H4.9zM11.8.2h3.6L13.8 3.8h-3.6zM17 .2v3.6h-1.5z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default VideoIcon
