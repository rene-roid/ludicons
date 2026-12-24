import { type SVGProps, useId } from 'react'

export interface VideoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Recording: the lens is drawn in and pushed out again to focus, the record light comes on in the body, pulses once
// while it films and goes out (as camcorder).
const css = `
.la-video .la-video__fx-rec { opacity: 0; transform-box: view-box; transform-origin: 9px 12px; }
.la-video:hover .la-video__lens, .la-video.la-on .la-video__lens { animation: la-video-lens 1s both; }
.la-video:hover .la-video__fx-rec, .la-video.la-on .la-video__fx-rec { animation: la-video-fx-rec 1s both; }
@keyframes la-video-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 21% { transform: translate(-3px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-video-fx-rec {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  24% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { opacity: 1; transform: scale(.45); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62%, 72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  93.1%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-video .la-video__lens, .la-video .la-video__fx-rec { animation: none !important; } }
`

export function VideoIcon({ size = 24, animate, className, ...props }: VideoIconProps) {
  const id = `la-video-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-front`}>
          <path d="M15 0h9v24h-9z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-front)`}>
        <path className="la-video__lens" d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
      </g>
      <rect x="2" y="6" width="14" height="12" rx="2" />
      <circle className="la-video__fx-rec" cx="9" cy="12" r="2.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default VideoIcon
