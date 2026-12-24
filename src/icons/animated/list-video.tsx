import { type SVGProps } from 'react'

export interface ListVideoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing the queue: the play button fills in, and the top line becomes the progress bar: a playhead runs along it
// from start to end and is gone as the button empties.
const css = `
.la-list-video .la-list-video__fx-on { transform-box: view-box; transform-origin: 17.8px 15.5px; transform: scale(0); }
.la-list-video .la-list-video__fx-head { transform-box: view-box; transform-origin: 3px 5px; transform: scale(0); }
.la-list-video:hover .la-list-video__fx-on, .la-list-video.la-on .la-list-video__fx-on { animation: la-list-video-on 1.05s both; }
.la-list-video:hover .la-list-video__fx-head, .la-list-video.la-on .la-list-video__fx-head { animation: la-list-video-head 1.05s both; }
@keyframes la-list-video-on {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17.14%, 72.38% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: scale(0); }
}
@keyframes la-list-video-head {
  0%, 5.71% { transform: translateX(0px) scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.95% { transform: translateX(0px) scale(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72.38% { transform: translateX(18px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: translateX(18px) scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-list-video .la-list-video__fx-on, .la-list-video .la-list-video__fx-head { animation: none !important; } }
`

export function ListVideoIcon({ size = 24, animate, className, ...props }: ListVideoIconProps) {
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
      className={`la-list-video${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21 5H3" />
      <path d="M10 12H3" />
      <path d="M10 19H3" />
      <path d="M15 12.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z" />
      <path className="la-list-video__fx-on" fill="currentColor" stroke="none" d="M15 12.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z" />
      <circle className="la-list-video__fx-head" cx="3" cy="5" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default ListVideoIcon
