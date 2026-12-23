import { useId, type SVGProps } from 'react'

export interface HammerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Driving a nail: the hammer is raised over a nail, knocks it halfway in with one blow and flush into the wood with the next.
const css = `
.la-hammer .la-hammer__hammer { transform-box: view-box; transform-origin: 3.6px 20.4px; }
.la-hammer .la-hammer__fx-nail { opacity: 0; }
.la-hammer .la-hammer__fx-wood { opacity: 0; }
.la-hammer:hover .la-hammer__hammer, .la-hammer.la-on .la-hammer__hammer { animation: la-hammer-hammer 1.15s both; }
.la-hammer:hover .la-hammer__fx-nail, .la-hammer.la-on .la-hammer__fx-nail { animation: la-hammer-fx-nail 1.15s both; }
.la-hammer:hover .la-hammer__fx-wood, .la-hammer.la-on .la-hammer__fx-wood { animation: la-hammer-fx-wood 1.15s both; }
@keyframes la-hammer-hammer {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.78% { transform: translate(0.00px, 0.00px) rotate(-14deg); }
  20% { transform: translate(0.00px, 0.00px) rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.57% { transform: translate(-1.30px, -4.90px) rotate(26deg); animation-timing-function: linear; }
  33.91% { transform: translate(-1.30px, -4.90px) rotate(26deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.96% { transform: translate(-0.20px, -0.40px) rotate(-12deg); }
  51.3% { transform: translate(-0.20px, -0.40px) rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.87% { transform: translate(-1.30px, -5.40px) rotate(33deg); animation-timing-function: linear; }
  69.57% { transform: translate(-1.30px, -5.40px) rotate(33deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hammer-fx-nail {
  0% { opacity: 0; transform: translateY(-4.2px); animation-timing-function: steps(1, end); }
  7.83% { opacity: 1; transform: translateY(-4.2px); }
  28.26% { opacity: 1; transform: translateY(-4.2px); animation-timing-function: linear; }
  30% { opacity: 1; transform: translateY(-1.7px); }
  59.57% { opacity: 1; transform: translateY(-1.7px); animation-timing-function: linear; }
  61.3% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  80.87% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-hammer-fx-wood {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.83% { opacity: 1; animation-timing-function: steps(1, end); }
  80.87% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-hammer .la-hammer__hammer, .la-hammer .la-hammer__fx-nail, .la-hammer .la-hammer__fx-wood { animation: none !important; } }
`

export function HammerIcon({ size = 24, animate, className, ...props }: HammerIconProps) {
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
      className={`la-hammer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-hammer-wood-${id}`}><rect x="0" y="0" width="24" height="22" /></clipPath>
      </defs>
      <g className="la-hammer__hammer">
        <path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9" />
        <path d="m18 15 4-4" />
        <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" />
      </g>
      <path className="la-hammer__fx-wood" d="M14 22h9" />
      <g clipPath={`url(#la-hammer-wood-${id})`}>
        <path className="la-hammer__fx-nail" d="M18 19.7h4M20 19.7v8" />
      </g>
    </svg>
  )
}

export default HammerIcon
