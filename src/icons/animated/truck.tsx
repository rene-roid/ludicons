import { useId, type SVGProps } from 'react'

export interface TruckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Packed like Tetris: three blocks drop into the box one after another, each turned to fit the last, until the load is a
// perfect solid square; the full load flashes, like a cleared line, and is gone.
const css = `
.la-truck__fx-load, .la-truck__fx-a, .la-truck__fx-b, .la-truck__fx-c { opacity: 0; }
.la-truck:hover .la-truck__fx-a, .la-truck.la-on .la-truck__fx-a { animation: la-truck-a 1.2s both; }
@keyframes la-truck-a {
0%, 3.9% { opacity: 0; transform: translateY(-12px); }
4% { opacity: 1; transform: translateY(-12px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
15%, 100% { opacity: 1; transform: none; }
}
.la-truck:hover .la-truck__fx-b, .la-truck.la-on .la-truck__fx-b { animation: la-truck-b 1.2s both; }
@keyframes la-truck-b {
0%, 19.9% { opacity: 0; transform: translateY(-10px); }
20% { opacity: 1; transform: translateY(-10px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
31%, 100% { opacity: 1; transform: none; }
}
.la-truck:hover .la-truck__fx-c, .la-truck.la-on .la-truck__fx-c { animation: la-truck-c 1.2s both; }
@keyframes la-truck-c {
0%, 35.9% { opacity: 0; transform: translateY(-7px); }
36% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
47%, 100% { opacity: 1; transform: none; }
}
.la-truck:hover .la-truck__fx-load, .la-truck.la-on .la-truck__fx-load { animation: la-truck-load 1.2s steps(1, end) both; }
@keyframes la-truck-load {
0% { opacity: 1; }
63% { opacity: 0; }
68% { opacity: 1; }
75% { opacity: 0; }
80% { opacity: 1; }
88%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-truck .la-truck__fx-a, .la-truck .la-truck__fx-b, .la-truck .la-truck__fx-c, .la-truck .la-truck__fx-load { animation: none !important; } }
`

export function TruckIcon({ size = 24, animate, className, ...props }: TruckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const boxId = `la-truck-box-${uid}`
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
      className={`la-truck${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={boxId}>
          <path d="M2 4h12v14H2z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${boxId})`}>
        <g className="la-truck__fx-load">
          <path className="la-truck__fx-a" d="M3.68 11.58L9.28 11.58L9.28 8.78L12.32 8.78L12.32 14.62L3.68 14.62z" fill="currentColor" stroke="none" />
          <path className="la-truck__fx-b" d="M3.68 5.98L6.72 5.98L6.72 8.78L9.52 8.78L9.52 11.82L3.68 11.82z" fill="currentColor" stroke="none" />
          <path className="la-truck__fx-c" d="M6.48 5.98L12.32 5.98L12.32 9.02L6.48 9.02z" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </svg>
  )
}

export default TruckIcon
