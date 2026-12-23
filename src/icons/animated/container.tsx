import type { SVGProps } from 'react'

export interface ContainerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded at the docks: the crane picks the container up by its far end, tipping it onto its near bottom corner, holds it
// a beat and lets go; it slams down flat and the whole steel box is jolted.
const css = `
.la-container .la-container__box { transform-box: view-box; transform-origin: 10px 22px; }
.la-container:hover .la-container__box, .la-container.la-on .la-container__box { animation: la-container-box-act .95s both; }
@keyframes la-container-box-act {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 42% { transform: translate(1.6px, 0px) rotate(-10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54% { transform: none; animation-timing-function: steps(1, start); }
  55%, 63% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-container .la-container__box { animation: none !important; } }
`

export function ContainerIcon({ size = 24, animate, className, ...props }: ContainerIconProps) {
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
      className={`la-container${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-container__box">
        <path d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z" />
        <path d="M10 21.9V14L2.1 9.1" />
        <path d="m10 14 11.9-6.9" />
        <path d="M14 19.8v-8.1" />
        <path d="M18 17.5V9.4" />
      </g>
    </svg>
  )
}

export default ContainerIcon
