import type { SVGProps } from 'react'

export interface MagnetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the two poles go solid, a spanner tumbles in from the corner, is snatched out of the air and clangs flat
// across both poles, knocking the magnet back; then the pull is gone and it drops off.
const css = `
.la-magnet { overflow: visible; }
.la-magnet .la-magnet__fx-pole { opacity: 0; }
.la-magnet .la-magnet__fx-spanner { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-magnet:hover .la-magnet__all, .la-magnet.la-on .la-magnet__all { animation: la-magnet-all 1.02s both; }
.la-magnet:hover .la-magnet__fx-pole, .la-magnet.la-on .la-magnet__fx-pole { animation: la-magnet-pole 1.02s both; }
.la-magnet:hover .la-magnet__fx-spanner, .la-magnet.la-on .la-magnet__fx-spanner { animation: la-magnet-spanner 1.02s both; }
@keyframes la-magnet-all {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13.73% { transform: translate(-0.8px, 0.8px); animation-timing-function: ease-in-out; }
  29.41% { transform: translate(-0.8px, 0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.29% { transform: translate(1.6px, -1.6px); animation-timing-function: linear; }
  42.16% { transform: translate(1.6px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.9% { transform: translate(0.8px, -0.8px); animation-timing-function: linear; }
  71.57% { transform: translate(0.8px, -0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.24% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-magnet-pole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.88% { opacity: 1; animation-timing-function: steps(1, end); }
  32.35% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-magnet-spanner {
  0% { opacity: 0; transform: translate(-6px, 30px) rotate(170deg); animation-timing-function: steps(1, end); }
  10.78% { opacity: 1; transform: translate(-6px, 30px) rotate(170deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.41% { opacity: 1; transform: translate(4px, 20px) rotate(45deg); animation-timing-function: linear; }
  71.57% { opacity: 1; transform: translate(4px, 20px) rotate(45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  89.22% { opacity: 1; transform: translate(4px, 32px) rotate(20deg); animation-timing-function: steps(1, end); }
  89.31% { opacity: 0; transform: translate(-6px, 30px) rotate(170deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(-6px, 30px) rotate(170deg); }
}
@media (prefers-reduced-motion: reduce) { .la-magnet .la-magnet__all, .la-magnet .la-magnet__fx-pole, .la-magnet .la-magnet__fx-spanner { animation: none !important; } }
`

export function MagnetIcon({ size = 24, animate, className, ...props }: MagnetIconProps) {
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
      className={`la-magnet${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-magnet__all">
        <path className="la-magnet__fx-pole" fill="currentColor" d="M5 8 2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0L9 12z" />
        <path className="la-magnet__fx-pole" fill="currentColor" d="m12 15-2.648 2.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0L16 19z" />
        <path d="m12 15 4 4" />
        <path d="M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z" />
        <path d="m5 8 4 4" />
        <g className="la-magnet__fx-spanner" fill="currentColor" stroke="none">
          <path className="la-magnet__fx-spanner-head" d="M-4-1.1h8v2.2h-8z" />
          <path className="la-magnet__fx-spanner-head" d="M5.3-.9H7.3A2.5 2.5 0 1 0 7.3.9H5.3z" />
          <path className="la-magnet__fx-spanner-head" d="M-5.3-.9H-7.3A2.5 2.5 0 1 1-7.3.9H-5.3z" />
        </g>
      </g>
    </svg>
  )
}

export default MagnetIcon
