import { type SVGProps, useId } from 'react'

export interface HardDriveUploadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Uploading: the arrow sinks into the drive and its data spreads out from there until the drive is solid; the lights
// blink as it is read, then the arrow rises out again and takes the data with it.
const css = `
.la-hard-drive-upload .la-hard-drive-upload__fx-level { transform-box: view-box; transform-origin: 12px 18px; transform: scale(0); }
.la-hard-drive-upload:hover .la-hard-drive-upload__arrow, .la-hard-drive-upload.la-on .la-hard-drive-upload__arrow { animation: la-hard-drive-upload-arrow 1.08s both; }
.la-hard-drive-upload:hover .la-hard-drive-upload__fx-level, .la-hard-drive-upload.la-on .la-hard-drive-upload__fx-level { animation: la-hard-drive-upload-level 1.08s both; }
.la-hard-drive-upload:hover .la-hard-drive-upload__led-1, .la-hard-drive-upload.la-on .la-hard-drive-upload__led-1 { animation: la-hard-drive-upload-led-1 1.08s both; }
.la-hard-drive-upload:hover .la-hard-drive-upload__led-2, .la-hard-drive-upload.la-on .la-hard-drive-upload__led-2 { animation: la-hard-drive-upload-led-2 1.08s both; }
@keyframes la-hard-drive-upload-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  22%, 33% { transform: translateY(13px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-hard-drive-upload-level {
  0%, 17.59% { transform: scale(0); animation-timing-function: steps(1, end); }
  17.69% { transform: scaleX(.08); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.04%, 59.26% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, .8); }
  81.48%, 100% { transform: scaleX(0); }
}
@keyframes la-hard-drive-upload-led-1 {
  0%, 23.15% { opacity: 1; animation-timing-function: steps(1, end); }
  39.81% { opacity: 0; animation-timing-function: steps(1, end); }
  45.37% { opacity: 1; animation-timing-function: steps(1, end); }
  51.85%, 100% { opacity: 1; }
}
@keyframes la-hard-drive-upload-led-2 {
  0%, 23.15% { opacity: 1; animation-timing-function: steps(1, end); }
  34.26% { opacity: 0; animation-timing-function: steps(1, end); }
  39.81% { opacity: 1; animation-timing-function: steps(1, end); }
  46.3% { opacity: 0; animation-timing-function: steps(1, end); }
  51.85%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-hard-drive-upload .la-hard-drive-upload__arrow, .la-hard-drive-upload .la-hard-drive-upload__fx-level, .la-hard-drive-upload .la-hard-drive-upload__led-1, .la-hard-drive-upload .la-hard-drive-upload__led-2 { animation: none !important; } }
`

export function HardDriveUploadIcon({ size = 24, animate, className, ...props }: HardDriveUploadIconProps) {
  const id = `la-hard-drive-upload-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-hard-drive-upload${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-above`}><path d="M0 0h24v13.5H0z" /></clipPath>
        <clipPath id={`${id}-body`}><rect x="2" y="14" width="20" height="8" rx="2" /></clipPath>
        <mask id={`${id}-leds`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-hard-drive-upload__led-1" stroke="#000" strokeWidth={2.8} d="M6 18h.01" />
          <path className="la-hard-drive-upload__led-2" stroke="#000" strokeWidth={2.8} d="M10 18h.01" />
        </mask>
        <mask id={`${id}-dark`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-hard-drive-upload__fx-level" x="1" y="13" width="22" height="10" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-above)`}>
        <g className="la-hard-drive-upload__arrow">
          <path d="M12 2v8" />
          <path d="m15 5-3-3-3 3" />
        </g>
      </g>
      <g mask={`url(#${id}-dark)`}>
        <path d="M10 18h.01" />
        <path d="M6 18h.01" />
      </g>
      <rect x="2" y="14" width="20" height="8" rx="2" />
      <g mask={`url(#${id}-leds)`}>
        <g clipPath={`url(#${id}-body)`}>
          <rect className="la-hard-drive-upload__fx-level" x="1" y="13" width="22" height="10" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default HardDriveUploadIcon
