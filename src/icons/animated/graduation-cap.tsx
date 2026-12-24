import { type SVGProps } from 'react'

export interface GraduationCapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Graduation: the cap is tossed up, tilting as it goes, floats for a moment and comes back down; the tassel hangs
// from its corner, trails behind on the way and swings to rest.
const css = `
.la-graduation-cap .la-graduation-cap__cap { transform-box: view-box; transform-origin: 12px 12px; }
.la-graduation-cap .la-graduation-cap__tassel { transform-box: view-box; transform-origin: 22px 10px; }
.la-graduation-cap:hover .la-graduation-cap__cap, .la-graduation-cap.la-on .la-graduation-cap__cap { animation: la-graduation-cap-cap 1s both; }
.la-graduation-cap:hover .la-graduation-cap__tassel, .la-graduation-cap.la-on .la-graduation-cap__tassel { animation: la-graduation-cap-tassel 1s both; }
@keyframes la-graduation-cap-cap {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  43%, 48% { transform: translateY(-3px) rotate(-9deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-graduation-cap-tassel {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62% { transform: rotate(-4deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-graduation-cap .la-graduation-cap__cap, .la-graduation-cap .la-graduation-cap__tassel { animation: none !important; } }
`

export function GraduationCapIcon({ size = 24, animate, className, ...props }: GraduationCapIconProps) {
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
      className={`la-graduation-cap${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-graduation-cap__cap">
        <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
        <path className="la-graduation-cap__tassel" d="M22 10v6" />
        <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
      </g>
    </svg>
  )
}

export default GraduationCapIcon
