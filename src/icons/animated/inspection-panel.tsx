import { type SVGProps, useId } from 'react'

export interface InspectionPanelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What makes it tick? The four screws are spun out one after another, the cover drops, and behind it the works are
// turning, a big cog driving a small one; then the cover goes back up and the screws are pushed home.
const css = `
.la-inspection-panel .la-inspection-panel__fx-cover, .la-inspection-panel .la-inspection-panel__fx-works, .la-inspection-panel .la-inspection-panel__fx-screw-1, .la-inspection-panel .la-inspection-panel__fx-screw-2, .la-inspection-panel .la-inspection-panel__fx-screw-3, .la-inspection-panel .la-inspection-panel__fx-screw-4 { opacity: 0; }
.la-inspection-panel .la-inspection-panel__screw-1, .la-inspection-panel .la-inspection-panel__fx-screw-1 { transform-box: view-box; transform-origin: 7px 7px; }
.la-inspection-panel .la-inspection-panel__screw-2, .la-inspection-panel .la-inspection-panel__fx-screw-2 { transform-box: view-box; transform-origin: 17px 7px; }
.la-inspection-panel .la-inspection-panel__screw-3, .la-inspection-panel .la-inspection-panel__fx-screw-3 { transform-box: view-box; transform-origin: 17px 17px; }
.la-inspection-panel .la-inspection-panel__screw-4, .la-inspection-panel .la-inspection-panel__fx-screw-4 { transform-box: view-box; transform-origin: 7px 17px; }
.la-inspection-panel .la-inspection-panel__fx-works-big { transform-box: view-box; transform-origin: 9.4px 14.6px; }
.la-inspection-panel .la-inspection-panel__fx-works-small { transform-box: view-box; transform-origin: 14.6px 9.4px; }
.la-inspection-panel:hover .la-inspection-panel__fx-cover, .la-inspection-panel.la-on .la-inspection-panel__fx-cover { animation: la-inspection-panel-cover 1.3s both; }
.la-inspection-panel:hover .la-inspection-panel__fx-cover-edge, .la-inspection-panel.la-on .la-inspection-panel__fx-cover-edge { animation: la-inspection-panel-door 1.3s both; }
.la-inspection-panel:hover .la-inspection-panel__fx-works, .la-inspection-panel.la-on .la-inspection-panel__fx-works { animation: la-inspection-panel-works 1.3s steps(1, end) both; }
.la-inspection-panel:hover .la-inspection-panel__fx-works-big, .la-inspection-panel.la-on .la-inspection-panel__fx-works-big { animation: la-inspection-panel-big 1.3s both; }
.la-inspection-panel:hover .la-inspection-panel__fx-works-small, .la-inspection-panel.la-on .la-inspection-panel__fx-works-small { animation: la-inspection-panel-small 1.3s both; }
.la-inspection-panel:hover .la-inspection-panel__screw-1, .la-inspection-panel.la-on .la-inspection-panel__screw-1 { animation: la-inspection-panel-dot1 1.3s both; }
.la-inspection-panel:hover .la-inspection-panel__fx-screw-1, .la-inspection-panel.la-on .la-inspection-panel__fx-screw-1 { animation: la-inspection-panel-out1 1.3s both; }
.la-inspection-panel:hover .la-inspection-panel__screw-2, .la-inspection-panel.la-on .la-inspection-panel__screw-2 { animation: la-inspection-panel-dot2 1.3s both; }
.la-inspection-panel:hover .la-inspection-panel__fx-screw-2, .la-inspection-panel.la-on .la-inspection-panel__fx-screw-2 { animation: la-inspection-panel-out2 1.3s both; }
.la-inspection-panel:hover .la-inspection-panel__screw-3, .la-inspection-panel.la-on .la-inspection-panel__screw-3 { animation: la-inspection-panel-dot3 1.3s both; }
.la-inspection-panel:hover .la-inspection-panel__fx-screw-3, .la-inspection-panel.la-on .la-inspection-panel__fx-screw-3 { animation: la-inspection-panel-out3 1.3s both; }
.la-inspection-panel:hover .la-inspection-panel__screw-4, .la-inspection-panel.la-on .la-inspection-panel__screw-4 { animation: la-inspection-panel-dot4 1.3s both; }
.la-inspection-panel:hover .la-inspection-panel__fx-screw-4, .la-inspection-panel.la-on .la-inspection-panel__fx-screw-4 { animation: la-inspection-panel-out4 1.3s both; }
@keyframes la-inspection-panel-cover {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  26.15% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.15% { opacity: 1; transform: translateY(18px); animation-timing-function: steps(1, end); }
  36.23% { opacity: 0; transform: translateY(18px); animation-timing-function: steps(1, end); }
  69.23% { opacity: 1; transform: translateY(18px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.69% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  77.77% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-inspection-panel-door {
  0% { transform: none; animation-timing-function: linear; }
  26.15% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.15% { transform: translateY(18px); animation-timing-function: linear; }
  69.23% { transform: translateY(18px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.69% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-inspection-panel-works {
  0% { opacity: 0; }
  26.15% { opacity: 1; }
  77.69% { opacity: 0; }
}
@keyframes la-inspection-panel-big {
  0% { transform: none; animation-timing-function: linear; }
  26.15% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.69% { transform: rotate(180deg); animation-timing-function: linear; }
  100% { transform: rotate(180deg); }
}
@keyframes la-inspection-panel-small {
  0% { transform: none; animation-timing-function: linear; }
  26.15% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.69% { transform: rotate(-240deg); animation-timing-function: linear; }
  100% { transform: rotate(-240deg); }
}
@keyframes la-inspection-panel-dot1 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  3.08% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  77.69% { opacity: 1; transform: scale(1.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.15% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-inspection-panel-out1 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  3.08% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.08% { opacity: 1; transform: rotate(-200deg) scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.69% { opacity: 1; transform: rotate(-290deg) scale(.4); animation-timing-function: steps(1, end); }
  17.77% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-inspection-panel-dot2 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  7.69% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  80.77% { opacity: 1; transform: scale(1.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.23% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-inspection-panel-out2 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  7.69% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.69% { opacity: 1; transform: rotate(-200deg) scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.31% { opacity: 1; transform: rotate(-290deg) scale(.4); animation-timing-function: steps(1, end); }
  22.38% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-inspection-panel-dot3 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  12.31% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  83.85% { opacity: 1; transform: scale(1.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92.31% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-inspection-panel-out3 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  12.31% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.31% { opacity: 1; transform: rotate(-200deg) scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26.92% { opacity: 1; transform: rotate(-290deg) scale(.4); animation-timing-function: steps(1, end); }
  27% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-inspection-panel-dot4 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  16.92% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  86.92% { opacity: 1; transform: scale(1.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.38% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-inspection-panel-out4 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  16.92% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.92% { opacity: 1; transform: rotate(-200deg) scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31.54% { opacity: 1; transform: rotate(-290deg) scale(.4); animation-timing-function: steps(1, end); }
  31.62% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.4); }
}
@media (prefers-reduced-motion: reduce) { .la-inspection-panel .la-inspection-panel__fx-cover, .la-inspection-panel .la-inspection-panel__fx-cover-edge, .la-inspection-panel .la-inspection-panel__fx-works, .la-inspection-panel .la-inspection-panel__fx-works-big, .la-inspection-panel .la-inspection-panel__fx-works-small, .la-inspection-panel .la-inspection-panel__screw-1, .la-inspection-panel .la-inspection-panel__fx-screw-1, .la-inspection-panel .la-inspection-panel__screw-2, .la-inspection-panel .la-inspection-panel__fx-screw-2, .la-inspection-panel .la-inspection-panel__screw-3, .la-inspection-panel .la-inspection-panel__fx-screw-3, .la-inspection-panel .la-inspection-panel__screw-4, .la-inspection-panel .la-inspection-panel__fx-screw-4 { animation: none !important; } }
`

