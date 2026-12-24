import { useId, type SVGProps } from 'react'

export interface PinOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unpinned: the slash draws back and the pin is whole again; as in pin, it is pulled up and driven home through a sheet of paper; then
// the slash strikes, cuts it in two, and the sheet comes loose and drops away as the pin falls back.
const css = `
.la-pin-off { overflow: visible; }
.la-pin-off .la-pin-off__fx-whole, .la-pin-off .la-pin-off__fx-note, .la-pin-off .la-pin-off__fx-hole { opacity: 0; }
.la-pin-off .la-pin-off__fx-note { transform-box: view-box; transform-origin: 12px 19px; }
.la-pin-off:hover .la-pin-off__slash, .la-pin-off.la-on .la-pin-off__slash { animation: la-pin-off-slash 1.15s both; }
.la-pin-off:hover .la-pin-off__cut, .la-pin-off.la-on .la-pin-off__cut { animation: la-pin-off-cut 1.15s both; }
.la-pin-off:hover .la-pin-off__drop, .la-pin-off.la-on .la-pin-off__drop { animation: la-pin-off-drop 1.15s both; }
.la-pin-off:hover .la-pin-off__off, .la-pin-off.la-on .la-pin-off__off { animation: la-pin-off-off 1.15s steps(1, end) both; }
.la-pin-off:hover .la-pin-off__fx-whole, .la-pin-off.la-on .la-pin-off__fx-whole { animation: la-pin-off-whole 1.15s steps(1, end) both, la-pin-off-pin 1.15s both; }
.la-pin-off:hover .la-pin-off__fx-note, .la-pin-off.la-on .la-pin-off__fx-note { animation: la-pin-off-note 1.15s both; }
.la-pin-off:hover .la-pin-off__fx-hole, .la-pin-off.la-on .la-pin-off__fx-hole { animation: la-pin-off-hole 1.15s steps(1, end) both; }
@keyframes la-pin-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  10.52% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  59.13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.96%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-pin-off-cut {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  59.13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.96%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-pin-off-drop {
  0%, 66.96% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.65% { transform: none; }
  100% { transform: none; }
}
@keyframes la-pin-off-off {
  0% { opacity: 1; }
  10.43% { opacity: 0; }
  78.26%, 100% { opacity: 1; }
}
@keyframes la-pin-off-whole {
  0% { opacity: 0; }
  10.43% { opacity: 1; }
  78.26%, 100% { opacity: 0; }
}
@keyframes la-pin-off-pin {
  0%, 10.43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.87% { transform: translateY(-9px); animation-timing-function: linear; }
  33.04% { transform: translateY(-9.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87%, 66.96% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.65% { transform: none; }
  100% { transform: none; }
}
@keyframes la-pin-off-note {
  0% { opacity: 0; transform: translate(16px, 3px) rotate(20deg) scale(.5); animation-timing-function: steps(1, end); }
  13.04% { opacity: 1; transform: translate(16px, 3px) rotate(20deg) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.3%, 40.43% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.48% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.17%, 64.78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  85.22% { opacity: 1; transform: translate(-5px, 13px) rotate(-38deg) scale(.45); animation-timing-function: steps(1, end); }
  85.3%, 100% { opacity: 0; transform: translate(-5px, 13px) rotate(-38deg) scale(.45); }
}
@keyframes la-pin-off-hole {
  0% { opacity: 0; }
  39.57% { opacity: 1; }
  64.78%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pin-off .la-pin-off__slash, .la-pin-off .la-pin-off__cut, .la-pin-off .la-pin-off__drop, .la-pin-off .la-pin-off__off, .la-pin-off .la-pin-off__fx-whole, .la-pin-off .la-pin-off__fx-note, .la-pin-off .la-pin-off__fx-hole { animation: none !important; } }
`

export function PinOffIcon({ size = 24, animate, className, ...props }: PinOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const holeId = `la-pin-off-hole-${uid}`
  const cutId = `la-pin-off-cut-${uid}`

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
      className={`la-pin-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={holeId} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="white" stroke="none" />
          <path className="la-pin-off__fx-hole" stroke="black" strokeWidth={4.4} d="M12 12v6" />
        </mask>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="white" stroke="none" />
          <path className="la-pin-off__cut" pathLength={1} stroke="black" strokeWidth={4.2} strokeLinecap="butt" d="m2.5-.5 22 22" />
          <g className="la-pin-off__drop">
            <path className="la-pin-off__cut" pathLength={1} stroke="black" strokeWidth={5} strokeLinecap="butt" d="m2.5-.5 22 22" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${holeId})`}>
        <path className="la-pin-off__fx-note" fill="currentColor" strokeWidth={1} d="M6.6 15.6h15.4l-4.6 7.2H2z" />
      </g>
      <g className="la-pin-off__off">
        <path d="M12 17v5" />
        <path d="M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89" />
        <path d="M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11" />
      </g>
      <g mask={`url(#${cutId})`}>
        <path className="la-pin-off__fx-whole" d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
      </g>
      <path className="la-pin-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default PinOffIcon
