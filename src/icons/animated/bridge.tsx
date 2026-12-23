import { type SVGProps, useId } from 'react'

export interface BridgeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Doing its job: a loaded lorry drives across, and the deck sags under its weight and the hangers stretch as it rolls
// through the middle; once it is over, everything is straight again. The deck and hangers are stand-ins whose paths
// follow the lorry (a browser that can't animate a path just shows it driving across), and a halo riding with the
// lorry keeps it clear of the towers and the cable.
const css = `
.la-bridge { overflow: visible; }
.la-bridge .la-bridge__fx-deck { opacity: 0; }
.la-bridge .la-bridge__fx-hangers { opacity: 0; }
.la-bridge .la-bridge__fx-lorry { opacity: 0; }
.la-bridge:hover .la-bridge__deck, .la-bridge.la-on .la-bridge__deck { animation: la-bridge-hide 1.3s steps(1, end) both; }
.la-bridge:hover .la-bridge__fx-deck, .la-bridge.la-on .la-bridge__fx-deck { animation: la-bridge-sag 1.3s both; }
.la-bridge:hover .la-bridge__fx-hangers, .la-bridge.la-on .la-bridge__fx-hangers { animation: la-bridge-stretch 1.3s both; }
.la-bridge:hover .la-bridge__fx-lorry, .la-bridge.la-on .la-bridge__fx-lorry { animation: la-bridge-drive 1.3s both; }
@keyframes la-bridge-hide {
  0% { opacity: 1; }
  3.08% { opacity: 0; }
  92.31%, 100% { opacity: 1; }
}
@keyframes la-bridge-sag {
  0% { opacity: 0; d: path("M2 16C9.5 16 14.5 16 22 16"); animation-timing-function: steps(1, end); }
  3.08% { opacity: 1; d: path("M2 16C4.25 16 9.25 16 22 16"); animation-timing-function: linear; }
  8.69% { opacity: 1; d: path("M2 16C4.25 16 9.25 16 22 16"); animation-timing-function: linear; }
  14.23% { opacity: 1; d: path("M2 16C4.25 16 9.25 16 22 16"); animation-timing-function: linear; }
  19.85% { opacity: 1; d: path("M2 16C4.25 16 9.25 16 22 16"); animation-timing-function: linear; }
  25.38% { opacity: 1; d: path("M2 16C4.25 16.69 9.25 16.69 22 16"); animation-timing-function: linear; }
  31% { opacity: 1; d: path("M2 16C4.25 17.48 9.25 17.48 22 16"); animation-timing-function: linear; }
  36.54% { opacity: 1; d: path("M2 16C5.75 18.12 10.75 18.12 22 16"); animation-timing-function: linear; }
  42.15% { opacity: 1; d: path("M2 16C7.63 18.53 12.63 18.53 22 16"); animation-timing-function: linear; }
  47.69% { opacity: 1; d: path("M2 16C9.5 18.67 14.5 18.67 22 16"); animation-timing-function: linear; }
  53.31% { opacity: 1; d: path("M2 16C11.38 18.53 16.38 18.53 22 16"); animation-timing-function: linear; }
  58.85% { opacity: 1; d: path("M2 16C13.25 18.12 18.25 18.12 22 16"); animation-timing-function: linear; }
  64.46% { opacity: 1; d: path("M2 16C14.75 17.48 19.75 17.48 22 16"); animation-timing-function: linear; }
  70% { opacity: 1; d: path("M2 16C14.75 16.69 19.75 16.69 22 16"); animation-timing-function: linear; }
  75.62% { opacity: 1; d: path("M2 16C14.75 16 19.75 16 22 16"); animation-timing-function: linear; }
  81.15% { opacity: 1; d: path("M2 16C14.75 16 19.75 16 22 16"); animation-timing-function: linear; }
  86.77% { opacity: 1; d: path("M2 16C14.75 16 19.75 16 22 16"); animation-timing-function: linear; }
  92.31% { opacity: 1; d: path("M2 16C14.75 16 19.75 16 22 16"); animation-timing-function: steps(1, end); }
  92.38%, 100% { opacity: 0; d: path("M2 16C9.5 16 14.5 16 22 16"); }
}
@keyframes la-bridge-stretch {
  0% { opacity: 0; d: path("M10 9.728V16M14 9.728V16"); animation-timing-function: steps(1, end); }
  3.08% { opacity: 1; d: path("M10 9.728V16M14 9.728V16"); animation-timing-function: linear; }
  8.69% { opacity: 1; d: path("M10 9.728V16M14 9.728V16"); animation-timing-function: linear; }
  14.23% { opacity: 1; d: path("M10 9.728V16M14 9.728V16"); animation-timing-function: linear; }
  19.85% { opacity: 1; d: path("M10 9.728V16M14 9.728V16"); animation-timing-function: linear; }
  25.38% { opacity: 1; d: path("M10 9.728V16.5M14 9.728V16.38"); animation-timing-function: linear; }
  31% { opacity: 1; d: path("M10 9.728V17.07M14 9.728V16.82"); animation-timing-function: linear; }
  36.54% { opacity: 1; d: path("M10 9.728V17.58M14 9.728V17.27"); animation-timing-function: linear; }
  42.15% { opacity: 1; d: path("M10 9.728V17.89M14 9.728V17.67"); animation-timing-function: linear; }
  47.69% { opacity: 1; d: path("M10 9.728V17.91M14 9.728V17.91"); animation-timing-function: linear; }
  53.31% { opacity: 1; d: path("M10 9.728V17.67M14 9.728V17.89"); animation-timing-function: linear; }
  58.85% { opacity: 1; d: path("M10 9.728V17.27M14 9.728V17.58"); animation-timing-function: linear; }
  64.46% { opacity: 1; d: path("M10 9.728V16.82M14 9.728V17.07"); animation-timing-function: linear; }
  70% { opacity: 1; d: path("M10 9.728V16.38M14 9.728V16.5"); animation-timing-function: linear; }
  75.62% { opacity: 1; d: path("M10 9.728V16M14 9.728V16"); animation-timing-function: linear; }
  81.15% { opacity: 1; d: path("M10 9.728V16M14 9.728V16"); animation-timing-function: linear; }
  86.77% { opacity: 1; d: path("M10 9.728V16M14 9.728V16"); animation-timing-function: linear; }
  92.31% { opacity: 1; d: path("M10 9.728V16M14 9.728V16"); animation-timing-function: steps(1, end); }
  92.38%, 100% { opacity: 0; d: path("M10 9.728V16M14 9.728V16"); }
}
@keyframes la-bridge-drive {
  0% { opacity: 0; transform: translate(-8px, 0); animation-timing-function: steps(1, end); }
  3.08% { opacity: 1; transform: translate(-8px, 0px); animation-timing-function: linear; }
  8.69% { opacity: 1; transform: translate(-5.5px, 0px); animation-timing-function: linear; }
  14.23% { opacity: 1; transform: translate(-3px, 0px); animation-timing-function: linear; }
  19.85% { opacity: 1; transform: translate(-0.5px, 0px); animation-timing-function: linear; }
  25.38% { opacity: 1; transform: translate(2px, 0px); animation-timing-function: linear; }
  31% { opacity: 1; transform: translate(4.5px, 0.87px); animation-timing-function: linear; }
  36.54% { opacity: 1; transform: translate(7px, 1.49px); animation-timing-function: linear; }
  42.15% { opacity: 1; transform: translate(9.5px, 1.87px); animation-timing-function: linear; }
  47.69% { opacity: 1; transform: translate(12px, 2px); animation-timing-function: linear; }
  53.31% { opacity: 1; transform: translate(14.5px, 1.87px); animation-timing-function: linear; }
  58.85% { opacity: 1; transform: translate(17px, 1.49px); animation-timing-function: linear; }
  64.46% { opacity: 1; transform: translate(19.5px, 0.87px); animation-timing-function: linear; }
  70% { opacity: 1; transform: translate(22px, 0px); animation-timing-function: linear; }
  75.62% { opacity: 1; transform: translate(24.5px, 0px); animation-timing-function: linear; }
  81.15% { opacity: 1; transform: translate(27px, 0px); animation-timing-function: linear; }
  86.77% { opacity: 1; transform: translate(29.5px, 0px); animation-timing-function: linear; }
  92.31% { opacity: 1; transform: translate(32px, 0px); animation-timing-function: steps(1, end); }
  92.38%, 100% { opacity: 0; transform: translate(32px, 0); }
}
@media (prefers-reduced-motion: reduce) { .la-bridge .la-bridge__deck, .la-bridge .la-bridge__fx-deck, .la-bridge .la-bridge__fx-hangers, .la-bridge .la-bridge__fx-lorry { animation: none !important; } }
`

