import { type SVGProps, useId } from 'react'

export interface NetworkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A download: the server lights up and sends the data down the wire in a stream of packets; the screens of both computers
// fill up with it, block by block, and when they are full they are ready to play.
// The wire is swapped for __fx- dots that run along the same way.
const css = `
.la-network .la-network__fx-load { transform-box: view-box; transform-origin: 0 23px; }
.la-network .la-network__fx-data, .la-network .la-network__fx-server, .la-network .la-network__fx-load { opacity: 0; }
.la-network:hover .la-network__wire, .la-network.la-on .la-network__wire { animation: la-network-gone 1.2s both; }
.la-network:hover .la-network__fx-data, .la-network.la-on .la-network__fx-data { animation: la-network-stream 1.2s both; }
.la-network:hover .la-network__fx-server, .la-network.la-on .la-network__fx-server { animation: la-network-serve 1.2s both; }
.la-network:hover .la-network__fx-load, .la-network.la-on .la-network__fx-load { animation: la-network-load 1.2s both; }
.la-network:hover .la-network__play, .la-network.la-on .la-network__play { animation: la-network-play 1.2s both; }
@keyframes la-network-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.5% { opacity: 0; animation-timing-function: steps(1, end); }
  61.67%, 100% { opacity: 1; }
}
@keyframes la-network-stream {
  0% { opacity: 0; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: linear; }
  61.67% { opacity: 1; stroke-dashoffset: -24px; animation-timing-function: steps(1, end); }
  61.75%, 100% { opacity: 0; stroke-dashoffset: -24px; }
}
@keyframes la-network-serve {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  15% { opacity: 1; animation-timing-function: steps(1, end); }
  63.33%, 100% { opacity: 0; }
}
@keyframes la-network-load {
  0% { opacity: 0; transform: scaleY(0); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.67%, 30% { opacity: 1; transform: scaleY(0.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.67%, 40% { opacity: 1; transform: scaleY(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67%, 50% { opacity: 1; transform: scaleY(0.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.5%, 84.17% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83% { opacity: 1; transform: scaleY(0); animation-timing-function: steps(1, end); }
  95.92%, 100% { opacity: 0; transform: scaleY(0); }
}
@keyframes la-network-play {
  0%, 61.67% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  61.75% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-network .la-network__wire, .la-network .la-network__fx-data, .la-network .la-network__fx-server, .la-network .la-network__fx-load, .la-network .la-network__play { animation: none !important; } }
`

export function NetworkIcon({ size = 24, animate, className, ...props }: NetworkIconProps) {
  const id = `la-network-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-network${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-play`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <g stroke="#000" strokeWidth={1.2} fill="#000">
            <path className="la-network__play" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} d="M3.9 17.5v3L6.3 19z" />
            <path className="la-network__play" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} d="M17.9 17.5v3L20.3 19z" />
          </g>
        </mask>
        <clipPath id={`${id}-screens`}><path d="M3 15h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zM17 15h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" /></clipPath>
      </defs>
      <rect x="16" y="16" width="6" height="6" rx="1" />
      <rect x="2" y="16" width="6" height="6" rx="1" />
      <rect x="9" y="2" width="6" height="6" rx="1" />
      <g className="la-network__wire">
        <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
        <path d="M12 12V8" />
      </g>
      <g strokeWidth={2.8} strokeDasharray=".01 4.79">
        <path className="la-network__fx-data" d="M12 7.6V11a1 1 0 0 1-1 1H6a1 1 0 0 0-1 1v3" />
        <path className="la-network__fx-data" d="M12 7.6V11a1 1 0 0 0 1 1h5a1 1 0 0 1 1 1v3" />
      </g>
      <g fill="currentColor" stroke="none">
        <rect className="la-network__fx-server" x="9" y="2" width="6" height="6" rx="1" />
        <g mask={`url(#${id}-play)`}>
          <g clipPath={`url(#${id}-screens)`}>
            <rect className="la-network__fx-load" x="1" y="15" width="8" height="8" />
            <rect className="la-network__fx-load" x="15" y="15" width="8" height="8" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default NetworkIcon
