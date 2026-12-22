import type { SVGProps } from 'react'

export interface CloudUploadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Uploaded (cloud-download in reverse): the arrow crouches, then is shot up into the cloud, which is knocked up a unit
// as it takes the arrow in; the arrow hangs there a beat and is let back down to its place as the cloud settles.
// The arrow stays rigid, like download's: stretching or squashing it warped its strokes.
const css = `
.la-cloud-upload:hover .la-cloud-upload__arrow, .la-cloud-upload.la-on .la-cloud-upload__arrow { animation: la-cloud-upload-shoot 1s both; }
.la-cloud-upload:hover .la-cloud-upload__cloud, .la-cloud-upload.la-on .la-cloud-upload__cloud { animation: la-cloud-upload-bump 1s both; }
@keyframes la-cloud-upload-shoot {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { transform: translateY(-5.2px); animation-timing-function: ease-out; }
  50% { transform: translateY(-5px); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@keyframes la-cloud-upload-bump {
  0%, 29% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: translateY(-1.3px); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-upload .la-cloud-upload__arrow, .la-cloud-upload .la-cloud-upload__cloud { animation: none !important; } }
`

export function CloudUploadIcon({ size = 24, animate, className, ...props }: CloudUploadIconProps) {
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
      <path className="la-cloud-upload__cloud" d="M5 16.75A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" />
      <g className="la-cloud-upload__arrow">
        <path d="M12 13v8" />
        <path d="m9 16 3-3 3 3" />
      </g>
    </svg>
  )
}

export default CloudUploadIcon
