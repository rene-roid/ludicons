import { type SVGProps, useId } from 'react'

export interface BrickWallShieldIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Under fire, like the shield: a cannonball comes flying at the wall, and the shield leaps up from its corner,
// bigger, and throws itself in front of the bricks; the ball smacks into it, the shield flashes solid and the ball
// bounces off and drops away, and the shield goes back to its post. Behind it the wall is whole (a stand-in, with a
// halo that rides with the shield).
const css = `
.la-brick-wall-shield { overflow: visible; }
.la-brick-wall-shield .la-brick-wall-shield__shield { transform-box: view-box; transform-origin: 18px 17px; }
.la-brick-wall-shield .la-brick-wall-shield__fx-wall { opacity: 0; }
.la-brick-wall-shield .la-brick-wall-shield__fx-solid { opacity: 0; }
.la-brick-wall-shield .la-brick-wall-shield__fx-ball { opacity: 0; }
.la-brick-wall-shield .la-brick-wall-shield__hole { transform-box: view-box; transform-origin: 18px 17px; transform: scale(0); }
.la-brick-wall-shield:hover .la-brick-wall-shield__shield, .la-brick-wall-shield.la-on .la-brick-wall-shield__shield { animation: la-brick-wall-shield-leap 1.2s both; }
.la-brick-wall-shield:hover .la-brick-wall-shield__wall, .la-brick-wall-shield.la-on .la-brick-wall-shield__wall { animation: la-brick-wall-shield-wall 1.2s steps(1, end) both; }
.la-brick-wall-shield:hover .la-brick-wall-shield__fx-wall, .la-brick-wall-shield.la-on .la-brick-wall-shield__fx-wall { animation: la-brick-wall-shield-whole 1.2s steps(1, end) both; }
.la-brick-wall-shield:hover .la-brick-wall-shield__fx-solid, .la-brick-wall-shield.la-on .la-brick-wall-shield__fx-solid { animation: la-brick-wall-shield-solid 1.2s steps(1, end) both; }
.la-brick-wall-shield:hover .la-brick-wall-shield__fx-ball, .la-brick-wall-shield.la-on .la-brick-wall-shield__fx-ball { animation: la-brick-wall-shield-ball 1.2s both; }
.la-brick-wall-shield:hover .la-brick-wall-shield__hole, .la-brick-wall-shield.la-on .la-brick-wall-shield__hole { animation: la-brick-wall-shield-hole 1.2s both; }
@keyframes la-brick-wall-shield-leap {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.83% { transform: translateY(.6px) scale(.94); stroke-width: 2.1px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.5% { transform: translate(-5.4px, -5px) scale(1.32); stroke-width: 1.52px; animation-timing-function: steps(1, end); }
  30.83% { transform: translate(-4px, -5px) scale(1.32); stroke-width: 1.52px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.67%, 61.67% { transform: translate(-5.4px, -5px) scale(1.32); stroke-width: 1.52px; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  83.33%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-brick-wall-shield-wall {
  0% { opacity: 1; }
  1.67% { opacity: 0; }
  84.17%, 100% { opacity: 1; }
}
@keyframes la-brick-wall-shield-whole {
  0% { opacity: 0; }
  1.67% { opacity: 1; }
  84.17% { opacity: 0; }
}
@keyframes la-brick-wall-shield-solid {
  0% { opacity: 0; }
  30.83% { opacity: 1; }
  63.33% { opacity: 0; }
}
@keyframes la-brick-wall-shield-hole {
  0%, 50% { transform: scale(0); animation-timing-function: steps(1, end); }
  50.08% { transform: scale(.35); animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  62.5%, 100% { transform: scale(1); }
}
@keyframes la-brick-wall-shield-ball {
  0% { opacity: 0; transform: translate(-9px, -9px); animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; transform: translate(-9px, -9px); animation-timing-function: cubic-bezier(.4, 0, .9, .8); }
  30.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.1, .5, .6, 1); }
  41.67% { opacity: 1; transform: translate(-5px, -2px); animation-timing-function: cubic-bezier(.4, 0, .9, .6); }
  57.5% { opacity: 1; transform: translate(-8.5px, 11px); animation-timing-function: steps(1, end); }
  57.58%, 100% { opacity: 0; transform: translate(-8.5px, 11px); }
}
@media (prefers-reduced-motion: reduce) { .la-brick-wall-shield .la-brick-wall-shield__shield, .la-brick-wall-shield .la-brick-wall-shield__wall, .la-brick-wall-shield .la-brick-wall-shield__fx-wall, .la-brick-wall-shield .la-brick-wall-shield__fx-solid, .la-brick-wall-shield .la-brick-wall-shield__fx-ball, .la-brick-wall-shield .la-brick-wall-shield__hole { animation: none !important; } }
`

export function BrickWallShieldIcon({ size = 24, animate, className, ...props }: BrickWallShieldIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-brick-wall-shield-halo-${uid}`
  const inkId = `la-brick-wall-shield-ink-${uid}`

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
      className={`la-brick-wall-shield${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-brick-wall-shield__shield">
            <path d="M22 17.5c0 2.499-1.75 3.749-3.83 4.474a.5.5 0 0 1-.335-.005c-2.085-.72-3.835-1.97-3.835-4.47V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5z" fill="#000" stroke="#000" strokeWidth={3.1} />
          </g>
          <circle className="la-brick-wall-shield__fx-ball" cx="3.6" cy="11.6" r="3.7" fill="#000" stroke="none" />
        </mask>
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-brick-wall-shield__hole" cx="18" cy="17" r="6.5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-brick-wall-shield__wall">
        <path d="M12 9v1.258" />
        <path d="M16 3v5.46" />
        <path d="M21 9.118V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.75" />
        <path d="M3 15h7" />
        <path d="M3 9h12.142" />
        <path d="M8 15v6" />
        <path d="M8 3v6" />
      </g>
      <g mask={`url(#${haloId})`}>
        <path className="la-brick-wall-shield__fx-wall" d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM3 9h18M3 15h18M8 3v6M16 3v6M12 9v6M8 15v6M16 15v6" />
      </g>
      <g className="la-brick-wall-shield__shield">
        <path d="M22 17.5c0 2.499-1.75 3.749-3.83 4.474a.5.5 0 0 1-.335-.005c-2.085-.72-3.835-1.97-3.835-4.47V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5z" />
        <g mask={`url(#${inkId})`}>
          <path className="la-brick-wall-shield__fx-solid" d="M22 17.5c0 2.499-1.75 3.749-3.83 4.474a.5.5 0 0 1-.335-.005c-2.085-.72-3.835-1.97-3.835-4.47V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5z" fill="currentColor" />
        </g>
      </g>
      <circle className="la-brick-wall-shield__fx-ball" cx="3.6" cy="11.6" r="2.4" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default BrickWallShieldIcon
