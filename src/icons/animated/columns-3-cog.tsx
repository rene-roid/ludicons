import { type SVGProps, useId } from 'react'

export interface Columns3CogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The cog sets the columns: as it turns, ink runs down the three columns one after another, leaving white gutters
// between them; the full layout is held for a beat, and then the ink runs out through the floor in the same order as
// the cog turns back.
const css = `
.la-columns-3-cog .la-columns-3-cog__fx-lane-1, .la-columns-3-cog .la-columns-3-cog__fx-lane-2, .la-columns-3-cog .la-columns-3-cog__fx-lane-3 { opacity: 0; }
.la-columns-3-cog .la-columns-3-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-columns-3-cog:hover .la-columns-3-cog__fx-lane-1, .la-columns-3-cog.la-on .la-columns-3-cog__fx-lane-1 { animation: la-columns-3-cog-lane-1 1.08s both; }
.la-columns-3-cog:hover .la-columns-3-cog__fx-lane-2, .la-columns-3-cog.la-on .la-columns-3-cog__fx-lane-2 { animation: la-columns-3-cog-lane-2 1.08s both; }
.la-columns-3-cog:hover .la-columns-3-cog__fx-lane-3, .la-columns-3-cog.la-on .la-columns-3-cog__fx-lane-3 { animation: la-columns-3-cog-lane-3 1.08s both; }
.la-columns-3-cog:hover .la-columns-3-cog__cog, .la-columns-3-cog.la-on .la-columns-3-cog__cog { animation: la-columns-3-cog-cog 1.08s both; }
@keyframes la-columns-3-cog-lane-1 {
  0% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  1.85% { opacity: 1; transform: translateY(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  25.93%, 57.41% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  79.63% { opacity: 1; transform: translateY(17px); animation-timing-function: steps(1, end); }
  79.81%, 100% { opacity: 0; transform: translateY(17px); }
}
@keyframes la-columns-3-cog-lane-2 {
  0% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  10.19% { opacity: 1; transform: translateY(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  34.26%, 62.96% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  85.19% { opacity: 1; transform: translateY(17px); animation-timing-function: steps(1, end); }
  85.37%, 100% { opacity: 0; transform: translateY(17px); }
}
@keyframes la-columns-3-cog-lane-3 {
  0% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  18.52% { opacity: 1; transform: translateY(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  42.59%, 68.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  90.74% { opacity: 1; transform: translateY(17px); animation-timing-function: steps(1, end); }
  90.93%, 100% { opacity: 0; transform: translateY(17px); }
}
@keyframes la-columns-3-cog-cog {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42.59%, 55.56% { transform: rotate(-135deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  96.3%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-columns-3-cog .la-columns-3-cog__fx-lane-1, .la-columns-3-cog .la-columns-3-cog__fx-lane-2, .la-columns-3-cog .la-columns-3-cog__fx-lane-3, .la-columns-3-cog .la-columns-3-cog__cog { animation: none !important; } }
`

export function Columns3CogIcon({ size = 24, animate, className, ...props }: Columns3CogIconProps) {
  const id = `la-columns-3-cog-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <clipPath id={`${id}-box`}>
          <path d="M3.5 3.5h17v17h-17z" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="18" cy="18" r="6.6" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-box)`}>
            <path className="la-columns-3-cog__fx-lane-2" fill="#000" stroke="none" d="M7.8 3.5H14v17H7.8z" />
            <path className="la-columns-3-cog__fx-lane-3" fill="#000" stroke="none" d="M13.8 3.5H20.3v17H13.8z" />
          </g>
        </mask>
      </defs>
      <path d="M10.6 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.6" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M15 3v7.6" />
        <path d="M9 3v18" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <g clipPath={`url(#${id}-box)`} fill="currentColor" stroke="none">
          <path className="la-columns-3-cog__fx-lane-1" d="M3.7 3.5H8v17H3.7z" />
          <path className="la-columns-3-cog__fx-lane-2" d="M10 3.5H14v17H10z" />
          <path className="la-columns-3-cog__fx-lane-3" d="M16 3.5H20.3v17H16z" />
        </g>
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
