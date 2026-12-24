import { useId, type SVGProps } from 'react'

export interface EggCrackIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hatching: something knocks from inside, twice, and each knock runs the crack further across the egg from its end;
// then the chick stands up inside, pushing the top of the shell up askew on its head, blinks at you, and ducks back in,
// carrying the cap back down onto the egg.
// As on egg, the hatched egg is the bottom of the shell, the top of the shell (carrying the top of the crack) worn as a
// hat, and the chick standing between them.
const css = `
.la-egg-crack .la-egg-crack__egg { transform-box: view-box; transform-origin: 12px 22px; }
.la-egg-crack .la-egg-crack__hat { transform-box: view-box; transform-origin: 12px 6px; }
.la-egg-crack .la-egg-crack__eyes { transform-box: view-box; transform-origin: 12px 7.9px; }
.la-egg-crack .la-egg-crack__fx-crack, .la-egg-crack .la-egg-crack__fx-open { opacity: 0; }
.la-egg-crack:hover .la-egg-crack__egg, .la-egg-crack.la-on .la-egg-crack__egg { animation: la-egg-crack-egg 1.2s both; }
.la-egg-crack:hover .la-egg-crack__whole, .la-egg-crack.la-on .la-egg-crack__whole { animation: la-egg-crack-whole 1.2s both; }
.la-egg-crack:hover .la-egg-crack__fx-crack, .la-egg-crack.la-on .la-egg-crack__fx-crack { animation: la-egg-crack-fx-crack 1.2s both; }
.la-egg-crack:hover .la-egg-crack__fx-open, .la-egg-crack.la-on .la-egg-crack__fx-open { animation: la-egg-crack-fx-open 1.2s both; }
.la-egg-crack:hover .la-egg-crack__chick, .la-egg-crack.la-on .la-egg-crack__chick { animation: la-egg-crack-chick 1.2s both; }
.la-egg-crack:hover .la-egg-crack__hat, .la-egg-crack.la-on .la-egg-crack__hat { animation: la-egg-crack-hat 1.2s both; }
.la-egg-crack:hover .la-egg-crack__eyes, .la-egg-crack.la-on .la-egg-crack__eyes { animation: la-egg-crack-eyes 1.2s both; }
@keyframes la-egg-crack-egg {
  0% { transform: none; animation-timing-function: linear; }
  5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.33% { transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.83% { transform: none; }
  20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.33% { transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.83% { transform: none; }
  100% { transform: none; }
}
@keyframes la-egg-crack-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  35% { opacity: 0; animation-timing-function: steps(1, end); }
  84.17% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-egg-crack-fx-open {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35% { opacity: 1; animation-timing-function: steps(1, end); }
  84.17% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-egg-crack-fx-crack {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .75; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .45; }
  20% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .45; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  84.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  90% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.1; }
}
@keyframes la-egg-crack-chick {
  0% { transform: translateY(6.5px); }
  35% { transform: translateY(6.5px); animation-timing-function: cubic-bezier(.25, .8, .35, 1); }
  46.67% { transform: none; }
  72% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84% { transform: translateY(6.5px); animation-timing-function: steps(1, end); }
  84.17%, 100% { transform: none; }
}
@keyframes la-egg-crack-hat {
  0% { transform: none; }
  37% { transform: none; animation-timing-function: cubic-bezier(.3, .7, .4, 1); }
  48% { transform: translateY(-0.8px) rotate(8deg); }
  72% { transform: translateY(-0.8px) rotate(8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.33% { transform: none; }
  100% { transform: none; }
}
@keyframes la-egg-crack-eyes {
  0% { transform: none; animation-timing-function: steps(1, end); }
  58.33% { transform: scale(1, .3); animation-timing-function: steps(1, end); }
  65% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-egg-crack .la-egg-crack__egg, .la-egg-crack .la-egg-crack__whole, .la-egg-crack .la-egg-crack__fx-crack, .la-egg-crack .la-egg-crack__fx-open, .la-egg-crack .la-egg-crack__chick, .la-egg-crack .la-egg-crack__hat, .la-egg-crack .la-egg-crack__eyes { animation: none !important; } }
`

export function EggCrackIcon({ size = 24, animate, className, ...props }: EggCrackIconProps) {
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
      className={`la-egg-crack${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
            <style>{css}</style>
      <defs>
        <clipPath id={`la-egg-crack-shell-${id}`}><path d="M0 24V13.2L4.02 13.2L6.7 12.2L9.35 13.7L12 12L14.65 13.7L17.3 12.2L19.98 13.2L24 13.2V24z" /></clipPath>
        <clipPath id={`la-egg-crack-cap-${id}`}><path d="M0 0V5.6L6.6 5.6L9.3 4.6L12 6.6L14.7 4.6L17.4 5.6L24 5.6V0z" /></clipPath>
        <clipPath id={`la-egg-crack-gap-${id}`}><path d="M0 5.6L6.6 5.6L9.3 4.6L12 6.6L14.7 4.6L17.4 5.6L24 5.6V13.2L19.98 13.2L17.3 12.2L14.65 13.7L12 12L9.35 13.7L6.7 12.2L4.02 13.2L0 13.2z" /></clipPath>
      </defs>
      <g className="la-egg-crack__egg">
        <g className="la-egg-crack__whole">
          <path d="m12 2-.902 2.707a.5.5 0 0 0 .121.512l1.928 1.927a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 12" />
          <path d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" />
        </g>
        {/* the crack runs on across the egg from its end, both ways */}
        <path className="la-egg-crack__fx-crack" pathLength={1} d="M12 12L9.35 13.7L6.7 12.2L4.02 13.2" />
        <path className="la-egg-crack__fx-crack" pathLength={1} d="M12 12L14.65 13.7L17.3 12.2L19.98 13.2" />
        {/* the hatched egg: the bottom shell, the top of the shell worn as a hat, and the chick between them */}
        <g className="la-egg-crack__fx-open">
          <g clipPath={`url(#la-egg-crack-gap-${id})`}>
            <g className="la-egg-crack__chick">
              <path className="la-egg-crack__fx-open-head" d="M7 5C6.4 7.5 6.3 10 6.3 22M17 5c.6 2.5.7 5 .7 17" />
              <g className="la-egg-crack__eyes">
                <circle className="la-egg-crack__fx-open-eye-l" cx="9.7" cy="7.9" r="1.25" fill="currentColor" stroke="none" />
                <circle className="la-egg-crack__fx-open-eye-r" cx="14.3" cy="7.9" r="1.25" fill="currentColor" stroke="none" />
              </g>
              <path className="la-egg-crack__fx-open-beak" d="M11.2 9.3h1.6l-.8.9z" fill="currentColor" strokeWidth={1} />
            </g>
          </g>
          <g clipPath={`url(#la-egg-crack-shell-${id})`}><path className="la-egg-crack__fx-open-shell" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" /></g>
          <g className="la-egg-crack__hat">
            <g clipPath={`url(#la-egg-crack-cap-${id})`}>
              <path className="la-egg-crack__fx-open-cap" d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" />
              <path className="la-egg-crack__fx-open-cap-crack" d="m12 2-.902 2.707a.5.5 0 0 0 .121.512l1.928 1.927a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 12" />
            </g>
            <path className="la-egg-crack__fx-open-brim" d="M6.6 5.6L9.3 4.6L12 6.6L14.7 4.6L17.4 5.6" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default EggCrackIcon
