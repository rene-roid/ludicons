import { useId, type SVGProps } from 'react'

export interface EggOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No eggs: the slash pulls back and the cuts in the shell heal; the egg cracks open and the chick pops up to look, sees the
// slash coming and ducks, and it slices down across the shut egg.
const css = `
.la-egg-off .la-egg-off__fx-whole { opacity: 0; }
.la-egg-off .la-egg-off__fx-crack { opacity: 0; }
.la-egg-off .la-egg-off__fx-open { opacity: 0; }
.la-egg-off .la-egg-off__hat { transform-box: view-box; transform-origin: 12px 6px; }
.la-egg-off:hover .la-egg-off__sign, .la-egg-off.la-on .la-egg-off__sign { animation: la-egg-off-sign 1s both; }
.la-egg-off:hover .la-egg-off__cut, .la-egg-off.la-on .la-egg-off__cut { animation: la-egg-off-cut 1s both; }
.la-egg-off:hover .la-egg-off__slash, .la-egg-off.la-on .la-egg-off__slash { animation: la-egg-off-slash 1s both; }
.la-egg-off:hover .la-egg-off__fx-whole, .la-egg-off.la-on .la-egg-off__fx-whole { animation: la-egg-off-fx-whole 1s both; }
.la-egg-off:hover .la-egg-off__fx-crack, .la-egg-off.la-on .la-egg-off__fx-crack { animation: la-egg-off-fx-crack 1s both; }
.la-egg-off:hover .la-egg-off__fx-open, .la-egg-off.la-on .la-egg-off__fx-open { animation: la-egg-off-fx-open 1s both; }
.la-egg-off:hover .la-egg-off__chick, .la-egg-off.la-on .la-egg-off__chick { animation: la-egg-off-chick 1s both; }
.la-egg-off:hover .la-egg-off__hat, .la-egg-off.la-on .la-egg-off__hat { animation: la-egg-off-hat 1s both; }
@keyframes la-egg-off-sign {
  0% { transform: none; }
  64% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { transform: translate(0.7px, 0.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: none; }
  100% { transform: none; }
}
@keyframes la-egg-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8% { opacity: 0; animation-timing-function: steps(1, end); }
  64% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-egg-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-egg-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8% { opacity: 1; animation-timing-function: steps(1, end); }
  27% { opacity: 0; animation-timing-function: steps(1, end); }
  60% { opacity: 1; animation-timing-function: steps(1, end); }
  64% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-egg-off-fx-crack {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  27% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-egg-off-fx-open {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27% { opacity: 1; animation-timing-function: steps(1, end); }
  60% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-egg-off-chick {
  0% { transform: translateY(9px); }
  28% { transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39% { transform: none; }
  53% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  60.1% { transform: none; }
  100% { transform: none; }
}
@keyframes la-egg-off-hat {
  0% { transform: none; }
  28% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39% { transform: rotate(9deg); }
  53% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-egg-off .la-egg-off__sign, .la-egg-off .la-egg-off__cut, .la-egg-off .la-egg-off__slash, .la-egg-off .la-egg-off__fx-whole, .la-egg-off .la-egg-off__fx-crack, .la-egg-off .la-egg-off__fx-open, .la-egg-off .la-egg-off__chick, .la-egg-off .la-egg-off__hat { animation: none !important; } }
`

export function EggOffIcon({ size = 24, animate, className, ...props }: EggOffIconProps) {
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
      className={`la-egg-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-egg-off-shell-${id}`}><path d="M0 24V13.6L4.01 13.6L6.67 14.8L9.34 12.4L12 14.8L14.66 12.4L17.33 14.8L19.99 13.6L24 13.6V24z" /></clipPath>
        <clipPath id={`la-egg-off-cap-${id}`}><path d="M0 0V5.6L6.6 5.6L9.3 4.6L12 6.6L14.7 4.6L17.4 5.6L24 5.6V0z" /></clipPath>
        <clipPath id={`la-egg-off-gap-${id}`}><path d="M0 5.6L6.6 5.6L9.3 4.6L12 6.6L14.7 4.6L17.4 5.6L24 5.6V13.6L19.99 13.6L17.33 14.8L14.66 12.4L12 14.8L9.34 12.4L6.67 14.8L4.01 13.6L0 13.6z" /></clipPath>
      </defs>
      <g className="la-egg-off__sign">
        <path className="la-egg-off__slash" pathLength={1} d="m2 2 20 20" />
        <g className="la-egg-off__cut">
          <path d="M20 14.347V14c0-6-4-12-8-12-1.078 0-2.157.436-3.157 1.19" />
          <path d="M6.206 6.21C4.871 8.4 4 11.2 4 14a8 8 0 0 0 14.568 4.568" />
        </g>
        <path className="la-egg-off__fx-whole" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" />
        {/* the hatched egg: the bottom shell, the top of the shell worn as a hat, and the chick between them */}
        <path className="la-egg-off__fx-crack" pathLength={1} d="M4.01 13.6L6.67 14.8L9.34 12.4L12 14.8L14.66 12.4L17.33 14.8L19.99 13.6" />
        <g className="la-egg-off__fx-open">
          <g clipPath={`url(#la-egg-off-gap-${id})`}>
            <g className="la-egg-off__chick">
              <path className="la-egg-off__fx-open-head" d="M7 5C6.4 7.5 6.3 10 6.3 22M17 5c.6 2.5.7 5 .7 17" />
              <g>
                <circle className="la-egg-off__fx-open-eye-l" cx="9.7" cy="9.8" r="1.25" fill="currentColor" stroke="none" />
                <circle className="la-egg-off__fx-open-eye-r" cx="14.3" cy="9.8" r="1.25" fill="currentColor" stroke="none" />
              </g>
              <path className="la-egg-off__fx-open-beak" d="M11.2 11.6h1.6l-.8 1z" fill="currentColor" strokeWidth={1} />
            </g>
          </g>
          <g clipPath={`url(#la-egg-off-shell-${id})`}><path className="la-egg-off__fx-open-shell" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" /></g>
          <path className="la-egg-off__fx-open-edge" d="M4.01 13.6L6.67 14.8L9.34 12.4L12 14.8L14.66 12.4L17.33 14.8L19.99 13.6" />
          <g className="la-egg-off__hat">
            <g clipPath={`url(#la-egg-off-cap-${id})`}><path className="la-egg-off__fx-open-cap" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" /></g>
            <path className="la-egg-off__fx-open-brim" d="M6.6 5.6L9.3 4.6L12 6.6L14.7 4.6L17.4 5.6" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default EggOffIcon
