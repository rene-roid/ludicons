import { useId, type SVGProps } from 'react'

export interface FileClockPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time's up: a dark wedge sweeps round the dial like a kitchen timer until the clock is solid with white hands, and it goes off,
// ringing out twice across the page; then the wedge runs out the same way round.
// The hands swap from ink to white exactly where the wedge has passed.
const css = `
.la-file-clock-playful__fx-time { transform-box: view-box; transform-origin: 7px 17px; transform: rotate(-90deg); }
.la-file-clock-playful__fx-time, .la-file-clock-playful__fx-ray { opacity: 0; }
.la-file-clock-playful:hover .la-file-clock-playful__fx-time, .la-file-clock-playful.la-on .la-file-clock-playful__fx-time { animation: la-file-clock-playful-time 1.2s both, la-file-clock-playful-show 1.2s both; }
.la-file-clock-playful:hover .la-file-clock-playful__fx-ray, .la-file-clock-playful.la-on .la-file-clock-playful__fx-ray { animation: la-file-clock-playful-ray 1.2s both; }
@keyframes la-file-clock-playful-time {
  0% { stroke-dasharray: 0 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  42% { stroke-dasharray: 1.02 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  66% { stroke-dasharray: 1.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  92%, 100% { stroke-dasharray: 1.02 3; stroke-dashoffset: -1.02; }
}
@keyframes la-file-clock-playful-show {
  0%, 0% { opacity: 0; }
  0.1%, 92% { opacity: 1; }
  92.1%, 100% { opacity: 0; }
}
@keyframes la-file-clock-playful-ray {
  0%, 42% { opacity: 0; stroke-dasharray: .01 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  42.1% { opacity: 1; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  54%, 55% { opacity: 1; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  69% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.85; animation-timing-function: steps(1, end); }
  69.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -.85; }
}
@media (prefers-reduced-motion: reduce) { .la-file-clock-playful .la-file-clock-playful__fx-time, .la-file-clock-playful .la-file-clock-playful__fx-ray { animation: none !important; } }
`

export function FileClockPlayfulIcon({ size = 24, animate, className, ...props }: FileClockPlayfulIconProps) {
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
      className={`la-file-clock-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-clock-playful-dial-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M7 15.5v1.7l1 .625" stroke="#000" strokeWidth={1.8} />
        </mask>
        <mask id={`la-file-clock-playful-hands-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-file-clock-playful__fx-time" pathLength={1} cx="7" cy="17" r="2.5" strokeWidth={5} strokeLinecap="butt" stroke="#000" />
        </mask>
      </defs>
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M14.5 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4.512" />
      <g mask={`url(#la-file-clock-playful-dial-${id})`}>
        <circle className="la-file-clock-playful__fx-time" pathLength={1} cx="7" cy="17" r="2.5" strokeWidth={5} strokeLinecap="butt" />
      </g>
      <g mask={`url(#la-file-clock-playful-hands-${id})`}>
        <path d="M7 15.5v1.7l1 .625" />
      </g>
      <circle cx="7" cy="17" r="5" />
      <path className="la-file-clock-playful__fx-ray" pathLength={1} d="M8.62 9.37L9.12 7.02" />
      <path className="la-file-clock-playful__fx-ray" pathLength={1} d="M12.8 11.78L14.58 10.17" />
      <path className="la-file-clock-playful__fx-ray" pathLength={1} d="M14.76 16.18L17.14 15.93" />
    </svg>
  )
}

export default FileClockPlayfulIcon
