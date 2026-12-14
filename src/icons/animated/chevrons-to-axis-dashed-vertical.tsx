import type { SVGProps } from 'react'

export interface ChevronsToAxisDashedVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Collapse, then expand: like a toggle button, both chevrons wind back a little, then each swings round half a turn in its
// own place, mirrored and a beat apart, so the fold icon turns into chevrons-from-axis-dashed-vertical (unfold) while it is pressed; it holds, and both swing
// back.
// The axis stays put: it is the line the content unfolds from and folds back onto.
// Turning each chevron 180 degrees about its own box centre lands exactly on chevrons-from-axis-dashed-vertical (unfold)'s chevrons.
const css = `
.la-chevrons-to-axis-dashed-vertical .la-chevrons-to-axis-dashed-vertical__a { transform-box: view-box; transform-origin: 5px 12px; }
.la-chevrons-to-axis-dashed-vertical .la-chevrons-to-axis-dashed-vertical__b { transform-box: view-box; transform-origin: 19px 12px; }
.la-chevrons-to-axis-dashed-vertical:hover .la-chevrons-to-axis-dashed-vertical__a, .la-chevrons-to-axis-dashed-vertical.la-on .la-chevrons-to-axis-dashed-vertical__a { animation: la-chevrons-to-axis-dashed-vertical-turn-a 1s both; }
.la-chevrons-to-axis-dashed-vertical:hover .la-chevrons-to-axis-dashed-vertical__b, .la-chevrons-to-axis-dashed-vertical.la-on .la-chevrons-to-axis-dashed-vertical__b { animation: la-chevrons-to-axis-dashed-vertical-turn-b 1s .05s both; }
.la-chevrons-to-axis-dashed-vertical:hover .la-chevrons-to-axis-dashed-vertical__lift-a, .la-chevrons-to-axis-dashed-vertical.la-on .la-chevrons-to-axis-dashed-vertical__lift-a { animation: la-chevrons-to-axis-dashed-vertical-lift-a 1s linear both; }
.la-chevrons-to-axis-dashed-vertical:hover .la-chevrons-to-axis-dashed-vertical__lift-b, .la-chevrons-to-axis-dashed-vertical.la-on .la-chevrons-to-axis-dashed-vertical__lift-b { animation: la-chevrons-to-axis-dashed-vertical-lift-b 1s .05s linear both; }
@keyframes la-chevrons-to-axis-dashed-vertical-turn-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(-180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-to-axis-dashed-vertical-turn-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-to-axis-dashed-vertical-lift-a {
  0% { transform: none; }
  19% { transform: none; }
  20% { transform: translateX(.34px); }
  21% { transform: translateX(.84px); }
  22% { transform: translateX(.7px); }
  23% { transform: translateX(0px); }
  24% { transform: none; }
  68% { transform: none; }
  69% { transform: translateX(.49px); }
  70% { transform: translateX(.84px); }
  71% { transform: translateX(.84px); }
  72% { transform: translateX(.66px); }
  73% { transform: translateX(.39px); }
  74% { transform: translateX(.09px); }
  75% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chevrons-to-axis-dashed-vertical-lift-b {
  0% { transform: none; }
  19% { transform: none; }
  20% { transform: translateX(-.34px); }
  21% { transform: translateX(-.84px); }
  22% { transform: translateX(-.7px); }
  23% { transform: translateX(0px); }
  24% { transform: none; }
  68% { transform: none; }
  69% { transform: translateX(-.49px); }
  70% { transform: translateX(-.84px); }
  71% { transform: translateX(-.84px); }
  72% { transform: translateX(-.66px); }
  73% { transform: translateX(-.39px); }
  74% { transform: translateX(-.09px); }
  75% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-to-axis-dashed-vertical .la-chevrons-to-axis-dashed-vertical__a, .la-chevrons-to-axis-dashed-vertical .la-chevrons-to-axis-dashed-vertical__b, .la-chevrons-to-axis-dashed-vertical .la-chevrons-to-axis-dashed-vertical__lift-a, .la-chevrons-to-axis-dashed-vertical .la-chevrons-to-axis-dashed-vertical__lift-b { animation: none !important; } }
`

export function ChevronsToAxisDashedVerticalIcon({ size = 24, animate, className, ...props }: ChevronsToAxisDashedVerticalIconProps) {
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
      className={`la-chevrons-to-axis-dashed-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 14v2" />
      <path d="M12 20v2" />
      <path d="M12 2v2" />
      <path d="M12 8v2" />
      <g className="la-chevrons-to-axis-dashed-vertical__lift-a">
        <path className="la-chevrons-to-axis-dashed-vertical__a" d="m3 8 4 4-4 4" />
      </g>
      <g className="la-chevrons-to-axis-dashed-vertical__lift-b">
        <path className="la-chevrons-to-axis-dashed-vertical__b" d="m21 8-4 4 4 4" />
      </g>
    </svg>
  )
}

export default ChevronsToAxisDashedVerticalIcon
