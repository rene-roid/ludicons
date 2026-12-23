import type { SVGProps } from 'react'

export interface Columns3CogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The cog works the columns: it winds backwards and winches both dividers up like blades, then clicks forward twice,
// and each click drops one of them to the bottom with a blow that knocks the frame down a notch.
const css = `
.la-columns-3-cog .la-columns-3-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-columns-3-cog:hover .la-columns-3-cog__body, .la-columns-3-cog.la-on .la-columns-3-cog__body { animation: la-columns-3-cog-jolt 1.05s both; }
.la-columns-3-cog:hover .la-columns-3-cog__blade-1, .la-columns-3-cog.la-on .la-columns-3-cog__blade-1 { animation: la-columns-3-cog-chop-1 1.05s both; }
.la-columns-3-cog:hover .la-columns-3-cog__blade-2, .la-columns-3-cog.la-on .la-columns-3-cog__blade-2 { animation: la-columns-3-cog-chop-2 1.05s both; }
.la-columns-3-cog:hover .la-columns-3-cog__cog, .la-columns-3-cog.la-on .la-columns-3-cog__cog { animation: la-columns-3-cog-wind 1.05s both; }
@keyframes la-columns-3-cog-jolt {
  0%, 47.9% { transform: none; animation-timing-function: steps(1, end); }
  48% { transform: translateY(1px); animation-timing-function: steps(1, end); }
  57%, 67.9% { transform: none; animation-timing-function: steps(1, end); }
  68% { transform: translateY(1px); animation-timing-function: steps(1, end); }
  77%, 100% { transform: none; }
}
@keyframes la-columns-3-cog-chop-1 {
  0% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  26%, 36% { stroke-dasharray: 18.1 60; stroke-dashoffset: 15; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; }
}
@keyframes la-columns-3-cog-chop-2 {
  0%, 4% { stroke-dasharray: 7.699999999999999 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  30%, 56% { stroke-dasharray: 7.699999999999999 60; stroke-dashoffset: 5.199999999999999; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { stroke-dasharray: 7.699999999999999 60; stroke-dashoffset: 0; }
}
@keyframes la-columns-3-cog-wind {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  30%, 36% { transform: rotate(-157.5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 56% { transform: rotate(-67.5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-columns-3-cog .la-columns-3-cog__body, .la-columns-3-cog .la-columns-3-cog__blade-1, .la-columns-3-cog .la-columns-3-cog__blade-2, .la-columns-3-cog .la-columns-3-cog__cog { animation: none !important; } }
`

export function Columns3CogIcon({ size = 24, animate, className, ...props }: Columns3CogIconProps) {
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
      className={`la-columns-3-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-columns-3-cog__body">
        <path d="M10.6 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.6" />
        <path className="la-columns-3-cog__blade-2" d="M15 3v7.6" />
        <path className="la-columns-3-cog__blade-1" d="M9 3v18" />
      </g>
      <g className="la-columns-3-cog__cog">
        <path d="m14.305 19.53.923-.382" />
        <path d="m15.229 16.852-.924-.383" />
        <path d="m16.852 15.228-.383-.923" />
        <path d="m16.852 20.772-.383.924" />
        <path d="m19.148 15.228.383-.923" />
        <path d="m19.53 21.696-.382-.924" />
        <path d="m20.773 16.852.922-.383" />
        <path d="m20.773 19.148.922.383" />
        <circle cx="18" cy="18" r="3" />
      </g>
    </svg>
  )
}

export default Columns3CogIcon
