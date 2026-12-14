import type { SVGProps } from 'react'

export interface ChevronsFromAxisDashedHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Expand, then collapse: like a toggle button, both chevrons wind back a little, then each swings round half a turn in its
// own place, mirrored and a beat apart, so the unfold icon turns into chevrons-to-axis-dashed-horizontal (fold) while it is pressed; it holds, and both swing
// back.
// The axis stays put: it is the line the content unfolds from and folds back onto.
// Turning each chevron 180 degrees about its own box centre lands exactly on chevrons-to-axis-dashed-horizontal (fold)'s chevrons.
const css = `
.la-chevrons-from-axis-dashed-horizontal .la-chevrons-from-axis-dashed-horizontal__a { transform-box: view-box; transform-origin: 12px 5px; }
.la-chevrons-from-axis-dashed-horizontal .la-chevrons-from-axis-dashed-horizontal__b { transform-box: view-box; transform-origin: 12px 19px; }
.la-chevrons-from-axis-dashed-horizontal:hover .la-chevrons-from-axis-dashed-horizontal__a, .la-chevrons-from-axis-dashed-horizontal.la-on .la-chevrons-from-axis-dashed-horizontal__a { animation: la-chevrons-from-axis-dashed-horizontal-turn-a 1s both; }
.la-chevrons-from-axis-dashed-horizontal:hover .la-chevrons-from-axis-dashed-horizontal__b, .la-chevrons-from-axis-dashed-horizontal.la-on .la-chevrons-from-axis-dashed-horizontal__b { animation: la-chevrons-from-axis-dashed-horizontal-turn-b 1s .05s both; }
.la-chevrons-from-axis-dashed-horizontal:hover .la-chevrons-from-axis-dashed-horizontal__lift-a, .la-chevrons-from-axis-dashed-horizontal.la-on .la-chevrons-from-axis-dashed-horizontal__lift-a { animation: la-chevrons-from-axis-dashed-horizontal-lift-a 1s linear both; }
.la-chevrons-from-axis-dashed-horizontal:hover .la-chevrons-from-axis-dashed-horizontal__lift-b, .la-chevrons-from-axis-dashed-horizontal.la-on .la-chevrons-from-axis-dashed-horizontal__lift-b { animation: la-chevrons-from-axis-dashed-horizontal-lift-b 1s .05s linear both; }
@keyframes la-chevrons-from-axis-dashed-horizontal-turn-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-from-axis-dashed-horizontal-turn-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(-180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-from-axis-dashed-horizontal-lift-a {
  0% { transform: none; }
  22% { transform: none; }
  23% { transform: translateY(.68px); }
  24% { transform: translateY(.87px); }
  25% { transform: translateY(.75px); }
  26% { transform: translateY(.49px); }
  27% { transform: translateY(.17px); }
  28% { transform: none; }
  65% { transform: none; }
  66% { transform: translateY(.47px); }
  67% { transform: translateY(.82px); }
  68% { transform: translateY(.8px); }
  69% { transform: translateY(.3px); }
  70% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chevrons-from-axis-dashed-horizontal-lift-b {
  0% { transform: none; }
  22% { transform: none; }
  23% { transform: translateY(-.68px); }
  24% { transform: translateY(-.87px); }
  25% { transform: translateY(-.75px); }
  26% { transform: translateY(-.49px); }
  27% { transform: translateY(-.17px); }
  28% { transform: none; }
  65% { transform: none; }
  66% { transform: translateY(-.47px); }
  67% { transform: translateY(-.82px); }
  68% { transform: translateY(-.8px); }
  69% { transform: translateY(-.3px); }
  70% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-from-axis-dashed-horizontal .la-chevrons-from-axis-dashed-horizontal__a, .la-chevrons-from-axis-dashed-horizontal .la-chevrons-from-axis-dashed-horizontal__b, .la-chevrons-from-axis-dashed-horizontal .la-chevrons-from-axis-dashed-horizontal__lift-a, .la-chevrons-from-axis-dashed-horizontal .la-chevrons-from-axis-dashed-horizontal__lift-b { animation: none !important; } }
`

export function ChevronsFromAxisDashedHorizontalIcon({ size = 24, animate, className, ...props }: ChevronsFromAxisDashedHorizontalIconProps) {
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
      className={`la-chevrons-from-axis-dashed-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10 12H8" />
      <path d="M16 12h-2" />
      <path d="M22 12h-2" />
      <path d="M4 12H2" />
      <g className="la-chevrons-from-axis-dashed-horizontal__lift-a">
        <path className="la-chevrons-from-axis-dashed-horizontal__a" d="m8 7 4-4 4 4" />
      </g>
      <g className="la-chevrons-from-axis-dashed-horizontal__lift-b">
        <path className="la-chevrons-from-axis-dashed-horizontal__b" d="m8 17 4 4 4-4" />
      </g>
    </svg>
  )
}

export default ChevronsFromAxisDashedHorizontalIcon
