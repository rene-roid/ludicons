import { type SVGProps, useId } from 'react'

export interface FlaskRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Love potion: the bulb fills up with dark brew, a heart lights up in it and beats twice, and on the second beat a
// little heart floats out of the neck; then the brew clears.
const css = `
.la-flask-round { overflow: visible; }
.la-flask-round__fx-brew { opacity: 0; }
.la-flask-round__fx-heart { transform: scale(0); transform-box: view-box; transform-origin: 12px 15px; }
.la-flask-round__fx-love { opacity: 0; transform-box: view-box; transform-origin: 12px -1px; }
.la-flask-round:hover .la-flask-round__line, .la-flask-round.la-on .la-flask-round__line { animation: la-flask-round-line 1.2s both; }
.la-flask-round:hover .la-flask-round__fx-brew, .la-flask-round.la-on .la-flask-round__fx-brew { animation: la-flask-round-brew 1.2s both; }
.la-flask-round:hover .la-flask-round__fx-heart, .la-flask-round.la-on .la-flask-round__fx-heart { animation: la-flask-round-heart 1.2s both; }
.la-flask-round:hover .la-flask-round__fx-love, .la-flask-round.la-on .la-flask-round__fx-love { animation: la-flask-round-love 1.2s both; }
@keyframes la-flask-round-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.17% { opacity: 0; animation-timing-function: steps(1, end); }
  88.33%, 100% { opacity: 1; }
}
@keyframes la-flask-round-brew {
  0% { opacity: 0; transform: translate(-3px, 23px); animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; transform: translate(-3px, 23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.67% { opacity: 1; transform: translate(-3px, 5px); }
  71.67% { opacity: 1; transform: translate(-3px, 5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17% { opacity: 1; transform: translate(-3px, 24px); animation-timing-function: steps(1, end); }
  94.25%, 100% { opacity: 0; transform: translate(-3px, 24px); }
}
@keyframes la-flask-round-heart {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  19.17% { transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35% { transform: scale(0.82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.17% { transform: scale(0.82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67% { transform: scale(1); }
  83.33% { transform: scale(1); animation-timing-function: steps(1, end); }
  94.25%, 100% { transform: scale(0); }
}
@keyframes la-flask-round-love {
  0% { opacity: 0; transform: translateY(12px) scale(.3); animation-timing-function: steps(1, end); }
  50.83% { opacity: 1; transform: translateY(8px) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; transform: translateY(-5px) scale(.35); animation-timing-function: steps(1, end); }
  90.08%, 100% { opacity: 0; transform: translateY(-5px) scale(.35); }
}
@media (prefers-reduced-motion: reduce) { .la-flask-round .la-flask-round__line, .la-flask-round .la-flask-round__fx-brew, .la-flask-round .la-flask-round__fx-heart, .la-flask-round .la-flask-round__fx-love { animation: none !important; } }
`

export function FlaskRoundIcon({ size = 24, animate, className, ...props }: FlaskRoundIconProps) {
  const id = `la-flask-round-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-flask-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}><path d="M10 2v6.292a7 7 0 1 0 4 0V2z" /></clipPath>
        <mask id={`${id}-love`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-flask-round__fx-heart" fill="#000" stroke="none" d="M12 19.4C8.6 16.9 7.3 15.3 7.3 13.4A2.5 2.5 0 0 1 12 12.1 2.5 2.5 0 0 1 16.7 13.4C16.7 15.3 15.4 16.9 12 19.4z" />
        </mask>
      </defs>
      <path className="la-flask-round__fx-love" fill="currentColor" strokeWidth={1} d="M12 0C9.4-1.9 8.4-3.1 8.4-4.5A1.9 1.9 0 0 1 12-5.4 1.9 1.9 0 0 1 15.6-4.5C15.6-3.1 14.6-1.9 12 0z" />
      <path className="la-flask-round__line" d="M5 15h14" />
      <g clipPath={`url(#${id}-glass)`}>
        <g mask={`url(#${id}-love)`}>
          <path className="la-flask-round__fx-brew" fill="currentColor" stroke="none" d="M0 0c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0 4 1.5 6 0V26H0z" />
        </g>
      </g>
      <path d="M10 2v6.292a7 7 0 1 0 4 0V2" />
      <path d="M8.5 2h7" />
    </svg>
  )
}

export default FlaskRoundIcon
