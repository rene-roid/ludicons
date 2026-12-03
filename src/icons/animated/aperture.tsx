import type { SVGProps } from 'react'

export interface ApertureIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-aperture__blades, .la-aperture__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-aperture:hover .la-aperture__blades, .la-aperture.la-on .la-aperture__blades { animation: la-aperture-iris .8s cubic-bezier(.65, 0, .35, 1) both; }
.la-aperture:hover .la-aperture__ring, .la-aperture.la-on .la-aperture__ring { animation: la-aperture-click .8s ease-in-out both; }
@keyframes la-aperture-iris {
  0% { transform: none; }
  50% { transform: rotate(40deg) scale(.55); }
  100% { transform: rotate(60deg); }
}
@keyframes la-aperture-click {
  0%, 100% { transform: none; }
  50% { transform: scale(.94); }
}
@media (prefers-reduced-motion: reduce) { .la-aperture .la-aperture__blades, .la-aperture .la-aperture__ring { animation: none !important; } }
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
      <circle className="la-aperture__ring" cx="12" cy="12" r="10" />
      <g className="la-aperture__blades">
        <path d="m14.31 8 5.74 9.94" />
        <path d="M9.69 8h11.48" />
        <path d="m7.38 12 5.74-9.94" />
        <path d="M9.69 16 3.95 6.06" />
        <path d="M14.31 16H2.83" />
        <path d="m16.62 12-5.74 9.94" />
      </g>
    </svg>
  )
}

export default ApertureIcon
