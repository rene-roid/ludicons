import type { SVGProps } from 'react'

export interface WebhookIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Something happened, pass it on: the first node lights up and its call races off along the hook, round the next
// loop and into its middle, which lights up and calls the third, which calls the first back; then they go out in
// turn (base of webhook-*).
const css = `
.la-webhook .la-webhook__fx-ping { offset-path: path("M6 17L9.13 11.22c.53-.97.1-2.18-.23-3.62A3.5 3.5 0 1 1 15.3 4.9L12 6L15.13 11.73C15.66 12.7 16.9 13.5 18 13.5A3.5 3.5 0 0 1 18 20.5L18 16.98L12.01 16.98c-1.1 0-1.95.94-2.91 1.67A3.5 3.5 0 1 1 2.97 15.25L6 17"); offset-rotate: 0deg; opacity: 0; }
.la-webhook .la-webhook__fx-lit-1 { transform-box: view-box; transform-origin: 6px 17px; }
.la-webhook .la-webhook__fx-lit-1 { opacity: 0; }
.la-webhook .la-webhook__fx-lit-2 { transform-box: view-box; transform-origin: 12px 6px; }
.la-webhook .la-webhook__fx-lit-2 { opacity: 0; }
.la-webhook .la-webhook__fx-lit-3 { transform-box: view-box; transform-origin: 18px 17px; }
.la-webhook .la-webhook__fx-lit-3 { opacity: 0; }
.la-webhook:hover .la-webhook__fx-ping, .la-webhook.la-on .la-webhook__fx-ping { animation: la-webhook-ping 1.2s both; }
.la-webhook:hover .la-webhook__fx-lit-1, .la-webhook.la-on .la-webhook__fx-lit-1 { animation: la-webhook-lit-1 1.2s both; }
.la-webhook:hover .la-webhook__fx-lit-2, .la-webhook.la-on .la-webhook__fx-lit-2 { animation: la-webhook-lit-2 1.2s both; }
.la-webhook:hover .la-webhook__fx-lit-3, .la-webhook.la-on .la-webhook__fx-lit-3 { animation: la-webhook-lit-3 1.2s both; }
@keyframes la-webhook-ping {
  0% { opacity: 0; offset-distance: 0%; animation-timing-function: steps(1, end); }
  5% { opacity: 1; offset-distance: 0%; animation-timing-function: cubic-bezier(.45, .1, .6, .95); }
  27.5% { opacity: 1; offset-distance: 34.58%; animation-timing-function: cubic-bezier(.45, .1, .6, .95); }
  50% { opacity: 1; offset-distance: 67.72%; animation-timing-function: cubic-bezier(.45, .1, .6, .95); }
  72.5% { opacity: 1; offset-distance: 100%; animation-timing-function: cubic-bezier(.45, .1, .6, .95); }
  72.92%, 100% { opacity: 0; offset-distance: 100%; }
}
@keyframes la-webhook-lit-1 {
  0% { opacity: 0; transform: scale(0.4); animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; transform: scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.17% { opacity: 1; transform: none; animation-timing-function: linear; }
  82.08% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.25% { opacity: 1; transform: scale(0.2); animation-timing-function: steps(1, end); }
  91.33%, 100% { opacity: 0; transform: scale(0.2); }
}
@keyframes la-webhook-lit-2 {
  0% { opacity: 0; transform: scale(0.4); animation-timing-function: steps(1, end); }
  27.08% { opacity: 1; transform: scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.58% { opacity: 1; transform: none; animation-timing-function: linear; }
  85.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { opacity: 1; transform: scale(0.2); animation-timing-function: steps(1, end); }
  95.08%, 100% { opacity: 0; transform: scale(0.2); }
}
@keyframes la-webhook-lit-3 {
  0% { opacity: 0; transform: scale(0.4); animation-timing-function: steps(1, end); }
  49.58% { opacity: 1; transform: scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.08% { opacity: 1; transform: none; animation-timing-function: linear; }
  89.58% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.75% { opacity: 1; transform: scale(0.2); animation-timing-function: steps(1, end); }
  98.83%, 100% { opacity: 0; transform: scale(0.2); }
}
@media (prefers-reduced-motion: reduce) { .la-webhook .la-webhook__fx-ping, .la-webhook .la-webhook__fx-lit-1, .la-webhook .la-webhook__fx-lit-2, .la-webhook .la-webhook__fx-lit-3 { animation: none !important; } }
`

export function WebhookIcon({ size = 24, animate, className, ...props }: WebhookIconProps) {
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
      className={`la-webhook${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
      <path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" />
      <path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" />
      <g fill="currentColor" stroke="none">
        <circle className="la-webhook__fx-lit-1" cx="6" cy="17" r="5" />
        <circle className="la-webhook__fx-lit-2" cx="12" cy="6" r="5" />
        <circle className="la-webhook__fx-lit-3" cx="18" cy="17" r="5" />
      </g>
      <circle className="la-webhook__fx-ping" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default WebhookIcon
