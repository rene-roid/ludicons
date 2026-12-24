import type { SVGProps } from 'react'

export interface HandGrabIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Grab: the fingers stretch up into an open hand, reach for a beat, then close one just behind the other and the
// closed hand gives a small pull. The __fx legs lengthen the fingers in step with their tips.
const css = `
.la-hand-grab .la-hand-grab__fx-leg-a { transform-box: fill-box; transform-origin: 50% 100%; opacity: 0; }
.la-hand-grab .la-hand-grab__fx-leg-b { transform-box: fill-box; transform-origin: 50% 100%; opacity: 0; }
.la-hand-grab .la-hand-grab__fx-leg-c { transform-box: fill-box; transform-origin: 50% 100%; opacity: 0; }
.la-hand-grab:hover .la-hand-grab__hand, .la-hand-grab.la-on .la-hand-grab__hand { animation: la-hand-grab-tug 1s both; }
.la-hand-grab:hover .la-hand-grab__finger-a, .la-hand-grab.la-on .la-hand-grab__finger-a { animation: la-hand-grab-reach-a 1s both; }
.la-hand-grab:hover .la-hand-grab__finger-b, .la-hand-grab.la-on .la-hand-grab__finger-b { animation: la-hand-grab-reach-b 1s both; }
.la-hand-grab:hover .la-hand-grab__finger-c, .la-hand-grab.la-on .la-hand-grab__finger-c { animation: la-hand-grab-reach-c 1s both; }
.la-hand-grab:hover .la-hand-grab__fx-leg-a, .la-hand-grab.la-on .la-hand-grab__fx-leg-a { animation: la-hand-grab-leg-a 1s both; }
.la-hand-grab:hover .la-hand-grab__fx-leg-b, .la-hand-grab.la-on .la-hand-grab__fx-leg-b { animation: la-hand-grab-leg-b 1s both; }
.la-hand-grab:hover .la-hand-grab__fx-leg-c, .la-hand-grab.la-on .la-hand-grab__fx-leg-c { animation: la-hand-grab-leg-c 1s both; }
@keyframes la-hand-grab-tug {
  0%, 56% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-hand-grab-reach-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: translateY(-4.4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-hand-grab-reach-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  25%, 41% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  63%, 100% { transform: none; }
}
@keyframes la-hand-grab-reach-c {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 44% { transform: translateY(-4.4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-hand-grab-leg-a {
  0% { transform: scaleY(0); opacity: 1; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  60%, 100% { transform: scaleY(0); opacity: 1; }
}
@keyframes la-hand-grab-leg-b {
  0% { transform: scaleY(0); opacity: 1; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  25%, 41% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  63%, 100% { transform: scaleY(0); opacity: 1; }
}
@keyframes la-hand-grab-leg-c {
  0% { transform: scaleY(0); opacity: 1; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 44% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  66%, 100% { transform: scaleY(0); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-grab .la-hand-grab__hand, .la-hand-grab .la-hand-grab__finger-a, .la-hand-grab .la-hand-grab__finger-b, .la-hand-grab .la-hand-grab__finger-c, .la-hand-grab .la-hand-grab__fx-leg-a, .la-hand-grab .la-hand-grab__fx-leg-b, .la-hand-grab .la-hand-grab__fx-leg-c { animation: none !important; } }
`

export function HandGrabIcon({ size = 24, animate, className, ...props }: HandGrabIconProps) {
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
      className={`la-hand-grab${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hand-grab__hand">
        <path className="la-hand-grab__finger-a" d="M18 11.5V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1.4" />
        <path className="la-hand-grab__finger-b" d="M14 10V8a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2" />
        <path className="la-hand-grab__finger-c" d="M10 9.9V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v5" />
        <path className="la-hand-grab__fx-leg-a" d="M18 11.5V7.1M14 11.5V7.1" />
        <path className="la-hand-grab__fx-leg-b" d="M14 10V5M10 10V5" />
        <path className="la-hand-grab__fx-leg-c" d="M10 9.9V5.5M6 9.9V5.5" />
        <path d="M6 14a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
        <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8 2 2 0 1 1 4 0" />
      </g>
    </svg>
  )
}

export default HandGrabIcon
