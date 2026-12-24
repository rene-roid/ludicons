import { useId, type SVGProps } from 'react'

export interface EggOffPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No eggs: the slash pulls back and the cuts in the shell heal; the egg cracks open and the chick pops up to look, sees the
// slash coming and ducks, and it slices down across the shut egg.
const css = `
.la-egg-off-playful .la-egg-off-playful__fx-whole { opacity: 0; }
.la-egg-off-playful .la-egg-off-playful__fx-crack { opacity: 0; }
.la-egg-off-playful .la-egg-off-playful__fx-open, .la-egg-off-playful .la-egg-off-playful__fx-wall, .la-egg-off-playful .la-egg-off-playful__fx-heal { opacity: 0; }
.la-egg-off-playful .la-egg-off-playful__hat { transform-box: view-box; transform-origin: 12px 6px; }
.la-egg-off-playful:hover .la-egg-off-playful__sign, .la-egg-off-playful.la-on .la-egg-off-playful__sign { animation: la-egg-off-playful-sign 1.1s both; }
.la-egg-off-playful:hover .la-egg-off-playful__cut, .la-egg-off-playful.la-on .la-egg-off-playful__cut { animation: la-egg-off-playful-cut 1.1s both; }
.la-egg-off-playful:hover .la-egg-off-playful__slash, .la-egg-off-playful.la-on .la-egg-off-playful__slash { animation: la-egg-off-playful-slash 1.1s both; }
.la-egg-off-playful:hover .la-egg-off-playful__fx-whole, .la-egg-off-playful.la-on .la-egg-off-playful__fx-whole { animation: la-egg-off-playful-fx-whole 1.1s both; }
.la-egg-off-playful:hover .la-egg-off-playful__fx-crack, .la-egg-off-playful.la-on .la-egg-off-playful__fx-crack { animation: la-egg-off-playful-fx-crack 1.1s both; }
.la-egg-off-playful:hover .la-egg-off-playful__fx-open, .la-egg-off-playful.la-on .la-egg-off-playful__fx-open { animation: la-egg-off-playful-fx-open 1.1s both; }
.la-egg-off-playful:hover .la-egg-off-playful__chick, .la-egg-off-playful.la-on .la-egg-off-playful__chick { animation: la-egg-off-playful-chick 1.1s both; }
.la-egg-off-playful:hover .la-egg-off-playful__hat, .la-egg-off-playful.la-on .la-egg-off-playful__hat { animation: la-egg-off-playful-hat 1.1s both; }
.la-egg-off-playful:hover .la-egg-off-playful__fx-heal, .la-egg-off-playful.la-on .la-egg-off-playful__fx-heal { animation: la-egg-off-playful-fx-heal 1.1s both; }
.la-egg-off-playful:hover .la-egg-off-playful__fx-wall, .la-egg-off-playful.la-on .la-egg-off-playful__fx-wall { animation: la-egg-off-playful-fx-wall 1.1s both; }
@keyframes la-egg-off-playful-fx-wall {
  0% { opacity: 0; stroke-dashoffset: .62; animation-timing-function: steps(1, end); }
  53% { opacity: 1; stroke-dashoffset: .62; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  65% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 0; stroke-dashoffset: 0; }
}
@keyframes la-egg-off-playful-fx-heal {
  0% { opacity: 0; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  66% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  77% { opacity: 1; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  77.1%, 100% { opacity: 0; stroke-dashoffset: -.97; }
}
@keyframes la-egg-off-playful-sign {
  0%, 79% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83% { transform: translate(0.7px, 0.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-egg-off-playful-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8% { opacity: 0; animation-timing-function: steps(1, end); }
  79% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-egg-off-playful-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  69% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-egg-off-playful-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8% { opacity: 1; animation-timing-function: steps(1, end); }
  27% { opacity: 0; animation-timing-function: steps(1, end); }
  66% { opacity: 1; animation-timing-function: steps(1, end); }
  79% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-egg-off-playful-fx-crack {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  27% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-egg-off-playful-fx-open {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27% { opacity: 1; animation-timing-function: steps(1, end); }
  66% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-egg-off-playful-chick {
  0%, 28% { transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39%, 53% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  65%, 66% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  66.1%, 100% { transform: none; }
}
@keyframes la-egg-off-playful-hat {
  0%, 28% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39%, 53% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  63%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-egg-off-playful .la-egg-off-playful__fx-wall, .la-egg-off-playful .la-egg-off-playful__fx-heal, .la-egg-off-playful .la-egg-off-playful__sign, .la-egg-off-playful .la-egg-off-playful__cut, .la-egg-off-playful .la-egg-off-playful__slash, .la-egg-off-playful .la-egg-off-playful__fx-whole, .la-egg-off-playful .la-egg-off-playful__fx-crack, .la-egg-off-playful .la-egg-off-playful__fx-open, .la-egg-off-playful .la-egg-off-playful__chick, .la-egg-off-playful .la-egg-off-playful__hat { animation: none !important; } }
`

