import { type SVGProps, useId } from 'react'

export interface ScanQrCodePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What does it say? The brackets spread, a laser runs down the code, the brackets snap in, the pixels scramble,
// and out comes a space invader; it marches, left, right, wiggling its legs, then the laser runs back up over it and
// leaves only the code.
const css = `
.la-scan-qr-code-playful .la-scan-qr-code-playful__frame { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-qr-code-playful .la-scan-qr-code-playful__fx-laser, .la-scan-qr-code-playful .la-scan-qr-code-playful__fx-pose-a, .la-scan-qr-code-playful .la-scan-qr-code-playful__fx-pose-b, .la-scan-qr-code-playful .la-scan-qr-code-playful__fx-noise-1, .la-scan-qr-code-playful .la-scan-qr-code-playful__fx-noise-2 { opacity: 0; }
.la-scan-qr-code-playful .la-scan-qr-code-playful__fx-laser { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-qr-code-playful:hover .la-scan-qr-code-playful__sweep, .la-scan-qr-code-playful.la-on .la-scan-qr-code-playful__sweep { animation: la-scan-qr-code-playful-sweep 1.48s both; }
.la-scan-qr-code-playful:hover .la-scan-qr-code-playful__frame, .la-scan-qr-code-playful.la-on .la-scan-qr-code-playful__frame { animation: la-scan-qr-code-playful-frame 1.48s both; }
.la-scan-qr-code-playful:hover .la-scan-qr-code-playful__fx-laser, .la-scan-qr-code-playful.la-on .la-scan-qr-code-playful__fx-laser { animation: la-scan-qr-code-playful-show-laser 1.48s both; }
.la-scan-qr-code-playful:hover .la-scan-qr-code-playful__fx-noise-1, .la-scan-qr-code-playful.la-on .la-scan-qr-code-playful__fx-noise-1 { animation: la-scan-qr-code-playful-show-noise-1 1.48s both; }
.la-scan-qr-code-playful:hover .la-scan-qr-code-playful__fx-noise-2, .la-scan-qr-code-playful.la-on .la-scan-qr-code-playful__fx-noise-2 { animation: la-scan-qr-code-playful-show-noise-2 1.48s both; }
.la-scan-qr-code-playful:hover .la-scan-qr-code-playful__fx-pose-a, .la-scan-qr-code-playful.la-on .la-scan-qr-code-playful__fx-pose-a { animation: la-scan-qr-code-playful-show-pose-a 1.48s both; }
.la-scan-qr-code-playful:hover .la-scan-qr-code-playful__fx-pose-b, .la-scan-qr-code-playful.la-on .la-scan-qr-code-playful__fx-pose-b { animation: la-scan-qr-code-playful-show-pose-b 1.48s both; }
.la-scan-qr-code-playful:hover .la-scan-qr-code-playful__march, .la-scan-qr-code-playful.la-on .la-scan-qr-code-playful__march { animation: la-scan-qr-code-playful-march 1.48s both; }
@keyframes la-scan-qr-code-playful-frame {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.135% { transform: scale(1.1); animation-timing-function: linear; }
  30.405% { transform: scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.459% { transform: scale(0.94); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.946%, 100% { transform: none; }
}
@keyframes la-scan-qr-code-playful-show-laser {
  0% { opacity: 0; transform: translateY(-7px) scaleX(0); animation-timing-function: steps(1, end); }
  6% { opacity: 1; transform: translateY(-7px) scaleX(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.162% { opacity: 1; transform: translateY(-7px) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29% { opacity: 1; transform: translateY(7px) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.8% { opacity: 1; transform: translateY(7px) scaleX(0); animation-timing-function: linear; }
  54% { opacity: 1; transform: translateY(7px) scaleX(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62% { opacity: 1; transform: translateY(7px) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86% { opacity: 1; transform: translateY(-7px) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { opacity: 1; transform: translateY(-7px) scaleX(0); }
}
@keyframes la-scan-qr-code-playful-show-noise-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35.811% { opacity: 1; animation-timing-function: steps(1, end); }
  39.527%, 100% { opacity: 0; }
}
@keyframes la-scan-qr-code-playful-show-noise-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  39.527% { opacity: 1; animation-timing-function: steps(1, end); }
  43.243%, 100% { opacity: 0; }
}
@keyframes la-scan-qr-code-playful-show-pose-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43.243% { opacity: 1; animation-timing-function: steps(1, end); }
  49.5% { opacity: 0; animation-timing-function: steps(1, end); }
  56% { opacity: 1; animation-timing-function: steps(1, end); }
  87%, 100% { opacity: 0; }
}
@keyframes la-scan-qr-code-playful-show-pose-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  49.5% { opacity: 1; animation-timing-function: steps(1, end); }
  56%, 100% { opacity: 0; }
}
@keyframes la-scan-qr-code-playful-march {
  0% { transform: none; animation-timing-function: steps(1, end); }
  49.5% { transform: translateX(-1.3px); animation-timing-function: steps(1, end); }
  56%, 100% { transform: none; }
}
@keyframes la-scan-qr-code-playful-sweep {
  0% { transform: none; animation-timing-function: steps(1, end); }
  35.811%, 62% { transform: translateY(14px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-qr-code-playful .la-scan-qr-code-playful__sweep, .la-scan-qr-code-playful .la-scan-qr-code-playful__frame, .la-scan-qr-code-playful .la-scan-qr-code-playful__fx-laser, .la-scan-qr-code-playful .la-scan-qr-code-playful__fx-noise-1, .la-scan-qr-code-playful .la-scan-qr-code-playful__fx-noise-2, .la-scan-qr-code-playful .la-scan-qr-code-playful__fx-pose-a, .la-scan-qr-code-playful .la-scan-qr-code-playful__fx-pose-b, .la-scan-qr-code-playful .la-scan-qr-code-playful__march { animation: none !important; } }
`

