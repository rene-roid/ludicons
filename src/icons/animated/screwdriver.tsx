import { useId, type SVGProps } from 'react'

export interface ScrewdriverIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drives a screw home with a push: the shaft slides back into the handle to take up a screw standing in the wall across the corner,
// then the handle, spinning solid in the fist, leans on it and the turning blade springs out and drives the screw in flush.
const css = `
.la-screwdriver .la-screwdriver__fx-shaft { opacity: 0; }
.la-screwdriver .la-screwdriver__fx-flat { opacity: 0; }
.la-screwdriver .la-screwdriver__fx-rod { opacity: 0; }
.la-screwdriver .la-screwdriver__fx-edge { opacity: 0; }
.la-screwdriver .la-screwdriver__fx-grip { opacity: 0; }
.la-screwdriver .la-screwdriver__fx-wall { opacity: 0; transform-box: view-box; transform-origin: 21.2px 2.8px; }
.la-screwdriver .la-screwdriver__fx-screw { opacity: 0; }
.la-screwdriver:hover .la-screwdriver__tool, .la-screwdriver.la-on .la-screwdriver__tool { animation: la-screwdriver-tool 1.3s both; }
.la-screwdriver:hover .la-screwdriver__whole, .la-screwdriver.la-on .la-screwdriver__whole { animation: la-screwdriver-whole 1.3s both; }
.la-screwdriver:hover .la-screwdriver__fx-shaft, .la-screwdriver.la-on .la-screwdriver__fx-shaft { animation: la-screwdriver-fx-shaft 1.3s both; }
.la-screwdriver:hover .la-screwdriver__blade, .la-screwdriver.la-on .la-screwdriver__blade { animation: la-screwdriver-blade 1.3s both; }
.la-screwdriver:hover .la-screwdriver__fx-flat, .la-screwdriver.la-on .la-screwdriver__fx-flat { animation: la-screwdriver-fx-flat 1.3s both; }
.la-screwdriver:hover .la-screwdriver__fx-rod, .la-screwdriver.la-on .la-screwdriver__fx-rod { animation: la-screwdriver-fx-rod 1.3s both; }
.la-screwdriver:hover .la-screwdriver__fx-edge, .la-screwdriver.la-on .la-screwdriver__fx-edge { animation: la-screwdriver-fx-edge 1.3s both; }
.la-screwdriver:hover .la-screwdriver__fx-grip, .la-screwdriver.la-on .la-screwdriver__fx-grip { animation: la-screwdriver-fx-grip 1.3s both; }
.la-screwdriver:hover .la-screwdriver__streaks, .la-screwdriver.la-on .la-screwdriver__streaks { animation: la-screwdriver-streaks 1.3s both; }
.la-screwdriver:hover .la-screwdriver__fx-wall, .la-screwdriver.la-on .la-screwdriver__fx-wall { animation: la-screwdriver-fx-wall 1.3s both; }
.la-screwdriver:hover .la-screwdriver__fx-screw, .la-screwdriver.la-on .la-screwdriver__fx-screw { animation: la-screwdriver-fx-screw 1.3s both; }
@keyframes la-screwdriver-tool {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  14.62% { transform: translate(-1px, 1px); animation-timing-function: steps(1, end); }
  20.77% { transform: translate(-1px, 1px); animation-timing-function: ease-in-out; }
  61.54% { transform: translate(0.5px, -0.5px); animation-timing-function: steps(1, end); }
  69.23% { transform: translate(0.5px, -0.5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  92.31% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-screwdriver-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.08% { opacity: 0; animation-timing-function: steps(1, end); }
  92.31% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-screwdriver-fx-shaft {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; animation-timing-function: steps(1, end); }
  92.31% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-screwdriver-blade {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  14.62% { transform: translate(-3.9px, 3.9px); animation-timing-function: steps(1, end); }
  20.77% { transform: translate(-3.9px, 3.9px); animation-timing-function: ease-in-out; }
  61.54% { transform: translate(-2.8px, 2.8px); animation-timing-function: steps(1, end); }
  69.23% { transform: translate(-2.8px, 2.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  92.31% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-screwdriver-fx-flat {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20.77% { opacity: 0; animation-timing-function: steps(1, end); }
  27.56% { opacity: 1; animation-timing-function: steps(1, end); }
  34.36% { opacity: 0; animation-timing-function: steps(1, end); }
  41.15% { opacity: 1; animation-timing-function: steps(1, end); }
  47.95% { opacity: 0; animation-timing-function: steps(1, end); }
  54.74% { opacity: 1; animation-timing-function: steps(1, end); }
  61.54% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-screwdriver-fx-rod {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  92.31% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-screwdriver-fx-edge {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.77% { opacity: 1; animation-timing-function: steps(1, end); }
  27.56% { opacity: 0; animation-timing-function: steps(1, end); }
  34.36% { opacity: 1; animation-timing-function: steps(1, end); }
  41.15% { opacity: 0; animation-timing-function: steps(1, end); }
  47.95% { opacity: 1; animation-timing-function: steps(1, end); }
  54.74% { opacity: 0; animation-timing-function: steps(1, end); }
  61.54% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-screwdriver-fx-grip {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.69% { opacity: 1; animation-timing-function: steps(1, end); }
  66.15% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-screwdriver-streaks {
  0% { transform: none; animation-timing-function: steps(1, end); }
  17.69% { transform: none; animation-timing-function: ease-in-out; }
  66.15% { transform: translate(11.4px, 11.4px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-screwdriver-fx-wall {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  5.38% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.08% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  69.23% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.62% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  74.69% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-screwdriver-fx-screw {
  0% { opacity: 0; transform: translate(2.6px, -2.6px); animation-timing-function: steps(1, end); }
  9.23% { opacity: 1; transform: translate(2.6px, -2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.15% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  20.77% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  61.54% { opacity: 1; transform: translate(2.6px, -2.6px); animation-timing-function: steps(1, end); }
  61.62% { opacity: 0; transform: translate(2.6px, -2.6px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(2.6px, -2.6px); }
}
@media (prefers-reduced-motion: reduce) { .la-screwdriver .la-screwdriver__tool, .la-screwdriver .la-screwdriver__whole, .la-screwdriver .la-screwdriver__fx-shaft, .la-screwdriver .la-screwdriver__blade, .la-screwdriver .la-screwdriver__fx-flat, .la-screwdriver .la-screwdriver__fx-rod, .la-screwdriver .la-screwdriver__fx-edge, .la-screwdriver .la-screwdriver__fx-grip, .la-screwdriver .la-screwdriver__streaks, .la-screwdriver .la-screwdriver__fx-wall, .la-screwdriver .la-screwdriver__fx-screw { animation: none !important; } }
`

