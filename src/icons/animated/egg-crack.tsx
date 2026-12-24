import { useId, type SVGProps } from 'react'

export interface EggCrackIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hatching: something knocks from inside, twice, and each knock pushes the crack a little open; then the top of the shell
// splits along the crack into two flaps that swing apart about the crack's end, a chick pops its head up between them,
// blinks at you, and ducks back in as the flaps close over it.
// The flaps are the exact top halves of the outline (split on Lucide's curve), each carrying a copy of the crack; once
// they swing wide only the upper zigzag stays on each, as its jagged edge, so the two copies don't tangle round the face.
const css = `
.la-egg-crack .la-egg-crack__egg { transform-box: view-box; transform-origin: 12px 22px; }
.la-egg-crack .la-egg-crack__flap-l, .la-egg-crack .la-egg-crack__flap-r { transform-box: view-box; transform-origin: 12px 12px; }
.la-egg-crack .la-egg-crack__eyes { transform-box: view-box; transform-origin: 12px 3.8px; }
.la-egg-crack .la-egg-crack__fx-open { opacity: 0; }
.la-egg-crack .la-egg-crack__fx-open-edge { opacity: 0; }
.la-egg-crack:hover .la-egg-crack__egg, .la-egg-crack.la-on .la-egg-crack__egg { animation: la-egg-crack-egg 1.2s both; }
.la-egg-crack:hover .la-egg-crack__whole, .la-egg-crack.la-on .la-egg-crack__whole { animation: la-egg-crack-whole 1.2s both; }
.la-egg-crack:hover .la-egg-crack__fx-open, .la-egg-crack.la-on .la-egg-crack__fx-open { animation: la-egg-crack-fx-open 1.2s both; }
.la-egg-crack:hover .la-egg-crack__flap-l, .la-egg-crack.la-on .la-egg-crack__flap-l { animation: la-egg-crack-flap-l 1.2s both; }
.la-egg-crack:hover .la-egg-crack__flap-r, .la-egg-crack.la-on .la-egg-crack__flap-r { animation: la-egg-crack-flap-r 1.2s both; }
.la-egg-crack:hover .la-egg-crack__fx-open-crack, .la-egg-crack.la-on .la-egg-crack__fx-open-crack { animation: la-egg-crack-fx-open-crack 1.2s both; }
.la-egg-crack:hover .la-egg-crack__fx-open-edge, .la-egg-crack.la-on .la-egg-crack__fx-open-edge { animation: la-egg-crack-fx-open-edge 1.2s both; }
.la-egg-crack:hover .la-egg-crack__chick, .la-egg-crack.la-on .la-egg-crack__chick { animation: la-egg-crack-chick 1.2s both; }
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
  5% { opacity: 0; animation-timing-function: steps(1, end); }
  88.33% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-egg-crack-fx-open {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  88.33% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-egg-crack-flap-l {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.33% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14% { transform: none; }
  20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.33% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29% { transform: none; }
  34% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 79.17% { transform: rotate(-32deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.5%, 100% { transform: none; }
}
@keyframes la-egg-crack-flap-r {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.33% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14% { transform: none; }
  20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.33% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29% { transform: none; }
  34% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 79.17% { transform: rotate(32deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.5%, 100% { transform: none; }
}
@keyframes la-egg-crack-fx-open-crack {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  34% { opacity: 0; animation-timing-function: steps(1, end); }
  86% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-egg-crack-fx-open-edge {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  34% { opacity: 1; animation-timing-function: steps(1, end); }
  86% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-egg-crack-chick {
  0% { transform: translateY(10px); }
  35% { transform: translateY(10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67% { transform: none; }
  79.17% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.5% { transform: translateY(10px); animation-timing-function: steps(1, end); }
  88.33%, 100% { transform: none; }
}
@keyframes la-egg-crack-eyes {
  0% { transform: none; animation-timing-function: steps(1, end); }
  60.83% { transform: scale(1, .3); animation-timing-function: steps(1, end); }
  67.5% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-egg-crack .la-egg-crack__egg, .la-egg-crack .la-egg-crack__whole, .la-egg-crack .la-egg-crack__fx-open, .la-egg-crack .la-egg-crack__flap-l, .la-egg-crack .la-egg-crack__flap-r, .la-egg-crack .la-egg-crack__fx-open-crack, .la-egg-crack .la-egg-crack__fx-open-edge, .la-egg-crack .la-egg-crack__chick, .la-egg-crack .la-egg-crack__eyes { animation: none !important; } }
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
        {/* the shell is opaque: the chick only shows outside the cup and the two flaps (which turn with the visible flaps) */}
        <mask id={`la-egg-crack-shell-${id}`} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="white" stroke="none" />
          <g fill="black" stroke="black" strokeWidth={2}>
            <path className="la-egg-crack__flap-l" d="M12 2C9.6 2 7.2 4.16 5.66 7.18L12 12L10.854 10.853L10.854 10.146L13.147 7.853L13.147 7.146L11.219 5.219L11.098 4.707Z" />
            <path className="la-egg-crack__flap-r" d="M12 2L11.098 4.707L11.219 5.219L13.147 7.146L13.147 7.853L10.854 10.146L10.854 10.853L12 12L18.34 7.18C16.8 4.16 14.4 2 12 2Z" />
            <path d="M5.66 7.18C4.64 9.2 4 11.6 4 14a8 8 0 0 0 16 0C20 11.6 19.36 9.2 18.34 7.18L12 12Z" />
          </g>
        </mask>
      </defs>
      <g className="la-egg-crack__egg">
        <g className="la-egg-crack__whole">
          <path d="m12 2-.902 2.707a.5.5 0 0 0 .121.512l1.928 1.927a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 12" />
          <path d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" />
        </g>
        <g className="la-egg-crack__fx-open">
          <g mask={`url(#la-egg-crack-shell-${id})`}>
            <g className="la-egg-crack__chick">
                            <g className="la-egg-crack__eyes">
                <circle className="la-egg-crack__fx-open-eye-l" cx="10.45" cy="3.8" r="1.1" fill="currentColor" stroke="none" />
                <circle className="la-egg-crack__fx-open-eye-r" cx="13.55" cy="3.8" r="1.1" fill="currentColor" stroke="none" />
              </g>
              <path className="la-egg-crack__fx-open-beak" d="M11.3 5.3h1.4l-.7.85z" fill="currentColor" strokeWidth={1} />
            </g>
          </g>
          <path className="la-egg-crack__fx-open-cup" d="M5.66 7.18C4.64 9.2 4 11.6 4 14a8 8 0 0 0 16 0C20 11.6 19.36 9.2 18.34 7.18" />
          <g className="la-egg-crack__flap-l">
            <path className="la-egg-crack__fx-open-flap-l" d="M12 2C9.6 2 7.2 4.16 5.66 7.18" />
            <path className="la-egg-crack__fx-open-crack la-egg-crack__fx-open-crack-l" d="m12 2-.902 2.707a.5.5 0 0 0 .121.512l1.928 1.927a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 12" />
            <path className="la-egg-crack__fx-open-edge la-egg-crack__fx-open-edge-l" d="m12 2-.902 2.707a.5.5 0 0 0 .121.512l1.928 1.927a.5.5 0 0 1 0 .707" />
          </g>
          <g className="la-egg-crack__flap-r">
            <path className="la-egg-crack__fx-open-flap-r" d="M18.34 7.18C16.8 4.16 14.4 2 12 2" />
            <path className="la-egg-crack__fx-open-crack la-egg-crack__fx-open-crack-r" d="m12 2-.902 2.707a.5.5 0 0 0 .121.512l1.928 1.927a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 12" />
            <path className="la-egg-crack__fx-open-edge la-egg-crack__fx-open-edge-r" d="m12 2-.902 2.707a.5.5 0 0 0 .121.512l1.928 1.927a.5.5 0 0 1 0 .707" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default EggCrackIcon