export function BridgeIcon({ size = 24, animate, className, ...props }: BridgeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-bridge-halo-${uid}`
  const archesId = `la-bridge-arches-${uid}`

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
      className={`la-bridge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <path className="la-bridge__fx-lorry" d="M-5.6 8h7.4l3.6 1.8.5 2.6V15H-5.6z" fill="#000" stroke="#000" strokeWidth={2} />
        </mask>
        <mask id={archesId} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <g className="la-bridge__fx-lorry" fill="#000" stroke="none">
            <circle cx="-3" cy="13.6" r="2.1" />
            <circle cx="3.3" cy="13.6" r="2.1" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${haloId})`}>
        <path className="la-bridge__deck" d="M10 9.728V16" />
        <path className="la-bridge__deck" d="M14 9.728V16" />
        <path className="la-bridge__fx-hangers" d="M10 9.728V16M14 9.728V16" />
        <path d="M18 20V4" />
        <path d="m22 11-4-4A7.5 7.5 0 0 1 6 7l-4 4" />
        <path d="M6 20V4" />
      </g>
      <path className="la-bridge__deck" d="M22 16H2" />
      <path className="la-bridge__fx-deck" d="M2 16C9.5 16 14.5 16 22 16" />
      <g mask={`url(#${archesId})`}>
        <path className="la-bridge__fx-lorry" fill="currentColor" stroke="none" d="M-5.6 8.8a.8.8 0 0 1 .8-.8H.4a.8.8 0 0 1 .8.8v5.4h-6.8zM2.1 9.8h1.7a.9.9 0 0 1 .8.4l1.2 2a.9.9 0 0 1 .1.5v1.5H2.1z" />
      </g>
      <path className="la-bridge__fx-lorry" fill="currentColor" stroke="none" d="M-4.4 13.6a1.4 1.4 0 1 0 2.8 0 1.4 1.4 0 1 0-2.8 0M1.9 13.6a1.4 1.4 0 1 0 2.8 0 1.4 1.4 0 1 0-2.8 0" />
    </svg>
  )
}

export default BridgeIcon
