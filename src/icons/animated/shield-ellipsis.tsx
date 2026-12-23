import { useId, type SVGProps } from 'react'

export interface ShieldEllipsisIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Passcode, please: a solid visor drops over the shield, the three dots of the code are punched through it one after
// another, and it lifts open.
const css = `
.la-shield-ellipsis .la-shield-ellipsis__fx-solid { opacity: 0; }
.la-shield-ellipsis .la-shield-ellipsis__key-a { transform-box: view-box; transform-origin: 8px 12px; transform: scale(0); }
.la-shield-ellipsis .la-shield-ellipsis__key-b { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-shield-ellipsis .la-shield-ellipsis__key-c { transform-box: view-box; transform-origin: 16px 12px; transform: scale(0); }
.la-shield-ellipsis:hover .la-shield-ellipsis__dots, .la-shield-ellipsis.la-on .la-shield-ellipsis__dots { animation: la-shield-ellipsis-dots 1.2s steps(1, end) both; }
.la-shield-ellipsis:hover .la-shield-ellipsis__fx-solid, .la-shield-ellipsis.la-on .la-shield-ellipsis__fx-solid { animation: la-shield-ellipsis-fx-solid 1.2s steps(1, end) both; }
.la-shield-ellipsis:hover .la-shield-ellipsis__visor, .la-shield-ellipsis.la-on .la-shield-ellipsis__visor { animation: la-shield-ellipsis-visor 1.2s both; }
.la-shield-ellipsis:hover .la-shield-ellipsis__key-a, .la-shield-ellipsis.la-on .la-shield-ellipsis__key-a { animation: la-shield-ellipsis-key-a 1.2s both; }
.la-shield-ellipsis:hover .la-shield-ellipsis__key-b, .la-shield-ellipsis.la-on .la-shield-ellipsis__key-b { animation: la-shield-ellipsis-key-b 1.2s both; }
.la-shield-ellipsis:hover .la-shield-ellipsis__key-c, .la-shield-ellipsis.la-on .la-shield-ellipsis__key-c { animation: la-shield-ellipsis-key-c 1.2s both; }
@keyframes la-shield-ellipsis-dots {
  0% { opacity: 1; }
  13% { opacity: 0; }
  79%, 100% { opacity: 1; }
}
@keyframes la-shield-ellipsis-fx-solid {
  0% { opacity: 0; }
  2% { opacity: 1; }
  88%, 100% { opacity: 0; }
}
@keyframes la-shield-ellipsis-visor {
  0%, 2% { transform: translateY(-22px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18%, 68% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  88% { transform: translateY(-22px); animation-timing-function: steps(1, end); }
  88.5%, 100% { transform: none; }
}
@keyframes la-shield-ellipsis-key-a {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  26% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33%, 100% { transform: scale(1); }
}
@keyframes la-shield-ellipsis-key-b {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  37% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 100% { transform: scale(1); }
}
@keyframes la-shield-ellipsis-key-c {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  48% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55%, 100% { transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) { .la-shield-ellipsis .la-shield-ellipsis__dots, .la-shield-ellipsis .la-shield-ellipsis__fx-solid, .la-shield-ellipsis .la-shield-ellipsis__visor, .la-shield-ellipsis .la-shield-ellipsis__key-a, .la-shield-ellipsis .la-shield-ellipsis__key-b, .la-shield-ellipsis .la-shield-ellipsis__key-c { animation: none !important; } }
`

export function ShieldEllipsisIcon({ size = 24, animate, className, ...props }: ShieldEllipsisIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-shield-ellipsis${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-shield-ellipsis-ink-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect className="la-shield-ellipsis__visor" x="2" y="1" width="20" height="22" fill="#fff" stroke="none" />
          <circle className="la-shield-ellipsis__key-a" cx="8" cy="12" r="1.5" fill="#000" stroke="none" />
          <circle className="la-shield-ellipsis__key-b" cx="12" cy="12" r="1.5" fill="#000" stroke="none" />
          <circle className="la-shield-ellipsis__key-c" cx="16" cy="12" r="1.5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <g mask={`url(#la-shield-ellipsis-ink-${id})`}>
        <path className="la-shield-ellipsis__fx-solid" fill="currentColor" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      </g>
      <g className="la-shield-ellipsis__dots">
        <path d="M8 12h.01" />
        <path d="M12 12h.01" />
        <path d="M16 12h.01" />
      </g>
    </svg>
  )
}

export default ShieldEllipsisIcon
