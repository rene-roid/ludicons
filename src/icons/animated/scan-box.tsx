import { type SVGProps, useId } from 'react'

export interface ScanBoxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Where is the barcode? The brackets spread and the box is turned round in front of them, a real turn, one side after the other, until the black label with
// the white bars faces the front; a laser line runs down it and up again, the brackets snap in, got it, and the box is turned on round to where it was.
// The box is projected for real: its corners go round on a circle seen from above, and only the edges in front are drawn.
const css = `
.la-scan-box .la-scan-box__fx-box, .la-scan-box .la-scan-box__fx-box-w, .la-scan-box .la-scan-box__fx-label, .la-scan-box .la-scan-box__fx-bars, .la-scan-box .la-scan-box__fx-laser { opacity: 0; }
.la-scan-box .la-scan-box__frame { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-box:hover .la-scan-box__box, .la-scan-box.la-on .la-scan-box__box { animation: la-scan-box-box 1.5s both; }
.la-scan-box:hover .la-scan-box__fx-box, .la-scan-box.la-on .la-scan-box__fx-box { animation: la-scan-box-fx-box 1.5s both; }
.la-scan-box:hover .la-scan-box__fx-box-w, .la-scan-box.la-on .la-scan-box__fx-box-w { animation: la-scan-box-box-w 1.5s both; }
.la-scan-box:hover .la-scan-box__fx-label, .la-scan-box.la-on .la-scan-box__fx-label { animation: la-scan-box-label 1.5s both; }
.la-scan-box:hover .la-scan-box__fx-bars, .la-scan-box.la-on .la-scan-box__fx-bars { animation: la-scan-box-bars 1.5s both; }
.la-scan-box:hover .la-scan-box__fx-laser, .la-scan-box.la-on .la-scan-box__fx-laser { animation: la-scan-box-laser 1.5s both; }
.la-scan-box:hover .la-scan-box__frame, .la-scan-box.la-on .la-scan-box__frame { animation: la-scan-box-frame 1.5s both; }
@keyframes la-scan-box-box {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  11% { opacity: 0; animation-timing-function: steps(1, end); }
  93.67%, 100% { opacity: 1; }
}
@keyframes la-scan-box-fx-box {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11% { opacity: 1; animation-timing-function: steps(1, end); }
  93.67%, 100% { opacity: 0; }
}
@keyframes la-scan-box-box-w {
  0%, 11.33% { opacity: 1; d: path('M12 12L16.9 9.2L12 6.5L7 9.2zM7 9.2L7 14.8L12 17.5L16.9 14.8L16.9 9.2M12 12L12 17.5'); animation-timing-function: linear; }
  16.13% { opacity: 1; d: path('M13.3 11.9L16.8 8.5L10.7 6.6L7.2 10zM7.2 10L7.2 15.5L13.3 17.4L16.8 14L16.8 8.5M13.3 11.9L13.3 17.4'); animation-timing-function: linear; }
  17.67% { opacity: 1; d: path('M14.5 11.6L16.3 7.9L9.5 6.9L7.7 10.6zM7.7 10.6L7.7 16.1L14.5 17.1L16.3 13.4L16.3 7.9M14.5 11.6L14.5 17.1'); animation-timing-function: linear; }
  18.8% { opacity: 1; d: path('M15.5 11.2L15.5 7.3L8.5 7.3L8.5 11.2zM8.5 11.2L8.5 16.7L15.5 16.7L15.5 12.8L15.5 7.3M15.5 11.2L15.5 16.7'); animation-timing-function: linear; }
  18.87% { opacity: 1; d: path('M15.5 11.2L15.5 7.3L8.5 7.3L8.5 11.2zM8.5 7.3L8.5 12.8L8.5 16.7L15.5 16.7L15.5 11.2M8.5 11.2L8.5 16.7'); animation-timing-function: linear; }
  19.87% { opacity: 1; d: path('M16.3 10.6L14.5 6.9L7.7 7.9L9.5 11.6zM7.7 7.9L7.7 13.4L9.5 17.1L16.3 16.1L16.3 10.6M9.5 11.6L9.5 17.1'); animation-timing-function: linear; }
  21.07% { opacity: 1; d: path('M16.8 10L13.3 6.6L7.2 8.5L10.7 11.9zM7.2 8.5L7.2 14L10.7 17.4L16.8 15.5L16.8 10M10.7 11.9L10.7 17.4'); animation-timing-function: linear; }
  22.47% { opacity: 1; d: path('M16.9 9.2L12 6.5L7 9.2L12 12zM7 9.2L7 14.8L12 17.5L16.9 14.8L16.9 9.2M12 12L12 17.5'); animation-timing-function: linear; }
  24.4% { opacity: 1; d: path('M16.8 8.5L10.7 6.6L7.2 10L13.3 11.9zM7.2 10L7.2 15.5L13.3 17.4L16.8 14L16.8 8.5M13.3 11.9L13.3 17.4'); animation-timing-function: linear; }
  27.4% { opacity: 1; d: path('M16.3 7.9L9.5 6.9L7.7 10.6L14.5 11.6zM7.7 10.6L7.7 16.1L14.5 17.1L16.3 13.4L16.3 7.9M14.5 11.6L14.5 17.1'); animation-timing-function: linear; }
  37.33% { opacity: 1; d: path('M15.5 7.3L8.5 7.3L8.5 11.2L15.5 11.2zM8.5 11.2L8.5 16.7L15.5 16.7L15.5 12.8L15.5 7.3M15.5 11.2L15.5 16.7'); animation-timing-function: steps(1, end); }
  37.4%, 67.33% { opacity: 1; d: path('M15.5 7.3L8.5 7.3L8.5 11.2L15.5 11.2zM8.5 7.3L8.5 12.8L8.5 16.7L15.5 16.7L15.5 11.2M8.5 11.2L8.5 16.7'); animation-timing-function: linear; }
  71.27% { opacity: 1; d: path('M14.5 6.9L7.7 7.9L9.5 11.6L16.3 10.6zM7.7 7.9L7.7 13.4L9.5 17.1L16.3 16.1L16.3 10.6M9.5 11.6L9.5 17.1'); animation-timing-function: linear; }
  72.53% { opacity: 1; d: path('M13.3 6.6L7.2 8.5L10.7 11.9L16.8 10zM7.2 8.5L7.2 14L10.7 17.4L16.8 15.5L16.8 10M10.7 11.9L10.7 17.4'); animation-timing-function: linear; }
  73.4% { opacity: 1; d: path('M12 6.5L7 9.2L12 12L16.9 9.2zM7 9.2L7 14.8L12 17.5L16.9 14.8L16.9 9.2M12 12L12 17.5'); animation-timing-function: linear; }
  74.13% { opacity: 1; d: path('M10.7 6.6L7.2 10L13.3 11.9L16.8 8.5zM7.2 10L7.2 15.5L13.3 17.4L16.8 14L16.8 8.5M13.3 11.9L13.3 17.4'); animation-timing-function: linear; }
  74.8% { opacity: 1; d: path('M9.5 6.9L7.7 10.6L14.5 11.6L16.3 7.9zM7.7 10.6L7.7 16.1L14.5 17.1L16.3 13.4L16.3 7.9M14.5 11.6L14.5 17.1'); animation-timing-function: linear; }
  75.47% { opacity: 1; d: path('M8.5 7.3L8.5 11.2L15.5 11.2L15.5 7.3zM8.5 11.2L8.5 16.7L15.5 16.7L15.5 12.8L15.5 7.3M15.5 11.2L15.5 16.7'); animation-timing-function: linear; }
  75.53% { opacity: 1; d: path('M8.5 7.3L8.5 11.2L15.5 11.2L15.5 7.3zM8.5 7.3L8.5 12.8L8.5 16.7L15.5 16.7L15.5 11.2M8.5 11.2L8.5 16.7'); animation-timing-function: linear; }
  76.07% { opacity: 1; d: path('M7.7 7.9L9.5 11.6L16.3 10.6L14.5 6.9zM7.7 7.9L7.7 13.4L9.5 17.1L16.3 16.1L16.3 10.6M9.5 11.6L9.5 17.1'); animation-timing-function: linear; }
  76.8% { opacity: 1; d: path('M7.2 8.5L10.7 11.9L16.8 10L13.3 6.6zM7.2 8.5L7.2 14L10.7 17.4L16.8 15.5L16.8 10M10.7 11.9L10.7 17.4'); animation-timing-function: linear; }
  77.53% { opacity: 1; d: path('M7 9.2L12 12L16.9 9.2L12 6.5zM7 9.2L7 14.8L12 17.5L16.9 14.8L16.9 9.2M12 12L12 17.5'); animation-timing-function: linear; }
  78.47% { opacity: 1; d: path('M7.2 10L13.3 11.9L16.8 8.5L10.7 6.6zM7.2 10L7.2 15.5L13.3 17.4L16.8 14L16.8 8.5M13.3 11.9L13.3 17.4'); animation-timing-function: linear; }
  79.53% { opacity: 1; d: path('M7.7 10.6L14.5 11.6L16.3 7.9L9.5 6.9zM7.7 10.6L7.7 16.1L14.5 17.1L16.3 13.4L16.3 7.9M14.5 11.6L14.5 17.1'); animation-timing-function: linear; }
  80.87% { opacity: 1; d: path('M8.5 11.2L15.5 11.2L15.5 7.3L8.5 7.3zM8.5 11.2L8.5 16.7L15.5 16.7L15.5 12.8L15.5 7.3M15.5 11.2L15.5 16.7'); animation-timing-function: linear; }
  80.93% { opacity: 1; d: path('M8.5 11.2L15.5 11.2L15.5 7.3L8.5 7.3zM8.5 7.3L8.5 12.8L8.5 16.7L15.5 16.7L15.5 11.2M8.5 11.2L8.5 16.7'); animation-timing-function: linear; }
  82.67% { opacity: 1; d: path('M9.5 11.6L16.3 10.6L14.5 6.9L7.7 7.9zM7.7 7.9L7.7 13.4L9.5 17.1L16.3 16.1L16.3 10.6M9.5 11.6L9.5 17.1'); animation-timing-function: linear; }
  85.27% { opacity: 1; d: path('M10.7 11.9L16.8 10L13.3 6.6L7.2 8.5zM7.2 8.5L7.2 14L10.7 17.4L16.8 15.5L16.8 10M10.7 11.9L10.7 17.4'); animation-timing-function: linear; }
  93.33%, 100% { opacity: 1; d: path('M12 12L16.9 9.2L12 6.5L7 9.2zM7 9.2L7 14.8L12 17.5L16.9 14.8L16.9 9.2M12 12L12 17.5'); }
}
@keyframes la-scan-box-label {
  0% { opacity: 0; d: path('M8.5 7.3L8.5 11.2L8.5 16.7L8.5 12.8z'); animation-timing-function: steps(1, end); }
  18.8% { opacity: 1; d: path('M8.5 7.3L8.5 11.2L8.5 16.7L8.5 12.8z'); animation-timing-function: linear; }
  19.87% { opacity: 1; d: path('M7.7 7.9L9.5 11.6L9.5 17.1L7.7 13.4z'); animation-timing-function: linear; }
  21.07% { opacity: 1; d: path('M7.2 8.5L10.7 11.9L10.7 17.4L7.2 14z'); animation-timing-function: linear; }
  22.47% { opacity: 1; d: path('M7 9.2L12 12L12 17.5L7 14.8z'); animation-timing-function: linear; }
  24.4% { opacity: 1; d: path('M7.2 10L13.3 11.9L13.3 17.4L7.2 15.5z'); animation-timing-function: linear; }
  27.4% { opacity: 1; d: path('M7.7 10.6L14.5 11.6L14.5 17.1L7.7 16.1z'); animation-timing-function: linear; }
  37.33%, 67.33% { opacity: 1; d: path('M8.5 11.2L15.5 11.2L15.5 16.7L8.5 16.7z'); animation-timing-function: linear; }
  71.27% { opacity: 1; d: path('M9.5 11.6L16.3 10.6L16.3 16.1L9.5 17.1z'); animation-timing-function: linear; }
  72.53% { opacity: 1; d: path('M10.7 11.9L16.8 10L16.8 15.5L10.7 17.4z'); animation-timing-function: linear; }
  73.4% { opacity: 1; d: path('M12 12L16.9 9.2L16.9 14.8L12 17.5z'); animation-timing-function: linear; }
  74.13% { opacity: 1; d: path('M13.3 11.9L16.8 8.5L16.8 14L13.3 17.4z'); animation-timing-function: linear; }
  74.8% { opacity: 1; d: path('M14.5 11.6L16.3 7.9L16.3 13.4L14.5 17.1z'); animation-timing-function: linear; }
  75.47% { opacity: 1; d: path('M15.5 11.2L15.5 7.3L15.5 12.8L15.5 16.7z'); animation-timing-function: steps(1, end); }
  75.53%, 100% { opacity: 0; d: path('M15.5 11.2L15.5 7.3L15.5 12.8L15.5 16.7z'); }
}
@keyframes la-scan-box-bars {
  0% { opacity: 0; d: path('M8.5 9.1L8.5 9.5L8.5 12.8L8.5 12.4zM8.5 10L8.5 10.7L8.5 14L8.5 13.3zM8.5 11.2L8.5 11.6L8.5 14.9L8.5 14.5z'); animation-timing-function: steps(1, end); }
  18.8% { opacity: 1; d: path('M8.5 9.1L8.5 9.5L8.5 12.8L8.5 12.4zM8.5 10L8.5 10.7L8.5 14L8.5 13.3zM8.5 11.2L8.5 11.6L8.5 14.9L8.5 14.5z'); animation-timing-function: linear; }
  19.87% { opacity: 1; d: path('M8 9.6L8.2 10.1L8.2 13.4L8 12.9zM8.4 10.5L8.8 11.2L8.8 14.5L8.4 13.8zM9 11.6L9.2 12.1L9.2 15.4L9 14.9z'); animation-timing-function: linear; }
  21.07% { opacity: 1; d: path('M7.8 10.2L8.2 10.6L8.2 13.9L7.8 13.5zM8.6 11L9.3 11.6L9.3 14.9L8.6 14.3zM9.7 12L10.1 12.4L10.1 15.7L9.7 15.3z'); animation-timing-function: linear; }
  22.47% { opacity: 1; d: path('M7.9 10.8L8.5 11.1L8.5 14.4L7.9 14.1zM9 11.4L10 12L10 15.3L9 14.7zM10.6 12.3L11.2 12.6L11.2 15.9L10.6 15.6z'); animation-timing-function: linear; }
  24.4% { opacity: 1; d: path('M8.2 11.4L9 11.6L9 14.9L8.2 14.7zM9.6 11.8L10.9 12.2L10.9 15.5L9.6 15.1zM11.5 12.4L12.3 12.7L12.3 16L11.5 15.7z'); animation-timing-function: linear; }
  27.4% { opacity: 1; d: path('M8.9 11.9L9.7 12L9.7 15.3L8.9 15.2zM10.4 12.1L11.8 12.3L11.8 15.6L10.4 15.4zM12.5 12.4L13.3 12.5L13.3 15.8L12.5 15.7z'); animation-timing-function: linear; }
  37.33%, 67.33% { opacity: 1; d: path('M9.7 12.3L10.5 12.3L10.5 15.6L9.7 15.6zM11.3 12.3L12.7 12.3L12.7 15.6L11.3 15.6zM13.5 12.3L14.3 12.3L14.3 15.6L13.5 15.6z'); animation-timing-function: linear; }
  71.27% { opacity: 1; d: path('M10.7 12.5L11.5 12.4L11.5 15.7L10.7 15.8zM12.2 12.3L13.6 12.1L13.6 15.4L12.2 15.6zM14.3 12L15.1 11.9L15.1 15.2L14.3 15.3z'); animation-timing-function: linear; }
  72.53% { opacity: 1; d: path('M11.7 12.7L12.5 12.4L12.5 15.7L11.7 16zM13.1 12.2L14.4 11.8L14.4 15.1L13.1 15.5zM15 11.6L15.8 11.4L15.8 14.7L15 14.9z'); animation-timing-function: linear; }
  73.4% { opacity: 1; d: path('M12.8 12.6L13.4 12.3L13.4 15.6L12.8 15.9zM14 12L15 11.4L15 14.7L14 15.3zM15.5 11.1L16.1 10.8L16.1 14.1L15.5 14.4z'); animation-timing-function: linear; }
  74.13% { opacity: 1; d: path('M13.9 12.4L14.3 12L14.3 15.3L13.9 15.7zM14.7 11.6L15.4 11L15.4 14.3L14.7 14.9zM15.8 10.6L16.2 10.2L16.2 13.5L15.8 13.9z'); animation-timing-function: linear; }
  74.8% { opacity: 1; d: path('M14.8 12.1L15 11.6L15 14.9L14.8 15.4zM15.2 11.2L15.6 10.5L15.6 13.8L15.2 14.5zM15.8 10.1L16 9.6L16 12.9L15.8 13.4z'); animation-timing-function: linear; }
  75.47% { opacity: 1; d: path('M15.5 11.6L15.5 11.2L15.5 14.5L15.5 14.9zM15.5 10.7L15.5 10L15.5 13.3L15.5 14zM15.5 9.5L15.5 9.1L15.5 12.4L15.5 12.8z'); animation-timing-function: steps(1, end); }
  75.53%, 100% { opacity: 0; d: path('M15.5 11.6L15.5 11.2L15.5 14.5L15.5 14.9zM15.5 10.7L15.5 10L15.5 13.3L15.5 14zM15.5 9.5L15.5 9.1L15.5 12.4L15.5 12.8z'); }
}
@keyframes la-scan-box-laser {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  41.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.67% { opacity: 1; transform: translateY(6.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  60.07%, 100% { opacity: 0; transform: none; }
}
@keyframes la-scan-box-frame {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.33%, 60% { transform: scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64% { transform: scale(.94); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-box .la-scan-box__box, .la-scan-box .la-scan-box__fx-box, .la-scan-box .la-scan-box__fx-box-w, .la-scan-box .la-scan-box__fx-label, .la-scan-box .la-scan-box__fx-bars, .la-scan-box .la-scan-box__fx-laser, .la-scan-box .la-scan-box__frame { animation: none !important; } }
`

