import { useId, type SVGProps } from 'react'

export interface CupcakeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Frosted to order: the frosting sinks into the paper case and leaves the cherry sitting on the rim, then it is piped
// back up tier by tier, each new swirl tossing the cherry (ripe and solid now) one floor higher until it tops the cake.
const css = `
.la-cupcake .la-cupcake__fx-ripe { opacity: 0; }
.la-cupcake .la-cupcake__fx-tier-1 { opacity: 0; }
.la-cupcake .la-cupcake__fx-tier-2 { opacity: 0; }
.la-cupcake .la-cupcake__fx-shoulders { opacity: 0; }
.la-cupcake:hover .la-cupcake__frosting, .la-cupcake.la-on .la-cupcake__frosting { animation: la-cupcake-frosting 0.9s both; }
.la-cupcake:hover .la-cupcake__cherry, .la-cupcake.la-on .la-cupcake__cherry { animation: la-cupcake-cherry 0.9s both; }
.la-cupcake:hover .la-cupcake__fx-ripe, .la-cupcake.la-on .la-cupcake__fx-ripe { animation: la-cupcake-fx-ripe 0.9s both; }
.la-cupcake:hover .la-cupcake__fx-tier-1, .la-cupcake.la-on .la-cupcake__fx-tier-1 { animation: la-cupcake-fx-tier-1 0.9s both; }
.la-cupcake:hover .la-cupcake__fx-tier-2, .la-cupcake.la-on .la-cupcake__fx-tier-2 { animation: la-cupcake-fx-tier-2 0.9s both; }
.la-cupcake:hover .la-cupcake__fx-shoulders, .la-cupcake.la-on .la-cupcake__fx-shoulders { animation: la-cupcake-fx-shoulders 0.9s both; }
.la-cupcake:hover .la-cupcake__case, .la-cupcake.la-on .la-cupcake__case { animation: la-cupcake-case 0.9s both; }
@keyframes la-cupcake-frosting {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.67% { opacity: 1; transform: translateY(11px); animation-timing-function: steps(1, end); }
  16.78% { opacity: 0; transform: translateY(11px); animation-timing-function: steps(1, end); }
  73.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-cupcake-cherry {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.67% { transform: translateY(5px); }
  30% { transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.89% { transform: translateY(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.78% { transform: translateY(3px); }
  57.78% { transform: translateY(3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.56% { transform: translateY(-0.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.33% { transform: none; }
  100% { transform: none; }
}
@keyframes la-cupcake-fx-ripe {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; animation-timing-function: steps(1, end); }
  93.33% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-cupcake-fx-tier-1 {
  0% { opacity: 0; transform: translateY(7px); animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.44% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  57.78% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cupcake-fx-tier-2 {
  0% { opacity: 0; transform: translateY(5px); animation-timing-function: steps(1, end); }
  57.78% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.22% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  73.33% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cupcake-fx-shoulders {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  57.78% { opacity: 1; animation-timing-function: steps(1, end); }
  73.33% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-cupcake-case {
  0% { transform: none; }
  12.22% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.78% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.89% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cupcake .la-cupcake__frosting, .la-cupcake .la-cupcake__cherry, .la-cupcake .la-cupcake__fx-ripe, .la-cupcake .la-cupcake__fx-tier-1, .la-cupcake .la-cupcake__fx-tier-2, .la-cupcake .la-cupcake__fx-shoulders, .la-cupcake .la-cupcake__case { animation: none !important; } }
`

export function CupcakeIcon({ size = 24, animate, className, ...props }: CupcakeIconProps) {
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
      className={`la-cupcake${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-cupcake-case-${id}`}><rect x="0" y="0" width="24" height="13.5" /></clipPath>
        <clipPath id={`la-cupcake-tier-${id}`}><rect x="0" y="0" width="24" height="7" /></clipPath>
      </defs>
      <g clipPath={`url(#la-cupcake-case-${id})`}>
        <g className="la-cupcake__frosting">
          <path d="M14 4h1a3 3 0 0 1 3 3l-.004.125A4 4 0 0 1 21 11v2" />
          <path d="M3 13v-2a4 4 0 0 1 3.003-3.875L6 7a3 3 0 0 1 3-3h1" />
        </g>
        {/* the first swirl on its own, then its shoulders with the second swirl rising between them */}
        <path className="la-cupcake__fx-tier-1" d="M3 20v-9a4 4 0 0 1 4-4h3M14 7h3a4 4 0 0 1 4 4v9" />
        <path className="la-cupcake__fx-shoulders" d="M3 13v-2a4 4 0 0 1 3.003-3.875M17.997 7.125A4 4 0 0 1 21 11v2" />
      </g>
      <g clipPath={`url(#la-cupcake-tier-${id})`}>
        <path className="la-cupcake__fx-tier-2" d="M6 13V7a3 3 0 0 1 3-3h1M14 4h1a3 3 0 0 1 3 3v6" />
      </g>
      <g className="la-cupcake__case">
        <path d="M12 22v-9" />
        <path d="m15.5 22 1.5-9" />
        <path d="M21 13a1 1 0 0 1 .919 1.394l-2.74 6.394A2 2 0 0 1 17.34 22H6.659a2 2 0 0 1-1.838-1.212l-2.74-6.394A1 1 0 0 1 3 13z" />
        <path d="M8.5 22 7 13" />
      </g>
      <g className="la-cupcake__cherry">
        <circle cx="12" cy="4" r="2" />
        <circle className="la-cupcake__fx-ripe" cx="12" cy="4" r="2" fill="currentColor" />
      </g>
    </svg>
  )
}

export default CupcakeIcon
