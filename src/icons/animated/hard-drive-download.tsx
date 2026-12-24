import { useId, type SVGProps } from 'react'

export interface HardDriveDownloadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Downloading: the arrow lifts a little and plunges into the drive, its data floods out both ways from where it went
// in until the drive is solid, and the next arrow is already coming down while the lights blink as it is written.
const css = `
.la-hard-drive-download .la-hard-drive-download__fx-full, .la-hard-drive-download .la-hard-drive-download__fx-level, .la-hard-drive-download .la-hard-drive-download__fx-led-1, .la-hard-drive-download .la-hard-drive-download__fx-led-2 { opacity: 0; }
.la-hard-drive-download .la-hard-drive-download__fx-level { transform-box: fill-box; transform-origin: center; }
.la-hard-drive-download .la-hard-drive-download__arrow { transform-box: view-box; transform-origin: 12px 2px; }
.la-hard-drive-download:hover .la-hard-drive-download__arrow, .la-hard-drive-download.la-on .la-hard-drive-download__arrow { animation: la-hard-drive-download-run-arrow 1.05s both; }
.la-hard-drive-download:hover .la-hard-drive-download__leds, .la-hard-drive-download.la-on .la-hard-drive-download__leds { animation: la-hard-drive-download-run-leds 1.05s both; }
.la-hard-drive-download:hover .la-hard-drive-download__fx-full, .la-hard-drive-download.la-on .la-hard-drive-download__fx-full { animation: la-hard-drive-download-full 1.05s both; }
.la-hard-drive-download:hover .la-hard-drive-download__drive, .la-hard-drive-download.la-on .la-hard-drive-download__drive { animation: la-hard-drive-download-run-drive 1.05s both; }
.la-hard-drive-download:hover .la-hard-drive-download__fx-level, .la-hard-drive-download.la-on .la-hard-drive-download__fx-level { animation: la-hard-drive-download-level 1.05s both; }
.la-hard-drive-download:hover .la-hard-drive-download__fx-led-1, .la-hard-drive-download.la-on .la-hard-drive-download__fx-led-1 { animation: la-hard-drive-download-led-1 1.05s both; }
.la-hard-drive-download:hover .la-hard-drive-download__fx-led-2, .la-hard-drive-download.la-on .la-hard-drive-download__fx-led-2 { animation: la-hard-drive-download-led-2 1.05s both; }
@keyframes la-hard-drive-download-run-arrow {
  0% { transform:none; opacity:1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { transform:translateY(-.9px); opacity:1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.9% { transform:translateY(13.5px); opacity:1; animation-timing-function: steps(1, end); }
  30% { transform:translateY(13.5px); opacity:0; animation-timing-function: steps(1, end); }
  36% { transform:translateY(-.8px) scale(.3); opacity:1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62%, 100% { transform:none; opacity:1; }
}
@keyframes la-hard-drive-download-run-leds {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  26% { opacity:0; animation-timing-function: steps(1, end); }
  78%, 100% { opacity:1; }
}
@keyframes la-hard-drive-download-full {
  0% { opacity:0; animation-timing-function: steps(1, end); }
  24% { opacity:1; animation-timing-function: steps(1, end); }
  95%, 100% { opacity:0; }
}
@keyframes la-hard-drive-download-run-drive {
  0%, 29.9% { transform:none; animation-timing-function: steps(1, end); }
  30% { transform:translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 100% { transform:none; }
}
@keyframes la-hard-drive-download-level {
  0% { transform:scaleX(.05); animation-timing-function: steps(1, end); }
  24% { transform:scaleX(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 78% { transform:none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform:translate(22px); }
}
@keyframes la-hard-drive-download-led-1 {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  50% { opacity:0; animation-timing-function: steps(1, end); }
  56% { opacity:1; animation-timing-function: steps(1, end); }
  64% { opacity:0; animation-timing-function: steps(1, end); }
  70% { opacity:1; animation-timing-function: steps(1, end); }
  76%, 100% { opacity:0; animation-timing-function: steps(1, end); }
}
@keyframes la-hard-drive-download-led-2 {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  44% { opacity:0; animation-timing-function: steps(1, end); }
  50% { opacity:1; animation-timing-function: steps(1, end); }
  58% { opacity:0; animation-timing-function: steps(1, end); }
  64% { opacity:1; animation-timing-function: steps(1, end); }
  76%, 100% { opacity:0; animation-timing-function: steps(1, end); }
}
@media (prefers-reduced-motion: reduce) { .la-hard-drive-download .la-hard-drive-download__arrow, .la-hard-drive-download .la-hard-drive-download__leds, .la-hard-drive-download .la-hard-drive-download__fx-full, .la-hard-drive-download .la-hard-drive-download__drive, .la-hard-drive-download .la-hard-drive-download__fx-level, .la-hard-drive-download .la-hard-drive-download__fx-led-1, .la-hard-drive-download .la-hard-drive-download__fx-led-2 { animation: none !important; } }
`

export function HardDriveDownloadIcon({ size = 24, animate, className, ...props }: HardDriveDownloadIconProps) {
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
      className={`la-hard-drive-download${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${uid}-level`}>
          <rect className="la-hard-drive-download__fx-level" x="1" y="13" width="22" height="10" />
        </clipPath>
        <clipPath id={`${uid}-above`}>
          <path d="M0 0h24v13.5H0z" />
        </clipPath>
        <mask id={`${uid}-leds`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-hard-drive-download__fx-led-1" cx="6" cy="18" r="1.4" fill="#000" stroke="none" />
          <circle className="la-hard-drive-download__fx-led-2" cx="10" cy="18" r="1.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g clipPath={`url(#${uid}-above)`}>
        <g className="la-hard-drive-download__arrow">
          <path d="M12 2v8" />
          <path d="m15 7-3 3-3-3" />
        </g>
      </g>
      <g className="la-hard-drive-download__drive">
        <g className="la-hard-drive-download__leds">
          <path d="M10 18h.01" />
          <path d="M6 18h.01" />
        </g>
        <rect x="2" y="14" width="20" height="8" rx="2" />
        {/* the data written to the drive, with the two lights cut out of it */}
        <g clipPath={`url(#${uid}-level)`}>
          <rect className="la-hard-drive-download__fx-full" fill="currentColor" stroke="none" mask={`url(#${uid}-leds)`} x="2" y="14" width="20" height="8" rx="2" />
        </g>
      </g>
    </svg>
  )
}

export default HardDriveDownloadIcon
