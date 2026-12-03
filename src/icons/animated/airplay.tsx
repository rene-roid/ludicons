import type { SVGProps } from 'react'

export interface AirplayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-airplay .la-airplay__screen { transform-box: view-box; transform-origin: 12px 10px; }
.la-airplay:hover .la-airplay__tri, .la-airplay.la-on .la-airplay__tri { animation: la-airplay-cast .6s cubic-bezier(.34,1.56,.64,1) both; }
.la-airplay:hover .la-airplay__screen, .la-airplay.la-on .la-airplay__screen { animation: la-airplay-receive .45s .3s ease-out both; }
@keyframes la-airplay-cast {
  0%   { transform: translateY(9px); }
  100% { transform: none; }
}
@keyframes la-airplay-receive {
  0%, 100% { transform: none; }
  45% { transform: scale(1.07); }
}
@media (prefers-reduced-motion: reduce) { .la-airplay .la-airplay__screen, .la-airplay .la-airplay__tri { animation: none !important; } }
`

export function AirplayIcon({ size = 24, animate, className, ...props }: AirplayIconProps) {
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
      className={`la-airplay${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-airplay__screen" d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1" />
      <path className="la-airplay__tri" d="m12 15 5 6H7Z" />
    </svg>
  )
}

export default AirplayIcon
