import { type SVGProps } from 'react'

export interface ZodiacOphiuchusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The serpent bearer: the wavy line wakes up as a snake, which slithers off one arm, rears up in an S between the
// two, looks at you and flicks its forked tongue twice.
const css = `
.la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-body { opacity: 0; }
.la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-head { opacity: 0; transform-box: view-box; transform-origin: 12px 9px; }
.la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-tongue { opacity: 0; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__wave, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__wave { animation: la-zodiac-ophiuchus-wave 1.3s both; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__fx-body, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__fx-body { animation: la-zodiac-ophiuchus-body 1.3s both, la-zodiac-ophiuchus-show-body 1.3s steps(1, end) both; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__fx-head, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__fx-head { animation: la-zodiac-ophiuchus-head 1.3s both, la-zodiac-ophiuchus-show-head 1.3s steps(1, end) both; }
.la-zodiac-ophiuchus:hover .la-zodiac-ophiuchus__fx-tongue, .la-zodiac-ophiuchus.la-on .la-zodiac-ophiuchus__fx-tongue { animation: la-zodiac-ophiuchus-show-tongue 1.3s steps(1, end) both; }
@keyframes la-zodiac-ophiuchus-wave {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.54% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  86.15% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97.69%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-ophiuchus-body {
  0%, 8.46% { stroke-dasharray: 1.05 3; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.15%, 69.23% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.92%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: .9; }
}
@keyframes la-zodiac-ophiuchus-show-body {
  0% { opacity: 0; }
  8.46% { opacity: 1; }
  86.92% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-ophiuchus-head {
  0%, 22.31% { transform: translateY(4px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.77%, 66.15% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.54%, 100% { transform: translateY(3px) scale(.4); }
}
@keyframes la-zodiac-ophiuchus-show-head {
  0% { opacity: 0; }
  22.31% { opacity: 1; }
  71.54% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-ophiuchus-show-tongue {
  0% { opacity: 0; }
  41.54% { opacity: 1; }
  47.69% { opacity: 0; }
  53.08% { opacity: 1; }
  61.54% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-ophiuchus .la-zodiac-ophiuchus__wave, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-body, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-head, .la-zodiac-ophiuchus .la-zodiac-ophiuchus__fx-tongue { animation: none !important; } }
`

export function ZodiacOphiuchusIcon({ size = 24, animate, className, ...props }: ZodiacOphiuchusIconProps) {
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
      className={`la-zodiac-ophiuchus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-zodiac-ophiuchus__wave" pathLength={1} d="M3 10a6.06 6.06 0 0 1 9 0 6.06 6.06 0 0 0 9 0" />
      <path d="M6 3v12a6 6 0 0 0 12 0V3" />
      <path className="la-zodiac-ophiuchus__fx-body" pathLength={1} strokeWidth={2.2} d="M12 17.6C8.3 17 8.3 13.8 12 13.1s3.7-3.6 0-4.4" />
      <g className="la-zodiac-ophiuchus__fx-head">
        <path className="la-zodiac-ophiuchus__fx-head-art" fill="currentColor" stroke="none" fillRule="evenodd" d="M12 3.2c1.5 0 2.9 1.9 2.9 3.7S13.6 9.7 12 9.7s-2.9-1-2.9-2.8S10.5 3.2 12 3.2zM10.1 6.5a.7 .7 0 1 0 1.4 0a.7 .7 0 1 0 -1.4 0zM12.5 6.5a.7 .7 0 1 0 1.4 0a.7 .7 0 1 0 -1.4 0z" />
        <path className="la-zodiac-ophiuchus__fx-tongue" strokeWidth={1.2} d="M12 3.2V2l-.9-1M12 2l.9-1" />
      </g>
    </svg>
  )
}

export default ZodiacOphiuchusIcon
