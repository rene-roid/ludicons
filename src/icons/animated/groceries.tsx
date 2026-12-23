import { useId, type SVGProps } from 'react'

export interface GroceriesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unpacking the shopping: the greens duck down into the crate and a baguette and a bottle of milk spring up in their place,
// then those go back in and the greens are up on top again.
const css = `
.la-groceries .la-groceries__fx-bread { opacity: 0; }
.la-groceries .la-groceries__fx-bottle { opacity: 0; }
.la-groceries:hover .la-groceries__leaf, .la-groceries.la-on .la-groceries__leaf { animation: la-groceries-leaf 1.15s both; }
.la-groceries:hover .la-groceries__broccoli, .la-groceries.la-on .la-groceries__broccoli { animation: la-groceries-broccoli 1.15s both; }
.la-groceries:hover .la-groceries__fx-bread, .la-groceries.la-on .la-groceries__fx-bread { animation: la-groceries-fx-bread 1.15s both; }
.la-groceries:hover .la-groceries__fx-bottle, .la-groceries.la-on .la-groceries__fx-bottle { animation: la-groceries-fx-bottle 1.15s both; }
.la-groceries:hover .la-groceries__crate, .la-groceries.la-on .la-groceries__crate { animation: la-groceries-crate 1.15s both; }
@keyframes la-groceries-leaf {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.17% { transform: translate(1.5px, 10px); }
  75.65% { transform: translate(1.5px, 10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.96% { transform: none; }
  100% { transform: none; }
}
@keyframes la-groceries-broccoli {
  0% { transform: none; }
  4.35% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.52% { transform: translate(-1.2px, 11px); }
  81.74% { transform: translate(-1.2px, 11px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  93.04% { transform: none; }
  100% { transform: none; }
}
@keyframes la-groceries-fx-bread {
  0% { opacity: 0; transform: translateY(12px); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.17% { opacity: 1; transform: none; }
  62.61% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.04% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  73.13% { opacity: 0; transform: translateY(12px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(12px); }
}
@keyframes la-groceries-fx-bottle {
  0% { opacity: 0; transform: translateY(12px); animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.87% { opacity: 1; transform: none; }
  66.96% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.39% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  77.48% { opacity: 0; transform: translateY(12px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(12px); }
}
@keyframes la-groceries-crate {
  0% { transform: none; }
  14.78% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.26% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.09% { transform: none; }
  73.91% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.39% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.22% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-groceries .la-groceries__leaf, .la-groceries .la-groceries__broccoli, .la-groceries .la-groceries__fx-bread, .la-groceries .la-groceries__fx-bottle, .la-groceries .la-groceries__crate { animation: none !important; } }
`

export function GroceriesIcon({ size = 24, animate, className, ...props }: GroceriesIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
        <clipPath id={`la-groceries-crate-${id}`}><rect x="0" y="0" width="24" height="11.5" /></clipPath>
      </defs>
      <g className="la-groceries__crate">
        <path d="M10 15h4" />
        <path d="M4 12.006A1 1 0 0 1 4.994 11H19a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      </g>
      <g clipPath={`url(#la-groceries-crate-${id})`}>
        <path className="la-groceries__broccoli" d="M19.424 11.095a2.5 2.5 0 0 0 .471-2.309 2 2 0 0 0 .424-3.286 2 2 0 0 0-2.143-3.322 2 2 0 0 0-.676.502 2 2 0 0 0-3.287.424 2.5 2.5 0 0 0-3.189 2.06A3 3 0 0 0 12 11l4-4" />
        <path className="la-groceries__leaf" d="M7 11a4 4 0 0 1-4-4V5a1 1 0 0 1 1-1h2a4 4 0 0 1 3.584 2.222" />
        <path className="la-groceries__fx-bread" d="M6.3 14 4.5 5.4a2.35 2.35 0 0 1 4.6-1L11.1 14M5.2 8.4l2.3-2" />
        <path className="la-groceries__fx-bottle" d="M14.3 14V9.4l1.3-2.4V2.5h2.8V7l1.3 2.4V14" />
      </g>
    </svg>
  )
}

export default GroceriesIcon
