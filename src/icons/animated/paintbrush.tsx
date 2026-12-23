import { useId, type SVGProps } from 'react'

export interface PaintbrushIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One fat brushstroke: the brush is cocked back by its handle, then swept down and round in an arc, leaving a thick curve
// of paint in its wake; it holds a beat, and as the brush comes back the paint runs dry from where it began.
// A mask riding with the brush keeps the paint clear of its bristles.
const css = `
.la-paintbrush .la-paintbrush__brush { transform-box: view-box; transform-origin: 6.2px 17.2px; }
.la-paintbrush .la-paintbrush__over { transform-box: view-box; transform-origin: 6.2px 17.2px; }
.la-paintbrush .la-paintbrush__fx-paint { opacity: 0; }
.la-paintbrush:hover .la-paintbrush__brush, .la-paintbrush.la-on .la-paintbrush__brush { animation: la-paintbrush-sweep 1.15s both; }
.la-paintbrush:hover .la-paintbrush__over, .la-paintbrush.la-on .la-paintbrush__over { animation: la-paintbrush-over 1.15s both; }
.la-paintbrush:hover .la-paintbrush__fx-paint, .la-paintbrush.la-on .la-paintbrush__fx-paint { animation: la-paintbrush-paint 1.15s both; }
@keyframes la-paintbrush-sweep {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translate(-1.7px, -7.7px) rotate(26deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  23% { transform: translate(-1.55px, -7.21px) rotate(24.2deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  26% { transform: translate(-1.06px, -5.91px) rotate(19.3deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  29% { transform: translate(-0.15px, -4.09px) rotate(12.2deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  32% { transform: translate(1.28px, -2.06px) rotate(3.5deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  35% { transform: translate(3.17px, -0.14px) rotate(-6deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  38% { transform: translate(5.36px, 1.43px) rotate(-15.5deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  41% { transform: translate(7.59px, 2.52px) rotate(-24.2deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  44% { transform: translate(9.53px, 3.14px) rotate(-31.3deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  47% { transform: translate(10.89px, 3.41px) rotate(-36.2deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  50%, 61% { transform: translate(11.4px, 3.48px) rotate(-38deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-paintbrush-over {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translate(-1.7px, -7.7px) rotate(26deg) scale(0.76); animation-timing-function: linear; }
  23% { transform: translate(-1.55px, -7.21px) rotate(24.2deg) scale(0.76); animation-timing-function: linear; }
  26% { transform: translate(-1.06px, -5.91px) rotate(19.3deg) scale(0.76); animation-timing-function: linear; }
  29% { transform: translate(-0.15px, -4.09px) rotate(12.2deg) scale(0.76); animation-timing-function: linear; }
  32% { transform: translate(1.28px, -2.06px) rotate(3.5deg) scale(0.76); animation-timing-function: linear; }
  35% { transform: translate(3.17px, -0.14px) rotate(-6deg) scale(0.76); animation-timing-function: linear; }
  38% { transform: translate(5.36px, 1.43px) rotate(-15.5deg) scale(0.76); animation-timing-function: linear; }
  41% { transform: translate(7.59px, 2.52px) rotate(-24.2deg) scale(0.76); animation-timing-function: linear; }
  44% { transform: translate(9.53px, 3.14px) rotate(-31.3deg) scale(0.76); animation-timing-function: linear; }
  47% { transform: translate(10.89px, 3.41px) rotate(-36.2deg) scale(0.76); animation-timing-function: linear; }
  50%, 61% { transform: translate(11.4px, 3.48px) rotate(-38deg) scale(0.76); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-paintbrush-paint {
  0%, 20.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  21% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50%, 61% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .05; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-paintbrush .la-paintbrush__brush, .la-paintbrush .la-paintbrush__over, .la-paintbrush .la-paintbrush__fx-paint { animation: none !important; } }
`

export function PaintbrushIcon({ size = 24, animate, className, ...props }: PaintbrushIconProps) {
  const id = `la-paintbrush-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-paintbrush${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-paintbrush__over" d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15z" fill="#000" stroke="#000" strokeWidth={5} />
        </mask>
      </defs>
      <g mask={`url(#${id})`}>
        <path className="la-paintbrush__fx-paint" pathLength={1} strokeWidth={5} d="M4.5 9.5A15.6 15.6 0 0 0 17.6 20.68" />
      </g>
      <g className="la-paintbrush__brush">
        <path d="m14.622 17.897-10.68-2.913" />
        <path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z" />
        <path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15" />
      </g>
    </svg>
  )
}

export default PaintbrushIcon
