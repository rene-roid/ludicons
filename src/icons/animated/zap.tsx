import { useId, type SVGProps } from 'react'

export interface ZapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Zap! The bolt is sucked up into the sky and strikes back down solid, and a comic-book burst flashes round it, twice,
// before it cools from the top down.
const css = `
.la-zap .la-zap__fx-solid, .la-zap .la-zap__fx-burst { opacity: 0; }
.la-zap .la-zap__fx-burst { transform-box: view-box; transform-origin: 12px 12px; }
.la-zap:hover .la-zap__sky, .la-zap.la-on .la-zap__sky { animation: la-zap-sky 1.1s both; }
.la-zap:hover .la-zap__bolt, .la-zap.la-on .la-zap__bolt { animation: la-zap-bolt 1.1s both; }
.la-zap:hover .la-zap__fx-solid, .la-zap.la-on .la-zap__fx-solid { animation: la-zap-solid 1.1s both; }
.la-zap:hover .la-zap__cool, .la-zap.la-on .la-zap__cool { animation: la-zap-cool 1.1s both; }
.la-zap:hover .la-zap__fx-burst, .la-zap.la-on .la-zap__fx-burst { animation: la-zap-burst 1.1s both; }
@keyframes la-zap-sky {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 20% { transform: translateY(-24px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27%, 100% { transform: none; }
}
@keyframes la-zap-bolt {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  27% { opacity: 0; animation-timing-function: steps(1, end); }
  52% { opacity: 1; animation-timing-function: steps(1, end); }
  58% { opacity: 0; animation-timing-function: steps(1, end); }
  74% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-zap-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17% { opacity: 1; animation-timing-function: steps(1, end); }
  27% { opacity: 0; animation-timing-function: steps(1, end); }
  52% { opacity: 1; animation-timing-function: steps(1, end); }
  58% { opacity: 0; animation-timing-function: steps(1, end); }
  74% { opacity: 1; animation-timing-function: steps(1, end); }
  95% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-zap-cool {
  0%, 76% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  95.1%, 100% { transform: none; }
}
@keyframes la-zap-burst {
  0% { opacity: 0; transform: scale(.82); animation-timing-function: steps(1, end); }
  27% { opacity: 1; transform: scale(.82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  52% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  58% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  74%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zap .la-zap__sky, .la-zap .la-zap__bolt, .la-zap .la-zap__fx-solid, .la-zap .la-zap__cool, .la-zap .la-zap__fx-burst { animation: none !important; } }
`

export function ZapIcon({ size = 24, animate, className, ...props }: ZapIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const skyId = `la-zap-sky-${uid}`
  const coolId = `la-zap-cool-${uid}`
  const holeId = `la-zap-hole-${uid}`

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
      className={`la-zap${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={skyId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect className="la-zap__sky" width="24" height="24" fill="white" />
        </mask>
        <mask id={coolId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect className="la-zap__cool" width="24" height="24" fill="white" />
        </mask>
        <mask id={holeId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path transform="translate(3.84 3.84) scale(.68)" fill="black" stroke="black" strokeWidth={1.2} d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
        </mask>
      </defs>
      <g mask={`url(#${skyId})`}>
        <path className="la-zap__bolt" d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
        <g mask={`url(#${coolId})`}>
          <path className="la-zap__fx-solid" fill="currentColor" d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
        </g>
      </g>
      {/* the comic-book burst, with the bolt cut out of it */}
      <path className="la-zap__fx-burst" fill="currentColor" strokeWidth={1} mask={`url(#${holeId})`} d="M12.00 0.50 14.44 4.49 18.05 3.67 18.39 7.36 22.94 8.45 19.90 12.00 21.80 15.18 18.39 16.64 18.76 21.30 14.44 19.51 12.00 22.30 9.56 19.51 5.24 21.30 5.61 16.64 2.20 15.18 4.10 12.00 1.06 8.45 5.61 7.36 5.95 3.67 9.56 4.49z" />
    </svg>
  )
}

export default ZapIcon
