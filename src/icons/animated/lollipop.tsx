import type { SVGProps } from 'react'

export interface LollipopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rolled by hand: the stick is pulled out and the candy unrolls into a strand of rope; then the rope is fed back in
// from above and the twirling candy winds it up, round and round, until the stick is jabbed back in.
const css = `
.la-lollipop { overflow: visible; }
.la-lollipop .la-lollipop__twirl { transform-box: view-box; transform-origin: 11px 11px; }
.la-lollipop .la-lollipop__fx-rope { opacity: 0; }
.la-lollipop:hover .la-lollipop__candy, .la-lollipop.la-on .la-lollipop__candy { animation: la-lollipop-candy 1.25s both; }
.la-lollipop:hover .la-lollipop__twirl, .la-lollipop.la-on .la-lollipop__twirl { animation: la-lollipop-twirl 1.25s both; }
.la-lollipop:hover .la-lollipop__swirl, .la-lollipop.la-on .la-lollipop__swirl { animation: la-lollipop-swirl 1.25s both; }
.la-lollipop:hover .la-lollipop__ring, .la-lollipop.la-on .la-lollipop__ring { animation: la-lollipop-ring 1.25s both; }
.la-lollipop:hover .la-lollipop__fx-rope, .la-lollipop.la-on .la-lollipop__fx-rope { animation: la-lollipop-rope 1.25s both; }
.la-lollipop:hover .la-lollipop__stick, .la-lollipop.la-on .la-lollipop__stick { animation: la-lollipop-stick 1.25s both; }
@keyframes la-lollipop-candy {
  0%, 84% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-lollipop-twirl {
  0% { transform: none; animation-timing-function: steps(1, end); }
  7% { transform: rotate(0deg); animation-timing-function: linear; }
  8.5% { transform: rotate(-4.6deg); animation-timing-function: linear; }
  10% { transform: rotate(-18.6deg); animation-timing-function: linear; }
  11.5% { transform: rotate(-41.8deg); animation-timing-function: linear; }
  13% { transform: rotate(-74.3deg); animation-timing-function: linear; }
  14.5% { transform: rotate(-116.1deg); animation-timing-function: linear; }
  16% { transform: rotate(-167.1deg); animation-timing-function: linear; }
  17.5% { transform: rotate(-227.5deg); animation-timing-function: linear; }
  19% { transform: rotate(-297.1deg); animation-timing-function: linear; }
  20.5% { transform: rotate(-366.7deg); animation-timing-function: linear; }
  22% { transform: rotate(-431.1deg); animation-timing-function: linear; }
  23.5% { transform: rotate(-507.1deg); animation-timing-function: linear; }
  25% { transform: rotate(-589.8deg); animation-timing-function: linear; }
  26.5% { transform: rotate(-654.8deg); animation-timing-function: linear; }
  28% { transform: rotate(-701.2deg); animation-timing-function: linear; }
  29.5% { transform: rotate(-729.1deg); animation-timing-function: linear; }
  31% { transform: rotate(-738.4deg); animation-timing-function: linear; }
  35% { transform: rotate(-738.4deg); animation-timing-function: linear; }
  36.5% { transform: rotate(-735.2deg); animation-timing-function: linear; }
  38% { transform: rotate(-725.7deg); animation-timing-function: linear; }
  39.5% { transform: rotate(-709.7deg); animation-timing-function: linear; }
  41% { transform: rotate(-687.5deg); animation-timing-function: linear; }
  42.5% { transform: rotate(-658.8deg); animation-timing-function: linear; }
  44% { transform: rotate(-623.9deg); animation-timing-function: linear; }
  45.5% { transform: rotate(-582.5deg); animation-timing-function: linear; }
  47% { transform: rotate(-534.8deg); animation-timing-function: linear; }
  48.5% { transform: rotate(-484.5deg); animation-timing-function: linear; }
  50% { transform: rotate(-440.9deg); animation-timing-function: linear; }
  51.5% { transform: rotate(-402.6deg); animation-timing-function: linear; }
  53% { transform: rotate(-365.1deg); animation-timing-function: linear; }
  54.5% { transform: rotate(-325.4deg); animation-timing-function: linear; }
  56% { transform: rotate(-282.8deg); animation-timing-function: linear; }
  57.5% { transform: rotate(-242deg); animation-timing-function: linear; }
  59% { transform: rotate(-204.3deg); animation-timing-function: linear; }
  60.5% { transform: rotate(-169.8deg); animation-timing-function: linear; }
  62% { transform: rotate(-138.6deg); animation-timing-function: linear; }
  63.5% { transform: rotate(-110.5deg); animation-timing-function: linear; }
  65% { transform: rotate(-85.5deg); animation-timing-function: linear; }
  66.5% { transform: rotate(-63.8deg); animation-timing-function: linear; }
  68% { transform: rotate(-45.2deg); animation-timing-function: linear; }
  69.5% { transform: rotate(-29.9deg); animation-timing-function: linear; }
  71% { transform: rotate(-17.7deg); animation-timing-function: linear; }
  72.5% { transform: rotate(-8.7deg); animation-timing-function: linear; }
  74% { transform: rotate(-2.8deg); animation-timing-function: linear; }
  75.5% { transform: rotate(-0.2deg); animation-timing-function: linear; }
  76%, 100% { transform: none; }
}
@keyframes la-lollipop-swirl {
  0% { stroke-dasharray: 1.05 2.1; animation-timing-function: steps(1, end); }
  7% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  8.5% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  10% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  11.5% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  13% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  14.5% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  16% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  17.5% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  19% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  20.5% { stroke-dasharray: 0.975 2.1; animation-timing-function: linear; }
  22% { stroke-dasharray: 0.752 2.1; animation-timing-function: linear; }
  23.5% { stroke-dasharray: 0.562 2.1; animation-timing-function: linear; }
  25% { stroke-dasharray: 0.408 2.1; animation-timing-function: linear; }
  26.5% { stroke-dasharray: 0.287 2.1; animation-timing-function: linear; }
  28% { stroke-dasharray: 0.201 2.1; animation-timing-function: linear; }
  29.5% { stroke-dasharray: 0.15 2.1; animation-timing-function: linear; }
  31% { stroke-dasharray: 0.133 2.1; animation-timing-function: linear; }
  35% { stroke-dasharray: 0.133 2.1; animation-timing-function: linear; }
  36.5% { stroke-dasharray: 0.139 2.1; animation-timing-function: linear; }
  38% { stroke-dasharray: 0.156 2.1; animation-timing-function: linear; }
  39.5% { stroke-dasharray: 0.186 2.1; animation-timing-function: linear; }
  41% { stroke-dasharray: 0.227 2.1; animation-timing-function: linear; }
  42.5% { stroke-dasharray: 0.28 2.1; animation-timing-function: linear; }
  44% { stroke-dasharray: 0.345 2.1; animation-timing-function: linear; }
  45.5% { stroke-dasharray: 0.421 2.1; animation-timing-function: linear; }
  47% { stroke-dasharray: 0.51 2.1; animation-timing-function: linear; }
  48.5% { stroke-dasharray: 0.61 2.1; animation-timing-function: linear; }
  50% { stroke-dasharray: 0.722 2.1; animation-timing-function: linear; }
  51.5% { stroke-dasharray: 0.845 2.1; animation-timing-function: linear; }
  53% { stroke-dasharray: 0.981 2.1; animation-timing-function: linear; }
  54.5% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  56% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  57.5% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  59% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  60.5% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  62% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  63.5% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  65% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  66.5% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  68% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  69.5% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  71% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  72.5% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  74% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  75.5% { stroke-dasharray: 1.05 2.1; animation-timing-function: linear; }
  76%, 100% { stroke-dasharray: 1.05 2.1; }
}
@keyframes la-lollipop-ring {
  0% { opacity: 1; stroke-dasharray: 0 0 1.05 2; animation-timing-function: steps(1, end); }
  7% { opacity: 1; stroke-dasharray: 0 0 1.05 2; animation-timing-function: linear; }
  8.5% { opacity: 1; stroke-dasharray: 0 0.0129 0.9871 2; animation-timing-function: linear; }
  10% { opacity: 1; stroke-dasharray: 0 0.0516 0.9484 2; animation-timing-function: linear; }
  11.5% { opacity: 1; stroke-dasharray: 0 0.1161 0.8839 2; animation-timing-function: linear; }
  13% { opacity: 1; stroke-dasharray: 0 0.2063 0.7937 2; animation-timing-function: linear; }
  14.5% { opacity: 1; stroke-dasharray: 0 0.3224 0.6776 2; animation-timing-function: linear; }
  16% { opacity: 1; stroke-dasharray: 0 0.4642 0.5358 2; animation-timing-function: linear; }
  17.5% { opacity: 1; stroke-dasharray: 0 0.6318 0.3682 2; animation-timing-function: linear; }
  19% { opacity: 1; stroke-dasharray: 0 0.8253 0.1747 2; animation-timing-function: linear; }
  20.5% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  22% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  23.5% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  25% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  26.5% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  28% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  29.5% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  31% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  35% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  36.5% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  38% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  39.5% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  41% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  42.5% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  44% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  45.5% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  47% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  48.5% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  50% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  51.5% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  53% { opacity: 0; stroke-dasharray: 0 1 0.001 2; animation-timing-function: linear; }
  54.5% { opacity: 1; stroke-dasharray: 0 0.9038 0.0962 2; animation-timing-function: linear; }
  56% { opacity: 1; stroke-dasharray: 0 0.7855 0.2145 2; animation-timing-function: linear; }
  57.5% { opacity: 1; stroke-dasharray: 0 0.6721 0.3279 2; animation-timing-function: linear; }
  59% { opacity: 1; stroke-dasharray: 0 0.5675 0.4325 2; animation-timing-function: linear; }
  60.5% { opacity: 1; stroke-dasharray: 0 0.4718 0.5282 2; animation-timing-function: linear; }
  62% { opacity: 1; stroke-dasharray: 0 0.3849 0.6151 2; animation-timing-function: linear; }
  63.5% { opacity: 1; stroke-dasharray: 0 0.3068 0.6932 2; animation-timing-function: linear; }
  65% { opacity: 1; stroke-dasharray: 0 0.2376 0.7624 2; animation-timing-function: linear; }
  66.5% { opacity: 1; stroke-dasharray: 0 0.1772 0.8228 2; animation-timing-function: linear; }
  68% { opacity: 1; stroke-dasharray: 0 0.1257 0.8743 2; animation-timing-function: linear; }
  69.5% { opacity: 1; stroke-dasharray: 0 0.083 0.917 2; animation-timing-function: linear; }
  71% { opacity: 1; stroke-dasharray: 0 0.0491 0.9509 2; animation-timing-function: linear; }
  72.5% { opacity: 1; stroke-dasharray: 0 0.0241 0.9759 2; animation-timing-function: linear; }
  74% { opacity: 1; stroke-dasharray: 0 0.0079 0.9921 2; animation-timing-function: linear; }
  75.5% { opacity: 1; stroke-dasharray: 0 0.0005 0.9995 2; animation-timing-function: linear; }
  76%, 100% { opacity: 1; stroke-dasharray: 0 0 1.05 2; }
}
@keyframes la-lollipop-rope {
  0% { opacity: 0; transform: translate(19px, 11px); stroke-dasharray: .01 20; animation-timing-function: steps(1, end); }
  7% { opacity: 0; transform: translate(19px, 11px); stroke-dasharray: 0.01 20; animation-timing-function: linear; }
  8.5% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 0.65 20; animation-timing-function: linear; }
  10% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 2.59 20; animation-timing-function: linear; }
  11.5% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 5.83 20; animation-timing-function: linear; }
  13% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  14.5% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  16% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  17.5% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  19% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  20.5% { opacity: 1; transform: translate(18.98px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  22% { opacity: 1; transform: translate(17.34px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  23.5% { opacity: 1; transform: translate(15.22px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  25% { opacity: 1; transform: translate(15px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  26.5% { opacity: 1; transform: translate(15px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  28% { opacity: 1; transform: translate(15px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  29.5% { opacity: 1; transform: translate(14.95px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  31% { opacity: 1; transform: translate(14.8px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  35% { opacity: 1; transform: translate(14.8px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  36.5% { opacity: 1; transform: translate(14.86px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  38% { opacity: 1; transform: translate(14.98px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  39.5% { opacity: 1; transform: translate(15px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  41% { opacity: 1; transform: translate(15px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  42.5% { opacity: 1; transform: translate(15px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  44% { opacity: 1; transform: translate(15px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  45.5% { opacity: 1; transform: translate(15px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  47% { opacity: 1; transform: translate(15.01px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  48.5% { opacity: 1; transform: translate(15.64px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  50% { opacity: 1; transform: translate(16.98px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  51.5% { opacity: 1; transform: translate(18.32px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  53% { opacity: 1; transform: translate(18.99px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  54.5% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  56% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  57.5% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  59% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  60.5% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  62% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  63.5% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  65% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  66.5% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 8.5 20; animation-timing-function: linear; }
  68% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 6.32 20; animation-timing-function: linear; }
  69.5% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 4.17 20; animation-timing-function: linear; }
  71% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 2.47 20; animation-timing-function: linear; }
  72.5% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 1.21 20; animation-timing-function: linear; }
  74% { opacity: 1; transform: translate(19px, 11px); stroke-dasharray: 0.39 20; animation-timing-function: linear; }
  75.5% { opacity: 0; transform: translate(19px, 11px); stroke-dasharray: 0.02 20; animation-timing-function: linear; }
  76%, 100% { opacity: 0; transform: translate(19px, 11px); stroke-dasharray: .01 20; }
}
@keyframes la-lollipop-stick {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  8% { opacity: 1; transform: translate(4px, 4px); animation-timing-function: steps(1, end); }
  8.1% { opacity: 0; transform: translate(4px, 4px); animation-timing-function: steps(1, end); }
  77% { opacity: 1; transform: translate(4px, 4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-lollipop .la-lollipop__candy, .la-lollipop .la-lollipop__twirl, .la-lollipop .la-lollipop__swirl, .la-lollipop .la-lollipop__ring, .la-lollipop .la-lollipop__fx-rope, .la-lollipop .la-lollipop__stick { animation: none !important; } }
`

export function LollipopIcon({ size = 24, animate, className, ...props }: LollipopIconProps) {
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
      className={`la-lollipop${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-lollipop__candy">
        <g className="la-lollipop__twirl">
          <circle className="la-lollipop__ring" pathLength={1} cx="11" cy="11" r="8" />
          <path className="la-lollipop__swirl" pathLength={1} d="M11 11a2 2 0 0 0 4 0 4 4 0 0 0-8 0 6 6 0 0 0 12 0" />
        </g>
        <path className="la-lollipop__fx-rope" d="M0 0v-9" />
      </g>
      <path className="la-lollipop__stick" d="m21 21-4.3-4.3" />
    </svg>
  )
}

export default LollipopIcon
