import { type SVGProps, useId } from 'react'

export interface VideoOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not recording: the slash pulls back into its corner and the camera heals behind it, the lens focuses and the record
// light comes on as in video, but the slash comes down across it again and the light goes out (as camcorder-off).
const css = `
.la-video-off .la-video-off__fx-whole, .la-video-off .la-video-off__fx-heal { opacity: 0; }
.la-video-off .la-video-off__fx-rec { opacity: 0; transform-box: view-box; transform-origin: 9px 12px; }
.la-video-off:hover .la-video-off__slash, .la-video-off.la-on .la-video-off__slash { animation: la-video-off-slash 1.05s both; }
.la-video-off:hover .la-video-off__cut, .la-video-off.la-on .la-video-off__cut { animation: la-video-off-cut 1.05s both; }
.la-video-off:hover .la-video-off__fx-whole, .la-video-off.la-on .la-video-off__fx-whole { animation: la-video-off-fx-whole 1.05s both; }
.la-video-off:hover .la-video-off__fx-heal, .la-video-off.la-on .la-video-off__fx-heal { animation: la-video-off-fx-heal 1.05s both; }
.la-video-off:hover .la-video-off__lens, .la-video-off.la-on .la-video-off__lens { animation: la-video-off-lens 1.05s both; }
.la-video-off:hover .la-video-off__fx-rec, .la-video-off.la-on .la-video-off__fx-rec { animation: la-video-off-fx-rec 1.05s both; }
@keyframes la-video-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  54.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  70.48%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-video-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14.29% { opacity: 0; animation-timing-function: steps(1, end); }
  54.29%, 100% { opacity: 1; }
}
@keyframes la-video-off-fx-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  70.48%, 100% { opacity: 0; }
}
@keyframes la-video-off-fx-heal {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  14.29%, 54.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  70.48%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; }
}
@keyframes la-video-off-lens {
  0%, 14.38% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28%, 31% { transform: translate(-3px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-video-off-fx-rec {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  31% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43%, 66.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  86.1%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-video-off .la-video-off__slash, .la-video-off .la-video-off__cut, .la-video-off .la-video-off__fx-whole, .la-video-off .la-video-off__fx-heal, .la-video-off .la-video-off__lens, .la-video-off .la-video-off__fx-rec { animation: none !important; } }
`

export function VideoOffIcon({ size = 24, animate, className, ...props }: VideoOffIconProps) {
  const id = `la-video-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-front`}>
          <path d="M15 0h9v24h-9z" />
        </clipPath>
        <mask id={`${id}-healed`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-video-off__fx-heal" pathLength={1} stroke="#fff" strokeWidth="34" strokeLinecap="butt" d="m1 1 22 22" />
        </mask>
      </defs>
      <g className="la-video-off__cut">
        <path d="M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196" />
        <path d="M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
      </g>
      {/* the uncut camera, uncovered as the slash pulls back */}
      <g className="la-video-off__fx-whole" mask={`url(#${id}-healed)`}>
        <g clipPath={`url(#${id}-front)`}>
          <path className="la-video-off__lens la-video-off__fx-whole-lens" d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
        </g>
        <rect className="la-video-off__fx-whole-body" x="2" y="6" width="14" height="12" rx="2" />
      </g>
      <circle className="la-video-off__fx-rec" cx="9" cy="12" r="2.8" fill="currentColor" stroke="none" />
      <path className="la-video-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default VideoOffIcon
