import type { SVGProps } from 'react'

export interface ChevronsFromAxisDashedHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Both chevrons press toward the centre or spread apart together.
const css = `
.la-chevrons-from-axis-dashed-horizontal:hover .la-chevrons-from-axis-dashed-horizontal__a, .la-chevrons-from-axis-dashed-horizontal.la-on .la-chevrons-from-axis-dashed-horizontal__a { animation: la-chevrons-from-axis-dashed-horizontal-push-a .68s ease-in-out both; }
.la-chevrons-from-axis-dashed-horizontal:hover .la-chevrons-from-axis-dashed-horizontal__b, .la-chevrons-from-axis-dashed-horizontal.la-on .la-chevrons-from-axis-dashed-horizontal__b { animation: la-chevrons-from-axis-dashed-horizontal-push-b .68s ease-in-out both; }
@keyframes la-chevrons-from-axis-dashed-horizontal-push-a {
  0%, 100% { transform: none; }
  26% { transform: translateY(1px); }
  56% { transform: translateY(-1.65px); }
}
@keyframes la-chevrons-from-axis-dashed-horizontal-push-b {
  0%, 100% { transform: none; }
  26% { transform: translateY(-1px); }
  56% { transform: translateY(1.65px); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-from-axis-dashed-horizontal .la-chevrons-from-axis-dashed-horizontal__a, .la-chevrons-from-axis-dashed-horizontal .la-chevrons-from-axis-dashed-horizontal__b { animation: none !important; } }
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
      <path className="la-chevrons-from-axis-dashed-horizontal__a" d="m8 7 4-4 4 4" />
      <path className="la-chevrons-from-axis-dashed-horizontal__b" d="m8 17 4 4 4-4" />
    </svg>
  )
}

export default ChevronsFromAxisDashedHorizontalIcon
