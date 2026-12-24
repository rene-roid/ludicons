import { type SVGProps, useId } from 'react'

export interface SolarPanelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A sunny day: the sun blazes up and reaches out its rays, the four cells of the panel charge up one after another,
// and the moment they are full a bolt of electricity crackles over it; the sun dims and the cells run down again.
const css = `
.la-solar-panel .la-solar-panel__fx-sun, .la-solar-panel .la-solar-panel__fx-a, .la-solar-panel .la-solar-panel__fx-b, .la-solar-panel .la-solar-panel__fx-c, .la-solar-panel .la-solar-panel__fx-d, .la-solar-panel .la-solar-panel__fx-bolt { opacity: 0; }
.la-solar-panel .la-solar-panel__fx-bolt { transform-box: view-box; transform-origin: 17.5px 11.5px; }
.la-solar-panel .la-solar-panel__fx-sun { transform-box: view-box; transform-origin: 3px 3px; }
.la-solar-panel:hover .la-solar-panel__fx-sun, .la-solar-panel.la-on .la-solar-panel__fx-sun { animation: la-solar-panel-prop-sun 1.2s both; }
.la-solar-panel:hover .la-solar-panel__arc, .la-solar-panel.la-on .la-solar-panel__arc { animation: la-solar-panel-arc 1.2s both; }
.la-solar-panel:hover .la-solar-panel__ray-a, .la-solar-panel.la-on .la-solar-panel__ray-a { animation: la-solar-panel-ray-a 1.2s both; }
.la-solar-panel:hover .la-solar-panel__ray-b, .la-solar-panel.la-on .la-solar-panel__ray-b { animation: la-solar-panel-ray-b 1.2s both; }
.la-solar-panel:hover .la-solar-panel__ray-c, .la-solar-panel.la-on .la-solar-panel__ray-c { animation: la-solar-panel-ray-c 1.2s both; }
.la-solar-panel:hover .la-solar-panel__fx-a, .la-solar-panel.la-on .la-solar-panel__fx-a { animation: la-solar-panel-prop-a 1.2s both; }
.la-solar-panel:hover .la-solar-panel__fx-b, .la-solar-panel.la-on .la-solar-panel__fx-b { animation: la-solar-panel-prop-b 1.2s both; }
.la-solar-panel:hover .la-solar-panel__fx-c, .la-solar-panel.la-on .la-solar-panel__fx-c { animation: la-solar-panel-prop-c 1.2s both; }
.la-solar-panel:hover .la-solar-panel__fx-d, .la-solar-panel.la-on .la-solar-panel__fx-d { animation: la-solar-panel-prop-d 1.2s both; }
.la-solar-panel:hover .la-solar-panel__fx-bolt, .la-solar-panel.la-on .la-solar-panel__fx-bolt { animation: la-solar-panel-prop-bolt 1.2s both; }
@keyframes la-solar-panel-prop-sun {
  0% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  71.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.17% { opacity: 1; transform: scale(.6); animation-timing-function: steps(1, end); }
  84.25%, 100% { opacity: 0; transform: scale(.6); }
}
@keyframes la-solar-panel-arc {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.5% { opacity: 0; animation-timing-function: steps(1, end); }
  84.25% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-solar-panel-ray-a {
  0% { d: path("M11 2h2"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.83% { d: path("M10.6 2.6h3"); animation-timing-function: linear; }
  71.67% { d: path("M10.6 2.6h3"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67%, 100% { d: path("M11 2h2"); }
}
@keyframes la-solar-panel-ray-b {
  0% { d: path("M3 10v2"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.83% { d: path("M3.4 10.2v2.4"); animation-timing-function: linear; }
  71.67% { d: path("M3.4 10.2v2.4"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67%, 100% { d: path("M3 10v2"); }
}
@keyframes la-solar-panel-ray-c {
  0% { d: path("m8.66 7.66 1.41 1.41"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.83% { d: path("m9 8 2.9 2.9"); animation-timing-function: linear; }
  71.67% { d: path("m9 8 2.9 2.9"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67%, 100% { d: path("m8.66 7.66 1.41 1.41"); }
}
@keyframes la-solar-panel-prop-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.67% { opacity: 1; animation-timing-function: steps(1, end); }
  90% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-solar-panel-prop-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.92% { opacity: 1; animation-timing-function: steps(1, end); }
  85.83% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-solar-panel-prop-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  24.17% { opacity: 1; animation-timing-function: steps(1, end); }
  81.67% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-solar-panel-prop-d {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30.42% { opacity: 1; animation-timing-function: steps(1, end); }
  77.5% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-solar-panel-prop-bolt {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  37.5% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { opacity: 1; transform: scale(1.12); animation-timing-function: linear; }
  50% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  53.33% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  58.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  73.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-solar-panel .la-solar-panel__fx-sun, .la-solar-panel .la-solar-panel__arc, .la-solar-panel .la-solar-panel__ray-a, .la-solar-panel .la-solar-panel__ray-b, .la-solar-panel .la-solar-panel__ray-c, .la-solar-panel .la-solar-panel__fx-a, .la-solar-panel .la-solar-panel__fx-b, .la-solar-panel .la-solar-panel__fx-c, .la-solar-panel .la-solar-panel__fx-d, .la-solar-panel .la-solar-panel__fx-bolt { animation: none !important; } }
`

