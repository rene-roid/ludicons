import { type SVGProps, useId } from 'react'

export interface SolarPanelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charging: the sun lights up and its rays reach out, and the four cells of the panel fill up one after another; they stay full for a
// beat and run down again. The lines between the cells are cut out of the ink.
const css = `
.la-solar-panel .la-solar-panel__fx-sun, .la-solar-panel .la-solar-panel__fx-a, .la-solar-panel .la-solar-panel__fx-b, .la-solar-panel .la-solar-panel__fx-c, .la-solar-panel .la-solar-panel__fx-d { opacity: 0; }
.la-solar-panel .la-solar-panel__fx-sun { transform-box: view-box; transform-origin: 3px 2px; }
.la-solar-panel:hover .la-solar-panel__ray-a, .la-solar-panel.la-on .la-solar-panel__ray-a { animation: la-solar-panel-ray-a 0.96s both; }
.la-solar-panel:hover .la-solar-panel__ray-b, .la-solar-panel.la-on .la-solar-panel__ray-b { animation: la-solar-panel-ray-b 0.96s both; }
.la-solar-panel:hover .la-solar-panel__ray-c, .la-solar-panel.la-on .la-solar-panel__ray-c { animation: la-solar-panel-ray-c 0.96s both; }
.la-solar-panel:hover .la-solar-panel__fx-sun, .la-solar-panel.la-on .la-solar-panel__fx-sun { animation: la-solar-panel-sun 0.96s both; }
.la-solar-panel:hover .la-solar-panel__fx-a, .la-solar-panel.la-on .la-solar-panel__fx-a { animation: la-solar-panel-a 0.96s both; }
.la-solar-panel:hover .la-solar-panel__fx-b, .la-solar-panel.la-on .la-solar-panel__fx-b { animation: la-solar-panel-b 0.96s both; }
.la-solar-panel:hover .la-solar-panel__fx-c, .la-solar-panel.la-on .la-solar-panel__fx-c { animation: la-solar-panel-c 0.96s both; }
.la-solar-panel:hover .la-solar-panel__fx-d, .la-solar-panel.la-on .la-solar-panel__fx-d { animation: la-solar-panel-d 0.96s both; }
@keyframes la-solar-panel-ray-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.75%, 68.75% { transform: translate(2.2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.58%, 100% { transform: none; }
}
@keyframes la-solar-panel-ray-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.75%, 68.75% { transform: translate(0px, 2.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.58%, 100% { transform: none; }
}
@keyframes la-solar-panel-ray-c {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.75%, 68.75% { transform: translate(1.8px, 1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.58%, 100% { transform: none; }
}
@keyframes la-solar-panel-sun {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  1.04% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.67%, 70.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.46% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  86.98%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-solar-panel-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.63% { opacity: 1; animation-timing-function: steps(1, end); }
  72.92%, 100% { opacity: 0; }
}
@keyframes la-solar-panel-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; animation-timing-function: steps(1, end); }
  78.65%, 100% { opacity: 0; }
}
@keyframes la-solar-panel-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  34.38% { opacity: 1; animation-timing-function: steps(1, end); }
  84.38%, 100% { opacity: 0; }
}
@keyframes la-solar-panel-d {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43.75% { opacity: 1; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-solar-panel .la-solar-panel__ray-a, .la-solar-panel .la-solar-panel__ray-b, .la-solar-panel .la-solar-panel__ray-c, .la-solar-panel .la-solar-panel__fx-sun, .la-solar-panel .la-solar-panel__fx-a, .la-solar-panel .la-solar-panel__fx-b, .la-solar-panel .la-solar-panel__fx-c, .la-solar-panel .la-solar-panel__fx-d { animation: none !important; } }
`

export function SolarPanelIcon({ size = 24, animate, className, ...props }: SolarPanelIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const panelId = `la-solar-panel-panel-${uid}`
  const gridId = `la-solar-panel-grid-${uid}`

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
        <mask id={gridId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g clipPath={`url(#${panelId})`} fill="#000" stroke="none">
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
      <path className="la-solar-panel__fx-sun" fill="currentColor" d="M3 2h4a4 4 0 0 1-4 4z" />
      <path d="M7 2a4 4 0 0 1-4 4" />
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
    </svg>
  )
}

export default SolarPanelIcon