export function ScanQrCodePlayfulIcon({ size = 24, animate, className, ...props }: ScanQrCodePlayfulIconProps) {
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
      className={`la-scan-qr-code-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-scan-qr-code-playful-slit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-scan-qr-code-playful__fx-laser" stroke="#000" strokeWidth="3.6" d="M2 12h20" />
        </mask>
        <clipPath id={`la-scan-qr-code-playful-below-${uid}`}>
          <path className="la-scan-qr-code-playful__sweep" d="M0 5h24v24H0z" />
        </clipPath>
        <clipPath id={`la-scan-qr-code-playful-above-${uid}`}>
          <path className="la-scan-qr-code-playful__sweep" d="M0-19h24v24H0z" />
        </clipPath>
      </defs>
      <g className="la-scan-qr-code-playful__frame">
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      </g>
      <g mask={`url(#la-scan-qr-code-playful-slit-${uid})`}>
        <g clipPath={`url(#la-scan-qr-code-playful-below-${uid})`}>
          <path d="M17 12v4a1 1 0 0 1-1 1h-4" />
          <path d="M17 8V7" />
          <path d="M7 17h.01" />
          <rect x="7" y="7" width="5" height="5" rx="1" />
        </g>
        <g clipPath={`url(#la-scan-qr-code-playful-above-${uid})`}>
          <g className="la-scan-qr-code-playful__march" fill="currentColor" stroke="none">
            <path className="la-scan-qr-code-playful__fx-pose-a" d="M10.65 6.6h2.7v1.41h-2.7zM9.3 7.95h5.4v1.41h-5.4zM7.95 9.3h8.1v1.41h-8.1zM6.6 10.65h2.7v1.41h-2.7zM10.65 10.65h2.7v1.41h-2.7zM14.7 10.65h2.7v1.41h-2.7zM6.6 12h10.8v1.41h-10.8zM9.3 13.35h1.35v1.41h-1.35zM13.35 13.35h1.35v1.41h-1.35zM7.95 14.7h1.35v1.41h-1.35zM10.65 14.7h2.7v1.41h-2.7zM14.7 14.7h1.35v1.41h-1.35zM6.6 16.05h1.35v1.35h-1.35zM9.3 16.05h1.35v1.35h-1.35zM13.35 16.05h1.35v1.35h-1.35zM16.05 16.05h1.35v1.35h-1.35z" />
            <path className="la-scan-qr-code-playful__fx-pose-b" d="M10.65 6.6h2.7v1.41h-2.7zM9.3 7.95h5.4v1.41h-5.4zM7.95 9.3h8.1v1.41h-8.1zM6.6 10.65h2.7v1.41h-2.7zM10.65 10.65h2.7v1.41h-2.7zM14.7 10.65h2.7v1.41h-2.7zM6.6 12h10.8v1.41h-10.8zM7.95 13.35h1.35v1.41h-1.35zM10.65 13.35h2.7v1.41h-2.7zM14.7 13.35h1.35v1.41h-1.35zM6.6 14.7h1.35v1.41h-1.35zM16.05 14.7h1.35v1.41h-1.35zM7.95 16.05h1.35v1.35h-1.35zM14.7 16.05h1.35v1.35h-1.35z" />
          </g>
        </g>
      </g>
      <path className="la-scan-qr-code-playful__fx-noise-1" fill="currentColor" stroke="none" d="M6.6 6.6h2.7v1.41h-2.7zM10.65 6.6h1.35v1.41h-1.35zM14.7 6.6h2.7v1.41h-2.7zM6.6 7.95h1.35v1.41h-1.35zM10.65 7.95h2.7v1.41h-2.7zM16.05 7.95h1.35v1.41h-1.35zM7.95 9.3h2.7v1.41h-2.7zM13.35 9.3h1.35v1.41h-1.35zM16.05 9.3h1.35v1.41h-1.35zM6.6 10.65h1.35v1.41h-1.35zM9.3 10.65h1.35v1.41h-1.35zM12 10.65h2.7v1.41h-2.7zM9.3 12h2.7v1.41h-2.7zM13.35 12h1.35v1.41h-1.35zM16.05 12h1.35v1.41h-1.35zM6.6 13.35h2.7v1.41h-2.7zM13.35 13.35h2.7v1.41h-2.7zM7.95 14.7h1.35v1.41h-1.35zM10.65 14.7h1.35v1.41h-1.35zM16.05 14.7h1.35v1.41h-1.35zM6.6 16.05h2.7v1.35h-2.7zM10.65 16.05h2.7v1.35h-2.7zM14.7 16.05h1.35v1.35h-1.35z" />
      <path className="la-scan-qr-code-playful__fx-noise-2" fill="currentColor" stroke="none" d="M7.95 6.6h1.35v1.41h-1.35zM10.65 6.6h2.7v1.41h-2.7zM14.7 6.6h1.35v1.41h-1.35zM6.6 7.95h2.7v1.41h-2.7zM12 7.95h1.35v1.41h-1.35zM14.7 7.95h2.7v1.41h-2.7zM6.6 9.3h1.35v1.41h-1.35zM9.3 9.3h2.7v1.41h-2.7zM16.05 9.3h1.35v1.41h-1.35zM7.95 10.65h1.35v1.41h-1.35zM12 10.65h4.05v1.41h-4.05zM6.6 12h2.7v1.41h-2.7zM10.65 12h1.35v1.41h-1.35zM14.7 12h1.35v1.41h-1.35zM9.3 13.35h1.35v1.41h-1.35zM12 13.35h2.7v1.41h-2.7zM16.05 13.35h1.35v1.41h-1.35zM6.6 14.7h1.35v1.41h-1.35zM9.3 14.7h2.7v1.41h-2.7zM14.7 14.7h1.35v1.41h-1.35zM7.95 16.05h1.35v1.35h-1.35zM12 16.05h1.35v1.35h-1.35zM14.7 16.05h2.7v1.35h-2.7z" />
      <path className="la-scan-qr-code-playful__fx-laser" strokeWidth={1.4} d="M4.8 12h14.4" />
    </svg>
  )
}

export default ScanQrCodePlayfulIcon
