import { useId, type SVGProps } from 'react'

export interface PickaxeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Strikes it rich: the pickaxe is swung at a boulder twice; the first blow cracks it, the second breaks it apart and a
// big cut gem pops up out of it.
const css = `
.la-pickaxe { overflow: visible; }
.la-pickaxe__pick { transform-box: view-box; transform-origin: 8px 16px; }
.la-pickaxe .la-pickaxe__fx-rock, .la-pickaxe .la-pickaxe__fx-crack, .la-pickaxe .la-pickaxe__fx-gem, .la-pickaxe .la-pickaxe__fx-shard-l, .la-pickaxe .la-pickaxe__fx-shard-r { opacity: 0; }
.la-pickaxe .la-pickaxe__fx-gem { transform-box: view-box; transform-origin: 17.5px 23px; }
.la-pickaxe .la-pickaxe__fx-shard-l, .la-pickaxe .la-pickaxe__fx-shard-r { transform-box: fill-box; transform-origin: center; }
.la-pickaxe:hover .la-pickaxe__pick, .la-pickaxe.la-on .la-pickaxe__pick { animation: la-pickaxe-pick 1.3s both; }
.la-pickaxe:hover .la-pickaxe__fx-rock, .la-pickaxe.la-on .la-pickaxe__fx-rock { animation: la-pickaxe-rock 1.3s both; }
.la-pickaxe:hover .la-pickaxe__fx-crack, .la-pickaxe.la-on .la-pickaxe__fx-crack { animation: la-pickaxe-crack 1.3s both; }
.la-pickaxe:hover .la-pickaxe__fx-shard-l, .la-pickaxe.la-on .la-pickaxe__fx-shard-l { animation: la-pickaxe-shard-l 1.3s both; }
.la-pickaxe:hover .la-pickaxe__fx-shard-r, .la-pickaxe.la-on .la-pickaxe__fx-shard-r { animation: la-pickaxe-shard-r 1.3s both; }
.la-pickaxe:hover .la-pickaxe__fx-gem, .la-pickaxe.la-on .la-pickaxe__fx-gem { animation: la-pickaxe-gem 1.3s both; }
@keyframes la-pickaxe-pick {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 78% { transform: rotate(-44deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-pickaxe-rock {
  0% { opacity: 0; transform: translateY(6px); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: translateY(6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%, 22% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  23% { opacity: 1; transform: translateY(.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  44%, 100% { opacity: 0; transform: none; }
}
@keyframes la-pickaxe-crack {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23% { opacity: 1; animation-timing-function: steps(1, end); }
  44% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-pickaxe-shard-l {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity: 1; transform: translate(-2px, -.5px) rotate(-40deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { opacity: 1; transform: translate(-3.5px, 8px) rotate(-110deg); animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; transform: none; }
}
@keyframes la-pickaxe-shard-r {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity: 1; transform: translate(2px, -.5px) rotate(40deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { opacity: 1; transform: translate(3.5px, 8px) rotate(110deg); animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; transform: none; }
}
@keyframes la-pickaxe-gem {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57%, 76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  86%, 100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-pickaxe .la-pickaxe__pick, .la-pickaxe .la-pickaxe__fx-rock, .la-pickaxe .la-pickaxe__fx-crack, .la-pickaxe .la-pickaxe__fx-shard-l, .la-pickaxe .la-pickaxe__fx-shard-r, .la-pickaxe .la-pickaxe__fx-gem { animation: none !important; } }
`

export function PickaxeIcon({ size = 24, animate, className, ...props }: PickaxeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const facetsId = `la-pickaxe-facets-${uid}`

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
      <defs>
        <mask id={facetsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path stroke="black" strokeWidth={1} strokeLinecap="butt" d="M14.8 15.8h5.8" />
        </mask>
      </defs>
      <g className="la-pickaxe__pick">
        <path d="m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999" />
        <path d="M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024" />
        <path d="M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069" />
        <path d="M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z" />
      </g>
      {/* the boulder, its crack, the pieces it breaks into, and the gem that was inside */}
      <path className="la-pickaxe__fx-rock" d="m12.5 23 1.2-3.8 3.3-1.7 4.3.9L23 23z" />
      <g className="la-pickaxe__fx-rock">
        <path className="la-pickaxe__fx-crack" strokeWidth={1.5} d="m18.6 18-1.4 1.7 1.8 1.1-.9 2" />
      </g>
      <path className="la-pickaxe__fx-shard-l" fill="currentColor" strokeWidth={1} d="m12.5 22.5.8-3 2.4.6-.6 2.4z" />
      <path className="la-pickaxe__fx-shard-r" fill="currentColor" strokeWidth={1} d="m22.5 22.5-.8-3-2.4.6.6 2.4z" />
      <g mask={`url(#${facetsId})`}>
        <path className="la-pickaxe__fx-gem" fill="currentColor" strokeWidth={1.5} d="M15 12.8h5.4l2 2.8-4.7 5.4L13 15.6z" />
      </g>
    </svg>
  )
}

export default PickaxeIcon
