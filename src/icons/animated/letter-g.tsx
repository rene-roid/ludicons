import { type SVGProps, useId } from 'react'

export interface LetterGIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// G is for ghost: the G pops into a ghost, its hem ripples as it hovers, it peers left, it peers right, and then,
// boo, it throws its mouth wide open; the next moment there is only a G.
const css = `
.la-letter-g .la-letter-g__letter { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-g .la-letter-g__fx-ghost { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-g .la-letter-g__fx-ghost { opacity: 0; }
.la-letter-g .la-letter-g__eye-a, .la-letter-g .la-letter-g__eye-b, .la-letter-g .la-letter-g__fx-mouth { transform-box: fill-box; transform-origin: center; }
.la-letter-g .la-letter-g__fx-mouth { opacity: 0; }
.la-letter-g:hover .la-letter-g__letter, .la-letter-g.la-on .la-letter-g__letter { animation: la-letter-g-letter 1.25s both; }
.la-letter-g:hover .la-letter-g__fx-ghost, .la-letter-g.la-on .la-letter-g__fx-ghost { animation: la-letter-g-thing 1.25s both; }
.la-letter-g:hover .la-letter-g__sheet, .la-letter-g.la-on .la-letter-g__sheet { animation: la-letter-g-hem 1.25s both; }
.la-letter-g:hover .la-letter-g__eyes, .la-letter-g.la-on .la-letter-g__eyes { animation: la-letter-g-peer 1.25s both; }
.la-letter-g:hover .la-letter-g__eye-a, .la-letter-g.la-on .la-letter-g__eye-a { animation: la-letter-g-wide 1.25s both; }
.la-letter-g:hover .la-letter-g__eye-b, .la-letter-g.la-on .la-letter-g__eye-b { animation: la-letter-g-wide 1.25s both; }
.la-letter-g:hover .la-letter-g__fx-mouth, .la-letter-g.la-on .la-letter-g__fx-mouth { animation: la-letter-g-boo 1.25s both; }
.la-letter-g:hover .la-letter-g__hover, .la-letter-g.la-on .la-letter-g__hover { animation: la-letter-g-hover 1.25s both; }
@keyframes la-letter-g-letter {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  4.8% { opacity: 1; transform: scale(0.6); animation-timing-function: steps(1, end); }
  4.88% { opacity: 0; transform: scale(0.6); animation-timing-function: steps(1, end); }
  84.8% { opacity: 1; transform: scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.2%, 100% { opacity: 1; transform: none; }
}
@keyframes la-letter-g-thing {
  0% { opacity: 0; transform: scale(0.6); animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; transform: scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  80.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.8% { opacity: 1; transform: scale(0.6); animation-timing-function: steps(1, end); }
  84.88%, 100% { opacity: 0; transform: scale(0.6); }
}
@keyframes la-letter-g-hem {
  0% { d: path("M12 2.4a7.8 7.8 0 0 0-7.8 7.8V20.5C4.2 22 5.6 22.2 6.5 21.2 7.6 20 8.6 20 9.6 21.2 11 22.6 13 22.6 14.4 21.2 15.4 20 16.4 20 17.5 21.2 18.4 22.2 19.8 22 19.8 20.5V10.2A7.8 7.8 0 0 0 12 2.4Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.4% { d: path("M12 2.4a7.8 7.8 0 0 0-7.8 7.8V20.5C4.2 21 5.6 19.8 6.5 20.4 7.6 21.2 8.6 22.6 9.6 21.8 11 20.4 13 20.4 14.4 21.8 15.4 22.6 16.4 21.2 17.5 20.4 18.4 19.8 19.8 21 19.8 20.5V10.2A7.8 7.8 0 0 0 12 2.4Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.8% { d: path("M12 2.4a7.8 7.8 0 0 0-7.8 7.8V20.5C4.2 22 5.6 22.2 6.5 21.2 7.6 20 8.6 20 9.6 21.2 11 22.6 13 22.6 14.4 21.2 15.4 20 16.4 20 17.5 21.2 18.4 22.2 19.8 22 19.8 20.5V10.2A7.8 7.8 0 0 0 12 2.4Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.2% { d: path("M12 2.4a7.8 7.8 0 0 0-7.8 7.8V20.5C4.2 21 5.6 19.8 6.5 20.4 7.6 21.2 8.6 22.6 9.6 21.8 11 20.4 13 20.4 14.4 21.8 15.4 22.6 16.4 21.2 17.5 20.4 18.4 19.8 19.8 21 19.8 20.5V10.2A7.8 7.8 0 0 0 12 2.4Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.6% { d: path("M12 2.4a7.8 7.8 0 0 0-7.8 7.8V20.5C4.2 22 5.6 22.2 6.5 21.2 7.6 20 8.6 20 9.6 21.2 11 22.6 13 22.6 14.4 21.2 15.4 20 16.4 20 17.5 21.2 18.4 22.2 19.8 22 19.8 20.5V10.2A7.8 7.8 0 0 0 12 2.4Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52% { d: path("M12 2.4a7.8 7.8 0 0 0-7.8 7.8V20.5C4.2 21 5.6 19.8 6.5 20.4 7.6 21.2 8.6 22.6 9.6 21.8 11 20.4 13 20.4 14.4 21.8 15.4 22.6 16.4 21.2 17.5 20.4 18.4 19.8 19.8 21 19.8 20.5V10.2A7.8 7.8 0 0 0 12 2.4Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.4% { d: path("M12 2.4a7.8 7.8 0 0 0-7.8 7.8V20.5C4.2 22 5.6 22.2 6.5 21.2 7.6 20 8.6 20 9.6 21.2 11 22.6 13 22.6 14.4 21.2 15.4 20 16.4 20 17.5 21.2 18.4 22.2 19.8 22 19.8 20.5V10.2A7.8 7.8 0 0 0 12 2.4Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.8% { d: path("M12 2.4a7.8 7.8 0 0 0-7.8 7.8V20.5C4.2 21 5.6 19.8 6.5 20.4 7.6 21.2 8.6 22.6 9.6 21.8 11 20.4 13 20.4 14.4 21.8 15.4 22.6 16.4 21.2 17.5 20.4 18.4 19.8 19.8 21 19.8 20.5V10.2A7.8 7.8 0 0 0 12 2.4Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.2%, 100% { d: path("M12 2.4a7.8 7.8 0 0 0-7.8 7.8V20.5C4.2 22 5.6 22.2 6.5 21.2 7.6 20 8.6 20 9.6 21.2 11 22.6 13 22.6 14.4 21.2 15.4 20 16.4 20 17.5 21.2 18.4 22.2 19.8 22 19.8 20.5V10.2A7.8 7.8 0 0 0 12 2.4Z"); }
}
@keyframes la-letter-g-peer {
  0% { transform: none; animation-timing-function: linear; }
  18.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.8% { transform: translate(-2px, 0px); animation-timing-function: linear; }
  36% { transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.2% { transform: translate(2px, 0px); animation-timing-function: linear; }
  54.4% { transform: translate(2px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.2% { transform: translate(0px, -0.8px); animation-timing-function: steps(1, end); }
  88%, 100% { transform: none; }
}
@keyframes la-letter-g-wide {
  0% { transform: none; animation-timing-function: linear; }
  55.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: scale(1.25); animation-timing-function: steps(1, end); }
  88%, 100% { transform: none; }
}
@keyframes la-letter-g-boo {
  0% { opacity: 0; transform: scale(0.2); animation-timing-function: steps(1, end); }
  55.2% { opacity: 1; transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.6%, 100% { opacity: 1; transform: none; }
}
@keyframes la-letter-g-hover {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.2% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.8% { transform: translate(0px, -0.8px); animation-timing-function: linear; }
  80% { transform: translate(0px, -0.8px); animation-timing-function: steps(1, end); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-g .la-letter-g__letter, .la-letter-g .la-letter-g__fx-ghost, .la-letter-g .la-letter-g__sheet, .la-letter-g .la-letter-g__eyes, .la-letter-g .la-letter-g__eye-a, .la-letter-g .la-letter-g__eye-b, .la-letter-g .la-letter-g__fx-mouth, .la-letter-g .la-letter-g__hover { animation: none !important; } }
`

