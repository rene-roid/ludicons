import { type SVGProps, useId } from 'react'

export interface WebhookOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Nobody picks up: the slash pulls out and the hooks heal, the first node lights up and calls the second, which
// calls the third like on webhook; the slash strikes just before the call gets there, and call and lights are dead.
const css = `
.la-webhook-off .la-webhook-off__fx-ping { offset-path: path("M6 17L9.13 11.22c.53-.97.1-2.18-.23-3.62A3.5 3.5 0 1 1 15.3 4.9L12 6L15.13 11.73C15.66 12.7 16.9 13.5 18 13.5A3.5 3.5 0 0 1 18 20.5L18 16.98L12.01 16.98c-1.1 0-1.95.94-2.91 1.67A3.5 3.5 0 1 1 2.97 15.25L6 17"); offset-rotate: 0deg; opacity: 0; }
.la-webhook-off .la-webhook-off__fx-lit-1 { transform-box: view-box; transform-origin: 6px 17px; }
.la-webhook-off .la-webhook-off__fx-lit-1 { opacity: 0; }
.la-webhook-off .la-webhook-off__fx-lit-2 { transform-box: view-box; transform-origin: 12px 6px; }
.la-webhook-off .la-webhook-off__fx-lit-2 { opacity: 0; }
.la-webhook-off .la-webhook-off__fx-whole { opacity: 0; }
.la-webhook-off:hover .la-webhook-off__fx-ping, .la-webhook-off.la-on .la-webhook-off__fx-ping { animation: la-webhook-off-ping 1.04s both; }
.la-webhook-off:hover .la-webhook-off__fx-lit-1, .la-webhook-off.la-on .la-webhook-off__fx-lit-1 { animation: la-webhook-off-lit-1 1.04s both; }
.la-webhook-off:hover .la-webhook-off__fx-lit-2, .la-webhook-off.la-on .la-webhook-off__fx-lit-2 { animation: la-webhook-off-lit-2 1.04s both; }
.la-webhook-off:hover .la-webhook-off__slash, .la-webhook-off.la-on .la-webhook-off__slash { animation: la-webhook-off-slash 1.04s both; }
.la-webhook-off:hover .la-webhook-off__halo, .la-webhook-off.la-on .la-webhook-off__halo { animation: la-webhook-off-slash 1.04s both; }
.la-webhook-off:hover .la-webhook-off__jolt, .la-webhook-off.la-on .la-webhook-off__jolt { animation: la-webhook-off-jolt 1.04s both; }
.la-webhook-off:hover .la-webhook-off__parts, .la-webhook-off.la-on .la-webhook-off__parts { animation: la-webhook-off-parts-hide 1.04s both; }
.la-webhook-off:hover .la-webhook-off__fx-whole, .la-webhook-off.la-on .la-webhook-off__fx-whole { animation: la-webhook-off-whole-show 1.04s both; }
@keyframes la-webhook-off-ping {
  0% { opacity: 0; offset-distance: 0%; animation-timing-function: steps(1, end); }
  16.35% { opacity: 1; offset-distance: 0%; animation-timing-function: cubic-bezier(.45, .1, .6, .95); }
  42.31% { opacity: 1; offset-distance: 34.58%; animation-timing-function: cubic-bezier(.45, .1, .6, .95); }
  66.35% { opacity: 1; offset-distance: 61.09%; animation-timing-function: linear; }
  80.77% { opacity: 1; offset-distance: 61.09%; animation-timing-function: steps(1, end); }
  80.87%, 100% { opacity: 0; offset-distance: 61.09%; }
}
@keyframes la-webhook-off-lit-1 {
  0% { opacity: 0; transform: scale(0.4); animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; transform: scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.15% { opacity: 1; transform: none; animation-timing-function: linear; }
  80.77% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.35% { opacity: 1; transform: scale(0.2); animation-timing-function: steps(1, end); }
  91.44%, 100% { opacity: 0; transform: scale(0.2); }
}
@keyframes la-webhook-off-lit-2 {
  0% { opacity: 0; transform: scale(0.4); animation-timing-function: steps(1, end); }
  41.83% { opacity: 1; transform: scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.48% { opacity: 1; transform: none; animation-timing-function: linear; }
  80.77% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.35% { opacity: 1; transform: scale(0.2); animation-timing-function: steps(1, end); }
  91.44%, 100% { opacity: 0; transform: scale(0.2); }
}
@keyframes la-webhook-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  11.54% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  11.63% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  61.54% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.79%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-webhook-off-jolt {
  0% { transform: none; animation-timing-function: linear; }
  67.31% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.12% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.9%, 100% { transform: none; }
}
@keyframes la-webhook-off-parts-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.21% { opacity: 0; animation-timing-function: steps(1, end); }
  67.31%, 100% { opacity: 1; }
}
@keyframes la-webhook-off-whole-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.21% { opacity: 1; animation-timing-function: steps(1, end); }
  67.31%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-webhook-off .la-webhook-off__fx-ping, .la-webhook-off .la-webhook-off__fx-lit-1, .la-webhook-off .la-webhook-off__fx-lit-2, .la-webhook-off .la-webhook-off__slash, .la-webhook-off .la-webhook-off__halo, .la-webhook-off .la-webhook-off__jolt, .la-webhook-off .la-webhook-off__parts, .la-webhook-off .la-webhook-off__fx-whole { animation: none !important; } }
`

export function WebhookOffIcon({ size = 24, animate, className, ...props }: WebhookOffIconProps) {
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
      className={`la-webhook-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-webhook-off-cut-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-webhook-off__halo" pathLength={1} stroke="#000" strokeWidth={3.2} strokeLinecap="butt" d="M2.4.4 24 22" />
        </mask>
      </defs>
      <g className="la-webhook-off__jolt">
        <g className="la-webhook-off__parts">
          <path d="M17 17h-5c-1.09-.02-1.94.92-2.5 1.9A3 3 0 1 1 2.57 15" />
          <path d="M9 3.4a4 4 0 0 1 6.52.66" />
          <path d="m6 17 3.1-5.8a2.5 2.5 0 0 0 .057-2.05" />
          <path d="M20.3 20.3a4 4 0 0 1-2.3.7" />
          <path d="M18.6 13a4 4 0 0 1 3.357 3.414" />
          <path d="m12 6 .6 1" />
        </g>
        <g mask={`url(#la-webhook-off-cut-${uid})`}>
          <g className="la-webhook-off__fx-whole">
            <path className="la-webhook-off__fx-whole-h1" d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
            <path className="la-webhook-off__fx-whole-h2" d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" />
            <path className="la-webhook-off__fx-whole-h3" d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" />
          </g>
          <g fill="currentColor" stroke="none">
            <circle className="la-webhook-off__fx-lit-1" cx="6" cy="17" r="5" />
            <circle className="la-webhook-off__fx-lit-2" cx="12" cy="6" r="5" />
          </g>
          <circle className="la-webhook-off__fx-ping" r="2.5" fill="currentColor" stroke="none" />
        </g>
        <path className="la-webhook-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default WebhookOffIcon
