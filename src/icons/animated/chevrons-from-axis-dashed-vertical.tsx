import type { SVGProps } from 'react'

export interface ChevronsFromAxisDashedVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Expand, then collapse: like a toggle button, both chevrons wind back a little, then each swings round half a turn in its
// own place, mirrored and a beat apart, so the unfold icon turns into chevrons-to-axis-dashed-vertical (fold) while it is pressed; it holds, and both swing
// back.
// The axis stays put: it is the line the content unfolds from and folds back onto.
// Turning each chevron 180 degrees about its own box centre lands exactly on chevrons-to-axis-dashed-vertical (fold)'s chevrons.
const css = `
.la-chevrons-from-axis-dashed-vertical .la-chevrons-from-axis-dashed-vertical__a { transform-box: view-box; transform-origin: 5px 12px; }
.la-chevrons-from-axis-dashed-vertical .la-chevrons-from-axis-dashed-vertical__b { transform-box: view-box; transform-origin: 19px 12px; }
.la-chevrons-from-axis-dashed-vertical:hover .la-chevrons-from-axis-dashed-vertical__a, .la-chevrons-from-axis-dashed-vertical.la-on .la-chevrons-from-axis-dashed-vertical__a { animation: la-chevrons-from-axis-dashed-vertical-turn-a 1s both; }
.la-chevrons-from-axis-dashed-vertical:hover .la-chevrons-from-axis-dashed-vertical__b, .la-chevrons-from-axis-dashed-vertical.la-on .la-chevrons-from-axis-dashed-vertical__b { animation: la-chevrons-from-axis-dashed-vertical-turn-b 1s .05s both; }
.la-chevrons-from-axis-dashed-vertical:hover .la-chevrons-from-axis-dashed-vertical__lift-a, .la-chevrons-from-axis-dashed-vertical.la-on .la-chevrons-from-axis-dashed-vertical__lift-a { animation: la-chevrons-from-axis-dashed-vertical-lift-a 1s linear both; }
.la-chevrons-from-axis-dashed-vertical:hover .la-chevrons-from-axis-dashed-vertical__lift-b, .la-chevrons-from-axis-dashed-vertical.la-on .la-chevrons-from-axis-dashed-vertical__lift-b { animation: la-chevrons-from-axis-dashed-vertical-lift-b 1s .05s linear both; }
@keyframes la-chevrons-from-axis-dashed-vertical-turn-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(-180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-from-axis-dashed-vertical-turn-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-chevrons-from-axis-dashed-vertical-lift-a {
  0% { transform: none; }
  22% { transform: none; }
  23% { transform: translateX(.68px); }
  24% { transform: translateX(.87px); }
  25% { transform: translateX(.75px); }
  26% { transform: translateX(.49px); }
  27% { transform: translateX(.17px); }
  28% { transform: none; }
  65% { transform: none; }
  66% { transform: translateX(.47px); }
  67% { transform: translateX(.82px); }
  68% { transform: translateX(.8px); }
  69% { transform: translateX(.3px); }
  70% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chevrons-from-axis-dashed-vertical-lift-b {
  0% { transform: none; }
  22% { transform: none; }
  23% { transform: translateX(-.68px); }
  24% { transform: translateX(-.87px); }
  25% { transform: translateX(-.75px); }
  26% { transform: translateX(-.49px); }
  27% { transform: translateX(-.17px); }
  28% { transform: none; }
  65% { transform: none; }
  66% { transform: translateX(-.47px); }
  67% { transform: translateX(-.82px); }
  68% { transform: translateX(-.8px); }
  69% { transform: translateX(-.3px); }
  70% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-from-axis-dashed-vertical .la-chevrons-from-axis-dashed-vertical__a, .la-chevrons-from-axis-dashed-vertical .la-chevrons-from-axis-dashed-vertical__b, .la-chevrons-from-axis-dashed-vertical .la-chevrons-from-axis-dashed-vertical__lift-a, .la-chevrons-from-axis-dashed-vertical .la-chevrons-from-axis-dashed-vertical__lift-b { animation: none !important; } }
`

export function ChevronsFromAxisDashedVerticalIcon({ size = 24, animate, className, ...props }: ChevronsFromAxisDashedVerticalIconProps) {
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
      className={`la-chevrons-from-axis-dashed-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 14v2" />
      <path d="M12 20v2" />
      <path d="M12 2v2" />
      <path d="M12 8v2" />
      <g className="la-chevrons-from-axis-dashed-vertical__lift-a">
        <path className="la-chevrons-from-axis-dashed-vertical__a" d="m7 8-4 4 4 4" />
      </g>
      <g className="la-chevrons-from-axis-dashed-vertical__lift-b">
        <path className="la-chevrons-from-axis-dashed-vertical__b" d="m17 8 4 4-4 4" />
      </g>
    </svg>
  )
}

export default ChevronsFromAxisDashedVerticalIcon
