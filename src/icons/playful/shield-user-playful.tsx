import { useId, type SVGProps } from 'react'

export interface ShieldUserPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The user becomes a knight: a steel helmet with a T-shaped visor drops onto their head with a clank, they stand guard,
// then it lifts off again.
const css = `
.la-shield-user-playful .la-shield-user-playful__fx-helm { opacity: 0; }
.la-shield-user-playful:hover .la-shield-user-playful__user, .la-shield-user-playful.la-on .la-shield-user-playful__user { animation: la-shield-user-playful-user 1.15s both; }
.la-shield-user-playful:hover .la-shield-user-playful__fx-helm, .la-shield-user-playful.la-on .la-shield-user-playful__fx-helm { animation: la-shield-user-playful-fx-helm 1.15s both; }
.la-shield-user-playful:hover .la-shield-user-playful__shade, .la-shield-user-playful.la-on .la-shield-user-playful__shade { animation: la-shield-user-playful-shade 1.15s both; }
@keyframes la-shield-user-playful-user {
  0%, 26.9% { transform: none; animation-timing-function: steps(1, end); }
  27% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42%, 100% { transform: none; }
}
@keyframes la-shield-user-playful-fx-helm {
  0% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: translateY(-17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  88% { opacity: 1; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-shield-user-playful-shade {
  0% { transform: none; animation-timing-function: steps(1, end); }
  3% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27%, 68% { transform: translateY(17px); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  88% { transform: none; animation-timing-function: steps(1, end); }
  88.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-user-playful .la-shield-user-playful__user, .la-shield-user-playful .la-shield-user-playful__fx-helm, .la-shield-user-playful .la-shield-user-playful__shade { animation: none !important; } }
`

export function ShieldUserPlayfulIcon({ size = 24, animate, className, ...props }: ShieldUserPlayfulIconProps) {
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
      className={`la-shield-user-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-shield-user-playful-clip-${id}`}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </clipPath>
        <mask id={`la-shield-user-playful-slit-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M9 11.4h6M12 11.4v6" stroke="#000" strokeWidth={1.8} strokeLinecap="butt" />
        </mask>
        <mask id={`la-shield-user-playful-head-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-shield-user-playful__shade">
            <path d="M6.6 11.4a5.4 5.4 0 0 1 10.8 0v3.8c0 1.2-1.6 1.6-3.2 1.8L12 17.8l-2.2-.8c-1.6-.2-3.2-.6-3.2-1.8z" transform="translate(0 -17)" fill="#000" stroke="#000" strokeWidth={1.4} />
          </g>
        </mask>
      </defs>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <g clipPath={`url(#la-shield-user-playful-clip-${id})`}>
        <g className="la-shield-user-playful__user">
          <g mask={`url(#la-shield-user-playful-head-${id})`}>
            <path d="M6.376 18.91a6 6 0 0 1 11.249.003" />
            <circle cx="12" cy="11" r="4" />
          </g>
          <path className="la-shield-user-playful__fx-helm" d="M6.6 11.4a5.4 5.4 0 0 1 10.8 0v3.8c0 1.2-1.6 1.6-3.2 1.8L12 17.8l-2.2-.8c-1.6-.2-3.2-.6-3.2-1.8z" fill="currentColor" stroke="none" mask={`url(#la-shield-user-playful-slit-${id})`} />
        </g>
      </g>
    </svg>
  )
}

export default ShieldUserPlayfulIcon
