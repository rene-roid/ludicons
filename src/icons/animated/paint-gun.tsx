import type { SVGProps } from 'react'

export interface PaintGunIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sprays the wall: the gun is swung up, the trigger is squeezed and it sweeps down, specks streaking out of the nozzle and a
// solid coat of paint growing down the wall where it aims; the paint runs off, the trigger is let go and one last puff
// of specks spreads out in front of the gun as it comes level.
const css = `
.la-paint-gun .la-paint-gun__gun { transform-box: view-box; transform-origin: 8px 13px; }
.la-paint-gun .la-paint-gun__specks { transform-box: view-box; transform-origin: 15px 12px; }
.la-paint-gun .la-paint-gun__fx-out, .la-paint-gun .la-paint-gun__fx-mid, .la-paint-gun .la-paint-gun__fx-coat { opacity: 0; }
.la-paint-gun:hover .la-paint-gun__gun, .la-paint-gun.la-on .la-paint-gun__gun { animation: la-paint-gun-sweep 1.2s both; }
.la-paint-gun:hover .la-paint-gun__trigger, .la-paint-gun.la-on .la-paint-gun__trigger { animation: la-paint-gun-squeeze 1.2s both; }
.la-paint-gun:hover .la-paint-gun__specks, .la-paint-gun.la-on .la-paint-gun__specks { animation: la-paint-gun-puff 1.2s both; }
.la-paint-gun:hover .la-paint-gun__fx-out, .la-paint-gun.la-on .la-paint-gun__fx-out { animation: la-paint-gun-out 1.2s both; }
.la-paint-gun:hover .la-paint-gun__fx-mid, .la-paint-gun.la-on .la-paint-gun__fx-mid { animation: la-paint-gun-mid 1.2s both; }
.la-paint-gun:hover .la-paint-gun__fx-coat, .la-paint-gun.la-on .la-paint-gun__fx-coat { animation: la-paint-gun-coat 1.2s both; }
@keyframes la-paint-gun-sweep {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18%, 23% { transform: rotate(-16deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58%, 62% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-paint-gun-squeeze {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21%, 60% { transform: translateX(-1.3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-paint-gun-puff {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  12%, 73.9% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  74% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  92%, 100% { opacity: 1; transform: none; }
}
@keyframes la-paint-gun-out {
  0%, 20.9% { opacity: 0; stroke-dasharray: .4 .8; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21% { opacity: 1; stroke-dasharray: .4 .8; stroke-dashoffset: .4; animation-timing-function: linear; }
  61% { opacity: 1; stroke-dasharray: .4 .8; stroke-dashoffset: -5.6; animation-timing-function: steps(1, end); }
  61.1%, 100% { opacity: 0; stroke-dasharray: .4 .8; stroke-dashoffset: -5.6; }
}
@keyframes la-paint-gun-mid {
  0%, 20.9% { opacity: 0; stroke-dasharray: .4 .8; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21% { opacity: 1; stroke-dasharray: .4 .8; stroke-dashoffset: -.2; animation-timing-function: linear; }
  61% { opacity: 1; stroke-dasharray: .4 .8; stroke-dashoffset: -6.2; animation-timing-function: steps(1, end); }
  61.1%, 100% { opacity: 0; stroke-dasharray: .4 .8; stroke-dashoffset: -6.2; }
}
@keyframes la-paint-gun-coat {
  0%, 23.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: steps(1, end); }
  24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  59%, 63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  77% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  77.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; }
}
@media (prefers-reduced-motion: reduce) { .la-paint-gun .la-paint-gun__gun, .la-paint-gun .la-paint-gun__trigger, .la-paint-gun .la-paint-gun__specks, .la-paint-gun .la-paint-gun__fx-out, .la-paint-gun .la-paint-gun__fx-mid, .la-paint-gun .la-paint-gun__fx-coat { animation: none !important; } }
`

export function PaintGunIcon({ size = 24, animate, className, ...props }: PaintGunIconProps) {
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
      className={`la-paint-gun${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-paint-gun__gun">
        <path d="M11 10v-.172a2 2 0 0 1 .586-1.414l.828-.828A2 2 0 0 0 13 6.172V3a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3.172a2 2 0 0 0 .586 1.414l.828.828A2 2 0 0 1 7 9.828V10" />
        <path className="la-paint-gun__trigger" d="m12 14-.81 3.242a1 1 0 0 1-.97.758H7" />
        <path d="M13 12h1" />
        <g className="la-paint-gun__specks">
          <path d="M18.01 10h.01" />
          <path d="M18.01 14h.01" />
          <path d="M22.01 12h.01" />
          <path d="M22.01 16h.01" />
          <path d="M22.01 8h.01" />
        </g>
        <path d="m4 14-1.845 7.379A.5.5 0 0 0 2.64 22h2.58a1 1 0 0 0 .97-.758L8 14" />
        <rect x="2" y="10" width="11" height="4" rx="1" />
        {/* paint in the air */}
        <path className="la-paint-gun__fx-out" pathLength={1} d="M15.8 10.4 18.4 8.4" />
        <path className="la-paint-gun__fx-mid" pathLength={1} d="M16 12h2.6" />
        <path className="la-paint-gun__fx-out" pathLength={1} d="M15.8 13.6 18.4 15.6" />
      </g>
      {/* paint on the wall */}
      <path className="la-paint-gun__fx-coat" pathLength={1} strokeWidth={3} d="M22.2 4V20.5" />
    </svg>
  )
}

export default PaintGunIcon
