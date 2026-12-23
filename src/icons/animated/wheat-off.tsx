import { useId, type SVGProps } from 'react'

export interface WheatOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No gluten: the slash pulls back, the ear is whole again and its grains ripen solid, pair by pair up the stalk,
// until the slash slices down through it: the solid ear is held cut in two under the blow, then fades to its outline.
const css = `
.la-wheat-off .la-wheat-off__fx-full, .la-wheat-off .la-wheat-off__fx-gap { opacity: 0; }
.la-wheat-off .la-wheat-off__fx-full-grain-1 { transform-box: view-box; transform-origin: 5px 19px; }
.la-wheat-off .la-wheat-off__fx-full-grain-2 { transform-box: view-box; transform-origin: 9px 15px; }
.la-wheat-off .la-wheat-off__fx-full-grain-3 { transform-box: view-box; transform-origin: 13px 11px; }
.la-wheat-off .la-wheat-off__fx-full-grain-top { transform-box: view-box; transform-origin: 16px 8px; }
.la-wheat-off .la-wheat-off__fx-full-grain-1, .la-wheat-off .la-wheat-off__fx-full-grain-2, .la-wheat-off .la-wheat-off__fx-full-grain-3, .la-wheat-off .la-wheat-off__fx-full-grain-top { opacity: 0; }
.la-wheat-off:hover .la-wheat-off__slash, .la-wheat-off.la-on .la-wheat-off__slash { animation: la-wheat-off-slash 1.2s both; }
.la-wheat-off:hover .la-wheat-off__sign, .la-wheat-off.la-on .la-wheat-off__sign { animation: la-wheat-off-sign 1.2s both; }
.la-wheat-off:hover .la-wheat-off__cut, .la-wheat-off.la-on .la-wheat-off__cut { animation: la-wheat-off-cut 1.2s both; }
.la-wheat-off:hover .la-wheat-off__fx-full, .la-wheat-off.la-on .la-wheat-off__fx-full { animation: la-wheat-off-fx-full 1.2s both; }
.la-wheat-off:hover .la-wheat-off__fx-gap, .la-wheat-off.la-on .la-wheat-off__fx-gap { animation: la-wheat-off-fx-gap 1.2s both; }
.la-wheat-off:hover .la-wheat-off__fx-full-grain-1, .la-wheat-off.la-on .la-wheat-off__fx-full-grain-1 { animation: la-wheat-off-fx-full-grain-1 1.2s both; }
.la-wheat-off:hover .la-wheat-off__fx-full-grain-2, .la-wheat-off.la-on .la-wheat-off__fx-full-grain-2 { animation: la-wheat-off-fx-full-grain-2 1.2s both; }
.la-wheat-off:hover .la-wheat-off__fx-full-grain-3, .la-wheat-off.la-on .la-wheat-off__fx-full-grain-3 { animation: la-wheat-off-fx-full-grain-3 1.2s both; }
.la-wheat-off:hover .la-wheat-off__fx-full-grain-top, .la-wheat-off.la-on .la-wheat-off__fx-full-grain-top { animation: la-wheat-off-fx-full-grain-top 1.2s both; }
@keyframes la-wheat-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-wheat-off-sign {
  0% { transform: none; animation-timing-function: steps(1, end); }
  54% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59% { transform: translate(.9px, .9px); animation-timing-function: steps(1, end); }
  70% { transform: translate(.9px, .9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  84% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-wheat-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7% { opacity: 0; animation-timing-function: steps(1, end); }
  72% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-wheat-off-fx-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7% { opacity: 1; animation-timing-function: steps(1, end); }
  72% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-wheat-off-fx-gap {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  54% { opacity: 1; animation-timing-function: steps(1, end); }
  74% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-wheat-off-fx-full-grain-1 {
  0% { opacity: 1; fill: none; stroke-width: 2; transform: none; animation-timing-function: steps(1, end); }
  12% { opacity: 1; fill: currentColor; stroke-width: .6; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { opacity: 1; fill: currentColor; stroke-width: .6; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; fill: currentColor; stroke-width: .6; transform: none; }
}
@keyframes la-wheat-off-fx-full-grain-2 {
  0% { opacity: 1; fill: none; stroke-width: 2; transform: none; animation-timing-function: steps(1, end); }
  19.5% { opacity: 1; fill: currentColor; stroke-width: .6; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.5% { opacity: 1; fill: currentColor; stroke-width: .6; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; fill: currentColor; stroke-width: .6; transform: none; }
}
@keyframes la-wheat-off-fx-full-grain-3 {
  0% { opacity: 1; fill: none; stroke-width: 2; transform: none; animation-timing-function: steps(1, end); }
  27% { opacity: 1; fill: currentColor; stroke-width: .6; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1; fill: currentColor; stroke-width: .6; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; fill: currentColor; stroke-width: .6; transform: none; }
}
@keyframes la-wheat-off-fx-full-grain-top {
  0% { opacity: 1; fill: none; stroke-width: 2; transform: none; animation-timing-function: steps(1, end); }
  34.5% { opacity: 1; fill: currentColor; stroke-width: .6; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.5% { opacity: 1; fill: currentColor; stroke-width: .6; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; fill: currentColor; stroke-width: .6; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-wheat-off .la-wheat-off__slash, .la-wheat-off .la-wheat-off__sign, .la-wheat-off .la-wheat-off__cut, .la-wheat-off .la-wheat-off__fx-full, .la-wheat-off .la-wheat-off__fx-gap, .la-wheat-off .la-wheat-off__fx-full-grain-1, .la-wheat-off .la-wheat-off__fx-full-grain-2, .la-wheat-off .la-wheat-off__fx-full-grain-3, .la-wheat-off .la-wheat-off__fx-full-grain-top { animation: none !important; } }
`

export function WheatOffIcon({ size = 24, animate, className, ...props }: WheatOffIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-wheat-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`wheat-off-gap-${id}`} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <path className="la-wheat-off__fx-gap" d="m-1.3-2.7 28 28" stroke="#000" strokeWidth={4} />
        </mask>
      </defs>
      <g className="la-wheat-off__sign">
        <g className="la-wheat-off__cut">
          <path d="m2 22 10-10" />
          <path d="m16 8-1.17 1.17" />
          <path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />
          <path d="m8 8-.53.53a3.5 3.5 0 0 0 0 4.94L9 15l1.53-1.53c.55-.55.88-1.25.98-1.97" />
          <path d="M10.91 5.26c.15-.26.34-.51.56-.73L13 3l1.53 1.53a3.5 3.5 0 0 1 .28 4.62" />
          <path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4" />
          <path d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
          <path d="m16 16-.53.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 1.97-.98" />
          <path d="M18.74 13.09c.26-.15.51-.34.73-.56L21 11l-1.53-1.53a3.5 3.5 0 0 0-4.62-.28" />
        </g>
        <g className="la-wheat-off__fx-full" mask={`url(#wheat-off-gap-${id})`}>
          <path className="la-wheat-off__fx-full-stalk" d="M2 22 16 8" />
          <path className="la-wheat-off__fx-full-grain-1" d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
          <path className="la-wheat-off__fx-full-grain-2" d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
          <path className="la-wheat-off__fx-full-grain-3" d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
          <path className="la-wheat-off__fx-full-grain-top" d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4" />
        </g>
        <line className="la-wheat-off__slash" pathLength={1} x1="2" x2="22" y1="2" y2="22" />
      </g>
    </svg>
  )
}

export default WheatOffIcon