export function SolarPanelIcon({ size = 24, animate, className, ...props }: SolarPanelIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gridId = `la-solar-panel-grid-${uid}`
  const panelId = `la-solar-panel-panel-${uid}`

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
      className={`la-solar-panel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={panelId}>
          <path d="M6.245 15.04A2 2 0 0 1 8 14h12a1 1 0 0 1 .864 1.505l-3.11 5.457A2 2 0 0 1 16 22H4a1 1 0 0 1-.863-1.506z" />
        </clipPath>
        <mask id={gridId} maskUnits="userSpaceOnUse" stroke="none" x="-12" y="-12" width="48" height="48" >
          <rect x="-12" y="-12" width="48" height="48" fill="white" stroke="none" />
          <g clipPath={`url(#${panelId})`} fill="black">
            <path className="la-solar-panel__fx-a" d="M0 12h15.42L12 18H0z" />
            <path className="la-solar-panel__fx-b" d="M15.42 12H26v6H12z" />
            <path className="la-solar-panel__fx-c" d="M0 18h12L8.58 24H0z" />
            <path className="la-solar-panel__fx-d" d="M12 18h14v6H8.58z" />
          </g>
        </mask>
      </defs>
      <path className="la-solar-panel__ray-a" d="M11 2h2" />
      <path className="la-solar-panel__ray-b" d="M3 10v2" />
      <path className="la-solar-panel__ray-c" d="m8.66 7.66 1.41 1.41" />
      <path className="la-solar-panel__arc" d="M7 2a4 4 0 0 1-4 4" />
      <circle className="la-solar-panel__fx-sun" fill="currentColor" stroke="none" cx="4.4" cy="4.4" r="3.4" />
      <g mask={`url(#${gridId})`}>
        <path d="m14.28 14-4.56 8" />
        <path d="m21 22-1.558-4H4.558" />
      </g>
      <g clipPath={`url(#${panelId})`} fill="currentColor" stroke="none">
        <path className="la-solar-panel__fx-a" d="M0 12h14.5l-3 5.2H0z" />
        <path className="la-solar-panel__fx-b" d="M16.4 12H26v5.2H13.4z" />
        <path className="la-solar-panel__fx-c" d="M0 18.8h10.6l-3 5.2H0z" />
        <path className="la-solar-panel__fx-d" d="M12.5 18.8H26V24H9.5z" />
      </g>
      <path d="M6.245 15.04A2 2 0 0 1 8 14h12a1 1 0 0 1 .864 1.505l-3.11 5.457A2 2 0 0 1 16 22H4a1 1 0 0 1-.863-1.506z" />
      <path className="la-solar-panel__fx-bolt" fill="currentColor" strokeWidth={1} d="M19.3 1.6 14.6 7.3h3l-1.1 4 5-6h-3z" />
    </svg>
  )
}

export default SolarPanelIcon