export function ScrewdriverIcon({ size = 24, animate, className, ...props }: ScrewdriverIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-screwdriver${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-screwdriver-wall-${id}`}>
          <path d="M0 0H18.4L24 5.6V24H0z" />
        </clipPath>
        <clipPath id={`la-screwdriver-mouth-${id}`}>
          <path d="M-4-4H28V28z" />
        </clipPath>
        <mask id={`la-screwdriver-grip-${id}`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <path className="la-screwdriver__streaks" stroke="#000" strokeWidth={1.2} strokeLinecap="butt" d="M-9 14-2 7M-5.2 17.8 5.8 6.8M-1.4 21.6 9.6 10.6M2.4 25.4 13.4 14.4M6.2 29.2 17.2 18.2" />
        </mask>
      </defs>
      <path className="la-screwdriver__fx-wall" d="m19.2.8 4 4" />
      <g clipPath={`url(#la-screwdriver-wall-${id})`}>
        <path className="la-screwdriver__fx-screw" d="m16.9 3.7 3.4 3.4M18.6 5.4l5-5" />
      </g>
      <g className="la-screwdriver__tool">
        <path className="la-screwdriver__whole" d="M17 7h2.75a1 1 0 0 0 .874-.515l1.25-2.253a1 1 0 0 0-.168-1.194l-.75-.747a1 1 0 0 0-1.041-.233l-2.4 1.318A1 1 0 0 0 17 4.25zl-5 5" />
        <g className="la-screwdriver__fx-shaft" clipPath={`url(#la-screwdriver-mouth-${id})`}>
          <g className="la-screwdriver__blade">
            <path className="la-screwdriver__fx-rod" d="m17 7-10 10" />
            <path className="la-screwdriver__fx-flat" d="M17 7h2.75a1 1 0 0 0 .874-.515l1.25-2.253a1 1 0 0 0-.168-1.194l-.750-.747a1 1 0 0 0-1.041-.233l-2.4 1.318A1 1 0 0 0 17 4.25z" />
            <path className="la-screwdriver__fx-edge" d="m17 7 4.5-4.5" />
          </g>
        </g>
        <g className="la-screwdriver__fx-grip">
          <path className="la-screwdriver__fx-grip-ink" mask={`url(#la-screwdriver-grip-${id})`} fill="currentColor" stroke="none" d="M9.648 11.351a1.2 1.2 0 0 1 1.703 0l1.295 1.297a1.2 1.2 0 0 1 0 1.704l-.312.312c-.264.264-.605.43-.940.595a2.5 2.5 0 0 0-1.135 1.136c-.166.335-.332.677-.597.94L5.623 21.38a2.1 2.1 0 0 1-3.462-2.312 2.1 2.1 0 0 1 .460-.688l4.04-4.042c.264-.265.607-.432.943-.597a2.5 2.5 0 0 0 1.136-1.137c.166-.337.333-.680.598-.945z" />
        </g>
        <path d="M9.648 11.351a1.2 1.2 0 0 1 1.703 0l1.295 1.297a1.2 1.2 0 0 1 0 1.704l-.312.312c-.264.264-.605.43-.94.595a2.5 2.5 0 0 0-1.135 1.136c-.166.335-.332.677-.597.94L5.623 21.38a2.1 2.1 0 0 1-3.462-2.312 2.1 2.1 0 0 1 .46-.688l4.04-4.042c.264-.265.607-.432.943-.597a2.5 2.5 0 0 0 1.136-1.137c.166-.337.333-.68.598-.945z" />
      </g>
    </svg>
  )
}

export default ScrewdriverIcon
