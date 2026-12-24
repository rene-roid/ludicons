import { type SVGProps, useId } from 'react'

export interface ScrewdriverIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turning: the screwdriver spins about its own length, so its flat blade narrows to its edge and widens again
// twice, while the shine runs round the handle.
const css = `
.la-screwdriver .la-screwdriver__blade { transform-box: view-box; transform-origin: 17px 7px; }
.la-screwdriver .la-screwdriver__fx-rod, .la-screwdriver .la-screwdriver__fx-shine { opacity: 0; }
.la-screwdriver:hover .la-screwdriver__blade, .la-screwdriver.la-on .la-screwdriver__blade { animation: la-screwdriver-blade 1s both; }
.la-screwdriver:hover .la-screwdriver__fx-rod, .la-screwdriver.la-on .la-screwdriver__fx-rod { animation: la-screwdriver-fx-rod 1s both; }
.la-screwdriver:hover .la-screwdriver__fx-shine, .la-screwdriver.la-on .la-screwdriver__fx-shine { animation: la-screwdriver-fx-shine 1s both; }
@keyframes la-screwdriver-blade {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .6, .7); }
  22% { transform: rotate(-45deg) scaleY(0.12) rotate(45deg); animation-timing-function: cubic-bezier(.3, .3, .6, 1); }
  39% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, .7); }
  57% { transform: rotate(-45deg) scaleY(0.12) rotate(45deg); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-screwdriver-fx-rod {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@keyframes la-screwdriver-fx-shine {
  0%, 2% { opacity: 1; transform: translateY(-9px); animation-timing-function: cubic-bezier(.45, 0, .6, .8); }
  43% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  43.1% { opacity: 1; transform: translateY(-9px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  95%, 100% { opacity: 1; transform: translateY(9px); }
}
@media (prefers-reduced-motion: reduce) { .la-screwdriver .la-screwdriver__blade, .la-screwdriver .la-screwdriver__fx-rod, .la-screwdriver .la-screwdriver__fx-shine { animation: none !important; } }
`

export function ScrewdriverIcon({ size = 24, animate, className, ...props }: ScrewdriverIconProps) {
  const id = `la-screwdriver-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-screwdriver${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-grip`}>
          <path d="M9.648 11.351a1.2 1.2 0 0 1 1.703 0l1.295 1.297a1.2 1.2 0 0 1 0 1.704l-.312.312c-.264.264-.605.43-.94.595a2.5 2.5 0 0 0-1.135 1.136c-.166.335-.332.677-.597.94L5.623 21.38a2.1 2.1 0 0 1-3.462-2.312 2.1 2.1 0 0 1 .46-.688l4.04-4.042c.264-.265.607-.432.943-.597a2.5 2.5 0 0 0 1.136-1.137c.166-.337.333-.68.598-.945z" />
        </clipPath>
      </defs>
      <path className="la-screwdriver__blade" d="M17 7h2.75a1 1 0 0 0 .874-.515l1.25-2.253a1 1 0 0 0-.168-1.194l-.75-.747a1 1 0 0 0-1.041-.233l-2.4 1.318A1 1 0 0 0 17 4.25zl-5 5" />
      <path className="la-screwdriver__fx-rod" d="m17 7-5 5" />
      <path d="M9.648 11.351a1.2 1.2 0 0 1 1.703 0l1.295 1.297a1.2 1.2 0 0 1 0 1.704l-.312.312c-.264.264-.605.43-.94.595a2.5 2.5 0 0 0-1.135 1.136c-.166.335-.332.677-.597.94L5.623 21.38a2.1 2.1 0 0 1-3.462-2.312 2.1 2.1 0 0 1 .46-.688l4.04-4.042c.264-.265.607-.432.943-.597a2.5 2.5 0 0 0 1.136-1.137c.166-.337.333-.68.598-.945z" />
      <g clipPath={`url(#${id}-grip)`}>
        <g transform="rotate(-45 7 17)">
          <path className="la-screwdriver__fx-shine" fill="currentColor" stroke="none" d="M-3 14.5h20v5H-3z" />
        </g>
      </g>
    </svg>
  )
}

export default ScrewdriverIcon
