import { type SVGProps } from 'react'

export interface CakeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The candles are lit: one after another the three small flames grow tall, flicker once and burn down again to their
// glow.
const css = `
.la-cake .la-cake__fx-flame-1, .la-cake .la-cake__fx-flame-2, .la-cake .la-cake__fx-flame-3 { opacity: 0; transform-box: view-box; }
.la-cake .la-cake__fx-flame-1 { transform-origin: 7px 4px; }
.la-cake .la-cake__fx-flame-2 { transform-origin: 12px 4px; }
.la-cake .la-cake__fx-flame-3 { transform-origin: 17px 4px; }
.la-cake:hover .la-cake__fx-flame-1, .la-cake.la-on .la-cake__fx-flame-1 { animation: la-cake-fx-flame-1 1.05s both; }
.la-cake:hover .la-cake__fx-flame-2, .la-cake.la-on .la-cake__fx-flame-2 { animation: la-cake-fx-flame-2 1.05s both; }
.la-cake:hover .la-cake__fx-flame-3, .la-cake.la-on .la-cake__fx-flame-3 { animation: la-cake-fx-flame-3 1.05s both; }
@keyframes la-cake-fx-flame-1 {
  0% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.05% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  31.43% { opacity: 1; transform: scale(.9, .82); animation-timing-function: ease-in-out; }
  43.81%, 60.95% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-cake-fx-flame-2 {
  0% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  9.62% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.57% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  40.95% { opacity: 1; transform: scale(.9, .82); animation-timing-function: ease-in-out; }
  53.33%, 67.62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.57% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  88.67%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-cake-fx-flame-3 {
  0% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  19.14% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.1% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  50.48% { opacity: 1; transform: scale(.9, .82); animation-timing-function: ease-in-out; }
  62.86%, 74.29% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  95.33%, 100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-cake .la-cake__fx-flame-1, .la-cake .la-cake__fx-flame-2, .la-cake .la-cake__fx-flame-3 { animation: none !important; } }
`

export function CakeIcon({ size = 24, animate, className, ...props }: CakeIconProps) {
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
      className={`la-cake${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
      <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
      <path d="M2 21h20" />
      <path d="M7 8v3" />
      <path d="M12 8v3" />
      <path d="M17 8v3" />
      <path d="M7 4h.01" />
      <path d="M12 4h.01" />
      <path d="M17 4h.01" />
      <path className="la-cake__fx-flame-1" fill="currentColor" stroke="none" d="M7 .3c1.1 1.3 1.8 2.3 1.8 3.4a1.8 1.8 0 0 1-3.6 0c0-1.1.7-2.1 1.8-3.4z" />
      <path className="la-cake__fx-flame-2" fill="currentColor" stroke="none" d="M12 .3c1.1 1.3 1.8 2.3 1.8 3.4a1.8 1.8 0 0 1-3.6 0c0-1.1.7-2.1 1.8-3.4z" />
      <path className="la-cake__fx-flame-3" fill="currentColor" stroke="none" d="M17 .3c1.1 1.3 1.8 2.3 1.8 3.4a1.8 1.8 0 0 1-3.6 0c0-1.1.7-2.1 1.8-3.4z" />
    </svg>
  )
}

export default CakeIcon
