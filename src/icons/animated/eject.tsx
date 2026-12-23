import type { SVGProps } from 'react'

export interface EjectIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Eject: the arrow is pressed down onto its bar and pushes it down, then it is fired up to the top while the bar stays down, and both ease back.
const css = `
.la-eject:hover .la-eject__arrow, .la-eject.la-on .la-eject__arrow { animation: la-eject-eject 1s both; }
.la-eject:hover .la-eject__bar, .la-eject.la-on .la-eject__bar { animation: la-eject-press 1s both; }
@keyframes la-eject-eject {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.3,1); }
  30%, 33% { transform: translateY(3.6px); animation-timing-function: cubic-bezier(.3,.8,.3,1); }
  50%, 66% { transform: translateY(-1.3px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-eject-press {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.45,0,.3,1); }
  30%, 66% { transform: translateY(1.7px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-eject .la-eject__arrow, .la-eject .la-eject__bar { animation: none !important; } }
`

export function EjectIcon({ size = 24, animate, className, ...props }: EjectIconProps) {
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
      className={`la-eject${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-eject__arrow" d="M4 13a1 1 0 0 1-.72-1.695l7.257-7.668a2 2 0 0 1 2.926 0l7.256 7.668A1 1 0 0 1 20 13z" />
      <rect className="la-eject__bar" x="3" y="17" width="18" height="4" rx="1" />
    </svg>
  )
}

export default EjectIcon