export function InspectionPanelIcon({ size = 24, animate, className, ...props }: InspectionPanelIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const holeId = `la-inspection-panel-hole-${uid}`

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
      className={`la-inspection-panel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={holeId}>
          <rect className="la-inspection-panel__fx-cover-edge" x="4" y="-15" width="16" height="17.2" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${holeId})`}>
        <g className="la-inspection-panel__fx-works">
          <path className="la-inspection-panel__fx-works-big" fill="currentColor" stroke="none" fillRule="evenodd" d="M11.23 11.62L12.4 10.67L13.33 11.6L12.38 12.77L12.8 13.78L14.31 13.94L14.31 15.26L12.8 15.42L12.38 16.43L13.33 17.6L12.4 18.53L11.23 17.58L10.22 18L10.06 19.51L8.74 19.51L8.58 18L7.57 17.58L6.4 18.53L5.47 17.6L6.42 16.43L6 15.42L4.49 15.26L4.49 13.94L6 13.78L6.42 12.77L5.47 11.6L6.4 10.67L7.57 11.62L8.58 11.2L8.74 9.69L10.06 9.69L10.22 11.2zM8 14.6a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0z" />
          <path className="la-inspection-panel__fx-works-small" fill="currentColor" stroke="none" fillRule="evenodd" d="M12.54 10.74L11.07 11.06L10.71 9.73L12.15 9.27L12.41 8.29L11.39 7.18L12.37 6.2L13.48 7.22L14.47 6.96L14.92 5.52L16.26 5.87L15.93 7.35L16.65 8.07L18.13 7.74L18.48 9.08L17.04 9.53L16.78 10.52L17.8 11.63L16.82 12.61L15.71 11.59L14.73 11.85L14.27 13.29L12.94 12.93L13.26 11.46zM13.55 9.402765158278875a1.05 1.05 0 1 0 2.1 0a1.05 1.05 0 1 0 -2.1 0z" />
        </g>
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-inspection-panel__fx-cover" d="M4.4 3h15.2" />
      <path className="la-inspection-panel__screw-1" d="M7 7h.01" />
      <path className="la-inspection-panel__screw-2" d="M17 7h.01" />
      <path className="la-inspection-panel__screw-3" d="M17 17h.01" />
      <path className="la-inspection-panel__screw-4" d="M7 17h.01" />
      <path className="la-inspection-panel__fx-screw-1" fill="currentColor" stroke="none" fillRule="evenodd" d="M4.9 7a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0zM4.8 6.6h4.4v.8h-4.4z" />
      <path className="la-inspection-panel__fx-screw-2" fill="currentColor" stroke="none" fillRule="evenodd" d="M14.9 7a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0zM14.8 6.6h4.4v.8h-4.4z" />
      <path className="la-inspection-panel__fx-screw-3" fill="currentColor" stroke="none" fillRule="evenodd" d="M14.9 17a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0zM14.8 16.6h4.4v.8h-4.4z" />
      <path className="la-inspection-panel__fx-screw-4" fill="currentColor" stroke="none" fillRule="evenodd" d="M4.9 17a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0zM4.8 16.6h4.4v.8h-4.4z" />
    </svg>
  )
}

export default InspectionPanelIcon
