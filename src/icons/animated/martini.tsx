import { useId, type SVGProps } from 'react'

export interface MartiniIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The perfect martini: the glass fills to the brim, an olive drops in from above and plunges under with a splash,
// bobs back up, and then the glass is drunk dry.
const css = `
.la-martini { overflow: visible; }
.la-martini .la-martini__fx-drink { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-martini .la-martini__fx-hole { opacity: 0; transform-box: view-box; transform-origin: 12px 7.2px; }
.la-martini .la-martini__fx-olive { opacity: 0; transform-box: view-box; transform-origin: 12px 7.2px; }
.la-martini .la-martini__fx-drop-a { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-martini .la-martini__fx-drop-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-martini:hover .la-martini__fx-drink, .la-martini.la-on .la-martini__fx-drink { animation: la-martini-drink 1.2s both; }
.la-martini:hover .la-martini__fx-hole, .la-martini.la-on .la-martini__fx-hole { animation: la-martini-hole 1.2s both; }
.la-martini:hover .la-martini__fx-olive, .la-martini.la-on .la-martini__fx-olive { animation: la-martini-olive 1.2s both; }
.la-martini:hover .la-martini__fx-olive-skin, .la-martini.la-on .la-martini__fx-olive-skin { animation: la-martini-olive-skin 1.2s both; }
.la-martini:hover .la-martini__fx-drop-a, .la-martini.la-on .la-martini__fx-drop-a { animation: la-martini-drop-a 1.2s both; }
.la-martini:hover .la-martini__fx-drop-b, .la-martini.la-on .la-martini__fx-drop-b { animation: la-martini-drop-b 1.2s both; }
@keyframes la-martini-drink {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23% { opacity: 1; transform: scale(.88); animation-timing-function: steps(1, end); }
  36% { opacity: 1; transform: scale(.88); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1; transform: scale(.98); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52% { opacity: 1; transform: scale(.88); animation-timing-function: steps(1, end); }
  70% { opacity: 1; transform: scale(.88); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  90% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: scale(.1); }
}
@keyframes la-martini-hole {
  0% { opacity: 0; transform: translateY(-9px); animation-timing-function: steps(1, end); }
  26% { opacity: 1; transform: translateY(-9px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  37% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  70% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  87% { opacity: 1; transform: translateY(3px) scale(.3); animation-timing-function: steps(1, end); }
  87.1%, 100% { opacity: 0; transform: translateY(3px) scale(.3); }
}
@keyframes la-martini-olive {
  0% { opacity: 0; transform: translateY(-9px); animation-timing-function: steps(1, end); }
  26% { opacity: 1; transform: translateY(-9px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  37% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  70% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  87% { opacity: 1; transform: translateY(3px) scale(.3); animation-timing-function: steps(1, end); }
  87.1%, 100% { opacity: 0; transform: translateY(3px) scale(.3); }
}
@keyframes la-martini-olive-skin {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  36%, 100% { opacity: 0; }
}
@keyframes la-martini-drop-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  37% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { opacity: 1; transform: translate(-4.2px, -3.6px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  59% { opacity: 1; transform: translate(-6.8px, 0.5px) scale(.8); animation-timing-function: steps(1, end); }
  59.1%, 100% { opacity: 0; transform: translate(-6.8px, 0.5px) scale(.8); }
}
@keyframes la-martini-drop-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  37% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { opacity: 1; transform: translate(4.2px, -3.6px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  59% { opacity: 1; transform: translate(6.8px, 0.5px) scale(.8); animation-timing-function: steps(1, end); }
  59.1%, 100% { opacity: 0; transform: translate(6.8px, 0.5px) scale(.8); }
}
@media (prefers-reduced-motion: reduce) { .la-martini .la-martini__fx-drink, .la-martini .la-martini__fx-hole, .la-martini .la-martini__fx-olive, .la-martini .la-martini__fx-olive-skin, .la-martini .la-martini__fx-drop-a, .la-martini .la-martini__fx-drop-b { animation: none !important; } }
`

export function MartiniIcon({ size = 24, animate, className, ...props }: MartiniIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9-]/g, '')
  const drink = `la-martini-drink-${id}`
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
      className={`la-martini${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={drink} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-martini__fx-hole" cx="12" cy="7.2" r="2.3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${drink})`}>
        <path className="la-martini__fx-drink" fill="currentColor" stroke="none" d="M12 12 4.6 4.6H19.4z" />
      </g>
      <g className="la-martini__fx-olive">
        <circle className="la-martini__fx-olive-skin" cx="12" cy="7.2" r="1.8" strokeWidth={1.6} />
        <circle className="la-martini__fx-olive-pit" cx="12" cy="7.2" r="1.1" fill="currentColor" stroke="none" />
      </g>
      <circle className="la-martini__fx-drop-a" cx="10.5" cy="2" r="1.5" fill="currentColor" stroke="none" />
      <circle className="la-martini__fx-drop-b" cx="13.5" cy="2" r="1.5" fill="currentColor" stroke="none" />
      <path d="M12 12 4.207 4.207A.707.707 0 0 1 4.707 3h14.586a.707.707 0 0 1 .5 1.207z" />
      <path d="M12 12v10" />
      <path d="M7 22h10" />
    </svg>
  )
}

export default MartiniIcon
