import { type SVGProps, useId } from 'react'

export interface LocateOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signal lost: the slash pulls back and the whole dial hunts for a fix like its siblings, locks on and gets its map pin,
// and the slash strikes through it all and wipes the pin out.
const css = `
.la-locate-off .la-locate-off__w { --x: 1; --y: 0; }
.la-locate-off .la-locate-off__e { --x: -1; --y: 0; }
.la-locate-off .la-locate-off__n { --x: 0; --y: 1; }
.la-locate-off .la-locate-off__s { --x: 0; --y: -1; }
.la-locate-off .la-locate-off__dial { transform-box: view-box; transform-origin: 12px 12px; }
.la-locate-off .la-locate-off__cut { opacity: 0; }
.la-locate-off .la-locate-off__fx-on { opacity: 0; }
.la-locate-off .la-locate-off__fx-pin { opacity: 0; }
.la-locate-off:hover .la-locate-off__dial, .la-locate-off.la-on .la-locate-off__dial { animation: la-locate-off-dial 1.2s both; }
.la-locate-off:hover .la-locate-off__tick, .la-locate-off.la-on .la-locate-off__tick { animation: la-locate-off-tick 1.2s both; }
.la-locate-off:hover .la-locate-off__slash, .la-locate-off.la-on .la-locate-off__slash { animation: la-locate-off-slash 1.2s both; }
.la-locate-off:hover .la-locate-off__cut, .la-locate-off.la-on .la-locate-off__cut { animation: la-locate-off-cut 1.2s both; }
.la-locate-off:hover .la-locate-off__off, .la-locate-off.la-on .la-locate-off__off { animation: la-locate-off-off 1.2s both; }
.la-locate-off:hover .la-locate-off__fx-on, .la-locate-off.la-on .la-locate-off__fx-on { animation: la-locate-off-on 1.2s both; }
.la-locate-off:hover .la-locate-off__fx-pin, .la-locate-off.la-on .la-locate-off__fx-pin { animation: la-locate-off-pin 1.2s both; }
@keyframes la-locate-off-dial {
  0% { transform: none; animation-timing-function: linear; }
  10.83% { transform: none; animation-timing-function: ease-in-out; }
  22.5% { transform: rotate(-50deg); animation-timing-function: ease-in-out; }
  38.33% { transform: rotate(45deg); animation-timing-function: ease-in-out; }
  48.33% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-locate-off-tick {
  0% { transform: none; animation-timing-function: linear; }
  46.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.67% { transform: translate(calc(var(--x) * 2px), calc(var(--y) * 2px)); animation-timing-function: linear; }
  55.83% { transform: translate(calc(var(--x) * 2px), calc(var(--y) * 2px)); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.83% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-locate-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.83% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; opacity: 1; animation-timing-function: steps(1, end); }
  10.92% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; opacity: 0; animation-timing-function: steps(1, end); }
  74.17% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.08% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: linear; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-locate-off-cut {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; opacity: 0; animation-timing-function: steps(1, end); }
  74.17% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.08% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: linear; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-locate-off-off {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.83% { opacity: 0; animation-timing-function: steps(1, end); }
  82.08% { opacity: 1; animation-timing-function: linear; }
  100% { opacity: 1; }
}
@keyframes la-locate-off-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; animation-timing-function: steps(1, end); }
  82.08% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-locate-off-pin {
  0% { opacity: 0; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  55% { opacity: 1; transform: translateY(-12px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.17% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  82.08% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-locate-off .la-locate-off__dial, .la-locate-off .la-locate-off__tick, .la-locate-off .la-locate-off__slash, .la-locate-off .la-locate-off__cut, .la-locate-off .la-locate-off__off, .la-locate-off .la-locate-off__fx-on, .la-locate-off .la-locate-off__fx-pin { animation: none !important; } }
`

export function LocateOffIcon({ size = 24, animate, className, ...props }: LocateOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ringId = `la-locate-off-ring-${uid}`
  const cutId = `la-locate-off-cut-${uid}`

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
      className={`la-locate-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={ringId}>
          <circle cx="12" cy="12" r="6.5" />
        </clipPath>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-locate-off__cut" pathLength={1} d="m2.71 1.29 20 20" stroke="black" strokeWidth={4} />
        </mask>
      </defs>
      <g mask={`url(#${cutId})`}>
        <circle className="la-locate-off__fx-on" cx="12" cy="12" r="7" />
        <g clipPath={`url(#${ringId})`}>
          <path className="la-locate-off__fx-pin" fillRule="evenodd" fill="currentColor" stroke="none" d="M12 16.8c-1.5-1.8-3.3-3.9-3.3-6.2a3.3 3.3 0 0 1 6.6 0c0 2.3-1.8 4.4-3.3 6.2zM10.75 10.6a1.25 1.25 0 0 0 2.5 0 1.25 1.25 0 0 0-2.5 0z" />
        </g>
      </g>
      <g className="la-locate-off__dial">
        <path className="la-locate-off__tick la-locate-off__s" d="M12 19v3" />
        <path className="la-locate-off__tick la-locate-off__n" d="M12 2v3" />
        <path className="la-locate-off__tick la-locate-off__e" d="M19 12h3" />
        <path className="la-locate-off__tick la-locate-off__w" d="M2 12h3" />
      </g>
      <g className="la-locate-off__off">
        <path d="M18.89 13.24a7 7 0 0 0-8.13-8.13" />
        <path d="M7.05 7.05a7 7 0 0 0 9.9 9.9" />
      </g>
      <path className="la-locate-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default LocateOffIcon
