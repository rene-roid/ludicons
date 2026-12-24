import { type SVGProps, useId } from 'react'

export interface CloudMoonRainIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The moon behind the cloud goes through its phases: the shadow slides off it up to the right and it is a full moon,
// with the rain coming down in its light; then the shadow slides back over it and it is a crescent again. The shadow
// is a real disc: the rim shows only outside it, its own edge only inside the moon, and the two rounded horns ride
// along where they meet.
const css = `
.la-cloud-moon-rain .la-cloud-moon-rain__fx-rim, .la-cloud-moon-rain .la-cloud-moon-rain__fx-edge, .la-cloud-moon-rain .la-cloud-moon-rain__fx-horn-a, .la-cloud-moon-rain .la-cloud-moon-rain__fx-horn-b, .la-cloud-moon-rain .la-cloud-moon-rain__fx-col-l, .la-cloud-moon-rain .la-cloud-moon-rain__fx-col-r { opacity: 0; }
.la-cloud-moon-rain .la-cloud-moon-rain__night { transform-box: view-box; transform-origin: 19.333px 5.667px; }
.la-cloud-moon-rain .la-cloud-moon-rain__disc { transform-box: view-box; transform-origin: 16px 9px; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__crescent, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__crescent { animation: la-cloud-moon-rain-crescent 1.1s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__fx-rim, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__fx-rim, .la-cloud-moon-rain:hover .la-cloud-moon-rain__fx-edge, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__fx-edge { animation: la-cloud-moon-rain-rim 1.1s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__night, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__night { animation: la-cloud-moon-rain-night 1.1s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__edge, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__edge { animation: la-cloud-moon-rain-edge 1.1s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__disc, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__disc { animation: la-cloud-moon-rain-disc 1.1s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__fx-horn-a, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__fx-horn-a { animation: la-cloud-moon-rain-horn-a 1.1s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__fx-horn-b, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__fx-horn-b { animation: la-cloud-moon-rain-horn-b 1.1s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__drops, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__drops { animation: la-cloud-moon-rain-drops 1.1s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__fx-col-l, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__fx-col-l { animation: la-cloud-moon-rain-col-l 1.1s both; }
.la-cloud-moon-rain:hover .la-cloud-moon-rain__fx-col-r, .la-cloud-moon-rain.la-on .la-cloud-moon-rain__fx-col-r { animation: la-cloud-moon-rain-col-r 1.1s both; }
@keyframes la-cloud-moon-rain-crescent {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.09% { opacity: 0; animation-timing-function: steps(1, end); }
  90.91%, 100% { opacity: 1; }
}
@keyframes la-cloud-moon-rain-rim {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; animation-timing-function: steps(1, end); }
  90.91%, 100% { opacity: 0; }
}
@keyframes la-cloud-moon-rain-night {
  0% { transform: none; animation-timing-function: linear; }
  3.84% { transform: translate(0.11px, -0.11px) scale(0.986); animation-timing-function: linear; }
  7.68% { transform: translate(0.49px, -0.49px) scale(0.939); animation-timing-function: linear; }
  11.52% { transform: translate(1.15px, -1.15px) scale(0.855); animation-timing-function: linear; }
  15.35% { transform: translate(2.08px, -2.08px) scale(.749); animation-timing-function: linear; }
  19.19% { transform: translate(3.12px, -3.12px) scale(.749); animation-timing-function: linear; }
  23.03% { transform: translate(4.05px, -4.05px) scale(.749); animation-timing-function: linear; }
  26.87% { transform: translate(4.71px, -4.71px) scale(.749); animation-timing-function: linear; }
  30.71% { transform: translate(5.09px, -5.09px) scale(.749); animation-timing-function: linear; }
  34.55% { transform: translate(5.2px, -5.2px) scale(.749); animation-timing-function: linear; }
  52.73% { transform: translate(5.2px, -5.2px) scale(.749); animation-timing-function: linear; }
  56.57% { transform: translate(5.09px, -5.09px) scale(.749); animation-timing-function: linear; }
  60.4% { transform: translate(4.71px, -4.71px) scale(.749); animation-timing-function: linear; }
  64.24% { transform: translate(4.05px, -4.05px) scale(.749); animation-timing-function: linear; }
  68.08% { transform: translate(3.12px, -3.12px) scale(.749); animation-timing-function: linear; }
  71.92% { transform: translate(2.08px, -2.08px) scale(.749); animation-timing-function: linear; }
  75.76% { transform: translate(1.15px, -1.15px) scale(0.855); animation-timing-function: linear; }
  79.6% { transform: translate(0.49px, -0.49px) scale(0.939); animation-timing-function: linear; }
  83.43% { transform: translate(0.11px, -0.11px) scale(0.986); animation-timing-function: linear; }
  87.27%, 100% { transform: none; }
}
@keyframes la-cloud-moon-rain-edge {
  0% { transform: none; animation-timing-function: linear; }
  3.84% { transform: translate(0.11px, -0.11px); animation-timing-function: linear; }
  7.68% { transform: translate(0.49px, -0.49px); animation-timing-function: linear; }
  11.52% { transform: translate(1.15px, -1.15px); animation-timing-function: linear; }
  15.35% { transform: translate(2.08px, -2.08px); animation-timing-function: linear; }
  19.19% { transform: translate(3.12px, -3.12px); animation-timing-function: linear; }
  23.03% { transform: translate(4.05px, -4.05px); animation-timing-function: linear; }
  26.87% { transform: translate(4.71px, -4.71px); animation-timing-function: linear; }
  30.71% { transform: translate(5.09px, -5.09px); animation-timing-function: linear; }
  34.55% { transform: translate(5.2px, -5.2px); animation-timing-function: linear; }
  52.73% { transform: translate(5.2px, -5.2px); animation-timing-function: linear; }
  56.57% { transform: translate(5.09px, -5.09px); animation-timing-function: linear; }
  60.4% { transform: translate(4.71px, -4.71px); animation-timing-function: linear; }
  64.24% { transform: translate(4.05px, -4.05px); animation-timing-function: linear; }
  68.08% { transform: translate(3.12px, -3.12px); animation-timing-function: linear; }
  71.92% { transform: translate(2.08px, -2.08px); animation-timing-function: linear; }
  75.76% { transform: translate(1.15px, -1.15px); animation-timing-function: linear; }
  79.6% { transform: translate(0.49px, -0.49px); animation-timing-function: linear; }
  83.43% { transform: translate(0.11px, -0.11px); animation-timing-function: linear; }
  87.27%, 100% { transform: none; }
}
@keyframes la-cloud-moon-rain-disc {
  0% { transform: none; animation-timing-function: linear; }
  3.84% { transform: scale(1.017); animation-timing-function: linear; }
  7.68% { transform: scale(1.071); animation-timing-function: linear; }
  11.52% { transform: scale(1.169); animation-timing-function: linear; }
  15.35% { transform: scale(1.293); animation-timing-function: linear; }
  19.19% { transform: scale(1.293); animation-timing-function: linear; }
  23.03% { transform: scale(1.293); animation-timing-function: linear; }
  26.87% { transform: scale(1.293); animation-timing-function: linear; }
  30.71% { transform: scale(1.293); animation-timing-function: linear; }
  34.55% { transform: scale(1.293); animation-timing-function: linear; }
  52.73% { transform: scale(1.293); animation-timing-function: linear; }
  56.57% { transform: scale(1.293); animation-timing-function: linear; }
  60.4% { transform: scale(1.293); animation-timing-function: linear; }
  64.24% { transform: scale(1.293); animation-timing-function: linear; }
  68.08% { transform: scale(1.293); animation-timing-function: linear; }
  71.92% { transform: scale(1.293); animation-timing-function: linear; }
  75.76% { transform: scale(1.169); animation-timing-function: linear; }
  79.6% { transform: scale(1.071); animation-timing-function: linear; }
  83.43% { transform: scale(1.017); animation-timing-function: linear; }
  87.27%, 100% { transform: none; }
}
@keyframes la-cloud-moon-rain-horn-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; transform: none; animation-timing-function: linear; }
  3.84% { opacity: 1; transform: translate(0.06px, -0.13px); animation-timing-function: linear; }
  7.68% { opacity: 1; transform: translate(0.24px, -0.56px); animation-timing-function: linear; }
  11.52% { opacity: 1; transform: translate(0.47px, -1.3px); animation-timing-function: linear; }
  15.35% { opacity: 1; transform: translate(0.6px, -2.35px); animation-timing-function: linear; }
  19.19% { opacity: 1; transform: translate(0.18px, -3.51px); animation-timing-function: steps(1, end); }
  23.03% { opacity: 0; transform: translate(0.18px, -3.51px); animation-timing-function: steps(1, end); }
  68.08% { opacity: 1; transform: translate(0.18px, -3.51px); animation-timing-function: linear; }
  71.92% { opacity: 1; transform: translate(0.6px, -2.35px); animation-timing-function: linear; }
  75.76% { opacity: 1; transform: translate(0.47px, -1.3px); animation-timing-function: linear; }
  79.6% { opacity: 1; transform: translate(0.24px, -0.56px); animation-timing-function: linear; }
  83.43% { opacity: 1; transform: translate(0.06px, -0.13px); animation-timing-function: linear; }
  87.27% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.91%, 100% { opacity: 0; transform: none; }
}
@keyframes la-cloud-moon-rain-horn-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; transform: none; animation-timing-function: linear; }
  3.84% { opacity: 1; transform: translate(0.13px, -0.06px); animation-timing-function: linear; }
  7.68% { opacity: 1; transform: translate(0.56px, -0.24px); animation-timing-function: linear; }
  11.52% { opacity: 1; transform: translate(1.3px, -0.47px); animation-timing-function: linear; }
  15.35% { opacity: 1; transform: translate(2.35px, -0.6px); animation-timing-function: linear; }
  19.19% { opacity: 1; transform: translate(3.51px, -0.18px); animation-timing-function: steps(1, end); }
  23.03% { opacity: 0; transform: translate(3.51px, -0.18px); animation-timing-function: steps(1, end); }
  68.08% { opacity: 1; transform: translate(3.51px, -0.18px); animation-timing-function: linear; }
  71.92% { opacity: 1; transform: translate(2.35px, -0.6px); animation-timing-function: linear; }
  75.76% { opacity: 1; transform: translate(1.3px, -0.47px); animation-timing-function: linear; }
  79.6% { opacity: 1; transform: translate(0.56px, -0.24px); animation-timing-function: linear; }
  83.43% { opacity: 1; transform: translate(0.13px, -0.06px); animation-timing-function: linear; }
  87.27% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.91%, 100% { opacity: 0; transform: none; }
}
@keyframes la-cloud-moon-rain-drops {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  18.18% { opacity: 0; animation-timing-function: steps(1, end); }
  78.36%, 100% { opacity: 1; }
}
@keyframes la-cloud-moon-rain-col-l {
  0% { opacity: 0; stroke-dasharray: 2 7; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  18.18% { opacity: 1; stroke-dasharray: 2 7; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  78.18% { opacity: 1; stroke-dasharray: 2 7; stroke-dashoffset: -7.9; animation-timing-function: steps(1, end); }
  78.36%, 100% { opacity: 0; stroke-dasharray: 2 7; stroke-dashoffset: -7.9; }
}
@keyframes la-cloud-moon-rain-col-r {
  0% { opacity: 0; stroke-dasharray: 2 7; stroke-dashoffset: 0.1; animation-timing-function: steps(1, end); }
  18.18% { opacity: 1; stroke-dasharray: 2 7; stroke-dashoffset: 0.1; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  78.18% { opacity: 1; stroke-dasharray: 2 7; stroke-dashoffset: -8.9; animation-timing-function: steps(1, end); }
  78.36%, 100% { opacity: 0; stroke-dasharray: 2 7; stroke-dashoffset: -8.9; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-moon-rain .la-cloud-moon-rain__crescent, .la-cloud-moon-rain .la-cloud-moon-rain__fx-rim, .la-cloud-moon-rain .la-cloud-moon-rain__fx-edge, .la-cloud-moon-rain .la-cloud-moon-rain__night, .la-cloud-moon-rain .la-cloud-moon-rain__edge, .la-cloud-moon-rain .la-cloud-moon-rain__disc, .la-cloud-moon-rain .la-cloud-moon-rain__fx-horn-a, .la-cloud-moon-rain .la-cloud-moon-rain__fx-horn-b, .la-cloud-moon-rain .la-cloud-moon-rain__drops, .la-cloud-moon-rain .la-cloud-moon-rain__fx-col-l, .la-cloud-moon-rain .la-cloud-moon-rain__fx-col-r { animation: none !important; } }
`

