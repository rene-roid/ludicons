import { type SVGProps, useId } from 'react'

export interface GroceriesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fresh from the shop: the greens sink into the crate while a loaf and a bottle of milk rise in their place; after a
// beat those go back down and the greens come up on top again.
const css = `
.la-groceries .la-groceries__fx-bread { opacity: 0; }
.la-groceries .la-groceries__fx-bottle { opacity: 0; }
.la-groceries:hover .la-groceries__broccoli, .la-groceries.la-on .la-groceries__broccoli { animation: la-groceries-broccoli 1.08s both; }
.la-groceries:hover .la-groceries__leaf, .la-groceries.la-on .la-groceries__leaf { animation: la-groceries-leaf 1.08s both; }
.la-groceries:hover .la-groceries__fx-bread, .la-groceries.la-on .la-groceries__fx-bread { animation: la-groceries-bread 1.08s both; }
.la-groceries:hover .la-groceries__fx-bottle, .la-groceries.la-on .la-groceries__fx-bottle { animation: la-groceries-bottle 1.08s both; }
@keyframes la-groceries-broccoli {
  0%, 3.7% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.15%, 68.52% { transform: translate(-1.2px, 11px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96.3%, 100% { transform: none; }
}
@keyframes la-groceries-leaf {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.52%, 63.89% { transform: translate(1.5px, 10px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90.74%, 100% { transform: none; }
}
@keyframes la-groceries-bread {
  0%, 15.74% { transform: translateY(12px); opacity: 1; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  37.04%, 51.85% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.3%, 100% { transform: translateY(12px); opacity: 1; }
}
@keyframes la-groceries-bottle {
  0%, 21.3% { transform: translateY(12px); opacity: 1; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  42.59%, 55.56% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75%, 100% { transform: translateY(12px); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-groceries .la-groceries__broccoli, .la-groceries .la-groceries__leaf, .la-groceries .la-groceries__fx-bread, .la-groceries .la-groceries__fx-bottle { animation: none !important; } }
`

export function GroceriesIcon({ size = 24, animate, className, ...props }: GroceriesIconProps) {
  const id = `la-groceries-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-groceries${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-above`}><rect x="0" y="0" width="24" height="11.5" /></clipPath>
      </defs>
      <path d="M10 15h4" />
      <path d="M4 12.006A1 1 0 0 1 4.994 11H19a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      <g clipPath={`url(#${id}-above)`}>
        <path className="la-groceries__broccoli" d="M19.424 11.095a2.5 2.5 0 0 0 .471-2.309 2 2 0 0 0 .424-3.286 2 2 0 0 0-2.143-3.322 2 2 0 0 0-.676.502 2 2 0 0 0-3.287.424 2.5 2.5 0 0 0-3.189 2.06A3 3 0 0 0 12 11l4-4" />
        <path className="la-groceries__leaf" d="M7 11a4 4 0 0 1-4-4V5a1 1 0 0 1 1-1h2a4 4 0 0 1 3.584 2.222" />
        <path className="la-groceries__fx-bread" d="M6.3 14 4.5 5.4a2.35 2.35 0 0 1 4.6-1L11.1 14M5.2 8.4l2.3-2" />
        <path className="la-groceries__fx-bottle" d="M14.3 14V9.4l1.3-2.4V2.5h2.8V7l1.3 2.4V14" />
      </g>
    </svg>
  )
}

export default GroceriesIcon
