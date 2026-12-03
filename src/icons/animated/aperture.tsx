import type { SVGProps } from 'react'

export interface ApertureIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-aperture__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-aperture__blade { transform-box: view-box; }
.la-aperture__blade--1 { transform-origin: 20.05px 17.94px; }
.la-aperture__blade--2 { transform-origin: 21.17px 8px; }
.la-aperture__blade--3 { transform-origin: 13.12px 2.06px; }
.la-aperture__blade--4 { transform-origin: 3.95px 6.06px; }
.la-aperture__blade--5 { transform-origin: 2.83px 16px; }
.la-aperture__blade--6 { transform-origin: 10.88px 21.94px; }
.la-aperture:hover .la-aperture__blade, .la-aperture.la-on .la-aperture__blade { animation: la-aperture-shutter .8s both; }
.la-aperture:hover .la-aperture__body, .la-aperture.la-on .la-aperture__body { animation: la-aperture-click .8s both; }
@keyframes la-aperture-shutter {
  0% { transform: none; animation-timing-function: cubic-bezier(.55, 0, .9, .45); }
  32%, 52% { transform: rotate(-17.5deg); animation-timing-function: cubic-bezier(.34, 1.3, .64, 1); }
  100% { transform: none; }
}
@keyframes la-aperture-click {
  0%, 26% { transform: none; animation-timing-function: ease-in; }
  34% { transform: scale(.94); animation-timing-function: ease-out; }
  50%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-aperture .la-aperture__blade, .la-aperture .la-aperture__body { animation: none !important; } }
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
        {/* each blade pivots on its pin at the rim (its outer end) and swings in until the hole closes */}
        <path className="la-aperture__blade la-aperture__blade--1" d="m14.31 8 5.74 9.94" />
        <path className="la-aperture__blade la-aperture__blade--2" d="M9.69 8h11.48" />
        <path className="la-aperture__blade la-aperture__blade--3" d="m7.38 12 5.74-9.94" />
        <path className="la-aperture__blade la-aperture__blade--4" d="M9.69 16 3.95 6.06" />
        <path className="la-aperture__blade la-aperture__blade--5" d="M14.31 16H2.83" />
        <path className="la-aperture__blade la-aperture__blade--6" d="m16.62 12-5.74 9.94" />
      </g>
    </svg>
  )
}

export default ApertureIcon
