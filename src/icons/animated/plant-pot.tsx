import { type SVGProps, useId } from 'react'

export interface PlantPotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Watering day: there is only a little shoot in the pot, a watering can turns up, tips over and pours, and as the
// soil fills dark with water the plant shoots up to its full height.
const css = `
.la-plant-pot .la-plant-pot__plant { transform-box: view-box; transform-origin: 13px 17px; }
.la-plant-pot .la-plant-pot__fx-can { opacity: 0; transform-box: view-box; transform-origin: 17px 6px; }
.la-plant-pot .la-plant-pot__fx-drop-1 { opacity: 0; }
.la-plant-pot .la-plant-pot__fx-drop-2 { opacity: 0; }
.la-plant-pot .la-plant-pot__fx-drop-3 { opacity: 0; }
.la-plant-pot .la-plant-pot__fx-soil { opacity: 0; }
.la-plant-pot:hover .la-plant-pot__plant, .la-plant-pot.la-on .la-plant-pot__plant { animation: la-plant-pot-plant 1.3s both; }
.la-plant-pot:hover .la-plant-pot__fx-can, .la-plant-pot.la-on .la-plant-pot__fx-can { animation: la-plant-pot-fx-can 1.3s both; }
.la-plant-pot:hover .la-plant-pot__fx-drop-1, .la-plant-pot.la-on .la-plant-pot__fx-drop-1 { animation: la-plant-pot-fx-drop-1 1.3s both; }
.la-plant-pot:hover .la-plant-pot__fx-drop-2, .la-plant-pot.la-on .la-plant-pot__fx-drop-2 { animation: la-plant-pot-fx-drop-2 1.3s both; }
.la-plant-pot:hover .la-plant-pot__fx-drop-3, .la-plant-pot.la-on .la-plant-pot__fx-drop-3 { animation: la-plant-pot-fx-drop-3 1.3s both; }
.la-plant-pot:hover .la-plant-pot__fx-soil, .la-plant-pot.la-on .la-plant-pot__fx-soil { animation: la-plant-pot-fx-soil 1.3s both; }
@keyframes la-plant-pot-plant {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.08% { transform: scale(.36); animation-timing-function: steps(1, end); }
  49.23% { transform: scale(.36); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.23% { transform: none; }
  100% { transform: none; }
}
@keyframes la-plant-pot-fx-can {
  0% { opacity: 0; transform: translate(2px, 0px) scale(.3); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translate(2px, 0px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.23% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.92% { opacity: 1; transform: rotate(-38deg); animation-timing-function: steps(1, end); }
  43.08% { opacity: 1; transform: rotate(-38deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.69% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.08% { opacity: 1; transform: translate(2px, -1px) scale(.2); animation-timing-function: steps(1, end); }
  53.15% { opacity: 0; transform: translate(2px, 0px) scale(.3); }
  100% { opacity: 0; transform: translate(2px, 0px) scale(.3); }
}
@keyframes la-plant-pot-fx-drop-1 {
  0% { opacity: 0; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  25.38% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, 1, .8); }
  36.92% { opacity: 1; transform: translate(0px, 5.6px); animation-timing-function: steps(1, end); }
  37% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-plant-pot-fx-drop-2 {
  0% { opacity: 0; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  30.77% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, 1, .8); }
  42.31% { opacity: 1; transform: translate(0px, 5.6px); animation-timing-function: steps(1, end); }
  42.38% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-plant-pot-fx-drop-3 {
  0% { opacity: 0; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  36.15% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, 1, .8); }
  47.69% { opacity: 1; transform: translate(0px, 5.6px); animation-timing-function: steps(1, end); }
  47.77% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-plant-pot-fx-soil {
  0% { opacity: 0; transform: translate(0px, 5px); animation-timing-function: steps(1, end); }
  36.15% { opacity: 1; transform: translate(0px, 5px); animation-timing-function: ease-out; }
  58.46% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  76.92% { opacity: 1; transform: none; animation-timing-function: ease-in; }
  93.85% { opacity: 1; transform: translate(0px, 5px); animation-timing-function: steps(1, end); }
  93.92% { opacity: 0; transform: translate(0px, 5px); }
  100% { opacity: 0; transform: translate(0px, 5px); }
}
@media (prefers-reduced-motion: reduce) { .la-plant-pot .la-plant-pot__plant, .la-plant-pot .la-plant-pot__fx-can, .la-plant-pot .la-plant-pot__fx-drop-1, .la-plant-pot .la-plant-pot__fx-drop-2, .la-plant-pot .la-plant-pot__fx-drop-3, .la-plant-pot .la-plant-pot__fx-soil { animation: none !important; } }
`

export function PlantPotIcon({ size = 24, animate, className, ...props }: PlantPotIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')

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
      className={`la-plant-pot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-plant-pot-pot-${uid}`}>
          <path d="M6 17h12l-1.085 3.580A2 2 0 0 1 15 22H9.002a2 2 0 0 1-1.913-1.418z" />
        </clipPath>
      </defs>
      <path className="la-plant-pot__plant" d="M14 8.536V6a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V4a4 4 0 0 1-4 4 4 4 0 0 0-4 4 5 5 0 0 1-8-4 5 5 0 0 1 8 4c0 2 1 3 1 5" />
      <path d="m18 17-1.085 3.58A2 2 0 0 1 15 22H9.002a2 2 0 0 1-1.913-1.418L6 17" />
      <path d="M5 17h14" />
      <g clipPath={`url(#la-plant-pot-pot-${uid})`}>
        <path className="la-plant-pot__fx-soil" fill="currentColor" stroke="none" d="M5 17h14v6H5z" />
      </g>
      <g className="la-plant-pot__fx-can">
        <path className="la-plant-pot__fx-can-tank" fill="currentColor" stroke="none" d="M14 4.2h6.2v5.3a1.5 1.5 0 0 1-1.5 1.5h-3.2a1.5 1.5 0 0 1-1.5-1.5z" />
        <path className="la-plant-pot__fx-can-spout" strokeWidth={1.8} d="M15 9.3 10.5 4.2M9 5.6 11.9 2.9M20.2 5.2c3 .2 3 4.2 0 4.4" />
      </g>
      <path className="la-plant-pot__fx-drop-1" d="M8.4 9.6v1.5" />
      <path className="la-plant-pot__fx-drop-2" d="M8.4 9.6v1.5" />
      <path className="la-plant-pot__fx-drop-3" d="M8.4 9.6v1.5" />
    </svg>
  )
}

export default PlantPotIcon
