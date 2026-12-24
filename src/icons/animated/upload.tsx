import { type SVGProps, useId } from 'react'

export interface UploadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Uploaded, download the other way round: the tray loads up until it is solid while the arrow crouches in it, the
// arrow shoots off into the sky with the lot and leaves the tray empty, a tick is drawn, sent, and the next arrow
// rises out of the tray.
const css = `
.la-upload { overflow: visible; }
.la-upload .la-upload__fx-full { opacity: 0; }
.la-upload .la-upload__fx-tick { opacity: 0; }
.la-upload:hover .la-upload__arrow, .la-upload.la-on .la-upload__arrow { animation: la-upload-arrow 1.2s both; }
.la-upload:hover .la-upload__tray, .la-upload.la-on .la-upload__tray { animation: la-upload-tray 1.2s both; }
.la-upload:hover .la-upload__fx-full, .la-upload.la-on .la-upload__fx-full { animation: la-upload-full-show 1.2s both; }
.la-upload:hover .la-upload__level, .la-upload.la-on .la-upload__level { animation: la-upload-level 1.2s both; }
.la-upload:hover .la-upload__fx-tick, .la-upload.la-on .la-upload__fx-tick { animation: la-upload-tick 1.2s both; }
@keyframes la-upload-arrow {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17% { opacity: 1; transform: translate(0px, 2.4px); animation-timing-function: linear; }
  24.17% { opacity: 1; transform: translate(0px, 2.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.5% { opacity: 1; transform: translate(0px, -22px); animation-timing-function: steps(1, end); }
  37.58% { opacity: 0; transform: translate(0px, 18.5px); animation-timing-function: steps(1, end); }
  75% { opacity: 1; transform: translate(0px, 18.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.83%, 100% { opacity: 1; transform: none; }
}
@keyframes la-upload-tray {
  0% { transform: none; animation-timing-function: linear; }
  15% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.67% { transform: translate(0px, 1px); animation-timing-function: linear; }
  24.17% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.17% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-upload-full-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; animation-timing-function: steps(1, end); }
  38.33%, 100% { opacity: 0; }
}
@keyframes la-upload-level {
  0% { transform: translate(0px, 9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: none; animation-timing-function: linear; }
  25.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.5% { transform: translate(0px, -9px); animation-timing-function: linear; }
  39.17% { transform: translate(0px, -9px); animation-timing-function: steps(1, end); }
  40%, 100% { transform: none; }
}
@keyframes la-upload-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  37.5% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.67% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: linear; }
  69.17% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.5% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  77.58%, 100% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: -.95; }
}
@media (prefers-reduced-motion: reduce) { .la-upload .la-upload__arrow, .la-upload .la-upload__tray, .la-upload .la-upload__fx-full, .la-upload .la-upload__level, .la-upload .la-upload__fx-tick { animation: none !important; } }
`

export function UploadIcon({ size = 24, animate, className, ...props }: UploadIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-upload${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-upload-floor-${uid}`}>
          <path d="M-6-40h36v60.5h-36z" />
        </clipPath>
        <clipPath id={`la-upload-fill-${uid}`}>
          <rect className="la-upload__level" x="0" y="14" width="24" height="8" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-upload-floor-${uid})`}>
        <g className="la-upload__arrow">
          <path d="M12 3v12" />
          <path d="m17 8-5-5-5 5" />
        </g>
      </g>
      <g className="la-upload__tray">
        <g clipPath={`url(#la-upload-fill-${uid})`}>
          <path className="la-upload__fx-full" fill="currentColor" d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4z" />
        </g>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      </g>
      <path className="la-upload__fx-tick" pathLength={1} d="m7 7.2 3.6 3.6L17.2 3.6" />
    </svg>
  )
}

export default UploadIcon
