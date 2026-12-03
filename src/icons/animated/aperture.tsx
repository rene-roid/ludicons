import type { SVGProps } from 'react'

export interface ApertureIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-aperture { overflow: visible; }
.la-aperture__body, .la-aperture__iris { transform-box: view-box; transform-origin: 12px 12px; }
.la-aperture__blade { transform-box: view-box; }
.la-aperture__blade--1 { transform-origin: 20.05px 17.94px; }
.la-aperture__blade--2 { transform-origin: 21.17px 8px; }
.la-aperture__blade--3 { transform-origin: 13.12px 2.06px; }
.la-aperture__blade--4 { transform-origin: 3.95px 6.06px; }
.la-aperture__blade--5 { transform-origin: 2.83px 16px; }
.la-aperture__blade--6 { transform-origin: 10.88px 21.94px; }
.la-aperture__fx-ray { opacity: 0; }
.la-aperture:hover .la-aperture__blade, .la-aperture.la-on .la-aperture__blade { animation: la-aperture-shutter 1s both; }
.la-aperture:hover .la-aperture__body, .la-aperture.la-on .la-aperture__body { animation: la-aperture-recoil 1s both; }
.la-aperture:hover .la-aperture__iris, .la-aperture.la-on .la-aperture__iris { animation: la-aperture-spin 1s both; }
.la-aperture:hover .la-aperture__fx-ray, .la-aperture.la-on .la-aperture__fx-ray { animation: la-aperture-flash 1s both; }
/* the iris opens a touch wider (setup), snaps shut (click), holds, then springs back open */
@keyframes la-aperture-shutter {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { transform: rotate(-17.5deg); animation-timing-function: ease-out; }
  32% { transform: rotate(-14deg); animation-timing-function: ease-in; }
  37%, 46% { transform: rotate(-17.5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { transform: rotate(6deg); animation-timing-function: ease-in-out; }
  76% { transform: rotate(-2.5deg); animation-timing-function: ease-in-out; }
  88% { transform: rotate(.8deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
/* the whole iris pattern swirls as the blades close, and unwinds as they open */
@keyframes la-aperture-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { transform: rotate(-48deg); animation-timing-function: ease-out; }
  46% { transform: rotate(-56deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { transform: rotate(8deg); animation-timing-function: ease-in-out; }
  78% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  90% { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
/* the camera draws a breath, then kicks back from the click */
@keyframes la-aperture-recoil {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: scale(1.04); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { transform: scale(.86); animation-timing-function: cubic-bezier(.34, 1.56, .64, 1); }
  40% { transform: scale(1.03); animation-timing-function: ease-in-out; }
  52% { transform: scale(.99); animation-timing-function: ease-in-out; }
  62%, 100% { transform: none; }
}
/* the flash bursts out of the rim on the click */
@keyframes la-aperture-flash {
  0%, 26% { opacity: 0; transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 100% { opacity: 0; transform: translateY(-1.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-aperture .la-aperture__blade, .la-aperture .la-aperture__iris, .la-aperture .la-aperture__body, .la-aperture .la-aperture__fx-ray { animation: none !important; } }
`

export function ApertureIcon({ size = 24, animate, className, ...props }: ApertureIconProps) {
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
      className={`la-aperture${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-aperture__body">
        <circle cx="12" cy="12" r="10" />
        <g className="la-aperture__iris">
          {/* each blade pivots on its pin at the rim (its outer end) and swings in until the hole closes */}
          <path className="la-aperture__blade la-aperture__blade--1" d="m14.31 8 5.74 9.94" />
          <path className="la-aperture__blade la-aperture__blade--2" d="M9.69 8h11.48" />
          <path className="la-aperture__blade la-aperture__blade--3" d="m7.38 12 5.74-9.94" />
          <path className="la-aperture__blade la-aperture__blade--4" d="M9.69 16 3.95 6.06" />
          <path className="la-aperture__blade la-aperture__blade--5" d="M14.31 16H2.83" />
          <path className="la-aperture__blade la-aperture__blade--6" d="m16.62 12-5.74 9.94" />
        </g>
      </g>
      {/* camera flash: glints that burst out past the rim on the click */}
      <g>
        <g transform="rotate(45 12 12)">
          <path className="la-aperture__fx-ray" d="M12-1.2V-3" />
        </g>
        <g transform="rotate(135 12 12)">
          <path className="la-aperture__fx-ray" d="M12-1.2V-3" />
        </g>
        <g transform="rotate(225 12 12)">
          <path className="la-aperture__fx-ray" d="M12-1.2V-3" />
        </g>
        <g transform="rotate(315 12 12)">
          <path className="la-aperture__fx-ray" d="M12-1.2V-3" />
        </g>
      </g>
    </svg>
  )
}

export default ApertureIcon
