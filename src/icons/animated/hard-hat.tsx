import type { SVGProps } from 'react'

export interface HardHatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A brick drops on it: the hat ducks, the brick smashes in two on the crown and the halves fly off both sides, and the
// hat, which only sank a little, comes back up without a scratch.
const css = `
.la-hard-hat { overflow: visible; }
.la-hard-hat .la-hard-hat__fx-half-l, .la-hard-hat .la-hard-hat__fx-half-r { opacity: 0; transform-box: view-box; transform-origin: 12px 3.5px; }
.la-hard-hat:hover .la-hard-hat__hat, .la-hard-hat.la-on .la-hard-hat__hat { animation: la-hard-hat-hat 1.1s both; }
.la-hard-hat:hover .la-hard-hat__fx-half-l, .la-hard-hat.la-on .la-hard-hat__fx-half-l { animation: la-hard-hat-half-l 1.1s both; }
.la-hard-hat:hover .la-hard-hat__fx-half-r, .la-hard-hat.la-on .la-hard-hat__fx-half-r { animation: la-hard-hat-half-r 1.1s both; }
@keyframes la-hard-hat-hat {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 30% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37%, 44% { transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-hard-hat-half-l {
  0% { opacity: 0; transform: translateY(-12px) rotate(-8deg); animation-timing-function: steps(1, end); }
  6% { opacity: 1; transform: translateY(-12px) rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { opacity: 1; transform: translate(-9.6px, -3px) rotate(-80deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { opacity: 1; transform: translate(-15px, 10px) rotate(-170deg); animation-timing-function: steps(1, end); }
  79%, 100% { opacity: 0; transform: translate(-15px, 10px) rotate(-170deg); }
}
@keyframes la-hard-hat-half-r {
  0% { opacity: 0; transform: translateY(-12px) rotate(-8deg); animation-timing-function: steps(1, end); }
  6% { opacity: 1; transform: translateY(-12px) rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { opacity: 1; transform: translate(9.6px, -3px) rotate(80deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { opacity: 1; transform: translate(15px, 10px) rotate(170deg); animation-timing-function: steps(1, end); }
  79%, 100% { opacity: 0; transform: translate(15px, 10px) rotate(170deg); }
}
@media (prefers-reduced-motion: reduce) { .la-hard-hat .la-hard-hat__hat, .la-hard-hat .la-hard-hat__fx-half-l, .la-hard-hat .la-hard-hat__fx-half-r { animation: none !important; } }
`

export function HardHatIcon({ size = 24, animate, className, ...props }: HardHatIconProps) {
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
      className={`la-hard-hat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hard-hat__hat">
        <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
        <path d="M14 6a6 6 0 0 1 6 6v3" />
        <path d="M4 15v-3a6 6 0 0 1 6-6" />
        <rect x="2" y="15" width="20" height="4" rx="1" />
      </g>
      {/* the brick, already in two pieces that fall as one */}
      <path className="la-hard-hat__fx-half-l" fill="currentColor" stroke="none" d="M8 1h4.1l-.9 1.5 1.3 1.3-.6 1.7H8a.8.8 0 0 1-.8-.8V1.8A.8.8 0 0 1 8 1z" />
      <path className="la-hard-hat__fx-half-r" fill="currentColor" stroke="none" d="M16 1h-4l-.9 1.5 1.3 1.3-.6 1.7H16a.8.8 0 0 0 .8-.8V1.8A.8.8 0 0 0 16 1z" />
    </svg>
  )
}

export default HardHatIcon
