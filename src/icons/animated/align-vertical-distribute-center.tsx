import { useId, type SVGProps } from 'react'

export interface AlignVerticalDistributeCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-vertical-distribute-center__sa-l, .la-align-vertical-distribute-center__sb-l { transform-box: fill-box; transform-origin: 0% 50%; }
.la-align-vertical-distribute-center__sa-r, .la-align-vertical-distribute-center__sb-r { transform-box: fill-box; transform-origin: 100% 50%; }
.la-align-vertical-distribute-center:hover .la-align-vertical-distribute-center__a, .la-align-vertical-distribute-center.la-on .la-align-vertical-distribute-center__a { animation: la-align-vertical-distribute-center-move-a .95s ease-in-out both; }
.la-align-vertical-distribute-center:hover .la-align-vertical-distribute-center__b, .la-align-vertical-distribute-center.la-on .la-align-vertical-distribute-center__b { animation: la-align-vertical-distribute-center-move-b .95s ease-in-out both; }
.la-align-vertical-distribute-center:hover .la-align-vertical-distribute-center__sa-l, .la-align-vertical-distribute-center.la-on .la-align-vertical-distribute-center__sa-l { animation: la-align-vertical-distribute-center-sa-l .95s ease-in-out both; }
.la-align-vertical-distribute-center:hover .la-align-vertical-distribute-center__sa-r, .la-align-vertical-distribute-center.la-on .la-align-vertical-distribute-center__sa-r { animation: la-align-vertical-distribute-center-sa-r .95s ease-in-out both; }
.la-align-vertical-distribute-center:hover .la-align-vertical-distribute-center__sb-l, .la-align-vertical-distribute-center.la-on .la-align-vertical-distribute-center__sb-l { animation: la-align-vertical-distribute-center-sb-l .95s ease-in-out both; }
.la-align-vertical-distribute-center:hover .la-align-vertical-distribute-center__sb-r, .la-align-vertical-distribute-center.la-on .la-align-vertical-distribute-center__sb-r { animation: la-align-vertical-distribute-center-sb-r .95s ease-in-out both; }
@keyframes la-align-vertical-distribute-center-move-a {
  0% { transform: none; }
  12% { transform: translateX(-1.5px); }
  30% { transform: translateX(1.5px); }
  48% { transform: translateX(-0.82px); }
  65% { transform: translateX(0.38px); }
  82% { transform: translateX(-0.12px); }
  100% { transform: none; }
}
@keyframes la-align-vertical-distribute-center-move-b {
  0% { transform: none; }
  12% { transform: translateX(2px); }
  30% { transform: translateX(-2px); }
  48% { transform: translateX(1.1px); }
  65% { transform: translateX(-0.5px); }
  82% { transform: translateX(0.16px); }
  100% { transform: none; }
}
@keyframes la-align-vertical-distribute-center-sa-l {
  0% { transform: scaleX(1); }
  12% { transform: scaleX(0.5); }
  30% { transform: scaleX(1.5); }
  48% { transform: scaleX(0.73); }
  65% { transform: scaleX(1.13); }
  82% { transform: scaleX(0.96); }
  100% { transform: scaleX(1); }
}
@keyframes la-align-vertical-distribute-center-sa-r {
  0% { transform: scaleX(1); }
  12% { transform: scaleX(1.5); }
  30% { transform: scaleX(0.5); }
  48% { transform: scaleX(1.28); }
  65% { transform: scaleX(0.88); }
  82% { transform: scaleX(1.04); }
  100% { transform: scaleX(1); }
}
@keyframes la-align-vertical-distribute-center-sb-l {
  0% { transform: scaleX(1); }
  12% { transform: scaleX(1.4); }
  30% { transform: scaleX(0.6); }
  48% { transform: scaleX(1.22); }
  65% { transform: scaleX(0.9); }
  82% { transform: scaleX(1.03); }
  100% { transform: scaleX(1); }
}
@keyframes la-align-vertical-distribute-center-sb-r {
  0% { transform: scaleX(1); }
  12% { transform: scaleX(0.6); }
  30% { transform: scaleX(1.4); }
  48% { transform: scaleX(0.78); }
  65% { transform: scaleX(1.1); }
  82% { transform: scaleX(0.97); }
  100% { transform: scaleX(1); }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-distribute-center .la-align-vertical-distribute-center__a, .la-align-vertical-distribute-center .la-align-vertical-distribute-center__b, .la-align-vertical-distribute-center .la-align-vertical-distribute-center__sa-l, .la-align-vertical-distribute-center .la-align-vertical-distribute-center__sa-r, .la-align-vertical-distribute-center .la-align-vertical-distribute-center__sb-l, .la-align-vertical-distribute-center .la-align-vertical-distribute-center__sb-r { animation: none !important; } }
`

export function AlignVerticalDistributeCenterIcon({ size = 24, animate, className, ...props }: AlignVerticalDistributeCenterIconProps) {
  const maskId = `la-align-vertical-distribute-center-boxes-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-align-vertical-distribute-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the boxes are opaque: a stretched spring's round end must not show inside its box */}
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" />
          <rect className="la-align-vertical-distribute-center__a" x="6" y="15" width="12" height="4" rx="1" fill="#000" stroke="none" />
          <rect className="la-align-vertical-distribute-center__b" x="8" y="5" width="8" height="4" rx="1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <path className="la-align-vertical-distribute-center__sa-r" d="M22 17h-3" />
        <path className="la-align-vertical-distribute-center__sb-r" d="M22 7h-5" />
        <path className="la-align-vertical-distribute-center__sa-l" d="M5 17H2" />
        <path className="la-align-vertical-distribute-center__sb-l" d="M7 7H2" />
      </g>
      <rect className="la-align-vertical-distribute-center__a" x="5" y="14" width="14" height="6" rx="2" />
      <rect className="la-align-vertical-distribute-center__b" x="7" y="4" width="10" height="6" rx="2" />
    </svg>
  )
}

export default AlignVerticalDistributeCenterIcon
