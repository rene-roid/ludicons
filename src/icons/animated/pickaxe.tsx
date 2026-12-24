import type { SVGProps } from 'react'

export interface PickaxeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// At work: it is raised over a rock and brought down on it twice. The first blow cracks it, the second splits it in two, and as the halves
// crumble away it swings back to its place.
const css = `
.la-pickaxe { overflow: visible; }
.la-pickaxe .la-pickaxe__pick { transform-box: view-box; transform-origin: 8px 16px; }
.la-pickaxe .la-pickaxe__fx-half-l, .la-pickaxe .la-pickaxe__fx-half-r { opacity: 0; }
.la-pickaxe .la-pickaxe__fx-half-l { transform-box: view-box; transform-origin: 14.6px 23.4px; }
.la-pickaxe .la-pickaxe__fx-half-r { transform-box: view-box; transform-origin: 18.8px 23.4px; }
.la-pickaxe:hover .la-pickaxe__pick, .la-pickaxe.la-on .la-pickaxe__pick { animation: la-pickaxe-pick 1.1s both; }
.la-pickaxe:hover .la-pickaxe__fx-half-l, .la-pickaxe.la-on .la-pickaxe__fx-half-l { animation: la-pickaxe-fx-half-l 1.1s both; }
.la-pickaxe:hover .la-pickaxe__fx-half-r, .la-pickaxe.la-on .la-pickaxe__fx-half-r { animation: la-pickaxe-fx-half-r 1.1s both; }
@keyframes la-pickaxe-pick {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.45% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  26.36% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  40% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  50.91% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.55%, 100% { transform: none; }
}
@keyframes la-pickaxe-fx-half-l {
  0% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  13.64% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  26.36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  32.73% { opacity: 1; transform: translateX(-0.45px); animation-timing-function: steps(1, end); }
  50.91% { opacity: 1; transform: translateX(-0.45px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  62.73%, 66.36% { opacity: 1; transform: translateX(-1.7px) rotate(-12deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  84.55% { opacity: 1; transform: translateX(-1.7px) rotate(-12deg) scale(0); animation-timing-function: steps(1, end); }
  84.64%, 100% { opacity: 0; transform: none; }
}
@keyframes la-pickaxe-fx-half-r {
  0% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  13.64% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  26.36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  32.73% { opacity: 1; transform: translateX(0.45px); animation-timing-function: steps(1, end); }
  50.91% { opacity: 1; transform: translateX(0.45px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  62.73%, 66.36% { opacity: 1; transform: translateX(1.7px) rotate(12deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  84.55% { opacity: 1; transform: translateX(1.7px) rotate(12deg) scale(0); animation-timing-function: steps(1, end); }
  84.64%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-pickaxe .la-pickaxe__pick, .la-pickaxe .la-pickaxe__fx-half-l, .la-pickaxe .la-pickaxe__fx-half-r { animation: none !important; } }
`

export function PickaxeIcon({ size = 24, animate, className, ...props }: PickaxeIconProps) {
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
      className={`la-pickaxe${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-pickaxe__pick">
        <path d="m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999" />
        <path d="M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024" />
        <path d="M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069" />
        <path d="M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z" />
      </g>
      <g fill="currentColor" strokeWidth={1}>
        <path className="la-pickaxe__fx-half-l" d="m12.6 23 1.1-3.9 2.9-1.8-.7 2.2 1.1 1.2-.6 2.3z" />
        <path className="la-pickaxe__fx-half-r" d="m16.6 17.3 3.2 1 1.4 4.7h-4.8l.6-2.3-1.1-1.2z" />
      </g>
    </svg>
  )
}

export default PickaxeIcon
