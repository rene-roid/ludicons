import type { SVGProps } from 'react'

export interface BinocularsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lookout: the binoculars scan one way, tilting as they pan, sweep back the other way and snap back to the middle
// (a double-take: spotted something!). They jolt, the eyepieces telescope out one after the other, and the focus
// is twisted in and out, the two eyepieces see-sawing a beat apart, until it is sharp; a beat on the target and
// they slide home.
const css = `
.la-binoculars .la-binoculars__body { transform-box: view-box; transform-origin: 12px 19px; }
.la-binoculars .la-binoculars__eye-r, .la-binoculars .la-binoculars__eye-l { transform-box: fill-box; transform-origin: 50% 100%; }
.la-binoculars:hover .la-binoculars__body, .la-binoculars.la-on .la-binoculars__body { animation: la-binoculars-scan 1.2s both; }
.la-binoculars:hover .la-binoculars__eye-r, .la-binoculars.la-on .la-binoculars__eye-r { animation: la-binoculars-focus 1.2s both; }
.la-binoculars:hover .la-binoculars__eye-l, .la-binoculars.la-on .la-binoculars__eye-l { animation: la-binoculars-focus 1.2s .07s both; }
@keyframes la-binoculars-scan {
  0% { transform: none; animation-timing-function: ease-in-out; }
  5% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  18% { transform: translateX(-.4px) rotate(-8.5deg); animation-timing-function: ease-in-out; }
  22% { transform: translateX(-.4px) rotate(-8deg); animation-timing-function: ease-in-out; }
  35% { transform: translateX(.4px) rotate(8.5deg); animation-timing-function: ease-in-out; }
  38% { transform: translateX(.4px) rotate(8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { transform: translateY(.8px) rotate(-3deg); animation-timing-function: ease-out; }
  47% { transform: translateY(.3px) rotate(1.2deg); animation-timing-function: ease-in-out; }
  51% { transform: none; animation-timing-function: ease-in; }
  54% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 100% { transform: none; }
}
@keyframes la-binoculars-focus {
  0%, 51% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { transform: translateY(-1.9px); animation-timing-function: ease-in-out; }
  60% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  64% { transform: translateY(-1.7px); animation-timing-function: ease-in-out; }
  68% { transform: translateY(-1.3px); animation-timing-function: ease-in-out; }
  74% { transform: translateY(-.6px); animation-timing-function: ease-in-out; }
  80% { transform: translateY(-1.8px); animation-timing-function: ease-in-out; }
  84%, 88% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94% { transform: translateY(.3px); animation-timing-function: ease-out; }
  97.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-binoculars .la-binoculars__body, .la-binoculars .la-binoculars__eye-r, .la-binoculars .la-binoculars__eye-l { animation: none !important; } }
`

export function BinocularsIcon({ size = 24, animate, className, ...props }: BinocularsIconProps) {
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
      className={`la-binoculars${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-binoculars__body">
        <path d="M10 10h4" />
        <path className="la-binoculars__eye-r" d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3" />
        <path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z" />
        <path d="M22 16H2" />
        <path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z" />
        <path className="la-binoculars__eye-l" d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3" />
      </g>
    </svg>
  )
}

export default BinocularsIcon
