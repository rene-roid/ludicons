import { useId, type SVGProps } from 'react'

export interface SkullIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It comes alive and cackles: the skull goes solid, the sockets open wide with a glint in each, and the jaw clacks open and
// shut, ha, ha, ha, ha, before it drops dead again.
const css = `
.la-skull .la-skull__fx-alive { opacity: 0; }
.la-skull:hover .la-skull__fx-alive, .la-skull.la-on .la-skull__fx-alive { animation: la-skull-fx-alive 1.2s both; }
.la-skull:hover .la-skull__bone, .la-skull.la-on .la-skull__bone { animation: la-skull-bone 1.2s both; }
.la-skull:hover .la-skull__fx-alive-top, .la-skull.la-on .la-skull__fx-alive-top { animation: la-skull-fx-alive-top 1.2s both; }
.la-skull:hover .la-skull__fx-alive-jaw, .la-skull.la-on .la-skull__fx-alive-jaw { animation: la-skull-fx-alive-jaw 1.2s both; }
@keyframes la-skull-fx-alive {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8% { opacity: 1; animation-timing-function: steps(1, end); }
  86%, 100% { opacity: 0; }
}
@keyframes la-skull-bone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8% { opacity: 0; animation-timing-function: steps(1, end); }
  86%, 100% { opacity: 1; }
}
@keyframes la-skull-fx-alive-top {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21% { transform: translateY(-1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { transform: translateY(-1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translateY(-1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { transform: translateY(-1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-skull-fx-alive-jaw {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-skull .la-skull__fx-alive, .la-skull .la-skull__bone, .la-skull .la-skull__fx-alive-top, .la-skull .la-skull__fx-alive-jaw { animation: none !important; } }
`

export function SkullIcon({ size = 24, animate, className, ...props }: SkullIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-skull${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-skull-face-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="43.4" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <circle cx="8.8" cy="12" r="2.6" />
            <circle cx="15.2" cy="12" r="2.6" />
            <path d="M12 15l1.5 3h-3z" stroke="#000" strokeWidth={.8} />
          </g>
          <circle cx="9.3" cy="11.6" r="1" fill="#fff" stroke="none" />
          <circle cx="15.7" cy="11.6" r="1" fill="#fff" stroke="none" />
        </mask>
        <mask id={`la-skull-jaw-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="20.4" width="48" height="15" fill="#fff" stroke="none" />
          <path d="M10.4 19v2.8M13.6 19v2.8" stroke="#000" strokeWidth={1} strokeLinecap="butt" />
        </mask>
      </defs>
      <g className="la-skull__bone">
        <path d="m12.5 17-.5-1-.5 1z" />
        <path d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z" />
        <circle cx="15" cy="12" r="1" />
        <circle cx="9" cy="12" r="1" />
      </g>
      {/* the living skull, split into head and jaw */}
      <g className="la-skull__fx-alive">
        <g className="la-skull__fx-alive-top">
          <path className="la-skull__fx-alive-bone" fill="currentColor" mask={`url(#la-skull-face-${id})`} d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z" />
        </g>
        <g className="la-skull__fx-alive-jaw">
          <path className="la-skull__fx-alive-teeth" fill="currentColor" mask={`url(#la-skull-jaw-${id})`} d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z" />
        </g>
      </g>
    </svg>
  )
}

export default SkullIcon
