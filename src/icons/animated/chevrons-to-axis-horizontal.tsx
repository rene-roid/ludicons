import type { SVGProps } from 'react'

export interface ChevronsToAxisHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Collapse, then expand: like a toggle button, both chevrons wind back a little, then each swings round half a turn in its
// own place, mirrored and a beat apart, so the fold icon turns into chevrons-from-axis-horizontal (unfold) while it is pressed; it holds, and both swing
// back.
// The axis stays put: it is the line the content unfolds from and folds back onto.
// Turning each chevron 180 degrees about its own box centre lands exactly on chevrons-from-axis-horizontal (unfold)'s chevrons.
const css = `
.la-chevrons-to-axis-horizontal .la-chevrons-to-axis-horizontal__a { transform-box: view-box; transform-origin: 12px 5px; }
.la-chevrons-to-axis-horizontal .la-chevrons-to-axis-horizontal__b { transform-box: view-box; transform-origin: 12px 19px; }
.la-chevrons-to-axis-horizontal:hover .la-chevrons-to-axis-horizontal__a, .la-chevrons-to-axis-horizontal.la-on .la-chevrons-to-axis-horizontal__a { animation: la-chevrons-to-axis-horizontal-turn-a 1s both; }
.la-chevrons-to-axis-horizontal:hover .la-chevrons-to-axis-horizontal__b, .la-chevrons-to-axis-horizontal.la-on .la-chevrons-to-axis-horizontal__b { animation: la-chevrons-to-axis-horizontal-turn-b 1s .05s both; }
.la-chevrons-to-axis-horizontal:hover .la-chevrons-to-axis-horizontal__lift-a, .la-chevrons-to-axis-horizontal.la-on .la-chevrons-to-axis-horizontal__lift-a { animation: la-chevrons-to-axis-horizontal-lift-a 1s linear both; }
.la-chevrons-to-axis-horizontal:hover .la-chevrons-to-axis-horizontal__lift-b, .la-chevrons-to-axis-horizontal.la-on .la-chevrons-to-axis-horizontal__lift-b { animation: la-chevrons-to-axis-horizontal-lift-b 1s .05s linear both; }
@keyframes la-chevrons-to-axis-horizontal-turn-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-to-axis-horizontal-turn-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(-180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-to-axis-horizontal-lift-a {
  0% { transform: none; }
  19% { transform: none; }
  20% { transform: translateY(.34px); }
  21% { transform: translateY(.84px); }
  22% { transform: translateY(.7px); }
  23% { transform: translateY(0px); }
  24% { transform: none; }
  68% { transform: none; }
  69% { transform: translateY(.49px); }
  70% { transform: translateY(.84px); }
  71% { transform: translateY(.84px); }
  72% { transform: translateY(.66px); }
  73% { transform: translateY(.39px); }
  74% { transform: translateY(.09px); }
  75% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chevrons-to-axis-horizontal-lift-b {
  0% { transform: none; }
  19% { transform: none; }
  20% { transform: translateY(-.34px); }
  21% { transform: translateY(-.84px); }
  22% { transform: translateY(-.7px); }
  23% { transform: translateY(0px); }
  24% { transform: none; }
  68% { transform: none; }
  69% { transform: translateY(-.49px); }
  70% { transform: translateY(-.84px); }
  71% { transform: translateY(-.84px); }
  72% { transform: translateY(-.66px); }
  73% { transform: translateY(-.39px); }
  74% { transform: translateY(-.09px); }
  75% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-to-axis-horizontal .la-chevrons-to-axis-horizontal__a, .la-chevrons-to-axis-horizontal .la-chevrons-to-axis-horizontal__b, .la-chevrons-to-axis-horizontal .la-chevrons-to-axis-horizontal__lift-a, .la-chevrons-to-axis-horizontal .la-chevrons-to-axis-horizontal__lift-b { animation: none !important; } }
`

export function ChevronsToAxisHorizontalIcon({ size = 24, animate, className, ...props }: ChevronsToAxisHorizontalIconProps) {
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
      className={`la-chevrons-to-axis-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M22 12H2" />
      <g className="la-chevrons-to-axis-horizontal__lift-a">
        <path className="la-chevrons-to-axis-horizontal__a" d="m16 3-4 4-4-4" />
      </g>
      <g className="la-chevrons-to-axis-horizontal__lift-b">
        <path className="la-chevrons-to-axis-horizontal__b" d="m16 21-4-4-4 4" />
      </g>
    </svg>
  )
}

export default ChevronsToAxisHorizontalIcon
