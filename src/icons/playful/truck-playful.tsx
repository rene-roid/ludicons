import { useId, type SVGProps } from 'react'

export interface TruckPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Packed like Tetris: three blocks drop into the box one after another, each turned to fit the last, until the load is a
// perfect solid square; and like a cleared line the full load closes up from both sides.
const css = `
.la-truck-playful__fx-load, .la-truck-playful__fx-a, .la-truck-playful__fx-b, .la-truck-playful__fx-c { opacity: 0; }
.la-truck-playful .la-truck-playful__fx-load { transform-box: view-box; transform-origin: 8px 10px; }
.la-truck-playful:hover .la-truck-playful__fx-a, .la-truck-playful.la-on .la-truck-playful__fx-a { animation: la-truck-playful-a 1.2s both; }
@keyframes la-truck-playful-a {
0%, 3.9% { opacity: 0; transform: translateY(-12px); }
4% { opacity: 1; transform: translateY(-12px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
15%, 100% { opacity: 1; transform: none; }
}
.la-truck-playful:hover .la-truck-playful__fx-b, .la-truck-playful.la-on .la-truck-playful__fx-b { animation: la-truck-playful-b 1.2s both; }
@keyframes la-truck-playful-b {
0%, 19.9% { opacity: 0; transform: translateY(-10px); }
20% { opacity: 1; transform: translateY(-10px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
31%, 100% { opacity: 1; transform: none; }
}
.la-truck-playful:hover .la-truck-playful__fx-c, .la-truck-playful.la-on .la-truck-playful__fx-c { animation: la-truck-playful-c 1.2s both; }
@keyframes la-truck-playful-c {
0%, 35.9% { opacity: 0; transform: translateY(-7px); }
36% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
47%, 100% { opacity: 1; transform: none; }
}
.la-truck-playful:hover .la-truck-playful__fx-load, .la-truck-playful.la-on .la-truck-playful__fx-load { animation: la-truck-playful-load 1.2s both; }
@keyframes la-truck-playful-load {
0% { opacity: 1; transform: none; animation-timing-function: linear; }
70% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
92% { opacity: 1; transform: scaleX(0); }
100% { opacity: 1; transform: scaleX(0); }
}
@media (prefers-reduced-motion: reduce) { .la-truck-playful .la-truck-playful__fx-a, .la-truck-playful .la-truck-playful__fx-b, .la-truck-playful .la-truck-playful__fx-c, .la-truck-playful .la-truck-playful__fx-load { animation: none !important; } }
`

export function TruckPlayfulIcon({ size = 24, animate, className, ...props }: TruckPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const boxId = `la-truck-playful-box-${uid}`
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
      className={`la-truck-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={boxId}>
          <path d="M2 4h12v14H2z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${boxId})`}>
        <g className="la-truck-playful__fx-load">
          <path className="la-truck-playful__fx-a" d="M3.68 11.58L9.28 11.58L9.28 8.78L12.32 8.78L12.32 14.62L3.68 14.62z" fill="currentColor" stroke="none" />
          <path className="la-truck-playful__fx-b" d="M3.68 5.98L6.72 5.98L6.72 8.78L9.52 8.78L9.52 11.82L3.68 11.82z" fill="currentColor" stroke="none" />
          <path className="la-truck-playful__fx-c" d="M6.48 5.98L12.32 5.98L12.32 9.02L6.48 9.02z" fill="currentColor" stroke="none" />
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

export default TruckPlayfulIcon