export function EggOffPlayfulIcon({ size = 24, animate, className, ...props }: EggOffPlayfulIconProps) {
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
      className={`la-egg-off-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-egg-off-playful-shell-${id}`}><path d="M0 24V13.6L4.01 13.6L6.67 14.8L9.34 12.4L12 14.8L14.66 12.4L17.33 14.8L19.99 13.6L24 13.6V24z" /></clipPath>
        <clipPath id={`la-egg-off-playful-cap-${id}`}><path d="M0 0V5.6L6.6 5.6L9.3 4.6L12 6.6L14.7 4.6L17.4 5.6L24 5.6V0z" /></clipPath>
        <clipPath id={`la-egg-off-playful-gap-${id}`}><path d="M0 5.6L6.6 5.6L9.3 4.6L12 6.6L14.7 4.6L17.4 5.6L24 5.6V13.6L19.99 13.6L17.33 14.8L14.66 12.4L12 14.8L9.34 12.4L6.67 14.8L4.01 13.6L0 13.6z" /></clipPath>
      </defs>
      <g className="la-egg-off-playful__sign">
        <path className="la-egg-off-playful__slash" pathLength={1} d="m2 2 20 20" />
        <g className="la-egg-off-playful__cut">
          <path d="M20 14.347V14c0-6-4-12-8-12-1.078 0-2.157.436-3.157 1.19" />
          <path d="M6.206 6.21C4.871 8.4 4 11.2 4 14a8 8 0 0 0 14.568 4.568" />
        </g>
        <path className="la-egg-off-playful__fx-whole" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" />
        {/* the hatched egg: the bottom shell, the top of the shell worn as a hat, and the chick between them */}
        <path className="la-egg-off-playful__fx-crack" pathLength={1} d="M4.01 13.6L6.67 14.8L9.34 12.4L12 14.8L14.66 12.4L17.33 14.8L19.99 13.6" />
        <path className="la-egg-off-playful__fx-wall" pathLength={1} strokeDasharray="1.05 1.05" d="M12 22a8 8 0 0 1-8-8c0-6 4-12 8-12" />
        <path className="la-egg-off-playful__fx-wall" pathLength={1} strokeDasharray="1.05 1.05" d="M12 22a8 8 0 0 0 8-8c0-6-4-12-8-12" />
        <path className="la-egg-off-playful__fx-heal" pathLength={1} strokeDasharray="1.05 1.05" d="M6.6 5.6L9.3 4.6L12 6.6L14.7 4.6L17.4 5.6" />
        <path className="la-egg-off-playful__fx-heal" pathLength={1} strokeDasharray="1.05 1.05" d="M4.01 13.6L6.67 14.8L9.34 12.4L12 14.8L14.66 12.4L17.33 14.8L19.99 13.6" />
        <g className="la-egg-off-playful__fx-open">
          <g clipPath={`url(#la-egg-off-playful-gap-${id})`}>
            <g className="la-egg-off-playful__chick">
              <path className="la-egg-off-playful__fx-open-head" d="M7 5C6.4 7.5 6.3 10 6.3 22M17 5c.6 2.5.7 5 .7 17" />
              <g>
                <circle className="la-egg-off-playful__fx-open-eye-l" cx="9.7" cy="9.8" r="1.25" fill="currentColor" stroke="none" />
                <circle className="la-egg-off-playful__fx-open-eye-r" cx="14.3" cy="9.8" r="1.25" fill="currentColor" stroke="none" />
              </g>
              <path className="la-egg-off-playful__fx-open-beak" d="M11.2 11.6h1.6l-.8 1z" fill="currentColor" strokeWidth={1} />
            </g>
          </g>
          <g clipPath={`url(#la-egg-off-playful-shell-${id})`}><path className="la-egg-off-playful__fx-open-shell" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" /></g>
          <path className="la-egg-off-playful__fx-open-edge" d="M4.01 13.6L6.67 14.8L9.34 12.4L12 14.8L14.66 12.4L17.33 14.8L19.99 13.6" />
          <g className="la-egg-off-playful__hat">
            <g clipPath={`url(#la-egg-off-playful-cap-${id})`}><path className="la-egg-off-playful__fx-open-cap" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" /></g>
            <path className="la-egg-off-playful__fx-open-brim" d="M6.6 5.6L9.3 4.6L12 6.6L14.7 4.6L17.4 5.6" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default EggOffPlayfulIcon
