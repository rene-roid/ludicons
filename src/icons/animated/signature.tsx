import { type SVGProps, useId } from 'react'

export interface SignatureIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sign here: the old signature is gone from the line, a pen comes down and writes it out again in one go, from the
// loop of its big letter to the last flick of its tail, and lifts off with a flourish.
const css = `
.la-signature { overflow: visible; }
.la-signature .la-signature__fx-pen { opacity: 0; }
.la-signature:hover .la-signature__ink, .la-signature.la-on .la-signature__ink { animation: la-signature-ink 1.2s both; }
.la-signature:hover .la-signature__fx-pen, .la-signature.la-on .la-signature__fx-pen { animation: la-signature-pen 1.2s both; }
@keyframes la-signature-ink {
  0% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  11.67% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -.985; animation-timing-function: linear; }
  15.83% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.985; animation-timing-function: linear; }
  19.53% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.923; animation-timing-function: linear; }
  23.23% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.862; animation-timing-function: linear; }
  26.93% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.800; animation-timing-function: linear; }
  30.63% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.739; animation-timing-function: linear; }
  34.32% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.677; animation-timing-function: linear; }
  38.02% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.616; animation-timing-function: linear; }
  41.72% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.554; animation-timing-function: linear; }
  45.42% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.493; animation-timing-function: linear; }
  49.11% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.431; animation-timing-function: linear; }
  52.81% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.369; animation-timing-function: linear; }
  56.51% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.308; animation-timing-function: linear; }
  60.21% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.246; animation-timing-function: linear; }
  63.91% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.185; animation-timing-function: linear; }
  67.6% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.123; animation-timing-function: linear; }
  71.3% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -0.062; animation-timing-function: linear; }
  75%, 100% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
}
@keyframes la-signature-pen {
  0% { opacity: 0; transform: translate(18px, -1px); animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; transform: translate(18px, -1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.83% { opacity: 1; transform: translate(15.18px, 6.35px); animation-timing-function: linear; }
  19.53% { opacity: 1; transform: translate(15.73px, 3.37px); animation-timing-function: linear; }
  23.23% { opacity: 1; transform: translate(13.01px, 2.05px); animation-timing-function: linear; }
  26.93% { opacity: 1; transform: translate(10.95px, 4.31px); animation-timing-function: linear; }
  30.63% { opacity: 1; transform: translate(10.31px, 7.5px); animation-timing-function: linear; }
  34.32% { opacity: 1; transform: translate(9.65px, 10.68px); animation-timing-function: linear; }
  38.02% { opacity: 1; transform: translate(8.69px, 13.79px); animation-timing-function: linear; }
  41.72% { opacity: 1; transform: translate(6.93px, 16.48px); animation-timing-function: linear; }
  45.42% { opacity: 1; transform: translate(3.93px, 16.44px); animation-timing-function: linear; }
  49.11% { opacity: 1; transform: translate(3.21px, 13.5px); animation-timing-function: linear; }
  52.81% { opacity: 1; transform: translate(5.85px, 12.01px); animation-timing-function: linear; }
  56.51% { opacity: 1; transform: translate(9.08px, 12.35px); animation-timing-function: linear; }
  60.21% { opacity: 1; transform: translate(12.15px, 13.41px); animation-timing-function: linear; }
  63.91% { opacity: 1; transform: translate(14px, 15.9px); animation-timing-function: linear; }
  67.6% { opacity: 1; transform: translate(16.59px, 17px); animation-timing-function: linear; }
  71.3% { opacity: 1; transform: translate(18.48px, 15px); animation-timing-function: linear; }
  75% { opacity: 1; transform: translate(21px, 17px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85.83% { opacity: 1; transform: translate(24px, 11px); animation-timing-function: steps(1, end); }
  85.92%, 100% { opacity: 0; transform: translate(24px, 11px); }
}
@media (prefers-reduced-motion: reduce) { .la-signature .la-signature__ink, .la-signature .la-signature__fx-pen { animation: none !important; } }
`

export function SignatureIcon({ size = 24, animate, className, ...props }: SignatureIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-signature${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-signature-clear-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-signature__fx-pen" fill="#000" stroke="#000" d="m1.3-1.3 1-3.2 4.4-4.4 2.2 2.2-4.4 4.4z" />
        </mask>
      </defs>
      <g mask={`url(#la-signature-clear-${uid})`}>
        <path className="la-signature__ink" pathLength={1} d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284" />
      </g>
      <path d="M3 21h18" />
      <path className="la-signature__fx-pen" fill="currentColor" stroke="none" d="M0 0l1-3.2 4.4-4.4 2.2 2.2-4.4 4.4z" />
    </svg>
  )
}

export default SignatureIcon