export function LetterGIcon({ size = 24, animate, className, ...props }: LetterGIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-letter-g${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-g-face-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g fill="#000" stroke="none">
            <g className="la-letter-g__eyes">
              <ellipse className="la-letter-g__eye-a" cx="9.2" cy="9.8" rx="1.4" ry="2" />
              <ellipse className="la-letter-g__eye-b" cx="14.8" cy="9.8" rx="1.4" ry="2" />
            </g>
            <ellipse className="la-letter-g__fx-mouth" cx="12" cy="15.6" rx="2.2" ry="2.6" />
          </g>
        </mask>
      </defs>
      <path className="la-letter-g__letter" d="M19 6.708a8 8 0 1 0-.526 11.126c.355-.333.526-.811.526-1.299V13a1 1 0 0 0-1-1h-4" />
      <g className="la-letter-g__fx-ghost">
        <g className="la-letter-g__hover">
          <g mask={`url(#la-letter-g-face-${uid})`}>
            <path className="la-letter-g__fx-ghost-bit la-letter-g__sheet" fill="currentColor" stroke="none" d="M12 2.4a7.8 7.8 0 0 0-7.8 7.8V20.5C4.2 22 5.6 22.2 6.5 21.2 7.6 20 8.6 20 9.6 21.2 11 22.6 13 22.6 14.4 21.2 15.4 20 16.4 20 17.5 21.2 18.4 22.2 19.8 22 19.8 20.5V10.2A7.8 7.8 0 0 0 12 2.4Z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LetterGIcon
