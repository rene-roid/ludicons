import type { SVGProps } from 'react'

export interface FactoryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Production line: the three machines on the floor pump one after another, and each stroke squeezes a fat puff of
// smoke out of the chimney top, which swells and is carried off by the wind above the roof until it is gone.
const css = `
.la-factory { overflow: visible; }
.la-factory .la-factory__fx-puff-1, .la-factory .la-factory__fx-puff-2, .la-factory .la-factory__fx-puff-3 { transform-box: view-box; transform-origin: 19px 3.5px; opacity: 0; }
.la-factory:hover .la-factory__pump-1, .la-factory.la-on .la-factory__pump-1 { animation: la-factory-pump-1 1.2s both; }
.la-factory:hover .la-factory__pump-2, .la-factory.la-on .la-factory__pump-2 { animation: la-factory-pump-2 1.2s both; }
.la-factory:hover .la-factory__pump-3, .la-factory.la-on .la-factory__pump-3 { animation: la-factory-pump-3 1.2s both; }
.la-factory:hover .la-factory__fx-puff-1, .la-factory.la-on .la-factory__fx-puff-1 { animation: la-factory-puff-1 1.2s both; }
.la-factory:hover .la-factory__fx-puff-2, .la-factory.la-on .la-factory__fx-puff-2 { animation: la-factory-puff-2 1.2s both; }
.la-factory:hover .la-factory__fx-puff-3, .la-factory.la-on .la-factory__fx-puff-3 { animation: la-factory-puff-3 1.2s both; }
@keyframes la-factory-pump-1 {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12% { transform: translateY(-3.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22%, 100% { transform: none; }
}
@keyframes la-factory-pump-2 {
  0%, 22% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { transform: translateY(-3.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 100% { transform: none; }
}
@keyframes la-factory-pump-3 {
  0%, 44% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { transform: translateY(-3.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66%, 100% { transform: none; }
}
@keyframes la-factory-puff-1 {
  0%, 8% { opacity: 0; transform: translate(-13px, -3.4px) scale(.45); animation-timing-function: steps(1, end); }
  8.1% { opacity: 1; transform: translate(-13px, -3.4px) scale(.45); animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  20% { opacity: 1; transform: translate(-11.5px, -5px) scale(1.05); animation-timing-function: linear; }
  35% { opacity: 1; transform: translate(-3px, -5.8px) scale(1.1); animation-timing-function: ease-in; }
  44% { opacity: 1; transform: translate(1.5px, -6.2px) scale(.3); animation-timing-function: steps(1, end); }
  44.1%, 100% { opacity: 0; transform: translate(1.5px, -6.2px) scale(.3); }
}
@keyframes la-factory-puff-2 {
  0%, 31% { opacity: 0; transform: translate(-13px, -3.4px) scale(.45); animation-timing-function: steps(1, end); }
  31.1% { opacity: 1; transform: translate(-13px, -3.4px) scale(.45); animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  43% { opacity: 1; transform: translate(-11.5px, -5px) scale(1.05); animation-timing-function: linear; }
  58% { opacity: 1; transform: translate(-3px, -5.8px) scale(1.1); animation-timing-function: ease-in; }
  67% { opacity: 1; transform: translate(1.5px, -6.2px) scale(.3); animation-timing-function: steps(1, end); }
  67.1%, 100% { opacity: 0; transform: translate(1.5px, -6.2px) scale(.3); }
}
@keyframes la-factory-puff-3 {
  0%, 54% { opacity: 0; transform: translate(-13px, -3.4px) scale(.45); animation-timing-function: steps(1, end); }
  54.1% { opacity: 1; transform: translate(-13px, -3.4px) scale(.45); animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  66% { opacity: 1; transform: translate(-11.5px, -5px) scale(1.05); animation-timing-function: linear; }
  81% { opacity: 1; transform: translate(-3px, -5.8px) scale(1.1); animation-timing-function: ease-in; }
  90% { opacity: 1; transform: translate(1.5px, -6.2px) scale(.3); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: translate(1.5px, -6.2px) scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-factory .la-factory__pump-1, .la-factory .la-factory__pump-2, .la-factory .la-factory__pump-3, .la-factory .la-factory__fx-puff-1, .la-factory .la-factory__fx-puff-2, .la-factory .la-factory__fx-puff-3 { animation: none !important; } }
`

export function FactoryIcon({ size = 24, animate, className, ...props }: FactoryIconProps) {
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
      className={`la-factory${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-factory__pump-2" d="M12 16h.01" />
      <path className="la-factory__pump-3" d="M16 16h.01" />
      <path d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" />
      <path className="la-factory__pump-1" d="M8 16h.01" />
      {/* the smoke */}
      <path className="la-factory__fx-puff-1" d="M16.9 5.7a1.8 1.8 0 0 1-.2-3.6 2.3 2.3 0 0 1 4.3-.3 2 2 0 0 1 .3 3.9z" fill="currentColor" stroke="none" />
      <path className="la-factory__fx-puff-2" d="M16.9 5.7a1.8 1.8 0 0 1-.2-3.6 2.3 2.3 0 0 1 4.3-.3 2 2 0 0 1 .3 3.9z" fill="currentColor" stroke="none" />
      <path className="la-factory__fx-puff-3" d="M16.9 5.7a1.8 1.8 0 0 1-.2-3.6 2.3 2.3 0 0 1 4.3-.3 2 2 0 0 1 .3 3.9z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default FactoryIcon
