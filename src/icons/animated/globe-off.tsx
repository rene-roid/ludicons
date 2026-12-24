import { useId, type SVGProps } from 'react'

export interface GlobeOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Offline: the slash pulls back up into its top-left end and the globe heals whole behind it, leans over and spins;
// it comes back upright as the slash is drawn down across it again and stops it. The healed globe is a stand-in whose
// mask line runs along the slash.
const css = `
.la-globe-off .la-globe-off__fx-globe, .la-globe-off .la-globe-off__fx-line, .la-globe-off .la-globe-off__fx-meridian-1, .la-globe-off .la-globe-off__fx-meridian-2, .la-globe-off .la-globe-off__fx-meridian-3 { opacity: 0; }
.la-globe-off .la-globe-off__axis { transform-box: view-box; transform-origin: 12px 12px; }
.la-globe-off:hover .la-globe-off__art, .la-globe-off.la-on .la-globe-off__art { animation: la-globe-off-art 1.15s steps(1, end) both; }
.la-globe-off:hover .la-globe-off__fx-globe, .la-globe-off.la-on .la-globe-off__fx-globe { animation: la-globe-off-fx-globe 1.15s steps(1, end) both; }
.la-globe-off:hover .la-globe-off__fx-line, .la-globe-off.la-on .la-globe-off__fx-line { animation: la-globe-off-fx-globe 1.15s steps(1, end) both; }
.la-globe-off:hover .la-globe-off__axis, .la-globe-off.la-on .la-globe-off__axis { animation: la-globe-off-tilt 1.15s both; }
.la-globe-off:hover .la-globe-off__fx-meridian-1, .la-globe-off.la-on .la-globe-off__fx-meridian-1 { animation: la-globe-off-meridian-1 1.15s linear both; }
.la-globe-off:hover .la-globe-off__fx-meridian-2, .la-globe-off.la-on .la-globe-off__fx-meridian-2 { animation: la-globe-off-meridian-2 1.15s linear both; }
.la-globe-off:hover .la-globe-off__fx-meridian-3, .la-globe-off.la-on .la-globe-off__fx-meridian-3 { animation: la-globe-off-meridian-3 1.15s linear both; }
.la-globe-off:hover .la-globe-off__body, .la-globe-off.la-on .la-globe-off__body { animation: la-globe-off-jolt 1.15s both; }
.la-globe-off:hover .la-globe-off__slash, .la-globe-off.la-on .la-globe-off__slash { animation: la-globe-off-slash 1.15s both; }
.la-globe-off:hover .la-globe-off__cut, .la-globe-off.la-on .la-globe-off__cut { animation: la-globe-off-cut 1.15s both; }
@keyframes la-globe-off-art {
  0% { opacity: 1; }
  0.1% { opacity: 0; }
  73%, 100% { opacity: 1; }
}
@keyframes la-globe-off-fx-globe {
  0% { opacity: 0; }
  0.1% { opacity: 1; }
  73%, 100% { opacity: 0; }
}
@keyframes la-globe-off-tilt {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34%, 42% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-globe-off-meridian-1 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  7.39% { opacity: 1; rx: 3.85px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  12.17% { opacity: 1; rx: 2.64px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  16.09% { opacity: 1; rx: 1.77px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  21.3% { opacity: 1; rx: 1.79px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  27.83% { opacity: 1; rx: 2.76px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  34.78% { opacity: 1; rx: 4.75px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  41.74% { opacity: 1; rx: 7.32px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  41.79% { opacity: 0; rx: 7.32px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  54.3% { opacity: 0; rx: 7.33px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  54.35% { opacity: 1; rx: 7.33px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  59.13% { opacity: 1; rx: 4.46px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  65.22% { opacity: 1; rx: 0.1px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  65.6% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  65.65% { opacity: 1; rx: 0.21px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  70.43% { opacity: 1; rx: 3.22px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  72.17% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
}
@keyframes la-globe-off-meridian-2 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  7.39% { opacity: 1; rx: 4.15px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  15.65% { opacity: 1; rx: 5.97px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  21.3% { opacity: 1; rx: 6px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  27.83% { opacity: 1; rx: 5.17px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  33.91% { opacity: 1; rx: 3.53px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  39.57% { opacity: 1; rx: 1.15px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  41.74% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  42.12% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  42.17% { opacity: 1; rx: 0.22px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  54.35% { opacity: 1; rx: 7.33px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  54.4% { opacity: 0; rx: 7.33px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  65.17% { opacity: 0; rx: 7.4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  65.22% { opacity: 1; rx: 7.4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  72.17% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
}
@keyframes la-globe-off-meridian-3 {
  41.69% { opacity: 0; rx: 7.34px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  41.74% { opacity: 1; rx: 7.34px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  46.52% { opacity: 1; rx: 5.16px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  52.17% { opacity: 1; rx: 1.58px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  53.91% { opacity: 1; rx: 0.32px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  54.3% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  54.35% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  61.74% { opacity: 1; rx: 5.3px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  65.22% { opacity: 1; rx: 7.27px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  65.27% { opacity: 0; rx: 7.27px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
}
@keyframes la-globe-off-jolt {
  0%, 72% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: translate(.6px, .6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-globe-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  17%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  72%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-globe-off-cut {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  17%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  72%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-globe-off .la-globe-off__art, .la-globe-off .la-globe-off__fx-globe, .la-globe-off .la-globe-off__fx-line, .la-globe-off .la-globe-off__axis, .la-globe-off .la-globe-off__fx-meridian-1, .la-globe-off .la-globe-off__fx-meridian-2, .la-globe-off .la-globe-off__fx-meridian-3, .la-globe-off .la-globe-off__body, .la-globe-off .la-globe-off__slash, .la-globe-off .la-globe-off__cut { animation: none !important; } }
`

export function GlobeOffIcon({ size = 24, animate, className, ...props }: GlobeOffIconProps) {
  const id = `la-globe-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-globe-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-globe-off__cut" pathLength={1} strokeWidth="3" strokeLinecap="butt" stroke="#000" d="m3.06.94 20 20" />
        </mask>
      </defs>
      <g className="la-globe-off__body">
        <g className="la-globe-off__art">
          <path d="M10.114 4.462A14.5 14.5 0 0 1 12 2a10 10 0 0 1 9.313 13.643" />
          <path d="M15.557 15.556A14.5 14.5 0 0 1 12 22 10 10 0 0 1 4.929 4.929" />
          <path d="M15.892 10.234A14.5 14.5 0 0 0 12 2a10 10 0 0 0-3.643.687" />
          <path d="M17.656 12H22" />
          <path d="M19.071 19.071A10 10 0 0 1 12 22 14.5 14.5 0 0 1 8.44 8.45" />
          <path d="M2 12h10" />
        </g>
        <g className="la-globe-off__fx-globe" mask={`url(#${id})`}>
          <path className="la-globe-off__fx-line" d="M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20" />
          <g className="la-globe-off__axis">
            <ellipse className="la-globe-off__fx-meridian-1" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            <ellipse className="la-globe-off__fx-meridian-2" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            <ellipse className="la-globe-off__fx-meridian-3" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            <path className="la-globe-off__fx-line" d="M2 12h20" />
          </g>
        </g>
      </g>
      <path className="la-globe-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default GlobeOffIcon