export function ScanBoxIcon({ size = 24, animate, className, ...props }: ScanBoxIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const barsId = `la-scan-box-bars-${uid}`
  const lineId = `la-scan-box-line-${uid}`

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
      className={`la-scan-box${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={barsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-scan-box__fx-bars" fill="black" stroke="none" d="M8.5 9.1L8.5 9.5L8.5 12.8L8.5 12.4zM8.5 10L8.5 10.7L8.5 14L8.5 13.3zM8.5 11.2L8.5 11.6L8.5 14.9L8.5 14.5z" />
        </mask>
        <mask id={lineId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-scan-box__fx-laser" stroke="black" strokeWidth={3.4} d="M5 11.5h14" />
        </mask>
      </defs>
      <g className="la-scan-box__box">
        <path d="M12 12v5.5" />
        <path d="M7.264 9.252 12 12l4.737-2.748" />
        <path d="M7.995 8.514A2 2 0 0 0 7 10.244v3.516a2 2 0 0 0 .996 1.73l3 1.74a2 2 0 0 0 2.008 0l3-1.74A2 2 0 0 0 17 13.76v-3.517a2 2 0 0 0-.995-1.73l-3-1.742a2 2 0 0 0-1.892-.064z" />
      </g>
      <g mask={`url(#${lineId})`}>
        <g mask={`url(#${barsId})`}>
          <path className="la-scan-box__fx-label" fill="currentColor" stroke="none" d="M8.5 7.3L8.5 11.2L8.5 16.7L8.5 12.8z" />
        </g>
        <g className="la-scan-box__fx-box">
          <path className="la-scan-box__fx-box-w" d="M12 12L16.9 9.2L12 6.5L7 9.2zM7 9.2L7 14.8L12 17.5L16.9 14.8L16.9 9.2M12 12L12 17.5" />
        </g>
      </g>
      <path className="la-scan-box__fx-laser" strokeWidth={1.4} d="M6 11.5h12" />
      <g className="la-scan-box__frame">
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      </g>
    </svg>
  )
}

export default ScanBoxIcon