export function CloudMoonRainIcon({ size = 24, animate, className, ...props }: CloudMoonRainIconProps) {
  const id = `la-cloud-moon-rain-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-cloud-moon-rain${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-lit`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-cloud-moon-rain__night" cx="19.333" cy="5.667" r="5.34" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-disc`}>
          <circle className="la-cloud-moon-rain__disc" cx="16" cy="9" r="4.64" />
        </clipPath>
        <clipPath id={`${id}-air`}>
          <path d="M5.4 15h3.2V23.02h-3.2z" />
          <path d="M9.4 18h3.2V23.02h-3.2z" />
        </clipPath>
      </defs>
      <path className="la-cloud-moon-rain__crescent" d="M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36" />
      <g mask={`url(#${id}-lit)`}>
        <path className="la-cloud-moon-rain__fx-rim" d="M18.376 14.512A6 6 0 1 0 10.02 8.523" />
      </g>
      <g clipPath={`url(#${id}-disc)`}>
        <g className="la-cloud-moon-rain__edge">
          <circle className="la-cloud-moon-rain__fx-edge" cx="19.333" cy="5.667" r="4" />
        </g>
      </g>
      <path className="la-cloud-moon-rain__fx-horn-a" d="M21.837 10.385c.148-.625-.659-.97-1.248-.714" />
      <path className="la-cloud-moon-rain__fx-horn-b" d="M15.33 4.411c.255-.589-.09-1.395-.716-1.248" />
      <path d="M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24" />
      <g className="la-cloud-moon-rain__drops">
        <path d="M11 20v2" />
        <path d="M7 19v2" />
      </g>
      <g clipPath={`url(#${id}-air)`}>
        <path className="la-cloud-moon-rain__fx-col-l" d="M7 2.1V28" />
        <path className="la-cloud-moon-rain__fx-col-r" d="M11 2.1V28" />
      </g>
    </svg>
  )
}

export default CloudMoonRainIcon
