import type { SVGProps } from 'react'

export interface BicepsFlexedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flex!: the arm winds back as the bicep flattens, then curls in and the bicep (the inner curve
// between the forearm and the shoulder) pops up big from its two ends, pumps a second
// time, and is held there shivering with effort before the arm relaxes back to rest. Each pump throws two
// effort ticks (__fx) off the muscle into the empty top-right corner. The bicep swells from the elbow crook:
// it grows about its end there (its other end is free inside the arm) and turns a little into the arm, while
// its stroke thins by the same factor so the line keeps its weight.
const css = `
.la-biceps-flexed .la-biceps-flexed__arm { transform-box: view-box; transform-origin: 3px 19px; }
.la-biceps-flexed .la-biceps-flexed__bulge { transform-box: view-box; transform-origin: 7.416px 16px; }
.la-biceps-flexed .la-biceps-flexed__fx-effort { transform-box: view-box; transform-origin: 15px 11px; opacity: 0; }
.la-biceps-flexed:hover .la-biceps-flexed__fx-effort, .la-biceps-flexed.la-on .la-biceps-flexed__fx-effort { animation: la-biceps-flexed-effort 1.1s both; }
.la-biceps-flexed:hover .la-biceps-flexed__arm, .la-biceps-flexed.la-on .la-biceps-flexed__arm { animation: la-biceps-flexed-curl 1.1s both; }
.la-biceps-flexed:hover .la-biceps-flexed__shiver, .la-biceps-flexed.la-on .la-biceps-flexed__shiver { animation: la-biceps-flexed-shiver 1.1s linear both; }
.la-biceps-flexed:hover .la-biceps-flexed__bulge, .la-biceps-flexed.la-on .la-biceps-flexed__bulge { animation: la-biceps-flexed-bulge 1.1s both; }
@keyframes la-biceps-flexed-curl {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  34% { transform: rotate(1deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: rotate(4.5deg); animation-timing-function: ease-in-out; }
  72% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-biceps-flexed-bulge {
  0% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  13% { transform: rotate(-3deg) scale(0.85); stroke-width: 2.353px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { transform: rotate(8deg) scale(1.52); stroke-width: 1.316px; animation-timing-function: ease-in-out; }
  34% { transform: rotate(5deg) scale(1.25); stroke-width: 1.600px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: rotate(8deg) scale(1.44); stroke-width: 1.389px; animation-timing-function: ease-in-out; }
  72% { transform: rotate(7deg) scale(1.38); stroke-width: 1.449px; animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-biceps-flexed-effort {
  0%, 20% { opacity: 0; transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  35% { opacity: 0; transform: scale(1.1); animation-timing-function: steps(1, end); }
  38% { opacity: 0; transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  62% { opacity: 1; transform: scale(1.06); animation-timing-function: ease-out; }
  74%, 100% { opacity: 0; transform: scale(1.1); }
}
@keyframes la-biceps-flexed-shiver {
  0%, 46% { transform: none; }
  49% { transform: translate(-.35px, .15px); }
  52% { transform: translate(.35px, -.15px); }
  55% { transform: translate(-.35px, -.1px); }
  58% { transform: translate(.3px, .15px); }
  61% { transform: translate(-.3px, -.1px); }
  64% { transform: translate(.25px, .1px); animation-timing-function: ease-out; }
  68%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-biceps-flexed .la-biceps-flexed__arm, .la-biceps-flexed .la-biceps-flexed__shiver, .la-biceps-flexed .la-biceps-flexed__bulge, .la-biceps-flexed .la-biceps-flexed__fx-effort { animation: none !important; } }
`

export function BicepsFlexedIcon({ size = 24, animate, className, ...props }: BicepsFlexedIconProps) {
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
      className={`la-biceps-flexed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-biceps-flexed__arm">
        <g className="la-biceps-flexed__shiver">
          <path
            d="M12.409 13.017A5 5 0 0 1 22 15c0 3.866-4 7-9 7-4.077 0-8.153-.82-10.371-2.462-.426-.316-.631-.832-.62-1.362C2.118 12.723 2.627 2 10 2a3 3 0 0 1 3 3 2 2 0 0 1-2 2c-1.105 0-1.64-.444-2-1"
          />
          <g className="la-biceps-flexed__bulge">
            <path d="M15 14a5 5 0 0 0-7.584 2" />
          </g>
          <path d="M9.964 6.825C8.019 7.977 9.5 13 8 15" />
        </g>
      </g>
      <path className="la-biceps-flexed__fx-effort" d="m17.5 7.2.5-2.6M19.8 8.8l2-2" />
    </svg>
  )
}

export default BicepsFlexedIcon
