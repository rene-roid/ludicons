import { useId, type SVGProps } from 'react'

export interface HardDriveUploadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reads its data out: the arrow plunges into the drive, the activity lights flicker, and a 1, a 0 and a 1 shoot up out
// of the drive one after the other before the arrow follows them.
const css = `
.la-hard-drive-upload .la-hard-drive-upload__fx-bit-a, .la-hard-drive-upload .la-hard-drive-upload__fx-bit-b, .la-hard-drive-upload .la-hard-drive-upload__fx-bit-c { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-hard-drive-upload:hover .la-hard-drive-upload__arrow, .la-hard-drive-upload.la-on .la-hard-drive-upload__arrow { animation: la-hard-drive-upload-arrow 1.1s both; }
.la-hard-drive-upload:hover .la-hard-drive-upload__drive, .la-hard-drive-upload.la-on .la-hard-drive-upload__drive { animation: la-hard-drive-upload-drive 1.1s both; }
.la-hard-drive-upload:hover .la-hard-drive-upload__led-a, .la-hard-drive-upload.la-on .la-hard-drive-upload__led-a { animation: la-hard-drive-upload-led-a 1.1s both; }
.la-hard-drive-upload:hover .la-hard-drive-upload__led-b, .la-hard-drive-upload.la-on .la-hard-drive-upload__led-b { animation: la-hard-drive-upload-led-b 1.1s both; }
.la-hard-drive-upload:hover .la-hard-drive-upload__fx-bit-a, .la-hard-drive-upload.la-on .la-hard-drive-upload__fx-bit-a { animation: la-hard-drive-upload-bit-a 1.1s both; }
.la-hard-drive-upload:hover .la-hard-drive-upload__fx-bit-b, .la-hard-drive-upload.la-on .la-hard-drive-upload__fx-bit-b { animation: la-hard-drive-upload-bit-b 1.1s both; }
.la-hard-drive-upload:hover .la-hard-drive-upload__fx-bit-c, .la-hard-drive-upload.la-on .la-hard-drive-upload__fx-bit-c { animation: la-hard-drive-upload-bit-c 1.1s both; }
@keyframes la-hard-drive-upload-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { transform: translateY(12.4px); animation-timing-function: steps(1, end); }
  64% { transform: translateY(12.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-hard-drive-upload-drive {
  0%, 11% { transform: none; animation-timing-function: steps(1, end); }
  12% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26%, 100% { transform: none; }
}
@keyframes la-hard-drive-upload-led-a {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12% { opacity: 0; animation-timing-function: steps(1, end); }
  18% { opacity: 1; animation-timing-function: steps(1, end); }
  25% { opacity: 0; animation-timing-function: steps(1, end); }
  31% { opacity: 1; animation-timing-function: steps(1, end); }
  38% { opacity: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; animation-timing-function: steps(1, end); }
  51% { opacity: 0; animation-timing-function: steps(1, end); }
  57% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-hard-drive-upload-led-b {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  18% { opacity: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; animation-timing-function: steps(1, end); }
  31% { opacity: 0; animation-timing-function: steps(1, end); }
  38% { opacity: 1; animation-timing-function: steps(1, end); }
  44% { opacity: 0; animation-timing-function: steps(1, end); }
  51% { opacity: 1; animation-timing-function: steps(1, end); }
  57% { opacity: 0; animation-timing-function: steps(1, end); }
  63% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-hard-drive-upload-bit-a {
  0% { opacity: 0; transform: translate(5.4px, 14.2px); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: translate(5.4px, 14.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31%, 40% { opacity: 1; transform: translate(5.4px, 3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46% { opacity: 0; transform: translate(5.4px, 1.4px) scale(.6); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(5.4px, 1.4px) scale(.6); }
}
@keyframes la-hard-drive-upload-bit-b {
  0% { opacity: 0; transform: translate(12px, 14.2px); animation-timing-function: steps(1, end); }
  25% { opacity: 1; transform: translate(12px, 14.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 49% { opacity: 1; transform: translate(12px, 3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55% { opacity: 0; transform: translate(12px, 1.4px) scale(.6); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(12px, 1.4px) scale(.6); }
}
@keyframes la-hard-drive-upload-bit-c {
  0% { opacity: 0; transform: translate(18.6px, 14.2px); animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: translate(18.6px, 14.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49%, 58% { opacity: 1; transform: translate(18.6px, 3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64% { opacity: 0; transform: translate(18.6px, 1.4px) scale(.6); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(18.6px, 1.4px) scale(.6); }
}
@media (prefers-reduced-motion: reduce) { .la-hard-drive-upload .la-hard-drive-upload__arrow, .la-hard-drive-upload .la-hard-drive-upload__drive, .la-hard-drive-upload .la-hard-drive-upload__led-a, .la-hard-drive-upload .la-hard-drive-upload__led-b, .la-hard-drive-upload .la-hard-drive-upload__fx-bit-a, .la-hard-drive-upload .la-hard-drive-upload__fx-bit-b, .la-hard-drive-upload .la-hard-drive-upload__fx-bit-c { animation: none !important; } }
`

export function HardDriveUploadIcon({ size = 24, animate, className, ...props }: HardDriveUploadIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-hard-drive-upload-slot-${uid}`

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
        <mask id={slotId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect width="24" height="13" fill="white" />
        </mask>
      </defs>
      <g mask={`url(#${slotId})`}>
        <g className="la-hard-drive-upload__arrow">
          <path d="M12 2v8" />
          <path d="m15 5-3-3-3 3" />
        </g>
        {/* the bits that stream up out of the drive */}
        <path className="la-hard-drive-upload__fx-bit-a" d="M-1.6 1.4 0 0v6.4" />
        <rect className="la-hard-drive-upload__fx-bit-b" x="-2.1" width="4.2" height="6.4" rx="2.1" />
        <path className="la-hard-drive-upload__fx-bit-c" d="M-1.6 1.4 0 0v6.4" />
      </g>
      <g className="la-hard-drive-upload__drive">
        <path className="la-hard-drive-upload__led-a" d="M10 18h.01" />
        <rect x="2" y="14" width="20" height="8" rx="2" />
        <path className="la-hard-drive-upload__led-b" d="M6 18h.01" />
      </g>
    </svg>
  )
}

export default HardDriveUploadIcon
