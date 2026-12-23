import { useId } from 'react'
import type { SVGProps } from 'react'

export interface LampDeskIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A plant lamp: the desk lamp flickers on and throws a solid beam onto the desk, and in its light a seedling, cut out
// of the beam, pushes up and unfolds one leaf and then the other before the lamp is switched off.
const css = `
.la-lamp-desk .la-lamp-desk__fx-beam { opacity: 0; }
.la-lamp-desk .la-lamp-desk__leaf-l { transform-box: fill-box; transform-origin: 100% 100%; }
.la-lamp-desk .la-lamp-desk__leaf-r { transform-box: fill-box; transform-origin: 0 100%; }
.la-lamp-desk:hover .la-lamp-desk__fx-beam, .la-lamp-desk.la-on .la-lamp-desk__fx-beam { animation: la-lamp-desk-beam 1.35s both; }
.la-lamp-desk:hover .la-lamp-desk__stem, .la-lamp-desk.la-on .la-lamp-desk__stem { animation: la-lamp-desk-stem 1.35s both; }
.la-lamp-desk:hover .la-lamp-desk__leaf-l, .la-lamp-desk.la-on .la-lamp-desk__leaf-l { animation: la-lamp-desk-leaf-l 1.35s both; }
.la-lamp-desk:hover .la-lamp-desk__leaf-r, .la-lamp-desk.la-on .la-lamp-desk__leaf-r { animation: la-lamp-desk-leaf-r 1.35s both; }
@keyframes la-lamp-desk-beam {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7% { opacity: 1; animation-timing-function: steps(1, end); }
  12% { opacity: 0; animation-timing-function: steps(1, end); }
  17% { opacity: 1; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; }
}
@keyframes la-lamp-desk-stem {
  0% { opacity: 0; stroke-dasharray: .1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  23% { opacity: 1; stroke-dasharray: .1 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-lamp-desk-leaf-l {
  0%, 36% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-lamp-desk-leaf-r {
  0%, 47% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-lamp-desk .la-lamp-desk__fx-beam, .la-lamp-desk .la-lamp-desk__stem, .la-lamp-desk .la-lamp-desk__leaf-l, .la-lamp-desk .la-lamp-desk__leaf-r { animation: none !important; } }
`

export function LampDeskIcon({ size = 24, animate, className, ...props }: LampDeskIconProps) {
  const id = `la-lamp-desk-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-lamp-desk${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-plant`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-lamp-desk__stem" stroke="#000" strokeWidth={1.5} pathLength={1} d="M18.6 21.6V18" />
          <path className="la-lamp-desk__leaf-l" fill="#000" stroke="none" d="M18.6 20.3C16.4 20.4 15.2 19 15 17.1 17.1 17 18.6 18.2 18.6 20.3Z" />
          <path className="la-lamp-desk__leaf-r" fill="#000" stroke="none" d="M18.6 18.6C18.5 16.1 19.7 14.6 21.7 14.3 22 16.9 20.8 18.5 18.6 18.6Z" />
        </mask>
      </defs>
      <path d="M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z" />
      <path d="m14.207 4.793-3.414 3.414" />
      <path d="M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
      <path d="m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18" />
      <path className="la-lamp-desk__fx-beam" fill="currentColor" mask={`url(#${id}-plant)`} d="M21.8 10.4 22.8 22.2H13.4L14.8 17.4Z" />
    </svg>
  )
}

export default LampDeskIcon
