import type { SVGProps } from 'react'

export interface ClubIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// top-heavy: the club leans back on its thin stem, loses its balance and tumbles right over, rolling lobe over lobe, back up onto its stem
const css = `
.la-club__leaf { transform-box: view-box; transform-origin: 12px 12px; }
.la-club:hover .la-club__leaf, .la-club.la-on .la-club__leaf { animation: la-club-tumble 1.1s linear both; }
@keyframes la-club-tumble {
  0% { transform: none; }
  2.6% { transform: translate(0px, 0px) rotate(-.84deg); }
  5.1% { transform: translate(0px, .02px) rotate(-3.34deg); }
  7.7% { transform: translate(0px, .09px) rotate(-7.54deg); }
  10.3% { transform: translate(0px, .24px) rotate(-12.46deg); }
  12.9% { transform: translate(0px, .42px) rotate(-16.66deg); }
  15.4% { transform: translate(0px, .55px) rotate(-19.16deg); }
  18% { transform: translate(0px, .6px) rotate(-20deg); }
  20.5% { transform: translate(0px, .49px) rotate(-18.08deg); }
  23.1% { transform: translate(0px, .24px) rotate(-12.66deg); }
  25.6% { transform: translate(0px, .04px) rotate(-4.83deg); }
  28.2% { transform: translate(0px, .05px) rotate(5.55deg); }
  30.7% { transform: translate(0px, .46px) rotate(17.37deg); }
  33.3% { transform: translate(0px, .03px) rotate(31.33deg); }
  35.8% { transform: translate(0px, -.48px) rotate(46.18deg); }
  38.4% { transform: translate(0px, -.63px) rotate(62.99deg); }
  40.9% { transform: translate(0px, -.36px) rotate(80.41deg); }
  43.5% { transform: translate(0px, .5px) rotate(99.83deg); }
  46% { transform: translate(0px, 1.87px) rotate(120deg); }
  48.7% { transform: translate(0px, 1.05px) rotate(140.25deg); }
  51.3% { transform: translate(0px, .29px) rotate(159.75deg); }
  54% { transform: translate(0px, .01px) rotate(180deg); }
  56.7% { transform: translate(0px, .29px) rotate(200.25deg); }
  59.3% { transform: translate(0px, 1.05px) rotate(219.75deg); }
  62% { transform: translate(0px, 1.87px) rotate(240deg); }
  64.5% { transform: translate(0px, .66px) rotate(257.29deg); }
  67.1% { transform: translate(0px, -.14px) rotate(273.93deg); }
  69.6% { transform: translate(0px, -.56px) rotate(288.87deg); }
  72.2% { transform: translate(0px, -.63px) rotate(303.28deg); }
  74.7% { transform: translate(0px, -.41px) rotate(316.01deg); }
  77.3% { transform: translate(0px, .01px) rotate(327.97deg); }
  79.8% { transform: translate(0px, .51px) rotate(338.1deg); }
  82.4% { transform: translate(0px, .26px) rotate(347deg); }
  84.9% { transform: translate(0px, .06px) rotate(353.71deg); }
  87.5% { transform: translate(0px, 0px) rotate(358.35deg); }
  90%, 99% { transform: translate(0px, 0px) rotate(360deg); animation-timing-function: step-end; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-club .la-club__leaf { animation: none !important; } }
`

export function ClubIcon({ size = 24, animate, className, ...props }: ClubIconProps) {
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
      className={`la-club${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-club__leaf">
        <path d="M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6Z" />
        <path d="M12 17.66V22" />
      </g>
    </svg>
  )
}

export default ClubIcon
