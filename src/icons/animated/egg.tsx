import { useId, type SVGProps } from 'react'

export interface EggIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hatching: something knocks from inside, twice, and a crack runs across the shell; then it breaks open and a chick pops up
// wearing the top of the shell as a hat, blinks at you, and ducks back in as the egg closes over it.
const css = `
.la-egg .la-egg__egg { transform-box: view-box; transform-origin: 12px 22px; }
.la-egg .la-egg__fx-crack { opacity: 0; }
.la-egg .la-egg__fx-open { opacity: 0; }
.la-egg .la-egg__hat { transform-box: view-box; transform-origin: 12px 6px; }
.la-egg .la-egg__eyes { transform-box: view-box; transform-origin: 12px 9.8px; }
.la-egg:hover .la-egg__egg, .la-egg.la-on .la-egg__egg { animation: la-egg-egg 1.2s both; }
.la-egg:hover .la-egg__whole, .la-egg.la-on .la-egg__whole { animation: la-egg-whole 1.2s both; }
.la-egg:hover .la-egg__fx-crack, .la-egg.la-on .la-egg__fx-crack { animation: la-egg-fx-crack 1.2s both; }
.la-egg:hover .la-egg__fx-open, .la-egg.la-on .la-egg__fx-open { animation: la-egg-fx-open 1.2s both; }
.la-egg:hover .la-egg__chick, .la-egg.la-on .la-egg__chick { animation: la-egg-chick 1.2s both; }
.la-egg:hover .la-egg__hat, .la-egg.la-on .la-egg__hat { animation: la-egg-hat 1.2s both; }
.la-egg:hover .la-egg__eyes, .la-egg.la-on .la-egg__eyes { animation: la-egg-eyes 1.2s both; }
@keyframes la-egg-egg {
  0% { transform: none; animation-timing-function: linear; }
  5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.33% { transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.83% { transform: none; }
  20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.33% { transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.83% { transform: none; }
  100% { transform: none; }
}
@keyframes la-egg-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  35% { opacity: 0; animation-timing-function: steps(1, end); }
  88.33% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-egg-fx-crack {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.7; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.52; }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.52; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  35% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-egg-fx-open {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35% { opacity: 1; animation-timing-function: steps(1, end); }
  88.33% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-egg-chick {
  0% { transform: translateY(9px); }
  35.83% { transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67% { transform: none; }
  79.17% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.5% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  88.33% { transform: none; }
  100% { transform: none; }
}
@keyframes la-egg-hat {
  0% { transform: none; }
  35.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: rotate(9deg); }
  79.17% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.5% { transform: none; }
  100% { transform: none; }
}
@keyframes la-egg-eyes {
  0% { transform: none; animation-timing-function: steps(1, end); }
  60.83% { transform: scale(1, .3); animation-timing-function: steps(1, end); }
  67.5% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-egg .la-egg__egg, .la-egg .la-egg__whole, .la-egg .la-egg__fx-crack, .la-egg .la-egg__fx-open, .la-egg .la-egg__chick, .la-egg .la-egg__hat, .la-egg .la-egg__eyes { animation: none !important; } }
`

export function EggIcon({ size = 24, animate, className, ...props }: EggIconProps) {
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
      className={`la-egg${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-egg-shell-${id}`}><path d="M0 24V13.6L4.01 13.6L6.67 14.8L9.34 12.4L12 14.8L14.66 12.4L17.33 14.8L19.99 13.6L24 13.6V24z" /></clipPath>
        <clipPath id={`la-egg-cap-${id}`}><path d="M0 0V5.6L6.6 5.6L9.3 4.6L12 6.6L14.7 4.6L17.4 5.6L24 5.6V0z" /></clipPath>
        <clipPath id={`la-egg-gap-${id}`}><path d="M0 5.6L6.6 5.6L9.3 4.6L12 6.6L14.7 4.6L17.4 5.6L24 5.6V13.6L19.99 13.6L17.33 14.8L14.66 12.4L12 14.8L9.34 12.4L6.67 14.8L4.01 13.6L0 13.6z" /></clipPath>
      </defs>
      <g className="la-egg__egg">
        <path className="la-egg__whole" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" />
        {/* the hatched egg: the bottom shell, the top of the shell worn as a hat, and the chick between them */}
        <path className="la-egg__fx-crack" pathLength={1} d="M4.01 13.6L6.67 14.8L9.34 12.4L12 14.8L14.66 12.4L17.33 14.8L19.99 13.6" />
        <g className="la-egg__fx-open">
          <g clipPath={`url(#la-egg-gap-${id})`}>
            <g className="la-egg__chick">
              <path className="la-egg__fx-open-head" d="M7 5C6.4 7.5 6.3 10 6.3 22M17 5c.6 2.5.7 5 .7 17" />
              <g className="la-egg__eyes">
                <circle className="la-egg__fx-open-eye-l" cx="9.7" cy="9.8" r="1.25" fill="currentColor" stroke="none" />
                <circle className="la-egg__fx-open-eye-r" cx="14.3" cy="9.8" r="1.25" fill="currentColor" stroke="none" />
              </g>
              <path className="la-egg__fx-open-beak" d="M11.2 11.6h1.6l-.8 1z" fill="currentColor" strokeWidth={1} />
            </g>
          </g>
          <g clipPath={`url(#la-egg-shell-${id})`}><path className="la-egg__fx-open-shell" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" /></g>
          <path className="la-egg__fx-open-edge" d="M4.01 13.6L6.67 14.8L9.34 12.4L12 14.8L14.66 12.4L17.33 14.8L19.99 13.6" />
          <g className="la-egg__hat">
            <g clipPath={`url(#la-egg-cap-${id})`}><path className="la-egg__fx-open-cap" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" /></g>
            <path className="la-egg__fx-open-brim" d="M6.6 5.6L9.3 4.6L12 6.6L14.7 4.6L17.4 5.6" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default EggIcon
