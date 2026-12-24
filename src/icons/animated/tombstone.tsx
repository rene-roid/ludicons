import { type SVGProps, useId } from 'react'

export interface TombstoneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Boo! Night climbs up the stone, a little white ghost rises out of the ground in front of it, looks about, opens
// its mouth wide, and sinks back; then day breaks.
const css = `
.la-tombstone .la-tombstone__fx-ink { opacity: 0; }
.la-tombstone .la-tombstone__fx-boo { opacity: 0; }
.la-tombstone .la-tombstone__fx-boo-ghost { transform: translate(0px, 13px); }
.la-tombstone .la-tombstone__fx-boo-mouth { transform: scale(.45); }
.la-tombstone .la-tombstone__fx-boo-mouth { transform-box: view-box; transform-origin: 12px 15px; }
.la-tombstone:hover .la-tombstone__dark, .la-tombstone.la-on .la-tombstone__dark { animation: la-tombstone-night 1.2s both; }
.la-tombstone:hover .la-tombstone__fx-ink, .la-tombstone.la-on .la-tombstone__fx-ink { animation: la-tombstone-ink-show 1.2s both; }
.la-tombstone:hover .la-tombstone__fx-boo, .la-tombstone.la-on .la-tombstone__fx-boo { animation: la-tombstone-boo-show 1.2s both; }
.la-tombstone:hover .la-tombstone__fx-boo-ghost, .la-tombstone.la-on .la-tombstone__fx-boo-ghost { animation: la-tombstone-rise 1.2s both; }
.la-tombstone:hover .la-tombstone__eyes, .la-tombstone.la-on .la-tombstone__eyes { animation: la-tombstone-look 1.2s both; }
.la-tombstone:hover .la-tombstone__text, .la-tombstone.la-on .la-tombstone__text { animation: la-tombstone-text-hide 1.2s both; }
.la-tombstone:hover .la-tombstone__fx-boo-mouth, .la-tombstone.la-on .la-tombstone__fx-boo-mouth { animation: la-tombstone-boo 1.2s both; }
@keyframes la-tombstone-night {
  0% { transform: none; animation-timing-function: linear; }
  1.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17% { transform: translate(0px, -20px); animation-timing-function: linear; }
  77.5% { transform: translate(0px, -20px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-tombstone-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.75% { opacity: 1; animation-timing-function: steps(1, end); }
  94.83%, 100% { opacity: 0; }
}
@keyframes la-tombstone-boo-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.58% { opacity: 1; animation-timing-function: steps(1, end); }
  77.58%, 100% { opacity: 0; }
}
@keyframes la-tombstone-rise {
  0% { transform: translate(0px, 13px); animation-timing-function: linear; }
  16.67% { transform: translate(0px, 13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.67% { transform: translate(0px, 0.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.67% { transform: translate(0px, -0.8px); animation-timing-function: linear; }
  64.17% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.5%, 100% { transform: translate(0px, 13px); }
}
@keyframes la-tombstone-look {
  0% { transform: translate(-0.7px, 0px); animation-timing-function: linear; }
  36.67% { transform: translate(-0.7px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.33% { transform: translate(0.7px, 0px); animation-timing-function: linear; }
  46.67% { transform: translate(0.7px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.83%, 100% { transform: none; }
}
@keyframes la-tombstone-text-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  24.17% { opacity: 0; animation-timing-function: steps(1, end); }
  76.25%, 100% { opacity: 1; }
}
@keyframes la-tombstone-boo {
  0% { transform: scale(.45); animation-timing-function: linear; }
  46.67% { transform: scale(.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.5% { transform: none; animation-timing-function: linear; }
  64.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.83%, 100% { transform: scale(.45); }
}
@media (prefers-reduced-motion: reduce) { .la-tombstone .la-tombstone__dark, .la-tombstone .la-tombstone__fx-ink, .la-tombstone .la-tombstone__fx-boo, .la-tombstone .la-tombstone__fx-boo-ghost, .la-tombstone .la-tombstone__eyes, .la-tombstone .la-tombstone__text, .la-tombstone .la-tombstone__fx-boo-mouth { animation: none !important; } }
`

export function TombstoneIcon({ size = 24, animate, className, ...props }: TombstoneIconProps) {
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
      className={`la-tombstone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-tombstone-night-${uid}`}>
          <path className="la-tombstone__dark" d="M3 22h18v20H3z" />
        </clipPath>
        <clipPath id={`la-tombstone-day-${uid}`}>
          <path className="la-tombstone__dark" d="M3 2h18v20H3z" />
        </clipPath>
        <mask id={`la-tombstone-boo-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-tombstone__text" stroke="#000" d="M11 10h2M9 14h6" />
          <g className="la-tombstone__fx-boo" stroke="none">
          <g className="la-tombstone__fx-boo-ghost">
            <path fill="#000" d="M7.6 19.4v-7.6a4.4 4.4 0 0 1 8.8 0v7.6l-2.2-1.5-2.2 1.5-2.2-1.5z" />
            <g className="la-tombstone__eyes" fill="#fff">
              <ellipse cx="10.4" cy="11.6" rx=".9" ry="1.1" />
              <ellipse cx="13.6" cy="11.6" rx=".9" ry="1.1" />
            </g>
            <ellipse className="la-tombstone__fx-boo-mouth" fill="#fff" cx="12" cy="15" rx="1.4" ry="1.7" />
          </g>
          </g>
        </mask>
      </defs>
      <g clipPath={`url(#la-tombstone-night-${uid})`}>
        <path className="la-tombstone__fx-ink" mask={`url(#la-tombstone-boo-${uid})`} fill="currentColor" stroke="none" d="M19 21V10a7 7 0 0 0-14 0v11z" />
      </g>
      <g clipPath={`url(#la-tombstone-day-${uid})`}>
        <path d="M11 10h2" />
        <path d="M9 14h6" />
      </g>
      <path d="M19 21V10a7 7 0 0 0-14 0v11" />
      <path d="M2 21h20" />
    </svg>
  )
}

export default TombstoneIcon
