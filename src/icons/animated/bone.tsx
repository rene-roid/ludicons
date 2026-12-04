import type { SVGProps } from 'react'

export interface BoneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fetch!: the bone is cocked back like an arm winding up (tilted back and dipped toward the bottom-left),
// then hurled away along the diagonal toward the top-right, spinning end over end and shrinking into the
// distance; it comes back the same way, spinning and growing, and lands in its place with a clatter: impact
// ticks clack off both ends, it bounces once, slaps down and rocks to rest. The bone is 180°-symmetric about
// its centre, so two full turns land it exactly in place and a steps() hands back to `none`.
const css = `
.la-bone .la-bone__bone, .la-bone .la-bone__fx-ticks { transform-box: view-box; transform-origin: 12px 12px; }
.la-bone .la-bone__fx-ticks { opacity: 0; }
.la-bone:hover .la-bone__bone, .la-bone.la-on .la-bone__bone { animation: la-bone-fetch 1.2s both; }
.la-bone:hover .la-bone__fx-ticks, .la-bone.la-on .la-bone__fx-ticks { animation: la-bone-clack 1.2s both; }
@keyframes la-bone-fetch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: translate(-1px, 1px) rotate(-25deg) scale(.85); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  36% { transform: translate(5px, -5px) rotate(330deg) scale(.45); animation-timing-function: cubic-bezier(.55, 0, 1, .55); }
  58% { transform: translate(0, 0) rotate(720deg) scale(1); animation-timing-function: steps(1, end); }
  58.1% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { transform: translate(.4px, -.8px) rotate(-5deg) scale(.95); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { transform: none; animation-timing-function: ease-out; }
  76% { transform: rotate(2deg) scale(.98); animation-timing-function: ease-in-out; }
  82% { transform: rotate(-1deg) scale(.995); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-bone-clack {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  58% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { transform: scale(1.06); opacity: 1; animation-timing-function: ease-in; }
  73%, 100% { transform: scale(1.08); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bone .la-bone__bone, .la-bone .la-bone__fx-ticks { animation: none !important; } }
`

export function BoneIcon({ size = 24, animate, className, ...props }: BoneIconProps) {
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
      className={`la-bone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path
        className="la-bone__bone"
        d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"
      />
      {/* landing clack: two ticks off each end of the bone */}
      <path className="la-bone__fx-ticks" strokeWidth={1.5} d="M3.12 12.11 2.27 9.44M11.89 20.88l2.67.85M20.88 11.89l.85 2.67M12.11 3.12l-2.67-.85" />
    </svg>
  )
}

export default BoneIcon
