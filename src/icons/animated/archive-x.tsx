import { type SVGProps } from 'react'

export interface ArchiveXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rejected: the X peels off and the box strains and rattles as the lid fights to open, then the X is stamped back on hard; the impact squashes the box and the lid hops before it all settles.
const css = `
.la-archive-x { overflow: visible; }
.la-archive-x__lid { transform-box: fill-box; transform-origin: center; }
.la-archive-x__box { transform-box: view-box; transform-origin: 12px 21px; }
.la-archive-x__x { transform-box: fill-box; transform-origin: center; }
.la-archive-x__shake { transform-box: view-box; transform-origin: 12px 21px; }
.la-archive-x:hover .la-archive-x__shake, .la-archive-x.la-on .la-archive-x__shake { animation: la-archive-x-shake 1.05s ease-in-out both; }
.la-archive-x:hover .la-archive-x__lid, .la-archive-x.la-on .la-archive-x__lid { animation: la-archive-x-strain 1.05s both; }
.la-archive-x:hover .la-archive-x__box, .la-archive-x.la-on .la-archive-x__box { animation: la-archive-x-impact 1.05s ease-in-out both; }
.la-archive-x:hover .la-archive-x__x, .la-archive-x.la-on .la-archive-x__x { animation: la-archive-x-stamp 1.05s both; }
@keyframes la-archive-x-shake {
  0%, 44%, 100% { transform: none; }
  6%  { transform: translateX(-.8px) rotate(-2deg); }
  13% { transform: translateX(.8px) rotate(2deg); }
  20% { transform: translateX(-.8px) rotate(-2deg); }
  27% { transform: translateX(.7px) rotate(1.6deg); }
  34% { transform: translateX(-.5px) rotate(-1deg); }
}
@keyframes la-archive-x-strain {
  0% { transform: none; }
  6%, 20% { transform: translateY(-1.6px) rotate(4deg); }
  13%, 27% { transform: translateY(-1.6px) rotate(-4deg); }
  36%, 48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58% { transform: translateY(-2.2px) rotate(-3deg); animation-timing-function: ease-in; }
  68%, 100% { transform: none; }
}
@keyframes la-archive-x-impact {
  0%, 46%, 100% { transform: none; }
  52% { transform: scale(1.06, .9); }
  64% { transform: scale(.98, 1.03); }
  76% { transform: scale(1.01, .99); }
  86% { transform: none; }
}
@keyframes la-archive-x-stamp {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  12% { transform: scale(1.6) rotate(-12deg); opacity: 0; }
  12.1%, 36% { transform: scale(2.6) rotate(-25deg); opacity: 0; animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  40% { opacity: 1; }
  48% { transform: scale(.85); animation-timing-function: ease-out; }
  58% { transform: scale(1.12) rotate(4deg); animation-timing-function: ease-in-out; }
  70% { transform: scale(.96) rotate(-1deg); }
  82%, 100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-archive-x .la-archive-x__lid, .la-archive-x .la-archive-x__box, .la-archive-x .la-archive-x__shake, .la-archive-x .la-archive-x__x { animation: none !important; } }
`

export function ArchiveXIcon({ size = 24, animate, className, ...props }: ArchiveXIconProps) {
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
      className={`la-archive-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-archive-x__shake">
        <g className="la-archive-x__box">
          <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
          <g className="la-archive-x__x">
            <path d="m9.5 17 5-5" />
            <path d="m9.5 12 5 5" />
          </g>
        </g>
        <rect className="la-archive-x__lid" width="20" height="5" x="2" y="3" rx="1" />
      </g>
    </svg>
  )
}

export default ArchiveXIcon
