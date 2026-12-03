import { useId, type SVGProps } from 'react'

export interface AlignHorizontalDistributeCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-horizontal-distribute-center__sa-t, .la-align-horizontal-distribute-center__sb-t { transform-box: fill-box; transform-origin: 50% 0%; }
.la-align-horizontal-distribute-center__sa-b, .la-align-horizontal-distribute-center__sb-b { transform-box: fill-box; transform-origin: 50% 100%; }
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__a, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__a { animation: la-align-horizontal-distribute-center-a .95s ease-in-out both; }
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__b, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__b { animation: la-align-horizontal-distribute-center-b .95s ease-in-out both; }
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__sa-t, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__sa-t { animation: la-align-horizontal-distribute-center-sa-t .95s ease-in-out both; }
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__sa-b, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__sa-b { animation: la-align-horizontal-distribute-center-sa-b .95s ease-in-out both; }
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__sb-t, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__sb-t { animation: la-align-horizontal-distribute-center-sb-t .95s ease-in-out both; }
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__sb-b, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__sb-b { animation: la-align-horizontal-distribute-center-sb-b .95s ease-in-out both; }
@keyframes la-align-horizontal-distribute-center-a {
  0% { transform: none; }
  12% { transform: translateY(-1.5px); }
  30% { transform: translateY(1.5px); }
  48% { transform: translateY(-0.82px); }
  65% { transform: translateY(0.38px); }
  82% { transform: translateY(-0.12px); }
  100% { transform: none; }
}
@keyframes la-align-horizontal-distribute-center-b {
  0% { transform: none; }
  12% { transform: translateY(2px); }
  30% { transform: translateY(-2px); }
  48% { transform: translateY(1.1px); }
  65% { transform: translateY(-0.5px); }
  82% { transform: translateY(0.16px); }
  100% { transform: none; }
}
@keyframes la-align-horizontal-distribute-center-sa-t {
  0% { transform: none; }
  12% { transform: scaleY(0.5); }
  30% { transform: scaleY(1.5); }
  48% { transform: scaleY(0.727); }
  65% { transform: scaleY(1.127); }
  82% { transform: scaleY(0.96); }
  100% { transform: none; }
}
@keyframes la-align-horizontal-distribute-center-sa-b {
  0% { transform: none; }
  12% { transform: scaleY(1.5); }
  30% { transform: scaleY(0.5); }
  48% { transform: scaleY(1.273); }
  65% { transform: scaleY(0.873); }
  82% { transform: scaleY(1.04); }
  100% { transform: none; }
}
@keyframes la-align-horizontal-distribute-center-sb-t {
  0% { transform: none; }
  12% { transform: scaleY(1.4); }
  30% { transform: scaleY(0.6); }
  48% { transform: scaleY(1.22); }
  65% { transform: scaleY(0.9); }
  82% { transform: scaleY(1.032); }
  100% { transform: none; }
}
@keyframes la-align-horizontal-distribute-center-sb-b {
  0% { transform: none; }
  12% { transform: scaleY(0.6); }
  30% { transform: scaleY(1.4); }
  48% { transform: scaleY(0.78); }
  65% { transform: scaleY(1.1); }
  82% { transform: scaleY(0.968); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__a, .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__b, .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__sa-t, .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__sa-b, .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__sb-t, .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__sb-b { animation: none !important; } }
`

export function AlignHorizontalDistributeCenterIcon({ size = 24, animate, className, ...props }: AlignHorizontalDistributeCenterIconProps) {
  const maskId = `la-align-horizontal-distribute-center-boxes-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-align-horizontal-distribute-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the boxes are opaque: a stretched stick's round end must not show inside its box */}
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" />
          <rect className="la-align-horizontal-distribute-center__a" width="4" height="12" x="5" y="6" rx="1" fill="#000" stroke="none" />
          <rect className="la-align-horizontal-distribute-center__b" width="4" height="8" x="15" y="8" rx="1" fill="#000" stroke="none" />
        </mask>
      </defs>
      {/* springs: each box hangs between two sticks to the walls, which stretch and compress as it oscillates */}
      <g mask={`url(#${maskId})`}>
        <path className="la-align-horizontal-distribute-center__sb-b" d="M17 22v-5" />
        <path className="la-align-horizontal-distribute-center__sb-t" d="M17 7V2" />
        <path className="la-align-horizontal-distribute-center__sa-b" d="M7 22v-3" />
        <path className="la-align-horizontal-distribute-center__sa-t" d="M7 5V2" />
      </g>
      <rect className="la-align-horizontal-distribute-center__a" width="6" height="14" x="4" y="5" rx="2" />
      <rect className="la-align-horizontal-distribute-center__b" width="6" height="10" x="14" y="7" rx="2" />
    </svg>
  )
}

export default AlignHorizontalDistributeCenterIcon
