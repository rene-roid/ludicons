import { useId, type SVGProps } from 'react'

export interface FileVideoCameraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rolling! The camera goes solid, recording, and the film comes running up out of the top of it over the page, frame after frame, a
// strip with its sprocket holes; then it is wound back in.
// The strip slides in a clip that ends at the top of the camera; the frames run faster than the strip,
// and the fold makes way for it.
const css = `
.la-file-video-camera__fx-film { opacity: 0; }
.la-file-video-camera:hover .la-file-video-camera__fold, .la-file-video-camera.la-on .la-file-video-camera__fold { animation: la-file-video-camera-fold 1.2s both; }
.la-file-video-camera:hover .la-file-video-camera__body, .la-file-video-camera.la-on .la-file-video-camera__body { animation: la-file-video-camera-ink 1.2s both; }
.la-file-video-camera:hover .la-file-video-camera__lens, .la-file-video-camera.la-on .la-file-video-camera__lens { animation: la-file-video-camera-ink 1.2s both; }
.la-file-video-camera:hover .la-file-video-camera__fx-film, .la-file-video-camera.la-on .la-file-video-camera__fx-film { animation: la-file-video-camera-film 1.2s both, la-file-video-camera-show 1.2s both; }
.la-file-video-camera:hover .la-file-video-camera__fx-film-roll, .la-file-video-camera.la-on .la-file-video-camera__fx-film-roll { animation: la-file-video-camera-roll 1.2s both; }
@keyframes la-file-video-camera-fold {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9% { opacity: 0; animation-timing-function: steps(1, end); }
  84% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-video-camera-ink {
  0%, 5% { fill: transparent; animation-timing-function: steps(1, end); }
  5.1%, 84% { fill: currentColor; animation-timing-function: linear; }
  90%, 100% { fill: transparent; }
}
@keyframes la-file-video-camera-show {
  0%, 7% { opacity: 0; }
  7.1%, 86% { opacity: 1; }
  86.1%, 100% { opacity: 0; }
}
@keyframes la-file-video-camera-film {
  0%, 7% { transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  30%, 64% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  86%, 100% { transform: translateY(12px); }
}
@keyframes la-file-video-camera-roll {
  0%, 7% { transform: translateY(4.4px); animation-timing-function: linear; }
  68%, 100% { transform: translateY(-13.2px); }
}
@media (prefers-reduced-motion: reduce) { .la-file-video-camera .la-file-video-camera__fold, .la-file-video-camera .la-file-video-camera__body, .la-file-video-camera .la-file-video-camera__lens, .la-file-video-camera .la-file-video-camera__fx-film, .la-file-video-camera .la-file-video-camera__fx-film-roll { animation: none !important; } }
`

export function FileVideoCameraIcon({ size = 24, animate, className, ...props }: FileVideoCameraIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-file-video-camera${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-video-camera-slot-${id}`}><path d="M0 0h24v14H0z" /></clipPath>
        <mask id={`la-file-video-camera-holes-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="40">
          <rect width="24" height="40" fill="#fff" stroke="none" />
          <g className="la-file-video-camera__fx-film-roll" fill="#000" stroke="none">
            <path d="M9.3 0.9h4.4v2.8H9.3zM9.3 5.3h4.4v2.8H9.3zM9.3 9.7h4.4v2.8H9.3zM9.3 14.1h4.4v2.8H9.3zM9.3 18.5h4.4v2.8H9.3zM9.3 22.9h4.4v2.8H9.3zM9.3 27.3h4.4v2.8H9.3zM9.3 31.7h4.4v2.8H9.3z" />
            <path d="M7.5-4V40M15.5-4V40" stroke="#000" strokeWidth={1.1} strokeLinecap="butt" strokeDasharray="1.1 1.1" />
          </g>
        </mask>
      </defs>
      <path d="M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2" />
      <path className="la-file-video-camera__fold" d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g clipPath={`url(#la-file-video-camera-slot-${id})`}>
        <g className="la-file-video-camera__fx-film">
          <path className="la-file-video-camera__fx-film-strip" mask={`url(#la-file-video-camera-holes-${id})`} d="M6.2 4h10.6v24H6.2z" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path className="la-file-video-camera__lens" d="m10 17.843 3.033-1.755a.64.64 0 0 1 .967.56v4.704a.65.65 0 0 1-.967.56L10 20.157" />
      <rect className="la-file-video-camera__body" width="7" height="6" x="3" y="16" rx="1" />
    </svg>
  )
}

export default FileVideoCameraIcon
