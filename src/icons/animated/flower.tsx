import { type SVGProps, useId } from 'react'

export interface FlowerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// In colour: the petals turn solid one after another, once round, and clear again one after another the same way
// round. The ink is a thick ring drawn by dash and clipped to the petals.
const css = `
.la-flower .la-flower__fx-turn, .la-flower .la-flower__fx-bare { opacity: 0; }
.la-flower:hover .la-flower__fx-turn, .la-flower.la-on .la-flower__fx-turn, .la-flower:hover .la-flower__fx-bare, .la-flower.la-on .la-flower__fx-bare { animation: la-flower-turn 1.05s both; }
@keyframes la-flower-turn {
  0% { opacity: 0; stroke-dasharray: 0 1 0 9; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.95% { opacity: 1; stroke-dasharray: 0 0 0 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  41.9%, 53.33% { opacity: 1; stroke-dasharray: 0 0 1.01 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  94.29% { opacity: 1; stroke-dasharray: 0 1.01 0 9; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.48%, 100% { opacity: 0; stroke-dasharray: 0 1.01 0 9; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-flower .la-flower__fx-turn, .la-flower .la-flower__fx-bare { animation: none !important; } }
`

export function FlowerIcon({ size = 24, animate, className, ...props }: FlowerIconProps) {
  const id = `la-flower-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-flower${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-petals`}>
          <path d="M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5" />
        </clipPath>
        <mask id={`${id}-middle`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="12" cy="12" r="5.2" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-disc`}>
          <circle cx="12" cy="12" r="5.2" />
        </clipPath>
        <mask id={`${id}-lines`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-disc)`}>
            <path className="la-flower__fx-bare" stroke="#000" pathLength={1} strokeWidth={12} strokeLinecap="butt" d="M12 6a6 6 0 0 1 0 12 6 6 0 0 1 0-12" />
          </g>
        </mask>
      </defs>
      <g clipPath={`url(#${id}-petals)`}>
        <g mask={`url(#${id}-middle)`}>
          <path className="la-flower__fx-turn" pathLength={1} strokeWidth={12} strokeLinecap="butt" d="M12 6a6 6 0 0 1 0 12 6 6 0 0 1 0-12" />
        </g>
      </g>
      <circle cx="12" cy="12" r="3" />
      <g mask={`url(#${id}-lines)`}>
        <path d="M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5" />
        <path d="M12 7.5V9" />
        <path d="M7.5 12H9" />
        <path d="M16.5 12H15" />
        <path d="M12 16.5V15" />
        <path d="m8 8 1.88 1.88" />
        <path d="M14.12 9.88 16 8" />
        <path d="m8 16 1.88-1.88" />
        <path d="M14.12 14.12 16 16" />
      </g>
    </svg>
  )
}

export default FlowerIcon
