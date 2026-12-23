import type { SVGProps } from 'react'

export interface SofaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Room for two: someone drops onto one seat, a friend drops onto the other and bounces the first one up in the air, they
// sit there side by side for a moment and then both get up.
const css = `
.la-sofa .la-sofa__fx-left { opacity: 0; }
.la-sofa .la-sofa__fx-right { opacity: 0; }
.la-sofa:hover .la-sofa__frame, .la-sofa.la-on .la-sofa__frame { animation: la-sofa-frame 1.2s both; }
.la-sofa:hover .la-sofa__fx-left, .la-sofa.la-on .la-sofa__fx-left { animation: la-sofa-left 1.2s both; }
.la-sofa:hover .la-sofa__fx-right, .la-sofa.la-on .la-sofa__fx-right { animation: la-sofa-right 1.2s both; }
@keyframes la-sofa-frame {
  0% { transform: none; animation-timing-function: linear; }
  15% { transform: none; animation-timing-function: ease-out; }
  19.17% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: none; animation-timing-function: linear; }
  41.67% { transform: none; animation-timing-function: ease-out; }
  45.83% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-sofa-left {
  0% { opacity: 0; transform: translate(0px, -4px); animation-timing-function: steps(1, end); }
  5.83% { opacity: 1; transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.83% { opacity: 1; transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.5% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  41.67% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: ease-out; }
  50.83% { opacity: 1; transform: translate(0px, -3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  80% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: ease-out; }
  89.17% { opacity: 1; transform: translate(0px, -4px); animation-timing-function: steps(1, end); }
  89.25% { opacity: 0; transform: translate(0px, -4px); }
  100% { opacity: 0; transform: translate(0px, -4px); }
}
@keyframes la-sofa-right {
  0% { opacity: 0; transform: translate(0px, -4px); animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.5% { opacity: 1; transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.17% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  85.83% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: ease-out; }
  95% { opacity: 1; transform: translate(0px, -4px); animation-timing-function: steps(1, end); }
  95.08% { opacity: 0; transform: translate(0px, -4px); }
  100% { opacity: 0; transform: translate(0px, -4px); }
}
@media (prefers-reduced-motion: reduce) { .la-sofa .la-sofa__frame, .la-sofa .la-sofa__fx-left, .la-sofa .la-sofa__fx-right { animation: none !important; } }
`

export function SofaIcon({ size = 24, animate, className, ...props }: SofaIconProps) {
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
      className={`la-sofa${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sofa__frame">
        <path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" />
        <path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" />
        <path d="M12 4v9" />
        <path d="M4 18v2" />
        <path d="M20 18v2" />
      </g>
      {/* the two of them */}
      <path className="la-sofa__fx-left" fill="currentColor" stroke="none" d="M8.5 5.4a1.9 1.9 0 0 1 1 3.5c.9.4 1.3 1.2 1.3 2.1v1.5H6.2V11c0-.9.4-1.7 1.3-2.1a1.9 1.9 0 0 1 1-3.5z" />
      <path className="la-sofa__fx-right" fill="currentColor" stroke="none" d="M15.5 5.4a1.9 1.9 0 0 1 1 3.5c.9.4 1.3 1.2 1.3 2.1v1.5h-4.6V11c0-.9.4-1.7 1.3-2.1a1.9 1.9 0 0 1 1-3.5z" />
    </svg>
  )
}

export default SofaIcon
