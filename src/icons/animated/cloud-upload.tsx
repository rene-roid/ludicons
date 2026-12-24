import { type SVGProps, useId } from 'react'

export interface CloudUploadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Uploading: the arrow crouches and shoots up into the cloud, which fills up solid behind it while one white arrow
// after another streams up through the ink; then the ink runs off over the top and the next arrow is raised into
// place.
const css = `
.la-cloud-upload .la-cloud-upload__fx-ink { opacity: 0; }
.la-cloud-upload:hover .la-cloud-upload__stem, .la-cloud-upload.la-on .la-cloud-upload__stem { animation: la-cloud-upload-stem 1.18s both; }
.la-cloud-upload:hover .la-cloud-upload__head, .la-cloud-upload.la-on .la-cloud-upload__head { animation: la-cloud-upload-head 1.18s both; }
.la-cloud-upload:hover .la-cloud-upload__arrow, .la-cloud-upload.la-on .la-cloud-upload__arrow { animation: la-cloud-upload-launch 1.18s both; }
.la-cloud-upload:hover .la-cloud-upload__fx-ink, .la-cloud-upload.la-on .la-cloud-upload__fx-ink { animation: la-cloud-upload-fill 1.18s both, la-cloud-upload-ink-show 1.18s both; }
.la-cloud-upload:hover .la-cloud-upload__stream, .la-cloud-upload.la-on .la-cloud-upload__stream { animation: la-cloud-upload-stream 1.18s both; }
@keyframes la-cloud-upload-stem {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21.19% { opacity: 0; stroke-dasharray: .05 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  67.8% { opacity: 1; stroke-dasharray: .05 3; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.29%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-cloud-upload-head {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  21.19% { opacity: 0; transform: translate(0px, 7.6px); animation-timing-function: steps(1, end); }
  67.8% { opacity: 1; transform: translate(0px, 7.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.29%, 100% { opacity: 1; transform: none; }
}
@keyframes la-cloud-upload-launch {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.17% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  21.19% { transform: translate(0px, -4px); animation-timing-function: steps(1, end); }
  21.27%, 100% { transform: none; }
}
@keyframes la-cloud-upload-fill {
  0% { transform: translate(0px, 16px); animation-timing-function: linear; }
  11.02% { transform: translate(0px, 16px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.42% { transform: none; animation-timing-function: linear; }
  63.56% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.75%, 100% { transform: translate(0px, -16px); }
}
@keyframes la-cloud-upload-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.59% { opacity: 1; animation-timing-function: steps(1, end); }
  85.17%, 100% { opacity: 0; }
}
@keyframes la-cloud-upload-stream {
  0% { transform: none; animation-timing-function: linear; }
  12.71% { transform: none; animation-timing-function: linear; }
  72.03% { transform: translate(0px, -47px); animation-timing-function: linear; }
  92.37% { transform: translate(0px, -47px); animation-timing-function: steps(1, end); }
  92.46%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-upload .la-cloud-upload__stem, .la-cloud-upload .la-cloud-upload__head, .la-cloud-upload .la-cloud-upload__arrow, .la-cloud-upload .la-cloud-upload__fx-ink, .la-cloud-upload .la-cloud-upload__stream { animation: none !important; } }
`

export function CloudUploadIcon({ size = 24, animate, className, ...props }: CloudUploadIconProps) {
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
      className={`la-cloud-upload${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-cloud-upload-cloud-${uid}`}>
          <path d="M17.5 18H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z" />
        </clipPath>
        <mask id={`la-cloud-upload-sky-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-40" width="48" height="100">
          <path fill="#fff" stroke="none" d="M-12 -40h48v100h-48z" />
          <g className="la-cloud-upload__stream" stroke="#000">
            <path d="M12 13v8M9 16l3-3 3 3" transform="translate(-1 -1)" />
            <path d="M12 13v8M9 16l3-3 3 3" transform="translate(-1 12)" />
            <path d="M12 13v8M9 16l3-3 3 3" transform="translate(-1 25)" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-cloud-upload-sky-${uid})`}>
        <g clipPath={`url(#la-cloud-upload-cloud-${uid})`}>
          <path className="la-cloud-upload__fx-ink" fill="currentColor" stroke="none" d="M0 2h24v17H0z" />
        </g>
      </g>
      <path d="M5 16.75A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" />
      <g className="la-cloud-upload__arrow">
        <path className="la-cloud-upload__stem" pathLength={1} d="M12 13v8" />
        <path className="la-cloud-upload__head" d="m9 16 3-3 3 3" />
      </g>
    </svg>
  )
}

export default CloudUploadIcon
