import type { SVGProps } from 'react'

export interface SailboatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hoist the sail: it comes down the mast and lies furled on the boom, then is hauled up again hand over hand, one,
// two, three, a full bright sail at last; the boat rises with it.
const css = `
.la-sailboat .la-sailboat__fx-sail { opacity: 0; transform-box: view-box; transform-origin: 12px 14px; }
.la-sailboat .la-sailboat__fx-shine { opacity: 0; transform-box: view-box; transform-origin: 12px 13px; }
.la-sailboat:hover .la-sailboat__boat, .la-sailboat.la-on .la-sailboat__boat { animation: la-sailboat-boat 1.25s both; }
.la-sailboat:hover .la-sailboat__sail, .la-sailboat.la-on .la-sailboat__sail { animation: la-sailboat-outline 1.25s steps(1, end) both; }
.la-sailboat:hover .la-sailboat__fx-sail, .la-sailboat.la-on .la-sailboat__fx-sail { animation: la-sailboat-sail 1.25s both; }
.la-sailboat:hover .la-sailboat__fx-shine, .la-sailboat.la-on .la-sailboat__fx-shine { animation: la-sailboat-shine 1.25s both; }
@keyframes la-sailboat-outline {
  0% { opacity: 1; }
  1.6% { opacity: 0; }
  72% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-sailboat-sail {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; transform: none; }
  6.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  24% { opacity: 1; transform: scaleY(.2); }
  32% { opacity: 1; transform: scaleY(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1; transform: scaleY(.46); }
  42.4% { opacity: 1; transform: scaleY(.46); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.4% { opacity: 1; transform: scaleY(.73); }
  52.8% { opacity: 1; transform: scaleY(.73); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.8% { opacity: 1; transform: none; }
  72% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  72.08% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-sailboat-shine {
  0% { opacity: 0; transform: none; }
  71.92% { opacity: 0; transform: none; }
  72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.2% { opacity: 1; transform: scaleY(0); }
  100% { opacity: 0; transform: scaleY(0); }
}
@keyframes la-sailboat-boat {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { transform: translate(0px, 0.8px); }
  32% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: translate(0px, 0.3px); }
  42.4% { transform: translate(0px, 0.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.4% { transform: translate(0px, -0.3px); }
  52.8% { transform: translate(0px, -0.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.8% { transform: translate(0px, -0.9px); }
  72% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.2% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-sailboat .la-sailboat__boat, .la-sailboat .la-sailboat__sail, .la-sailboat .la-sailboat__fx-sail, .la-sailboat .la-sailboat__fx-shine { animation: none !important; } }
`

export function SailboatIcon({ size = 24, animate, className, ...props }: SailboatIconProps) {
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
      className={`la-sailboat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sailboat__boat">
        <path d="M10 2v15" />
        <path d="M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z" />
        <path className="la-sailboat__sail" d="M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z" />
        <path className="la-sailboat__fx-sail" fill="currentColor" d="M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z" />
        <path className="la-sailboat__fx-shine" fill="currentColor" stroke="none" d="M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z" />
      </g>
    </svg>
  )
}

export default SailboatIcon
