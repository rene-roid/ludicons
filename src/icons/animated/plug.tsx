import { useId, type SVGProps } from 'react'

export interface PlugIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plugged in: it backs off, a socket comes down, the prongs are pushed home, and the power catches: the body flickers
// and lights up solid with a bolt in it, until the socket lets go.
const css = `
.la-plug { overflow: visible; }
.la-plug .la-plug__fx-socket, .la-plug .la-plug__fx-power { opacity: 0; }
.la-plug:hover .la-plug__plug, .la-plug.la-on .la-plug__plug { animation: la-plug-plug 1.2s both; }
.la-plug:hover .la-plug__cord, .la-plug.la-on .la-plug__cord { animation: la-plug-cord 1.2s both; }
.la-plug:hover .la-plug__fx-socket, .la-plug.la-on .la-plug__fx-socket { animation: la-plug-socket 1.2s both; }
.la-plug:hover .la-plug__fx-power, .la-plug.la-on .la-plug__fx-power { animation: la-plug-power 1.2s both; }
@keyframes la-plug-plug {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18%, 24% { transform: translateY(4.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33%, 100% { transform: none; }
}
@keyframes la-plug-cord {
  0% { stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18%, 24% { stroke-dasharray: .13 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33%, 100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-plug-socket {
  0% { opacity: 0; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18%, 32% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  33% { opacity: 1; transform: translateY(-.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  91%, 100% { opacity: 0; transform: translateY(-5px); }
}
@keyframes la-plug-power {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35% { opacity: 1; animation-timing-function: steps(1, end); }
  41% { opacity: 0; animation-timing-function: steps(1, end); }
  47% { opacity: 1; animation-timing-function: steps(1, end); }
  78%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-plug .la-plug__plug, .la-plug .la-plug__cord, .la-plug .la-plug__fx-socket, .la-plug .la-plug__fx-power { animation: none !important; } }
`

export function PlugIcon({ size = 24, animate, className, ...props }: PlugIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const boltId = `la-plug-bolt-${uid}`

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
      className={`la-plug${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={boltId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path stroke="black" strokeWidth={1.7} d="M13 9.2 10.2 12.6h3.6L11 16" />
        </mask>
      </defs>
      <path className="la-plug__cord" pathLength={1} d="M12 22v-5" />
      <g className="la-plug__plug">
        <path d="M15 8V2" />
        <path d="M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z" />
        <path d="M9 8V2" />
        <path className="la-plug__fx-power" fill="currentColor" mask={`url(#${boltId})`} d="M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z" />
      </g>
      {/* the socket */}
      <rect className="la-plug__fx-socket" x="4.5" y=".3" width="15" height="4.4" rx="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default PlugIcon
