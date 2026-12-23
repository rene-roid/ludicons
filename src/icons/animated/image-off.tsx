import { type SVGProps, useId } from 'react'

export interface ImageOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off: the slash pulls back and the picture heals whole behind it; the sun sets behind the mountain and is
// just back up in the sky when the slash swipes down through it, and each cut opens the moment the slash reaches it.
// The filled gaps are stand-ins shown with steps() at the times the tip passes.
const css = `
.la-image-off .la-image-off__fx-corner, .la-image-off .la-image-off__fx-ridge, .la-image-off .la-image-off__fx-end, .la-image-off .la-image-off__fx-sun { opacity: 0; }
.la-image-off:hover .la-image-off__slash, .la-image-off.la-on .la-image-off__slash { animation: la-image-off-slash 1.1s both; }
.la-image-off:hover .la-image-off__fx-end, .la-image-off.la-on .la-image-off__fx-end { animation: la-image-off-heal-end 1.1s steps(1, end) both; }
.la-image-off:hover .la-image-off__fx-ridge, .la-image-off.la-on .la-image-off__fx-ridge { animation: la-image-off-heal-ridge 1.1s steps(1, end) both; }
.la-image-off:hover .la-image-off__fx-corner, .la-image-off.la-on .la-image-off__fx-corner { animation: la-image-off-heal-corner 1.1s steps(1, end) both; }
.la-image-off:hover .la-image-off__cut-sun, .la-image-off.la-on .la-image-off__cut-sun { animation: la-image-off-cut-sun 1.1s steps(1, end) both; }
.la-image-off:hover .la-image-off__fx-sun, .la-image-off.la-on .la-image-off__fx-sun { animation: la-image-off-day 1.1s both; }
@keyframes la-image-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  17%, 61% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  74%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-image-off-heal-end {
  0% { opacity: 0; }
  7% { opacity: 1; }
  73.6%, 100% { opacity: 0; }
}
@keyframes la-image-off-heal-ridge {
  0% { opacity: 0; }
  12.2% { opacity: 1; }
  72.1%, 100% { opacity: 0; }
}
@keyframes la-image-off-heal-corner {
  0% { opacity: 0; }
  16.3% { opacity: 1; }
  67.4%, 100% { opacity: 0; }
}
@keyframes la-image-off-cut-sun {
  0% { opacity: 1; }
  14.9% { opacity: 0; }
  70.1%, 100% { opacity: 1; }
}
@keyframes la-image-off-day {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  14.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  36% { opacity: 1; transform: translate(6px, 8.5px); animation-timing-function: steps(1, end); }
  39% { opacity: 1; transform: translate(3.5px, 10px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  62% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  70.1%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image-off .la-image-off__slash, .la-image-off .la-image-off__fx-end, .la-image-off .la-image-off__fx-ridge, .la-image-off .la-image-off__fx-corner, .la-image-off .la-image-off__cut-sun, .la-image-off .la-image-off__fx-sun { animation: none !important; } }
`

export function ImageOffIcon({ size = 24, animate, className, ...props }: ImageOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const skyId = `la-image-off-sky-${uid}`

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
      className={`la-image-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the sun is out of sight behind the mountain and below the bottom of the picture */}
        <mask id={skyId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="21" fill="white" stroke="none" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21h15z" fill="black" stroke="none" />
        </mask>
      </defs>
      <path className="la-image-off__cut-sun" d="M10.41 10.41a2 2 0 1 1-2.83-2.83" />
      <line x1="13.5" x2="6" y1="13.5" y2="21" />
      <line x1="18" x2="21" y1="12" y2="15" />
      <path d="M3.59 3.59A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59" />
      <path d="M21 15V5a2 2 0 0 0-2-2H9" />
      {/* the whole picture, shown only while the slash is away */}
      <path className="la-image-off__fx-corner" d="M3.59 3.59A2 2 0 0 1 5 3h4" />
      <path className="la-image-off__fx-ridge" d="m13.5 13.5 1.586-1.586a2 2 0 0 1 2.828 0L18 12" />
      <path className="la-image-off__fx-end" d="M21 15v4a2 2 0 0 1-.59 1.41" />
      <g mask={`url(#${skyId})`}>
        <circle className="la-image-off__fx-sun" cx="9" cy="9" r="2" />
      </g>
      <line className="la-image-off__slash" pathLength={1} x1="2" x2="22" y1="2" y2="22" />
    </svg>
  )
}

export default ImageOffIcon
